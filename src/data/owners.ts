/**
 * オーナー様向けページ（/unei-daikou・/en/owners）で使う数字。
 * 数字を変えるときは、このファイルだけ直せば日本語・英語の両ページに反映されます。
 */

import { AIRBNB_GUEST_FAVORITE_AVERAGE, AIRBNB_STATS, FACILITY_COUNTS } from "@/data/stats";

/**
 * 運営代行をお受けするエリア（COZY STAY北海道株式会社は北海道だけ）。
 * 宮古島の物件は、グループ会社の西原商事株式会社が受け付けている（下の MIYAKO_REFERRAL のリンク先）。
 */
export type OwnerArea = "sapporo" | "asahikawa";

export const OWNER_AREAS: OwnerArea[] = ["sapporo", "asahikawa"];

/** 宮古島の物件のご相談の案内先（西原商事株式会社の運営代行のページ）。 */
export const MIYAKO_REFERRAL = {
  text: {
    ja: "宮古島の物件は、グループ会社の西原商事株式会社が受け付けています。",
    en: "Properties in Miyakojima are handled by our group company, Nishihara Corporation.",
  },
  linkLabel: {
    ja: "西原商事株式会社の宮古島の運営代行のページ",
    en: "Nishihara Corporation's Miyakojima property management page",
  },
  url: {
    ja: "https://nishiharacorp.com/miyakojima-management/",
    en: "https://nishiharacorp.com/en/miyakojima-management/",
  },
} as const;

/**
 * 運営代行の受付枠（各エリアの「残り○枠」）。
 * 契約が決まったら、ここの数字を減らしてください。0 にすると「満枠」と表示されます。
 */
export const OWNER_SLOTS: Record<OwnerArea, number> = {
  sapporo: 5,
  asahikawa: 5,
};

/** 第1期の募集数（各エリア）。冒頭の「第1期募集：各エリア○施設」に使います。 */
export const FIRST_ROUND_PER_AREA = 5;

/** 実績。施設数・レビュー件数・評価は src/data/stats.ts（サイト共通）から読む。 */
export const OWNER_STATS = {
  facilities: FACILITY_COUNTS.group,
  ownFacilities: FACILITY_COUNTS.own,
  entrustedFacilities: FACILITY_COUNTS.entrusted,
  reviews: AIRBNB_STATS.reviews,
  rating: AIRBNB_STATS.rating,
  /** ゲストチョイス全体の平均評価（Airbnbの公表値） */
  guestFavoriteAverage: AIRBNB_GUEST_FAVORITE_AVERAGE,
  asOf: { ja: "2026年12月", en: "December 2026" },
};

/**
 * オーナー様向けページの写真。
 *
 * 差し替え方：public/images/owners/ にある同じ名前のファイルを、新しい写真で上書きするだけ。
 * 　　hero-1.jpg     … 冒頭の大きい1枚（PCは左半分、スマホは最初の1枚）
 * 　　hero-2〜5.jpg  … 冒頭の小さい4枚（PCは右半分に2×2、スマホは横スワイプ）
 * 　　reason-1.jpg   … 選ばれる理由 1（旅行者の感覚）
 * 　　reason-2.jpg   … 選ばれる理由 2（現地チーム）
 * 　　reason-3.jpg   … 選ばれる理由 3（24時間ゲスト対応）
 * 　　reason-4.jpg   … 選ばれる理由 4（英語対応）
 * 　　flow.jpg       … ご契約までの流れ
 * ファイル名や形式（.png など）を変えたい場合だけ、下の src を書き換える。
 * 横長の写真（3:2）を想定。比率が違う写真は、中央を基準に自動で切り抜かれる。
 * 元の写真が大きいときは、横1,600px程度に縮小してから置く（冒頭の小さい4枚は1,280pxで足りる）。
 */
const photoAlt = { ja: "当社が運営する宿泊施設の室内", en: "Interior of a property we operate" };

export const OWNER_PHOTOS = {
  /** 冒頭の5枚。1枚目が大きく表示される。 */
  hero: [
    { src: "/images/owners/hero-1.jpg", alt: photoAlt },
    { src: "/images/owners/hero-2.jpg", alt: photoAlt },
    { src: "/images/owners/hero-3.jpg", alt: photoAlt },
    { src: "/images/owners/hero-4.jpg", alt: photoAlt },
    { src: "/images/owners/hero-5.jpg", alt: photoAlt },
  ],
  /** 選ばれる理由の4枚。ページ側の項目（OwnersPage.tsx の reasons）と同じ順番・同じ数にすること。 */
  reasons: [
    { src: "/images/owners/reason-1.jpg", alt: photoAlt },
    { src: "/images/owners/reason-2.jpg", alt: photoAlt },
    { src: "/images/owners/reason-3.jpg", alt: photoAlt },
    { src: "/images/owners/reason-4.jpg", alt: photoAlt },
  ],
  flow: { src: "/images/owners/flow.jpg", alt: photoAlt },
};

