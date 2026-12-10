import Image from "next/image";
import Link from "next/link";
import OwnerInquiryForm from "@/components/owners/OwnerInquiryForm";
import {
  FIRST_ROUND_PER_AREA,
  KANRI_REGISTRATION,
  OWNER_AREA_LEADS,
  OWNER_AREAS,
  OWNER_CEO_PHOTO,
  OWNER_FEE_EXAMPLE,
  OWNER_PHOTOS,
  OWNER_PRICING,
  OWNER_SHOWCASE,
  OWNER_SHOWCASE_AS_OF,
  OWNER_SLOTS,
  OWNER_STATS,
  MIYAKO_REFERRAL,
} from "@/data/owners";
import { AREA_LABEL, type InquiryLang } from "@/lib/ownerInquiry";

const yen = (amount: number) => amount.toLocaleString("en-US");
const { facilities, reviews, rating, guestFavoriteAverage, asOf } = OWNER_STATS;
const price = OWNER_PRICING;

/*
 * 比較表（試算）の金額と、そこから作る文。元の数字は src/data/owners.ts の OWNER_FEE_EXAMPLE と OWNER_PRICING。
 * 表の金額も「○割増の場合」「手残りの差」の文も、すべてここで計算するので、表と文がずれない。
 */
const feeExample = (() => {
  const { otherRatePercent, otherRevenueYen, upliftPercent } = OWNER_FEE_EXAMPLE;
  const ourRevenueYen = Math.round((otherRevenueYen * (100 + upliftPercent)) / 100);
  const otherFee = Math.round((otherRevenueYen * otherRatePercent) / 100);
  const ourFee = Math.round((ourRevenueYen * price.managementRatePercent) / 100);
  const keep = { other: otherRevenueYen - otherFee, ours: ourRevenueYen - ourFee };
  const diffMonthly = keep.ours - keep.other;
  return {
    otherRatePercent,
    ourRatePercent: price.managementRatePercent,
    upliftPercent,
    revenue: { other: otherRevenueYen, ours: ourRevenueYen },
    fee: { other: otherFee, ours: ourFee },
    keep,
    diffMonthly,
    diffYearly: diffMonthly * 12,
  };
})();

/** 円 → 「62.4」のような万円の数字（小数1桁まで） */
const man = (amount: number) => String(Math.round(amount / 1000) / 10);
/** 30 → 「3割増」、25 → 「25%増」 */
const upliftJa = feeExample.upliftPercent % 10 === 0 ? `${feeExample.upliftPercent / 10}割増` : `${feeExample.upliftPercent}%増`;
/** 英語の年額：100万円以上は「¥1.37 million」、それ未満は「¥960,000」 */
const yearlyEn =
  feeExample.diffYearly >= 1000000
    ? `¥${String(Math.round(feeExample.diffYearly / 10000) / 100)} million`
    : `¥${yen(feeExample.diffYearly)}`;

/*
 * 文言は日本語・英語をここで並べて管理する。数字は src/data/owners.ts から読む。
 * 文中の **…** で囲んだ語句は、太字で表示される（冒頭の文章・手残りの説明・体制の4項目）。
 */
