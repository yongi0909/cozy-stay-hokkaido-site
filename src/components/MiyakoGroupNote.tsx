/*
 * 宮古島についての注記（会社概要・運営体制で使う）。
 * COZY STAY北海道株式会社は北海道だけで、宮古島に拠点はない。宮古島の宿 The Villa Miyako は、
 * 同じ代表者が率いるグループ会社の西原商事株式会社が運営している（宮古島統括の下里 乃彩は西原商事の担当）。
 */

const NOTE = {
  ja: {
    nishihara: { name: "西原商事株式会社", url: "https://nishiharacorp.com/" },
    villa: { name: "The Villa Miyako", url: "https://the-villa-miyako.jp/ja" },
    newTab: "（新しいタブで開きます）",
  },
  en: {
    nishihara: { name: "Nishihara Corporation", url: "https://nishiharacorp.com/en/" },
    villa: { name: "The Villa Miyako", url: "https://the-villa-miyako.jp/en" },
    newTab: " (opens in a new tab)",
  },
} as const;

function ExtLink({ name, url, newTab }: { name: string; url: string; newTab: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener"
      className="text-navy-700 underline underline-offset-2 decoration-gold-500/60 hover:text-navy-900 hover:decoration-navy-600"
    >
      {name}
      {" "}
      <span aria-hidden="true">↗</span>
      <span className="sr-only">{newTab}</span>
    </a>
  );
}

export default function MiyakoGroupNote({ lang, className = "" }: { lang: "ja" | "en"; className?: string }) {
  const n = NOTE[lang];
  const nishihara = <ExtLink {...n.nishihara} newTab={n.newTab} />;
  const villa = <ExtLink {...n.villa} newTab={n.newTab} />;
  return (
    <p className={`border border-cream-200 bg-cream-50 px-5 py-4 text-sm text-gray-600 leading-relaxed font-sans ${className}`}>
      {lang === "ja" ? (
        <>
          宮古島の宿 {villa} は、同じ代表者が率いるグループ会社の{nishihara}が運営しています（宮古島統括：下里 乃彩）。
        </>
      ) : (
        <>
          {villa}, villas on Miyakojima, is operated by {nishihara}, a group company led by the same representative
          (Miyakojima Area Manager: Noa Shimozato).
        </>
      )}
    </p>
  );
}
