import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";
import OwnerInquiryForm from "@/components/owners/OwnerInquiryForm";
import {
  FIRST_ROUND_PER_AREA,
  KANRI_REGISTRATION,
  OWNER_AREA_LEADS,
  OWNER_AREAS,
  OWNER_CEO_PHOTO,
  OWNER_PHOTOS,
  OWNER_PRICING,
  OWNER_SHOWCASE,
  OWNER_SHOWCASE_AS_OF,
  OWNER_SLOTS,
  OWNER_STATS,
} from "@/data/owners";
import { AREA_LABEL, type InquiryLang } from "@/lib/ownerInquiry";

const yen = (amount: number) => amount.toLocaleString("en-US");
const { facilities, ownFacilities, entrustedFacilities, reviews, rating, asOf } = OWNER_STATS;
const price = OWNER_PRICING;

/* 文言は日本語・英語をここで並べて管理する。数字は src/data/owners.ts から読む。 */
const copy = {
  ja: {
    heroLabel: "FOR OWNERS",
    heroService: "民泊・旅館業の運営代行・清掃代行｜札幌・旭川・宮古島",
    heroCatch: [
      `運営${facilities}施設すべてがAirbnbゲストチョイス。`,
      "その運営を、札幌・旭川・宮古島でお預かりします。",
    ],
    heroBadge: `第1期募集：各エリア${FIRST_ROUND_PER_AREA}施設`,
    heroCta: "無料で相談する",
    heroSub: "料金の目安を見る",
    heroStats: [`Airbnb 平均評価 ${rating}`, `レビュー ${reviews}件超`, `全${facilities}施設がゲストチョイス`],

    statsLabel: "TRACK RECORD",
    statsTitle: "運営実績",
    stats: [
      {
        value: String(facilities),
        unit: "施設",
        label: "運営施設数",
        note: `自社${ownFacilities}・お預かり${entrustedFacilities}`,
      },
      { value: reviews, unit: "件超", label: "Airbnbレビュー件数", note: "実績累計" },
      { value: rating, unit: "/ 5.00", label: "Airbnb平均評価", note: "ゲスト総合評価" },
    ],
    statsGuest: `運営する全${facilities}施設が、Airbnbの「ゲストチョイス」に選ばれています。`,
    statsAsOf: `${asOf.ja}時点`,

    showcaseLabel: "OUR PROPERTIES",
    showcaseTitle: "運営している宿の一例",
    showcaseSize: (sqm: number, capacity: number) => `${sqm}㎡・定員${capacity}名`,
    showcaseRating: (rating: string, reviews: number) => `評価 ${rating}・レビュー${reviews}件`,
    showcaseFavorite: "Airbnb ゲストチョイス",
    showcaseAward: "Booking.com Traveller Review Awards 3年連続受賞",
    showcaseLink: "Airbnbで見る",
    showcasePhotoAlt: (name: string, what: string) => `${name} の${what}`,
    showcaseNote: `評価・レビュー件数は${OWNER_SHOWCASE_AS_OF.ja}時点`,

    leadsLink: "運営体制を見る",
    leadsHref: "/unei-taisei",

    ceoLabel: "代表紹介",
    ceoTitle: ["旅する家族が、", "あなたの宿をお預かりします。"],
    ceoBody: [
      "はじめまして、代表の西原です。",
      "上智大学経済学部を卒業後、三井物産に入社。働くうちに「もっと世界を見たい」という思いが大きくなり、2019年に独立しました。",
      "それからは家族と一緒に、国内外を転々としながら暮らしてきました。シンガポール、スリランカ、クアラルンプール、チェンマイ、バリ、ロンボク、ハワイ、カリフォルニア、そして宮古島と北海道。子ども連れで暮らすように旅をするなかで、宿のありがたさも、困るところも、身にしみて知りました。",
      "清潔さ、わかりやすい案内、困ったときの返事の速さ。旅人として「こうだったらうれしい」と感じたことを、ひとつずつ自分たちの宿に生かしています。",
      `2022年に始めた宿は、いま${facilities}施設になり、すべてがAirbnbのゲストチョイスに選ばれています。`,
      "運営を支えているのは、各エリアの現地チームです。札幌・旭川・宮古島のそれぞれに拠点と管理体制があり、清掃からゲスト対応、急なトラブルまで、現地のスタッフがきめ細かく対応しています。",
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

    reasonsLabel: "WHY US",
    reasonsTitle: "選ばれる理由",
    reasons: [
      {
        title: "旅行者の感覚を、運営に",
        body: "代表自身が、家族で国内外を旅しながら暮らしてきた旅行者です。その目線を運営に生かしています。",
      },
      {
        title: "各エリアに現地チーム",
        body: "札幌・旭川・宮古島のそれぞれに拠点と管理チームがあります。予約対応から清掃まで自社で行い、現地できめ細かくサポートします。",
      },
      {
        title: "時差を生かして、24時間ゲスト対応",
        body: "ゲスト対応の拠点を、北海道とアメリカ（カリフォルニア）に置いています。日本の深夜はアメリカの日中にあたるため、夜中の問い合わせやトラブルにも、起きているスタッフがその場で対応します。",
      },
      {
        title: "外国人オーナー様には英語で対応",
        body: "外国人オーナー様とのやり取りは、メール・チャットで英語対応いたします。",
      },
    ],

    pricingLabel: "PRICING",
    pricingTitle: "料金の目安",
    pricingNote: "表示はすべて税別です。詳細は、お問い合わせ後に料金表をお送りします。",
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
    heroService: "Vacation Rental Management & Cleaning | Sapporo, Asahikawa, Miyakojima",
    heroCatch: [
      `All ${facilities} properties we operate are Airbnb Guest Favorites. `,
      "We bring the same management to your property in Sapporo, Asahikawa and Miyakojima.",
    ],
    heroBadge: `First intake: ${FIRST_ROUND_PER_AREA} properties per area`,
    heroCta: "Request a free consultation",
    heroSub: "See pricing",
    heroStats: [`Airbnb average rating ${rating}`, `${reviews}+ reviews`, `All ${facilities} properties are Guest Favorites`],

    statsLabel: "TRACK RECORD",
    statsTitle: "Track Record",
    stats: [
      {
        value: String(facilities),
        unit: " properties",
        label: "Properties Operated",
        note: `${ownFacilities} owned · ${entrustedFacilities} managed for owners`,
      },
      { value: reviews, unit: "+", label: "Airbnb Reviews", note: "Cumulative total" },
      { value: rating, unit: " / 5.00", label: "Average Airbnb Rating", note: "Overall guest score" },
    ],
    statsGuest: `All ${facilities} properties we operate hold Airbnb's Guest Favorite badge.`,
    statsAsOf: `As of ${asOf.en}`,

    showcaseLabel: "OUR PROPERTIES",
    showcaseTitle: "A Few of the Properties We Operate",
    showcaseSize: (sqm: number, capacity: number) => `${sqm} m² · Sleeps ${capacity}`,
    showcaseRating: (rating: string, reviews: number) => `${rating} · ${reviews} reviews`,
    showcaseFavorite: "Airbnb Guest Favorite",
    showcaseAward: "Booking.com Traveller Review Awards winner, 3 years running",
    showcaseLink: "View on Airbnb",
    showcasePhotoAlt: (name: string, what: string) => `${name}: ${what.toLowerCase()}`,
    showcaseNote: `Ratings and review counts as of ${OWNER_SHOWCASE_AS_OF.en}.`,

    leadsLink: "See our operations team",
    leadsHref: "/en/operations",

    ceoLabel: "MEET OUR CEO",
    ceoTitle: ["A family of travelers, ", "looking after your property."],
    ceoBody: [
      "Hello, I'm Yongi Nishihara, the CEO.",
      "After graduating from Sophia University's Faculty of Economics, I joined Mitsui & Co., Ltd. The longer I worked, the more I wanted to see the world, and in 2019 I set out on my own.",
      "Since then, my family and I have lived on the move, in Japan and abroad: Singapore, Sri Lanka, Kuala Lumpur, Chiang Mai, Bali, Lombok, Hawaii, California, and then Miyakojima and Hokkaido. Traveling with our children in a way that felt more like living in each place than visiting it, we learned firsthand how much a good place to stay matters, and where one can fall short.",
      "Cleanliness, clear instructions, a quick reply when something goes wrong. One by one, we have built the things we wished for as travelers into our own properties.",
      `We opened our first property in 2022. Today we operate ${facilities}, and every one of them is an Airbnb Guest Favorite.`,
      "The local teams in each area are what make this work. Sapporo, Asahikawa and Miyakojima each have their own base and management structure, and local staff take care of everything from cleaning and guest communication to unexpected problems.",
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

    reasonsLabel: "WHY US",
    reasonsTitle: "Why Owners Choose Us",
    reasons: [
      {
        title: "Run from a traveler's point of view",
        body: "Our CEO is a traveler too, having lived on the move with family across Japan and abroad. That point of view shapes how we run every property.",
      },
      {
        title: "A local team in every area",
        body: "Sapporo, Asahikawa and Miyakojima each have their own base and management team. We handle everything in-house, from guest messaging to cleaning, with close support on the ground.",
      },
      {
        title: "Guest support around the clock, across two time zones",
        body: "Our guest support runs from two bases, Hokkaido and California. The middle of the night in Japan is daytime in California, so late-night messages and problems are handled on the spot by staff who are awake.",
      },
      {
        title: "English support for overseas owners",
        body: "We communicate with international owners in English by email and chat.",
      },
    ],

    pricingLabel: "PRICING",
    pricingTitle: "Pricing Guide",
    pricingNote: "All prices exclude tax. We will send the full price list after you contact us.",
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

export default function OwnersPage({ lang }: { lang: InquiryLang }) {
  const t = copy[lang];

  return (
    <>
      {/* ── Hero：上に文章とボタン、下に写真5枚（OWNER_PHOTOS.hero。1枚目が大きい写真） ── */}
      <div className="bg-navy-900">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-12 sm:pt-16 lg:pt-20 pb-9 lg:pb-12">
          <p className="text-gold-400 text-xs tracking-[0.35em] uppercase font-sans mb-3">
            {t.heroLabel}
          </p>
          <h1 className="text-white/90 text-sm sm:text-base font-medium font-sans tracking-wide leading-relaxed">
            {t.heroService}
          </h1>
          <p
            style={serif}
            className="mt-5 text-white text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-wide leading-snug sm:leading-snug lg:leading-snug text-balance"
          >
            {/* 1文ごとに改行し、折り返すときは行の長さをそろえる（1文字だけ次の行に落ちるのを防ぐ） */}
            <span className="sm:block sm:text-balance">{t.heroCatch[0]}</span>
            <span className="sm:block sm:text-balance">{t.heroCatch[1]}</span>
          </p>
          <div className="mt-6 w-12 h-px bg-gold-400" />
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-5">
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

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pb-12 lg:pb-16">
          <div className="relative">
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
            {/*
              実績の帯（数字は src/data/stats.ts）。
              1280px以上：1行で収まるので、写真の左下に重ねる（半透明の背景つき）。
              それより狭い幅：写真には重ねず、写真のすぐ下に出す。640px以上は横並び、スマホは縦に3行。
            */}
            <div className="mt-4 text-white xl:mt-0 xl:pointer-events-none xl:absolute xl:left-4 xl:bottom-4 xl:bg-navy-900/80 xl:backdrop-blur-sm xl:rounded-md xl:px-4 xl:py-2.5">
              <ul className="flex flex-col gap-y-1 sm:flex-row sm:items-center text-[13px] sm:text-xs font-medium font-sans tracking-wide leading-relaxed">
                {t.heroStats.map((item, i) => (
                  <li key={item} className="flex items-center">
                    <span aria-hidden="true" className="sm:hidden mr-2 w-1 h-1 rounded-full bg-gold-400 flex-shrink-0" />
                    {i > 0 && (
                      <span aria-hidden="true" className="hidden sm:inline mx-2.5 text-white/50">
                        {lang === "ja" ? "／" : "/"}
                      </span>
                    )}
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* ── Track record ── */}
      <section className="bg-navy-800 py-14 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <p className="text-gold-400 text-xs tracking-[0.4em] uppercase font-sans text-center mb-3">
            {t.statsLabel}
          </p>
          <h2 style={serif} className="text-white text-2xl lg:text-3xl font-semibold tracking-wide text-center mb-8">
            {t.statsTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {t.stats.map((stat) => (
              <div key={stat.label} className="py-8 sm:py-6 px-6 text-center">
                <div className="flex items-end justify-center gap-1">
                  <span style={serif} className="text-white text-4xl lg:text-5xl font-semibold tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-white/70 text-lg font-sans pb-1">{stat.unit}</span>
                </div>
                <p className="text-gold-400 text-sm font-medium mt-2 mb-1 font-sans tracking-wide">
                  {stat.label}
                </p>
                <p className="text-white/50 text-xs font-sans">{stat.note}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 border border-gold-500/50 px-5 py-5 text-center">
            <p style={serif} className="text-white text-base sm:text-lg font-semibold leading-relaxed">
              {t.statsGuest}
            </p>
            <p className="text-white/50 text-xs font-sans mt-2">{t.statsAsOf}</p>
          </div>
        </div>
      </section>

      {/* ── 運営している宿の一例（内容は src/data/owners.ts の OWNER_SHOWCASE） ── */}
      <section className="bg-white py-20 px-5 sm:px-8 lg:px-10">
        <div className="max-w-5xl mx-auto">
          <SectionTitle label={t.showcaseLabel} title={t.showcaseTitle} />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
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
                      {AREA_LABEL[item.area][lang]}
                    </span>
                  </p>
                  <h3 style={serif} className="mt-3 text-navy-800 text-base font-semibold leading-snug">
                    {item.name}
                  </h3>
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

      {/* ── Reasons ── */}
      <section className="bg-cream-50 py-20 px-5 sm:px-8 lg:px-10 border-y border-cream-200">
        <div className="max-w-5xl mx-auto">
          <SectionTitle label={t.reasonsLabel} title={t.reasonsTitle} />
          {/* 4項目：PCは2列×2段、スマホは縦1列 */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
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
                <div className="p-6">
                  <p style={serif} className="text-gold-500 text-xs font-semibold tracking-widest mb-2">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 style={serif} className="text-navy-800 text-base font-semibold mb-3 leading-snug">
                    {reason.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed font-sans">{reason.body}</p>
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
      <section className="bg-white py-20 px-5 sm:px-8 lg:px-10">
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
            {/* 見出しは読点の位置で改行する（SectionTitle と同じ体裁） */}
            <p className="text-gold-500 text-xs tracking-[0.35em] uppercase font-sans mb-2">{t.ceoLabel}</p>
            <h2 style={serif} className="text-navy-800 text-2xl lg:text-3xl font-semibold tracking-wide leading-snug lg:leading-snug">
              {t.ceoTitle[0]}
              <br />
              {t.ceoTitle[1]}
            </h2>
            <div className="mt-4 w-10 h-px bg-gold-500" />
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
      <section id="pricing" className="bg-cream-50 py-20 px-5 sm:px-8 lg:px-10 border-y border-cream-200 scroll-mt-16 lg:scroll-mt-20">
        <div className="max-w-5xl mx-auto">
          <SectionTitle label={t.pricingLabel} title={t.pricingTitle} description={t.pricingNote} />
          <dl className="mt-10 border-t border-cream-200">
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
      <section className="bg-white py-20 px-5 sm:px-8 lg:px-10">
        <div className="max-w-5xl mx-auto">
          <SectionTitle label={t.slotsLabel} title={t.slotsTitle} description={t.slotsDesc} />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5">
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
        </div>
      </section>

      {/* ── Flow ── */}
      <section className="bg-cream-50 py-20 px-5 sm:px-8 lg:px-10 border-y border-cream-200">
        <div className="max-w-5xl mx-auto">
          <SectionTitle label={t.flowLabel} title={t.flowTitle} />
          {/* 写真：OWNER_PHOTOS.flow */}
          <div className="relative mt-10 aspect-[16/9] sm:aspect-[21/9] overflow-hidden">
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
                <h3 style={serif} className="text-navy-800 text-lg font-semibold mb-6">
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
      <section className="bg-white py-20 px-5 sm:px-8 lg:px-10">
        <div className="max-w-5xl mx-auto">
          <SectionTitle label={t.faqLabel} title={t.faqTitle} />
          <dl className="mt-10 space-y-4">
            {t.faqs.map((faq) => (
              <div key={faq.q} className="bg-white border border-cream-200 p-6">
                <dt className="flex items-start gap-3">
                  <span style={serif} className="flex-shrink-0 text-gold-500 text-base font-semibold leading-relaxed">
                    Q
                  </span>{" "}
                  <span style={serif} className="text-navy-800 text-base font-semibold leading-relaxed">
                    {faq.q}
                  </span>
                </dt>
                <dd className="flex items-start gap-3 mt-3">
                  <span style={serif} className="flex-shrink-0 text-navy-500 text-base font-semibold leading-relaxed">
                    A
                  </span>{" "}
                  <span className="text-gray-600 text-sm leading-relaxed font-sans pt-0.5">{faq.a}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Inquiry form ── */}
      <section id="inquiry" className="bg-white py-20 px-5 sm:px-8 lg:px-10 border-t border-cream-200 scroll-mt-16 lg:scroll-mt-20">
        <div className="max-w-3xl mx-auto">
          <SectionTitle label={t.formLabel} title={t.formTitle} description={t.formDesc} />
          <OwnerInquiryForm lang={lang} />
        </div>
      </section>

      {/* ── Company ── */}
      <section className="bg-cream-50 py-16 px-5 sm:px-8 lg:px-10 border-t border-cream-200">
        <div className="max-w-5xl mx-auto">
          <SectionTitle label={t.companyLabel} title={t.companyTitle} />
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
                  {row.desc}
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