const copy = {
  ja: {
    heroLabel: "FOR OWNERS",
    heroService: "民泊・旅館業の運営代行・清掃代行｜札幌・旭川",
    heroTitle: ["どうせ預けるなら、", "トップクラスの運営を。"],
    heroLead: `グループで運営する**${facilities}施設すべてがAirbnbゲストチョイス**。平均評価**${rating}**の運営チームが、あなたの宿をお預かりします。`,
    heroBadge: `第1期募集：各エリア${FIRST_ROUND_PER_AREA}施設`,
    heroCta: "無料で相談する",
    heroSub: "料金の目安を見る",

    statsTitle: "運営実績",
    stats: [
      { value: rating, unit: "", label: "Airbnb平均評価", note: `ゲストチョイス全体の平均${guestFavoriteAverage}を上回る` },
      { value: reviews, unit: "件超", label: "レビュー", note: "" },
      { value: `${facilities}/${facilities}`, unit: "", label: "グループの全施設がゲストチョイス", note: "" },
      { value: "24", unit: "時間", label: "日米2拠点でゲスト対応", note: "" },
    ],
    statsNote: `ゲストチョイス全体の平均評価${guestFavoriteAverage}はAirbnbの公表値。当社の数字は${asOf.ja}時点`,

    showcaseLabel: "OUR PROPERTIES",
    showcaseTitle: "運営している宿の一例",
    showcaseSize: (sqm: number, capacity: number) => `${sqm}㎡・定員${capacity}名`,
    showcaseRating: (rating: string, reviews: number) => `評価 ${rating}・レビュー${reviews}件`,
    showcaseFavorite: "Airbnb ゲストチョイス",
    showcaseAward: "Booking.com Traveller Review Awards 3年連続受賞",
    showcaseLink: "Airbnbで見る",
    showcasePhotoAlt: (name: string, what: string) => `${name} の${what}`,
    showcaseNote: `評価・レビュー件数は${OWNER_SHOWCASE_AS_OF.ja}時点`,
    showcaseByNishihara: "グループ会社 西原商事株式会社の宿",

    feeLabel: "REVENUE",
    feeTitle: ["手数料の安さより、", "手残りで選んでください"],
    feeBody:
      "民泊の売上は、**レビューの評価で大きく変わります**。評価の高い宿は検索で上位に表示されやすく、予約が入りやすく、単価も上げやすくなります。米国の民泊データ会社AirROIの分析では、ゲストチョイスとスーパーホストの両方を持つ物件は、どちらも持たない近くの似た物件より、年間の売上が**44%多い**という傾向が出ています。当社は全施設がゲストチョイスで、ホストはスーパーホストです。",
    feeTableNote: ["今の物件がゲストチョイスも", "スーパーホストも持っていない場合の試算"],
    feeColOther: `手数料${feeExample.otherRatePercent}%の他社`,
    feeColOurs: `当社（${feeExample.ourRatePercent}%）`,
    feeRowRevenue: "月の売上",
    feeRowFee: "手数料",
    feeRowKeep: "オーナー様の手残り",
    feeUplift: `（${upliftJa}の場合）`,
    feeMoney: (amount: number) => `${man(amount)}万円`,
    feeDiff: `手残りの差：**月${man(feeExample.diffMonthly)}万円**（年間約${Math.round(feeExample.diffYearly / 10000)}万円）`,
    feePunch: ["売上が**6〜7%**上がれば、", "手数料の差は取り戻せます。"],
    feeNotes: ["試算です。データは傾向を示すもので、売上の増加を保証するものではありません。", "出典：AirROI（2026年10月）"],

    leadsLink: "運営体制を見る",
    leadsHref: "/unei-taisei",

    ceoLabel: "代表紹介",
    ceoTitle: ["旅する家族が、", "あなたの宿をお預かりします。"],
    ceoBody: [
      "はじめまして、代表の西原です。",
      "上智大学経済学部を卒業後、三井物産に入社。働くうちに「もっと世界を見たい」という思いが大きくなり、2019年に独立しました。",
      "それからは家族と一緒に、国内外を転々としながら暮らしてきました。シンガポール、スリランカ、クアラルンプール、チェンマイ、バリ、ロンボク、ハワイ、カリフォルニア、そして宮古島と北海道。子ども連れで暮らすように旅をするなかで、宿のありがたさも、困るところも、身にしみて知りました。",
      "清潔さ、わかりやすい案内、困ったときの返事の速さ。旅人として「こうだったらうれしい」と感じたことを、ひとつずつ自分たちの宿に生かしています。",
      `2022年に始めた宿は、いまグループで${facilities}施設になり、すべてがAirbnbのゲストチョイスに選ばれています。`,
      "運営を支えているのは、各エリアの現地チームです。札幌・旭川のそれぞれに拠点と管理体制があり、清掃からゲスト対応、急なトラブルまで、現地のスタッフがきめ細かく対応しています。",
      "オーナー様の物件も、自分たちの宿と同じ基準で、同じチームが運営します。",
    ],
    ceoCareerTitle: "略歴",
    ceoCareer: [
      "1986年 東京都生まれ",
      "上智大学経済学部 卒業、三井物産株式会社 入社",
      "2019年 独立、スリランカで観光チャーター事業を創業",
      "2022年 宿泊事業を開始（宮古島・北海道）",
      "2025年 COZY STAY北海道株式会社 設立",
    ],
    ceoSignature: "COZY STAY北海道株式会社 代表取締役　西原 龍起",

    reasonsLabel: "TEAM & SYSTEMS",
    reasonsTitle: "この品質を支える体制",
    reasonsDesc:
      "品質は、人と仕組みで決まります。ゲスト対応と清掃に人をしっかり配置し、日米2拠点で24時間ゲスト対応を回しています。",
    reasons: [
      {
        title: "旅行者の感覚を、運営に",
        body: "代表自身が、**家族で国内外を旅しながら暮らしてきた旅行者**です。その目線を運営に生かしています。",
      },
      {
        title: "各エリアに現地チーム",
        body: "札幌・旭川の**それぞれに拠点と管理チーム**があります。**予約対応から清掃まで自社で**行い、現地できめ細かくサポートします。",
      },
      {
        title: "時差を生かして、24時間ゲスト対応",
        body: "ゲスト対応の拠点を、**北海道とアメリカ（カリフォルニア）**に置いています。日本の深夜はアメリカの日中にあたるため、夜中の問い合わせやトラブルにも、**起きているスタッフがその場で対応**します。",
      },
      {
        title: "外国人オーナー様には英語で対応",
        body: "外国人オーナー様とのやり取りは、**メール・チャットで英語対応**いたします。",
      },
    ],

    pricingLabel: "PRICING",
    pricingTitle: "料金の目安",
    pricingNote: "札幌・旭川エリアの料金です。表示はすべて税別です。詳細は、お問い合わせ後に料金表をお送りします。",
    pricing: [
      { item: "運営代行", value: `ゲスト総支払額の${price.managementRatePercent}%`, note: "" },
      { item: "清掃", value: `1回 ${yen(price.cleaningFromYen)}円〜`, note: "間取り・広さによります" },
      { item: "稼働中物件の乗り換え", value: `初期費用 ${yen(price.switchInitialYen)}円`, note: "" },
      { item: "新規立ち上げ", value: `${price.launchInitialYen / 10000}万円`, note: "" },
      { item: "清掃のみ", value: `1回 ${yen(price.cleaningOnlyFromYen)}円〜`, note: "札幌限定" },
      { item: "リネン・アメニティ", value: "別途", note: "" },
    ],

    slotsLabel: "AVAILABILITY",
    slotsTitle: "受付枠（運営代行）",
    slotsDesc: `第1期は、各エリア${FIRST_ROUND_PER_AREA}施設まで運営代行をお受けします。`,
    slotLeft: "残り",
    slotUnit: "枠",
    slotFull: "満枠",
    slotsNote: "清掃のみの受託は札幌エリアのみで、枠の制限はありません。",

    flowLabel: "PROCESS",
    flowTitle: "ご契約までの流れ",
    flows: [
      {
        title: "稼働中の物件を乗り換える場合",
        steps: ["無料診断", "切替日の調整", "撮影・掲載", "運営開始"],
        note: "空白日なしで切り替えます。",
      },
      {
        title: "新規に立ち上げる場合",
        steps: ["ご相談", "収支診断", "設営・撮影", "掲載", "運営開始"],
        note: "",
      },
    ],

    faqLabel: "FAQ",
    faqTitle: "よくある質問",
    faqs: [
      {
        q: "契約期間と解約について教えてください。",
        a: "契約期間は1年で、自動更新です。解約をご希望の場合は、3か月前までにお知らせください。",
      },
      {
        q: "精算はどのように行われますか。",
        a: "月末締め・翌月20日送金です。毎月、月次レポートをお送りします。",
      },
      {
        q: "民泊新法と旅館業、どちらの物件でも依頼できますか。",
        a: "はい。民泊新法（住宅宿泊事業）・旅館業、どちらの物件もご相談いただけます。",
      },
      {
        q: "清掃だけを依頼することはできますか。",
        a: "清掃のみのご依頼は、札幌エリアに限りお受けしています。",
      },
      {
        q: "宮古島の物件はどこが担当しますか。",
        a: "グループ会社の西原商事株式会社が担当します。",
        /** 答えの後ろに、西原商事株式会社の宮古島の運営代行のページへのリンクを付ける */
        miyakoReferral: true,
      },
    ],

    formLabel: "INQUIRY FORM",
    formTitle: "お問い合わせフォーム",
    formDesc: "物件の状況をお知らせください。担当者より、料金表を添えてご連絡いたします。",

    companyLabel: "COMPANY",
    companyTitle: "運営会社",
    company: [
      { term: "北海道の現地運営", desc: "COZY STAY北海道株式会社", sub: "" },
      {
        term: "住宅宿泊管理業者",
        desc: "西原商事株式会社",
        sub: `登録番号 第${KANRI_REGISTRATION.number}号（${KANRI_REGISTRATION.dateJa}登録）`,
      },
    ],
    companyNote: "民泊新法（住宅宿泊事業法）の物件の管理受託契約は、西原商事株式会社が締結します。",
  },

  en: {
    heroLabel: "FOR OWNERS",
    heroService: "Vacation Rental Management & Cleaning | Sapporo, Asahikawa",
    heroTitle: ["Your property deserves", "top-tier management."],
    heroLead: `**Every one of the ${facilities} properties our group operates is an Airbnb Guest Favorite.** Our team, with an average rating of **${rating}**, will look after yours.`,
    heroBadge: `First intake: ${FIRST_ROUND_PER_AREA} properties per area`,
    heroCta: "Request a free consultation",
    heroSub: "See pricing",

    statsTitle: "Track Record",
    stats: [
      { value: rating, unit: "", label: "Airbnb average rating", note: `above the ${guestFavoriteAverage} average across all Guest Favorites` },
      { value: reviews, unit: "+", label: "Reviews", note: "" },
      { value: `${facilities}/${facilities}`, unit: "", label: "All group properties are Guest Favorites", note: "" },
      { value: "24/7", unit: "", label: "Guest support from Japan and the US", note: "" },
    ],
    statsNote: `The ${guestFavoriteAverage} average across all Guest Favorites is published by Airbnb. Our figures are as of ${asOf.en}.`,

    showcaseLabel: "OUR PROPERTIES",
    showcaseTitle: "A Few of the Properties We Operate",
    showcaseSize: (sqm: number, capacity: number) => `${sqm} m² · Sleeps ${capacity}`,
    showcaseRating: (rating: string, reviews: number) => `${rating} · ${reviews} reviews`,
    showcaseFavorite: "Airbnb Guest Favorite",
    showcaseAward: "Booking.com Traveller Review Awards winner, 3 years running",
    showcaseLink: "View on Airbnb",
    showcasePhotoAlt: (name: string, what: string) => `${name}: ${what.toLowerCase()}`,
    showcaseNote: `Ratings and review counts as of ${OWNER_SHOWCASE_AS_OF.en}.`,
    showcaseByNishihara: "Operated by our group company, Nishihara Corporation",

    feeLabel: "REVENUE",
    feeTitle: ["Judge by what you keep,", "not by the fee"],
    feeBody:
      "Revenue from a vacation rental **depends heavily on its reviews**. Highly rated homes tend to rank higher in search, get booked more often and command higher rates. According to AirROI, a US short-term rental data firm, listings that hold both the Guest Favorite and Superhost badges earned **44% more revenue** over a year than comparable nearby listings with neither. Every one of our properties is a Guest Favorite, and our host is a Superhost.",
    feeTableNote: ["Illustration for a property that currently has neither badge"],
    feeColOther: `Another company (${feeExample.otherRatePercent}% fee)`,
    feeColOurs: `Us (${feeExample.ourRatePercent}% fee)`,
    feeRowRevenue: "Monthly revenue",
    feeRowFee: "Management fee",
    feeRowKeep: "What you keep",
    feeUplift: `(if revenue rises ${feeExample.upliftPercent}%)`,
    feeMoney: (amount: number) => `¥${yen(amount)}`,
    feeDiff: `Difference in what you keep: **¥${yen(feeExample.diffMonthly)} a month** (about ${yearlyEn} a year)`,
    feePunch: ["A revenue increase of **6 to 7%**", "covers the difference in fees."],
    feeNotes: ["This is an illustration. The data shows a trend and is not a guarantee of higher revenue.", "Source: AirROI, October 2026"],

    leadsLink: "See our operations team",
    leadsHref: "/en/operations",

    ceoLabel: "MEET OUR CEO",
    ceoTitle: ["A family of travelers, ", "looking after your property."],
    ceoBody: [
      "Hello, I'm Yongi Nishihara, the CEO.",
      "After graduating from Sophia University's Faculty of Economics, I joined Mitsui & Co., Ltd. The longer I worked, the more I wanted to see the world, and in 2019 I set out on my own.",
      "Since then, my family and I have lived on the move, in Japan and abroad: Singapore, Sri Lanka, Kuala Lumpur, Chiang Mai, Bali, Lombok, Hawaii, California, and then Miyakojima and Hokkaido. Traveling with our children in a way that felt more like living in each place than visiting it, we learned firsthand how much a good place to stay matters, and where one can fall short.",
      "Cleanliness, clear instructions, a quick reply when something goes wrong. One by one, we have built the things we wished for as travelers into our own properties.",
      `We opened our first property in 2022. Today our group operates ${facilities}, and every one of them is an Airbnb Guest Favorite.`,
      "The local teams in each area are what make this work. Sapporo and Asahikawa each have their own base and management structure, and local staff take care of everything from cleaning and guest communication to unexpected problems.",
      "We will run your property to the same standard as our own, with the same team.",
    ],
    ceoCareerTitle: "Background",
    ceoCareer: [
      "1986: Born in Tokyo",
      "Graduated from Sophia University, Faculty of Economics; joined Mitsui & Co., Ltd.",
      "2019: Went independent and founded a tourism charter business in Sri Lanka",
      "2022: Started the accommodation business (Miyakojima and Hokkaido)",
      "2025: Founded COZY STAY HOKKAIDO Co., Ltd.",
    ],
    ceoSignature: "Yongi Nishihara, CEO, COZY STAY HOKKAIDO Co., Ltd.",

    reasonsLabel: "TEAM & SYSTEMS",
    reasonsTitle: "How we deliver this quality",
    reasonsDesc:
      "Quality comes down to people and systems. We staff guest support and cleaning properly, and run guest support around the clock from Japan and the US.",
    reasons: [
      {
        title: "Run from a traveler's point of view",
        body: "Our CEO is **a traveler too, having lived on the move with family** across Japan and abroad. That point of view shapes how we run every property.",
      },
      {
        title: "A local team in every area",
        body: "Sapporo and Asahikawa each have **their own base and management team**. We handle **everything in-house, from guest messaging to cleaning**, with close support on the ground.",
      },
      {
        title: "Guest support around the clock, across two time zones",
        body: "Our guest support runs from two bases, **Hokkaido and California**. The middle of the night in Japan is daytime in California, so late-night messages and problems are **handled on the spot by staff who are awake**.",
      },
      {
        title: "English support for overseas owners",
        body: "We communicate with international owners **in English by email and chat**.",
      },
    ],

    pricingLabel: "PRICING",
    pricingTitle: "Pricing Guide",
    pricingNote: "Prices for the Sapporo and Asahikawa areas. All prices exclude tax. We will send the full price list after you contact us.",
    pricing: [
      { item: "Full management", value: `${price.managementRatePercent}% of the total amount paid by guests`, note: "" },
      { item: "Cleaning", value: `From ¥${yen(price.cleaningFromYen)} per clean`, note: "Depends on layout and size" },
      { item: "Switching an operating property", value: `¥${yen(price.switchInitialYen)} setup fee`, note: "" },
      { item: "New launch", value: `¥${yen(price.launchInitialYen)}`, note: "" },
      { item: "Cleaning only", value: `From ¥${yen(price.cleaningOnlyFromYen)} per clean`, note: "Sapporo only" },
      { item: "Linen and amenities", value: "Charged separately", note: "" },
    ],

    slotsLabel: "AVAILABILITY",
    slotsTitle: "Openings (Full Management)",
    slotsDesc: `In this first intake we accept up to ${FIRST_ROUND_PER_AREA} properties per area for full management.`,
    slotLeft: "",
    slotUnit: " left",
    slotFull: "Full",
    slotsNote: "Cleaning-only service is offered in Sapporo only, with no limit on the number of properties.",

    flowLabel: "PROCESS",
    flowTitle: "How It Works",
    flows: [
      {
        title: "Switching a property already in operation",
        steps: ["Free assessment", "Set the switch-over date", "Photography & listing", "Operations begin"],
        note: "We switch over with no gap in your calendar.",
      },
      {
        title: "Launching a new property",
        steps: ["Consultation", "Revenue assessment", "Setup & photography", "Listing", "Operations begin"],
        note: "",
      },
    ],

    faqLabel: "FAQ",
    faqTitle: "Frequently Asked Questions",
    faqs: [
      {
        q: "What is the contract term, and how do I cancel?",
        a: "The contract runs for one year and renews automatically. To cancel, please give us three months' notice.",
      },
      {
        q: "How and when are payouts made?",
        a: "Accounts are closed at the end of each month and your payout is sent on the 20th of the following month, together with a monthly report.",
      },
      {
        q: "Do you handle both minpaku and hotel-licensed properties?",
        a: "Yes. We can discuss properties under either the Private Lodging Business Act (minpaku) or the Inns and Hotels Act.",
      },
      {
        q: "Can I ask for cleaning only?",
        a: "Cleaning-only service is available in Sapporo only.",
      },
      {
        q: "Who handles properties in Miyakojima?",
        a: "Our group company, Nishihara Corporation, is in charge of Miyakojima.",
        miyakoReferral: true,
      },
    ],

    formLabel: "INQUIRY FORM",
    formTitle: "Inquiry Form",
    formDesc: "Tell us about your property. We will reply by email with our price list.",

    companyLabel: "COMPANY",
    companyTitle: "Operating Companies",
    company: [
      { term: "Local operations in Hokkaido", desc: "COZY STAY HOKKAIDO Co., Ltd.", sub: "" },
      {
        term: "Registered Private Lodging Administrator",
        desc: "Nishihara Corporation",
        sub: `Registration No. ${KANRI_REGISTRATION.number} (registered ${KANRI_REGISTRATION.dateEn})`,
      },
    ],
    companyNote:
      "For properties operated under the Private Lodging Business Act (minpaku), the management agreement is concluded with Nishihara Corporation",
  },
};

