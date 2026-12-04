import type { OwnerArea } from "@/data/owners";

/**
 * オーナー様問い合わせフォームの選択肢と、メールの件名・本文の組み立て。
 * フォーム（画面）と /api/owner-inquiry（受け口）の両方がここを使います。
 * メールは社内で読むものなので、英語ページから届いても項目名は日本語で統一します。
 */

export type InquiryLang = "ja" | "en";

export const AREA_LABEL: Record<OwnerArea, { ja: string; en: string }> = {
  sapporo: { ja: "札幌", en: "Sapporo" },
  asahikawa: { ja: "旭川", en: "Asahikawa" },
  miyako: { ja: "宮古島", en: "Miyakojima" },
};

export const LICENSE_LABEL = {
  minpaku: { ja: "民泊新法（住宅宿泊事業）", en: "Private Lodging Business Act (minpaku)" },
  ryokan: { ja: "旅館業", en: "Inns and Hotels Act (ryokan license)" },
  none: { ja: "未取得", en: "Not yet licensed" },
} as const;

export const STATUS_LABEL = {
  outsourced: { ja: "他社に委託中", en: "Managed by another company" },
  self: { ja: "自主運営中", en: "Self-managed" },
  opening: { ja: "これから開業", en: "Not yet open" },
} as const;

export const SERVICE_LABEL = {
  management: { ja: "運営代行", en: "Full management" },
  cleaning: { ja: "清掃のみ（札幌のみ）", en: "Cleaning only (Sapporo only)" },
} as const;

export type LicenseKey = keyof typeof LICENSE_LABEL;
export type StatusKey = keyof typeof STATUS_LABEL;
export type ServiceKey = keyof typeof SERVICE_LABEL;

export interface OwnerInquiry {
  name: string;
  email: string;
  phone: string;
  area: OwnerArea;
  location: string;
  layout: string;
  license: LicenseKey;
  status: StatusKey;
  service: ServiceKey;
  message: string;
  lang: InquiryLang;
}

export type InquiryError = "required" | "email" | "cleaningArea" | "tooLong";

const EMAIL_PATTERN = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;

const str = (value: unknown) => (typeof value === "string" ? value.trim() : "");

/** 受け取った内容を確かめる。問題なければ整えた内容を、問題があれば理由を返す。 */
export function parseOwnerInquiry(
  body: unknown,
): { ok: true; inquiry: OwnerInquiry } | { ok: false; error: InquiryError } {
  const raw = (body ?? {}) as Record<string, unknown>;
  if (Object.values(raw).some((value) => value != null && typeof value !== "string")) {
    return { ok: false, error: "required" };
  }

  const inquiry = {
    name: str(raw.name),
    email: str(raw.email),
    phone: str(raw.phone),
    area: str(raw.area),
    location: str(raw.location),
    layout: str(raw.layout),
    license: str(raw.license),
    status: str(raw.status),
    service: str(raw.service),
    message: str(raw.message),
    lang: raw.lang === "en" ? "en" : "ja",
  } as OwnerInquiry;

  if (
    !inquiry.name || !inquiry.email || !inquiry.location || !inquiry.layout ||
    !(inquiry.area in AREA_LABEL) || !(inquiry.license in LICENSE_LABEL) ||
    !(inquiry.status in STATUS_LABEL) || !(inquiry.service in SERVICE_LABEL)
  ) {
    return { ok: false, error: "required" };
  }
  // 氏名は件名に入るので、改行を許さず短めに制限する（中継側の件名は300字まで）
  if (
    inquiry.name.length > 100 || /[\r\n]/.test(inquiry.name) ||
    inquiry.phone.length > 50 || inquiry.location.length > 500 ||
    inquiry.layout.length > 500 || inquiry.message.length > 20000
  ) {
    return { ok: false, error: "tooLong" };
  }
  if (inquiry.email.length > 254 || !EMAIL_PATTERN.test(inquiry.email)) {
    return { ok: false, error: "email" };
  }
  if (inquiry.service === "cleaning" && inquiry.area !== "sapporo") {
    return { ok: false, error: "cleaningArea" };
  }
  return { ok: true, inquiry };
}

/** 届くメールの件名・本文。件名の先頭でオーナー様からの問い合わせと分かるようにする。 */
export function buildOwnerInquiryMail(inquiry: OwnerInquiry) {
  const service = inquiry.service === "cleaning" ? "清掃のみ" : "運営代行";
  const area = AREA_LABEL[inquiry.area].ja;
  const english = inquiry.lang === "en" ? "（英語）" : "";
  return {
    replyTo: inquiry.email,
    subject: `【オーナー様お問い合わせ】${service}・${area}${english} — ${inquiry.name}`,
    text: [
      `オーナー様向けページ（${inquiry.lang === "en" ? "英語版 /en/owners" : "日本語版 /unei-daikou"}）からのお問い合わせです。`,
      ``,
      `■ 氏名: ${inquiry.name}`,
      `■ メールアドレス: ${inquiry.email}`,
      `■ 電話番号: ${inquiry.phone || "—"}`,
      `■ エリア: ${area}`,
      `■ 物件所在地: ${inquiry.location}`,
      `■ 間取り・広さ: ${inquiry.layout}`,
      `■ 物件の種別: ${LICENSE_LABEL[inquiry.license].ja}`,
      `■ 現在の状況: ${STATUS_LABEL[inquiry.status].ja}`,
      `■ 希望サービス: ${SERVICE_LABEL[inquiry.service].ja}`,
      ``,
      `■ メッセージ:`,
      inquiry.message || "—",
    ].join("\n"),
  };
}
