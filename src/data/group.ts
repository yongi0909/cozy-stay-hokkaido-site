/**
 * グループの会社とサイト（ロゴつき相互リンク）。
 * 中身は5サイト共通の仕様（group-links-work/SPEC.md の1章）にそろえている。社名・説明・リンク先を変えるときは、ほかのサイトとも合わせること。
 * 会社どうしは「同じ代表者が率いるグループ」。親会社・子会社とは書かない。
 * ロゴは public/images/group/ に置いている。
 */

export type GroupLang = "ja" | "en";

/** 横長・正方形・縦長。会社概要のカードとフッターの札で、見た目の大きさをそろえるのに使う。 */
export type GroupLogoShape = "wide" | "square" | "tall";

export type GroupItem = {
  key: "wfg" | "csh" | "nishihara" | "slts" | "booking" | "miyako";
  kind: "company" | "site";
  name: Record<GroupLang, string>;
  desc: Record<GroupLang, string>;
  /** 会社だけ：国 */
  country?: Record<GroupLang, string>;
  url: Record<GroupLang, string>;
  logo: { src: string; width: number; height: number; shape: GroupLogoShape };
  /** このサイト自身（会社概要では「このサイト」と表示してリンクにしない。フッターでは外す） */
  self?: boolean;
  /** 新しいサイトの準備中（リンクにせず「準備中」と表示する） */
  comingSoon?: boolean;
};

export const GROUP_ITEMS: GroupItem[] = [
  {
    key: "wfg",
    kind: "company",
    name: { ja: "West Field Global, Inc.", en: "West Field Global, Inc." },
    desc: { ja: "米国カリフォルニア州の会社", en: "A California corporation, USA" },
    country: { ja: "アメリカ", en: "USA" },
    url: { ja: "https://westfieldglobalinc.com/ja/", en: "https://westfieldglobalinc.com/" },
    logo: { src: "/images/group/wfg-logo.svg", width: 1840, height: 158, shape: "wide" },
  },
  {
    key: "csh",
    kind: "company",
    name: { ja: "COZY STAY北海道株式会社", en: "COZY STAY HOKKAIDO Co., Ltd." },
    desc: { ja: "北海道の宿の運営会社（札幌）", en: "Operates stays in Hokkaido, Japan (Sapporo)" },
    country: { ja: "日本", en: "Japan" },
    url: { ja: "https://www.cozystayhokkaido.jp/", en: "https://www.cozystayhokkaido.jp/en" },
    logo: { src: "/images/group/cozystay-logo.png", width: 424, height: 365, shape: "square" },
    self: true,
  },
  {
    key: "nishihara",
    kind: "company",
    name: { ja: "西原商事株式会社", en: "Nishihara Corporation" },
    desc: {
      ja: "沖縄・宮古島の宿泊事業（本店 東京）",
      en: "Lodging business on Miyakojima, Okinawa (head office: Tokyo)",
    },
    country: { ja: "日本", en: "Japan" },
    url: { ja: "https://nishiharacorp.com/", en: "https://nishiharacorp.com/en/" },
    logo: { src: "/images/group/nishihara-logo.svg", width: 627, height: 101, shape: "wide" },
  },
  {
    key: "slts",
    kind: "site",
    name: { ja: "Sri Lanka Taxi Service", en: "Sri Lanka Taxi Service" },
    desc: {
      ja: "スリランカの専用車チャーター（West Field Global, Inc. の事業）",
      en: "Private car charters in Sri Lanka (a West Field Global, Inc. business)",
    },
    url: { ja: "https://srilankataxiservice.com/", en: "https://srilankataxiservice.com/" },
    logo: { src: "/images/group/srilanka-taxi-logo.svg", width: 1401, height: 358, shape: "wide" },
    // 新しいサイトができるまでリンクにしない（オーナーの指示 2026-12-09）。できたらこの行を消す。
    comingSoon: true,
  },
  {
    key: "booking",
    kind: "site",
    name: { ja: "北海道の宿 COZY STAY", en: "COZY STAY — stays in Hokkaido" },
    desc: {
      ja: "札幌・旭川・東川の宿の予約サイト（運営：COZY STAY北海道株式会社）",
      en: "Book stays in Sapporo, Asahikawa and Higashikawa (operated by COZY STAY HOKKAIDO Co., Ltd.)",
    },
    url: { ja: "https://booking.cozystayhokkaido.jp/ja", en: "https://booking.cozystayhokkaido.jp/" },
    logo: { src: "/images/group/cozystay-logo.png", width: 424, height: 365, shape: "square" },
  },
  {
    key: "miyako",
    kind: "site",
    name: { ja: "宮古島の宿 The Villa Miyako", en: "The Villa Miyako — villas on Miyakojima" },
    desc: {
      ja: "沖縄・宮古島の一棟貸しヴィラの予約サイト（運営：西原商事株式会社）",
      en: "Book private villas on Miyakojima, Okinawa (operated by Nishihara Corporation)",
    },
    url: { ja: "https://the-villa-miyako.jp/ja", en: "https://the-villa-miyako.jp/en" },
    logo: { src: "/images/group/the-villa-miyako-square.svg", width: 681, height: 594, shape: "tall" },
  },
];

export const GROUP_TEXT = {
  ja: {
    title: "グループの会社とサイト",
    lead: "同じ代表者（西原 龍起）が率いる会社と事業です。",
    companies: "会社",
    sites: "事業・予約サイト",
    thisSite: "このサイト",
    comingSoon: "準備中",
    newTab: "（新しいタブで開きます）",
  },
  en: {
    title: "Group companies and sites",
    lead: "Companies and businesses led by the same representative, Yongi Nishihara.",
    companies: "Companies",
    sites: "Businesses and booking sites",
    thisSite: "This site",
    comingSoon: "Coming soon",
    newTab: "(opens in a new tab)",
  },
} as const;

/** 表示用のドメイン（例 westfieldglobalinc.com）。www. は付けたまま、パスは外す。 */
export function groupDomain(url: string): string {
  return new URL(url).host;
}

/*
 * 構造化データ（JSON-LD）。全ページの <head> に1つだけ入れる（src/app/layout.tsx）。
 * 会社どうし（WFG・西原商事）は parentOrganization／subOrganization でつながず、同じ代表者（Person の @id）を founder で参照する。
 * 予約サイトは同じ会社の中のブランドなので brand で示す。sameAs に別の会社・別のサイトを入れない。
 */
export const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.cozystayhokkaido.jp/#organization",
  name: "COZY STAY北海道株式会社",
  alternateName: "COZY STAY HOKKAIDO Co., Ltd.",
  url: "https://www.cozystayhokkaido.jp/",
  logo: "https://www.cozystayhokkaido.jp/images/group/cozystay-logo.png",
  foundingDate: "2025-06-23",
  address: {
    "@type": "PostalAddress",
    postalCode: "064-0809",
    addressCountry: "JP",
    addressRegion: "北海道",
    addressLocality: "札幌市中央区",
    streetAddress: "南9条西4丁目3-15-202",
  },
  telephone: "+81-11-555-3951",
  email: "guest@cozystayhokkaido.jp",
  founder: {
    "@type": "Person",
    "@id": "https://westfieldglobalinc.com/about/yongi-nishihara/#person",
    name: "Yongi Nishihara",
  },
  brand: {
    "@type": "Brand",
    name: "COZY STAY",
    url: "https://booking.cozystayhokkaido.jp/",
  },
};