const serif = { fontFamily: "var(--font-serif)" };

/* セクションの余白（このページ共通）。 */
const sectionPad = "py-24 lg:py-32 px-5 sm:px-8 lg:px-10";

/**
 * 文中の西原商事の社名を、西原商事のサイトへのリンク（新しいタブ）にする。文言そのものは変えない。
 * よくある質問の答えと、運営会社欄で使う。
 */
const NISHIHARA = {
  ja: { name: "西原商事株式会社", url: "https://nishiharacorp.com/", newTab: "（新しいタブで開きます）" },
  en: { name: "Nishihara Corporation", url: "https://nishiharacorp.com/en/", newTab: " (opens in a new tab)" },
} as const;

function linkNishihara(text: string, lang: InquiryLang) {
  const { name, url, newTab } = NISHIHARA[lang];
  if (!text.includes(name)) return text;
  return text.split(name).map((part, i) => (
    <span key={i}>
      {i > 0 && (
        <a
          href={url}
          target="_blank"
          rel="noopener"
          className="underline underline-offset-2 decoration-gold-500/60 hover:text-navy-600 hover:decoration-navy-600"
        >
          {name}
          <span className="sr-only">{newTab}</span>
        </a>
      )}
      {part}
    </span>
  ));
}

/** 「運営している宿の一例」のエリア名。宮古島はグループ会社（西原商事株式会社）の宿で、運営代行のエリアではない。 */
const SHOWCASE_AREA_LABEL = { ...AREA_LABEL, miyako: { ja: "宮古島", en: "Miyakojima" } };