/**
 * 「運営している宿の一例」の3枚のカード。写真・数字・リンクはここで変える。
 * 写真は public/images/owners/ の同じ名前のファイルを上書きすれば差し替わる。
 * 評価・レビュー件数を更新したら、下の OWNER_SHOWCASE_AS_OF（○年○月時点）も直すこと。
 */
export const OWNER_SHOWCASE: {
  /** miyako はグループ会社（西原商事株式会社）の宿。カードに「グループ会社 西原商事株式会社の宿」と表示する。 */
  area: OwnerArea | "miyako";
  /** グループ会社が運営する宿のときだけ */
  operatedBy?: "nishihara";
  name: string;
  photo: string;
  /** 写真に写っているもの（alt 文に使う）。冒頭の写真と同じ写真にならないようにすること。 */
  photoAlt: { ja: string; en: string };
  sizeSqm: number;
  capacity: number;
  rating: string;
  reviews: number;
  guestFavorite: boolean;
  /** Booking.com Traveller Review Awards 3年連続受賞の一行を出すか（受賞年は書かない） */
  bookingAward: boolean;
  url: string;
}[] = [
  {
    area: "sapporo",
    name: "Cozy Stay Sapporo Central Nakajima 1706",
    photo: "/images/owners/showcase-sapporo.jpg",
    photoAlt: { ja: "リビング", en: "Living room" },
    sizeSqm: 35,
    capacity: 4,
    rating: "5.0",
    reviews: 99,
    guestFavorite: true,
    bookingAward: false,
    url: "https://airbnb.jp/h/cssc1706",
  },
  {
    area: "asahikawa",
    name: "Cozy Stay Pippu",
    photo: "/images/owners/showcase-asahikawa.jpg",
    photoAlt: { ja: "寝室", en: "Bedroom" },
    sizeSqm: 111,
    capacity: 8,
    rating: "4.99",
    reviews: 72,
    guestFavorite: true,
    bookingAward: false,
    url: "https://airbnb.jp/h/pippu",
  },
  {
    area: "miyako",
    name: "The Villa Miyako",
    photo: "/images/owners/showcase-miyako.jpg",
    photoAlt: { ja: "外観", en: "Exterior" },
    sizeSqm: 100,
    capacity: 8,
    rating: "4.98",
    reviews: 176,
    guestFavorite: true,
    bookingAward: true,
    url: "https://airbnb.jp/h/the-villa-miyako",
    operatedBy: "nishihara",
  },
];

export const OWNER_SHOWCASE_AS_OF = { ja: "2026年12月", en: "December 2026" };

/** 代表紹介の写真（家族写真）。alt には子どもの名前・年齢を書かないこと。 */
export const OWNER_CEO_PHOTO = {
  src: "/images/owners/ceo-family.jpg",
  alt: { ja: "代表の西原と家族", en: "Yongi Nishihara, CEO, with family" },
};

/** 各エリアの責任者（「選ばれる理由」に表示）。会社概要・運営体制ページの肩書きとそろえること。 */
export const OWNER_AREA_LEADS = [
  { title: { ja: "札幌統括", en: "Sapporo Area Manager" }, name: { ja: "田澤 政信", en: "Masanobu Tazawa" } },
  { title: { ja: "旭川統括", en: "Asahikawa Area Manager" }, name: { ja: "岸 真由美", en: "Mayumi Kishi" } },
  { title: { ja: "清掃統括", en: "Head of Cleaning" }, name: { ja: "夏堀 美香子", en: "Mikako Natsuhori" } },
];

/** 料金の目安（すべて税別）。 */
export const OWNER_PRICING = {
  managementRatePercent: 20,
  cleaningFromYen: 6000,
  switchInitialYen: 0,
  launchInitialYen: 500000,
  cleaningOnlyFromYen: 6500,
};

/**
 * 「手数料の安さより、手残りで選んでください」の比較表（試算）。金額は円。
 * 当社の手数料率は上の OWNER_PRICING.managementRatePercent を使う。
 * ここの数字を変えると、表（売上・手数料・手残り）と、「○割増の場合」「手残りの差：月○万円（年間約○万円）」の文が
 * 自動で計算し直される。
 * ただし「売上が6〜7%上がれば、手数料の差は取り戻せます。」の一文は自動では変わらない。
 * 手数料率（他社15%・当社20%）を変えたときは、この一文も見直すこと（売上の金額や伸び率を変えるだけなら、そのままでよい）。
 */
export const OWNER_FEE_EXAMPLE = {
  /** 比較する他社の手数料率（%） */
  otherRatePercent: 15,
  /** 他社に預けた場合の月の売上 */
  otherRevenueYen: 600000,
  /** 当社に預けた場合の売上の伸び（%）。30 なら「3割増」 */
  upliftPercent: 30,
};

/** 住宅宿泊管理業者の登録情報。 */
export const KANRI_REGISTRATION = {
  number: "F03046",
  dateJa: "令和5年12月12日",
  dateEn: "December 12, 2023",
};

export const OWNERS_PATH = { ja: "/unei-daikou", en: "/en/owners" } as const;
