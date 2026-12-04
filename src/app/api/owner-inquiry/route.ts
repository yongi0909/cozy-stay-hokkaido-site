import { NextResponse } from "next/server";
import { buildOwnerInquiryMail, parseOwnerInquiry, type InquiryError } from "@/lib/ownerInquiry";

// 届け先と仕組みは既存のお問い合わせ（/api/contact）と同じ。
// 予約サイトの中継口に渡し、そこからメールで届く。
const mailEndpoint = "https://booking.cozystayhokkaido.jp/api/corporate-contact";

const messages: Record<InquiryError | "failed" | "server", { ja: string; en: string }> = {
  required: {
    ja: "未入力の項目があります。必須項目をご確認ください。",
    en: "Some required fields are missing. Please check the form.",
  },
  email: {
    ja: "メールアドレスの形式をご確認ください。",
    en: "Please check the email address.",
  },
  cleaningArea: {
    ja: "清掃のみのご依頼は札幌エリアに限らせていただいています。",
    en: "Cleaning-only service is available in Sapporo only.",
  },
  tooLong: {
    ja: "入力内容が長すぎる項目があります。",
    en: "One of the fields is too long.",
  },
  failed: {
    ja: "送信に失敗しました。時間をおいて再度お試しください。",
    en: "Failed to send. Please try again later.",
  },
  server: {
    ja: "サーバーエラーが発生しました。",
    en: "A server error occurred.",
  },
};

export async function POST(req: Request) {
  let lang: "ja" | "en" = "ja";
  try {
    const body = await req.json().catch(() => null);
    if (body?.lang === "en") lang = "en";

    const parsed = parseOwnerInquiry(body);
    if (!parsed.ok) {
      return NextResponse.json({ error: messages[parsed.error][lang] }, { status: 400 });
    }

    const token = process.env.CORPORATE_CONTACT_TOKEN;
    if (!token) throw new Error("Contact delivery is not configured");

    const delivery = await fetch(mailEndpoint, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(buildOwnerInquiryMail(parsed.inquiry)),
      redirect: "error",
    });

    if (!delivery.ok || (await delivery.json()).ok !== true) {
      console.error("Owner inquiry delivery failed", delivery.status);
      return NextResponse.json({ error: messages.failed[lang] }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Owner inquiry API error:", err);
    return NextResponse.json({ error: messages.server[lang] }, { status: 500 });
  }
}