/** 宮古島の物件の案内（西原商事株式会社の宮古島の運営代行のページへ、新しいタブ）。 */
function MiyakoReferralLink({ lang }: { lang: InquiryLang }) {
  return (
    <a
      href={MIYAKO_REFERRAL.url[lang]}
      target="_blank"
      rel="noopener"
      className="text-navy-700 underline underline-offset-2 decoration-gold-500/60 hover:text-navy-900 hover:decoration-navy-600"
    >
      {MIYAKO_REFERRAL.linkLabel[lang]}
      {"\u00a0"}
      <span aria-hidden="true">↗</span>
      <span className="sr-only">{NISHIHARA[lang].newTab}</span>
    </a>
  );
}

/** 文中の **…** で囲んだ語句を太字にする。 */
function rich(text: string, strongClass: string) {
  return text.split("**").map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className={strongClass}>
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

/**
 * セクションの見出し（このページ用。サイト共通の SectionTitle より大きい）。
 * title を2つに分けて渡すと、1行に収まらないときにその切れ目で改行する（語句の途中で折り返さない）。
 */
function Heading({
  label,
  title,
  description,
  centered,
  spaced,
}: {
  label: string;
  title: string | string[];
  description?: string;
  centered?: boolean;
  /** 分けた title の間に空白を入れる（英語用） */
  spaced?: boolean;
}) {
  return (
    <div className={centered ? "text-center" : ""}>
      <p className="text-gold-500 text-xs tracking-[0.35em] uppercase font-sans mb-3">{label}</p>
      <h2
        style={serif}
        className="text-navy-800 text-[length:clamp(1.35rem,6.6vw,1.7rem)] sm:text-3xl lg:text-[2.5rem] font-bold tracking-wide leading-snug text-balance"
      >
        {typeof title === "string"
          ? title
          : title.map((part, i) => (
              <span key={part}>
                {i > 0 && spaced && " "}
                <span className="inline-block">{part}</span>
              </span>
            ))}
      </h2>
      <div className={`mt-5 w-12 h-0.5 bg-gold-500 ${centered ? "mx-auto" : ""}`} />
      {description && (
        <p className={`mt-6 text-gray-600 text-[15px] sm:text-base leading-loose font-sans max-w-3xl ${centered ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </div>
  );
}

export default function OwnersPage({ lang }: { lang: InquiryLang }) {
  const t = copy[lang];
  /* 比較表の金額の大きさ。英語は桁が多い（¥440,000）ので、スマホでは一段小さくして枠に収める。 */
  const feeSize =
    lang === "ja"
      ? { other: "text-base sm:text-lg", ours: "text-lg sm:text-xl", keepOther: "text-xl sm:text-2xl", keepOurs: "text-[length:clamp(1.2rem,6.2vw,1.7rem)] sm:text-4xl whitespace-nowrap" }
      : { other: "text-sm sm:text-lg", ours: "text-base sm:text-xl", keepOther: "text-base sm:text-2xl", keepOurs: "text-[length:clamp(1.05rem,5.6vw,1.7rem)] sm:text-4xl" };

  return (
    <>
      {/* ── Hero：上に文章とボタン、下に写真5枚（OWNER_PHOTOS.hero。1枚目が大きい写真） ── */}
      <div className="bg-navy-900">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-12 sm:pt-16 lg:pt-20 pb-9 lg:pb-12">
          <p className="text-gold-400 text-xs tracking-[0.35em] uppercase font-sans mb-3">
            {t.heroLabel}
          </p>
          {/* 検索対策のため、サービス名と地名の入った一行を h1 のまま小さなラベルとして残している。
              小さい文字なので明朝体にせず、ゴシック体のままにする（font-sans! で見出しの既定を上書き）。 */}
          <h1 className="text-white/75 text-xs sm:text-sm font-medium font-sans! tracking-wide leading-relaxed">
            {t.heroService}
          </h1>
          {/* 大見出し：折り返すときは読点の位置（英語は2つのまとまりの間）で改行する */}
          <p
            style={serif}
            className="mt-6 text-white text-[length:clamp(1.4rem,7.2vw,1.875rem)] sm:text-4xl lg:text-5xl font-bold tracking-wide leading-snug"
          >
            <span className="inline-block">{t.heroTitle[0]}</span>
            {lang === "en" && " "}
            <span className="inline-block text-gold-300">{t.heroTitle[1]}</span>
          </p>
          <div className="mt-6 w-12 h-0.5 bg-gold-400" />
          <p className="mt-6 max-w-3xl text-white/80 text-[15px] sm:text-lg leading-loose font-sans">
            {rich(t.heroLead, "text-white font-bold")}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-5">
            <p className="inline-block border border-gold-400 text-gold-300 text-sm font-medium font-sans tracking-wider px-4 py-2">
              {t.heroBadge}
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#inquiry"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-gold-500 text-white text-sm font-medium tracking-wider hover:bg-gold-600 transition-colors duration-200"
              >
                {t.heroCta}
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 px-8 py-3.5 text-white text-sm font-medium tracking-wider border border-white/60 hover:bg-white/10 transition-colors duration-200"
              >
                {t.heroSub}
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pb-14 lg:pb-20">
          <div>
            {/*
              スマホ：横にスワイプ（自動では切り替えない）。次の写真が少しのぞく幅にして、続きがあると分かるようにしている。
              PC（md 以上）：左半分に大きい1枚、右半分に 2×2 の4枚。どの枠もほぼ 3:2 なので、3:2 の写真はほとんど切り抜かれない。
            */}
            <div className="flex gap-1.5 overflow-x-auto overflow-y-hidden snap-x snap-mandatory rounded-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-4 md:grid-rows-2 md:aspect-[3/1] md:overflow-hidden lg:gap-2">
              {OWNER_PHOTOS.hero.map((photo, i) => (
                <div
                  key={photo.src}
                  className={`relative flex-none w-[90%] aspect-[3/2] snap-start md:w-auto md:aspect-auto ${
                    i === 0 ? "md:col-span-2 md:row-span-2" : ""
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt[lang]}
                    fill
                    className="object-cover object-center"
                    priority={i === 0}
                    sizes={
                      i === 0
                        ? "(max-width: 767px) 90vw, (max-width: 1280px) 50vw, 640px"
                        : "(max-width: 767px) 90vw, (max-width: 1280px) 25vw, 320px"
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── 大きな数字の帯（数字は src/data/stats.ts。PCは横に4つ、スマホは2×2） ── */}
      <section className="bg-navy-800 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-24">
          <h2 className="sr-only font-sans!">{t.statsTitle}</h2>
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-y-12">
            {t.stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col-reverse justify-end px-2 sm:px-6 text-center border-white/15 ${
                  i % 2 === 1 ? "border-l" : ""
                } ${i > 0 ? "lg:border-l" : ""}`}
              >
                <dt className="mt-4 font-sans">
                  <span className="block text-white text-[13px] sm:text-base font-medium tracking-wide leading-relaxed text-balance">
                    {stat.label}
                  </span>
                  {stat.note && (
                    <span className="block mt-1.5 text-white/60 text-[11px] sm:text-xs leading-relaxed text-balance">
                      {stat.note}
                    </span>
                  )}
                </dt>
                <dd style={serif} className="text-gold-400 font-bold leading-none whitespace-nowrap">
                  <span className="text-[length:clamp(2rem,10.5vw,2.6rem)] sm:text-6xl lg:text-5xl xl:text-7xl tracking-tight">{stat.value}</span>
                  {stat.unit && <span className="ml-1 text-sm sm:text-2xl lg:text-xl xl:text-2xl">{stat.unit}</span>}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-12 lg:mt-16 text-white/50 text-[11px] sm:text-xs text-center font-sans leading-relaxed">
            {lang === "ja" ? "※" : "* "}
            {t.statsNote}
          </p>
        </div>
      </section>

      {/* ── 運営している宿の一例（内容は src/data/owners.ts の OWNER_SHOWCASE） ── */}
      <section className={`bg-cream-50 ${sectionPad}`}>
        <div className="max-w-5xl mx-auto">
          <Heading label={t.showcaseLabel} title={t.showcaseTitle} />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
            {OWNER_SHOWCASE.map((item) => (
              <div key={item.name} className="bg-white border border-cream-200 overflow-hidden flex flex-col">
                <div className="relative aspect-[3/2]">
                  <Image
                    src={item.photo}
                    alt={t.showcasePhotoAlt(item.name, item.photoAlt[lang])}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <p>
                    <span className="inline-block px-2 py-0.5 text-xs font-medium text-navy-700 border border-navy-600 font-sans">
                      {SHOWCASE_AREA_LABEL[item.area][lang]}
                    </span>
                  </p>
                  <h3 style={serif} className="mt-3 text-navy-800 text-base font-semibold leading-snug">
                    {item.name}
                  </h3>
                  {item.operatedBy === "nishihara" && (
                    <p className="mt-1.5 text-xs text-gray-600 font-sans leading-relaxed">{t.showcaseByNishihara}</p>
                  )}
                  <p className="mt-2 text-gray-500 text-sm font-sans">
                    {t.showcaseSize(item.sizeSqm, item.capacity)}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-navy-800 text-sm font-medium font-sans">
                    <svg className="w-4 h-4 text-gold-500 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    {t.showcaseRating(item.rating, item.reviews)}
                  </p>
                  {item.guestFavorite && (
                    <p className="mt-3">
                      <span className="inline-block border border-gold-500 text-gold-600 text-xs font-medium font-sans tracking-wide px-2.5 py-1">
                        {t.showcaseFavorite}
                      </span>
                    </p>
                  )}
                  {item.bookingAward && (
                    <p className="mt-2 text-xs text-gray-600 font-sans leading-relaxed">{t.showcaseAward}</p>
                  )}
                  <p className="mt-auto pt-5">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-navy-700 border border-navy-600 px-4 py-2 hover:bg-navy-800 hover:text-white hover:border-navy-800 transition-all duration-200 font-sans"
                    >
                      {t.showcaseLink}
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs text-gray-400 font-sans">
            {lang === "ja" ? "※ " : "* "}
            {t.showcaseNote}
          </p>
        </div>
      </section>

      {/* ── 手数料より手残り（試算の数字は src/data/owners.ts の OWNER_FEE_EXAMPLE。試算と出典の注記は消さないこと） ── */}
      <section className={`bg-white ${sectionPad} border-t border-cream-200`}>
        <div className="max-w-3xl mx-auto">
          <Heading label={t.feeLabel} title={t.feeTitle} centered spaced={lang === "en"} />
          <p className="mt-10 text-gray-600 text-[15px] sm:text-base leading-loose font-sans">
            {rich(t.feeBody, "text-navy-800 font-bold")}
          </p>

          <p className="mt-12 text-xs sm:text-[13px] text-gray-500 font-sans leading-relaxed text-center text-balance">
            {/* 折り返すときは切れ目で改行する（「スーパーホスト」の途中で折り返さない） */}
            {t.feeTableNote.map((part) => (
              <span key={part} className="inline-block">
                {part}
              </span>
            ))}
          </p>
          <table className="mt-3 w-full table-fixed border-collapse font-sans">
            <thead>
              <tr>
                <td className="w-[30%] sm:w-[32%]" />
                <th scope="col" className="px-2 py-4 align-middle bg-cream-50 border border-cream-200 text-gray-500 text-xs sm:text-sm font-medium leading-snug">
                  {t.feeColOther}
                </th>
                <th scope="col" className="px-2 py-4 align-middle bg-navy-800 border-t-4 border-gold-500 text-white text-sm sm:text-lg font-bold leading-snug">
                  {t.feeColOurs}
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                { label: t.feeRowRevenue, ...feeExample.revenue, uplift: true },
                { label: t.feeRowFee, ...feeExample.fee, uplift: false },
              ].map((row) => (
                <tr key={row.label}>
                  <th scope="row" className="pr-2 py-5 text-left text-navy-800 text-[13px] sm:text-sm font-medium border-b border-cream-200">
                    {row.label}
                  </th>
                  <td className={`px-1 sm:px-2 py-5 text-center bg-cream-50 border border-cream-200 text-gray-600 ${feeSize.other}`}>
                    {t.feeMoney(row.other)}
                  </td>
                  <td className={`px-1 sm:px-2 py-5 text-center bg-navy-800 border-t border-white/15 text-white font-bold ${feeSize.ours}`}>
                    {t.feeMoney(row.ours)}
                    {row.uplift && (
                      <span className="block mt-1 text-white/70 text-[11px] sm:text-xs font-normal">{t.feeUplift}</span>
                    )}
                  </td>
                </tr>
              ))}
              <tr>
                <th scope="row" className="pr-2 py-6 text-left text-navy-800 text-sm sm:text-base font-bold">
                  {t.feeRowKeep}
                </th>
                <td style={serif} className={`px-1 sm:px-2 py-6 text-center bg-cream-50 border border-cream-200 text-navy-800 font-semibold ${feeSize.keepOther}`}>
                  {t.feeMoney(feeExample.keep.other)}
                </td>
                <td style={serif} className={`px-1 sm:px-2 py-6 text-center bg-navy-800 border-t border-white/15 text-gold-300 font-bold ${feeSize.keepOurs}`}>
                  {t.feeMoney(feeExample.keep.ours)}
                </td>
              </tr>
            </tbody>
          </table>

          {/* 手残りの差（表のすぐ下で大きく強調。金額は OWNER_FEE_EXAMPLE から自動計算） */}
          <p
            style={serif}
            className="mt-5 border-y-2 border-gold-500 bg-cream-50 px-4 py-6 sm:py-7 text-navy-800 text-base sm:text-2xl font-bold text-center leading-relaxed text-balance"
          >
            {rich(t.feeDiff, "inline-block text-gold-600 text-[1.5em] leading-tight mx-1")}
          </p>

          <p style={serif} className="mt-10 text-navy-800 text-xl sm:text-2xl lg:text-[1.75rem] font-bold text-center leading-relaxed text-balance">
            {/* 折り返すときは2つのまとまりの間で改行する（語句の途中で折り返さない） */}
            {t.feePunch.map((part, i) => (
              <span key={part}>
                {i > 0 && lang === "en" && " "}
                <span className="inline-block">{rich(part, "text-gold-600 text-[1.25em]")}</span>
              </span>
            ))}
          </p>
          <ul className="mt-6 space-y-1 text-xs text-gray-500 text-center font-sans leading-relaxed">
            {t.feeNotes.map((note) => (
              <li key={note}>
                {lang === "ja" ? "※" : "* "}
                {note}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── この品質を支える体制（元「選ばれる理由」） ── */}
      <section className={`bg-cream-50 ${sectionPad} border-y border-cream-200`}>
        <div className="max-w-5xl mx-auto">
          <Heading label={t.reasonsLabel} title={t.reasonsTitle} description={t.reasonsDesc} />
          {/* 4項目：PCは2列×2段、スマホは縦1列 */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
            {t.reasons.map((reason, i) => (
              <div key={reason.title} className="bg-white border border-cream-200 overflow-hidden">
                {/* 写真：OWNER_PHOTOS.reasons（項目と同じ順番） */}
                <div className="relative aspect-[3/2] md:aspect-[16/9]">
                  <Image
                    src={OWNER_PHOTOS.reasons[i].src}
                    alt={OWNER_PHOTOS.reasons[i].alt[lang]}
                    fill
                    className="object-cover"
                    sizes="(max-width: 767px) 100vw, (max-width: 1024px) 50vw, 500px"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <p style={serif} className="text-gold-500 text-sm font-bold tracking-widest mb-2">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 style={serif} className="text-navy-800 text-lg font-bold mb-3 leading-snug text-balance">
                    {reason.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed font-sans">
                    {rich(reason.body, "text-navy-800 font-bold")}
                  </p>
                  {i === 1 && (
                    <>
                      <dl className="mt-4 pt-4 border-t border-cream-200 space-y-1.5 text-xs font-sans">
                        {OWNER_AREA_LEADS.map((lead) => (
                          <div key={lead.title.ja} className="flex flex-wrap gap-x-1">
                            <dt className="text-gray-500">
                              {lead.title[lang]}
                              {lang === "ja" ? "：" : ":"}
                            </dt>
                            <dd className="text-navy-800 font-medium">{lead.name[lang]}</dd>
                          </div>
                        ))}
                      </dl>
                      <p className="mt-4">
                        <Link
                          href={t.leadsHref}
                          className="inline-flex items-center gap-1 text-xs font-medium text-navy-600 underline underline-offset-4 hover:text-navy-800 transition-colors font-sans"
                        >
                          {t.leadsLink}
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </Link>
                      </p>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 代表紹介（写真は src/data/owners.ts の OWNER_CEO_PHOTO） ── */}
      <section className={`bg-white ${sectionPad}`}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 relative isolate lg:sticky lg:top-28">
            <div className="relative aspect-[3/2] overflow-hidden">
              <Image
                src={OWNER_CEO_PHOTO.src}
                alt={OWNER_CEO_PHOTO.alt[lang]}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 420px"
              />
            </div>
            <div className="hidden lg:block absolute -bottom-3 -left-3 w-full h-full border border-gold-400 -z-10" />
          </div>
          <div className="lg:col-span-7">
            {/* 見出しは読点の位置で改行する（ほかのセクションの見出しと同じ体裁） */}
            <p className="text-gold-500 text-xs tracking-[0.35em] uppercase font-sans mb-3">{t.ceoLabel}</p>
            <h2 style={serif} className="text-navy-800 text-[length:clamp(1.2rem,6.1vw,1.7rem)] sm:text-3xl lg:text-4xl font-bold tracking-wide leading-snug">
              {t.ceoTitle[0]}
              <br />
              {t.ceoTitle[1]}
            </h2>
            <div className="mt-5 w-12 h-0.5 bg-gold-500" />
            <div className="mt-8 space-y-5 text-sm text-gray-600 leading-loose font-sans">
              {t.ceoBody.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-cream-200">
              <p className="text-gold-600 text-xs font-medium tracking-widest font-sans mb-3">{t.ceoCareerTitle}</p>
              <ul className="space-y-1.5 text-xs text-gray-500 leading-relaxed font-sans">
                {t.ceoCareer.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
            <p style={serif} className="mt-8 text-navy-800 text-sm font-semibold tracking-wide text-right">
              {t.ceoSignature}
            </p>
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section id="pricing" className={`bg-cream-50 ${sectionPad} border-y border-cream-200 scroll-mt-16 lg:scroll-mt-20`}>
        <div className="max-w-5xl mx-auto">
          <Heading label={t.pricingLabel} title={t.pricingTitle} description={t.pricingNote} />
          <dl className="mt-12 border-t border-cream-200">
            {t.pricing.map((row) => (
              <div
                key={row.item}
                className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 py-5 border-b border-cream-200"
              >
                <dt className="sm:w-64 flex-shrink-0 text-sm text-navy-800 font-medium font-sans">
                  {row.item}
                  {row.note && lang === "en" && " "}
                  {row.note && (
                    <span className={`text-xs text-gray-400 font-normal ${lang === "en" ? "ml-1" : "ml-2"}`}>
                      {lang === "ja" ? `（${row.note}）` : `(${row.note})`}
                    </span>
                  )}
                </dt>
                <dd style={serif} className="text-navy-800 text-lg font-semibold">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Slots ── */}
      <section className={`bg-white ${sectionPad}`}>
        <div className="max-w-5xl mx-auto">
          <Heading label={t.slotsLabel} title={t.slotsTitle} description={t.slotsDesc} />
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {OWNER_AREAS.map((area) => {
              const left = OWNER_SLOTS[area];
              return (
                <div key={area} className="bg-white border border-cream-200 overflow-hidden text-center">
                  <div className="bg-navy-700 text-white px-5 py-3">
                    <p className="text-gold-300 text-[10px] tracking-widest uppercase font-sans mb-0.5">AREA</p>
                    <p style={serif} className="text-lg font-semibold">
                      {AREA_LABEL[area][lang]}
                    </p>
                  </div>
                  <div className="px-5 py-7">
                    {left > 0 ? (
                      <p className="flex items-end justify-center gap-1.5 text-navy-800">
                        {t.slotLeft && <span className="text-sm font-sans pb-1.5">{t.slotLeft}</span>}
                        <span style={serif} className="text-gold-500 text-5xl font-semibold leading-none">
                          {left}
                        </span>
                        <span className="text-sm font-sans pb-1.5">{t.slotUnit}</span>
                      </p>
                    ) : (
                      <p style={serif} className="text-gray-400 text-2xl font-semibold py-2">
                        {t.slotFull}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-6 text-sm text-gray-500 font-sans leading-relaxed">
            {lang === "ja" ? "※ " : "* "}
            {t.slotsNote}
          </p>
          <p className="mt-2 text-sm text-gray-500 font-sans leading-relaxed">
            {lang === "ja" ? "※ " : "* "}
            {MIYAKO_REFERRAL.text[lang]}
            {lang === "ja" ? "（" : " ("}
            <MiyakoReferralLink lang={lang} />
            {lang === "ja" ? "）" : ")"}
          </p>
        </div>
      </section>

      {/* ── Flow ── */}
      <section className={`bg-cream-50 ${sectionPad} border-y border-cream-200`}>
        <div className="max-w-5xl mx-auto">
          <Heading label={t.flowLabel} title={t.flowTitle} />
          {/* 写真：OWNER_PHOTOS.flow */}
          <div className="relative mt-12 aspect-[16/9] sm:aspect-[21/9] overflow-hidden">
            <Image
              src={OWNER_PHOTOS.flow.src}
              alt={OWNER_PHOTOS.flow.alt[lang]}
              fill
              className="object-cover"
              sizes="(max-width: 1100px) 100vw, 1024px"
            />
          </div>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {t.flows.map((flow) => (
              <div key={flow.title} className="bg-white border border-cream-200 p-6 sm:p-8">
                <h3 style={serif} className="text-navy-800 text-lg font-semibold mb-6 text-balance">
                  {flow.title}
                </h3>
                <ol className="relative flex flex-col gap-4">
                  <div className="absolute left-[19px] top-2 bottom-2 w-px bg-cream-200" aria-hidden="true" />
                  {flow.steps.map((step, i) => (
                    <li key={step} className="flex items-center gap-4">
                      <span className="flex-shrink-0 w-10 h-10 bg-navy-800 flex items-center justify-center relative z-10">
                        <span style={serif} className="text-gold-400 text-xs font-semibold">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </span>{" "}
                      <span className="text-navy-800 text-sm font-medium font-sans">{step}</span>
                    </li>
                  ))}
                </ol>
                {flow.note && (
                  <p className="mt-6 bg-cream-50 border-l-2 border-gold-500 px-4 py-3 text-sm text-navy-800 font-medium font-sans">
                    {flow.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className={`bg-white ${sectionPad}`}>
        <div className="max-w-5xl mx-auto">
          <Heading label={t.faqLabel} title={t.faqTitle} />
          <dl className="mt-12 space-y-4">
            {t.faqs.map((faq) => (
              <div key={faq.q} className="bg-white border border-cream-200 p-6">
                <dt className="flex items-start gap-3">
                  <span style={serif} className="flex-shrink-0 text-gold-500 text-base font-semibold leading-relaxed">
                    Q
                  </span>{" "}
                  <span style={serif} className="text-navy-800 text-base font-semibold leading-relaxed text-balance">
                    {faq.q}
                  </span>
                </dt>
                <dd className="flex items-start gap-3 mt-3">
                  <span style={serif} className="flex-shrink-0 text-navy-500 text-base font-semibold leading-relaxed">
                    A
                  </span>{" "}
                  <span className="text-gray-600 text-sm leading-relaxed font-sans pt-0.5">
                    {linkNishihara(faq.a, lang)}
                    {"miyakoReferral" in faq && faq.miyakoReferral && (
                      <>
                        {lang === "ja" ? "" : " See "}
                        <MiyakoReferralLink lang={lang} />
                        {lang === "ja" ? "をご覧ください。" : "."}
                      </>
                    )}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Inquiry form ── */}
      <section id="inquiry" className={`bg-white ${sectionPad} border-t border-cream-200 scroll-mt-16 lg:scroll-mt-20`}>
        <div className="max-w-3xl mx-auto">
          <Heading label={t.formLabel} title={t.formTitle} description={t.formDesc} />
          <OwnerInquiryForm lang={lang} />
        </div>
      </section>

      {/* ── Company ── */}
      <section className="bg-cream-50 py-20 lg:py-24 px-5 sm:px-8 lg:px-10 border-t border-cream-200">
        <div className="max-w-5xl mx-auto">
          <Heading label={t.companyLabel} title={t.companyTitle} />
          <dl className="mt-8 border-t border-cream-200">
            {t.company.map((row) => (
              <div
                key={row.term}
                className="flex flex-col sm:flex-row gap-1 sm:gap-6 py-5 border-b border-cream-200"
              >
                <dt className="sm:w-64 flex-shrink-0 text-xs text-gray-500 font-sans tracking-wide sm:pt-0.5">
                  {row.term}
                </dt>
                <dd className="text-sm text-navy-800 font-medium font-sans leading-relaxed">
                  {linkNishihara(row.desc, lang)}
                  {row.sub && (
                    <>
                      <br />
                      <span className="inline-block text-xs text-gray-500 font-normal mt-1">{row.sub}</span>
                    </>
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm text-gray-600 font-sans leading-relaxed">{t.companyNote}</p>
        </div>
      </section>
    </>
  );
}
