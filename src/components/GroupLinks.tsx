import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";
import {
  GROUP_ITEMS,
  GROUP_TEXT,
  groupDomain,
  type GroupItem,
  type GroupLang,
  type GroupLogoShape,
} from "@/data/group";

/*
 * 会社概要（/gaisha-gaiyo・/en/company）の「グループの会社とサイト」。ロゴを大きく見せるカード。
 * 形の違うロゴが同じくらいの大きさに見えるよう、横長は幅で、正方形・縦長は高さでそろえる。
 */
const cardLogoClass: Record<GroupLogoShape, string> = {
  wide: "w-[76%] max-w-[340px] h-auto",
  square: "w-auto h-[112px] lg:h-[136px]",
  // 縦長（The Villa Miyako）は線が細く小さく見えるので、ロゴの枠の高さいっぱいに近く表示する
  tall: "w-auto h-[162px] lg:h-[182px]",
};

function GroupCard({ item, lang }: { item: GroupItem; lang: GroupLang }) {
  const t = GROUP_TEXT[lang];
  const name = item.name[lang];
  const body = (
    <>
      <div className="h-[170px] lg:h-[190px] bg-white flex items-center justify-center px-6 border-b border-cream-200">
        {/* 文字の社名がすぐ下にあるので、ロゴは読み上げない（alt=""） */}
        <Image
          src={item.logo.src}
          alt=""
          width={item.logo.width}
          height={item.logo.height}
          unoptimized
          className={cardLogoClass[item.logo.shape]}
        />
      </div>
      <div className="flex-1 flex flex-col px-6 py-5">
        <p className="text-navy-800 text-base font-semibold font-sans leading-snug">
          {name}
          {item.country && (
            <span className="ml-2 inline-block align-middle text-[11px] font-normal tracking-wide text-gray-500 border border-cream-200 px-1.5 py-px">
              {item.country[lang]}
            </span>
          )}
        </p>
        <p className="mt-2 text-gray-600 text-sm leading-relaxed font-sans">{item.desc[lang]}</p>
        <p className="mt-auto pt-4 text-xs font-sans">
          {item.self || item.comingSoon ? (
            <span className="inline-block text-gold-600 border border-gold-500/50 px-2 py-0.5 tracking-wide">
              {item.self ? t.thisSite : t.comingSoon}
            </span>
          ) : (
            <span className="text-navy-600 group-hover:text-navy-800 break-all">
              {groupDomain(item.url[lang])}{"\u00a0"}
              <span aria-hidden="true">↗</span>
              <span className="sr-only">{t.newTab}</span>
            </span>
          )}
        </p>
      </div>
    </>
  );

  const boxClass = "h-full flex flex-col bg-white border border-cream-200";

  if (item.self || item.comingSoon) {
    return <div className={boxClass}>{body}</div>;
  }
  return (
    <a
      href={item.url[lang]}
      target="_blank"
      rel="noopener"
      className={`group ${boxClass} transition-shadow duration-200 hover:shadow-md hover:border-gold-500/50`}
    >
      {body}
    </a>
  );
}

export default function GroupLinks({ lang }: { lang: GroupLang }) {
  const t = GROUP_TEXT[lang];
  const groups = [
    { label: t.companies, items: GROUP_ITEMS.filter((i) => i.kind === "company") },
    { label: t.sites, items: GROUP_ITEMS.filter((i) => i.kind === "site") },
  ];

  return (
    <section className="bg-cream-50 py-20 px-5 sm:px-8 lg:px-10 border-t border-cream-200">
      <div className="max-w-5xl mx-auto">
        <SectionTitle label="GROUP" title={t.title} description={t.lead} />
        {groups.map((g) => (
          <div key={g.label} className="mt-10">
            <h3 className="text-navy-800 text-sm font-medium tracking-wide font-sans mb-4">{g.label}</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {g.items.map((item) => (
                <li key={item.key}>
                  <GroupCard item={item} lang={lang} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/*
 * 全ページのフッターの「グループの会社とサイト」。白い札に小さなロゴ。このサイト自身は外す（5つ）。
 * 暗いフッターでもロゴの元の色が見えるよう、札の地は白。
 */
const badgeLogoClass: Record<GroupLogoShape, string> = {
  wide: "w-auto h-auto max-w-[min(150px,100%)] max-h-7",
  square: "w-auto h-11",
  // 縦長（The Villa Miyako）は札いっぱいに近く（札 72px・ロゴ 64px）
  tall: "w-auto h-16",
};

export function GroupFooterLinks({ lang }: { lang: GroupLang }) {
  const t = GROUP_TEXT[lang];
  const items = GROUP_ITEMS.filter((i) => !i.self);

  return (
    <div className="mt-14 pt-10 border-t border-white/10">
      <p className="text-xs tracking-widest text-gold-400 mb-5">{t.title}</p>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-5 sm:flex sm:flex-wrap sm:gap-x-4">
        {items.map((item) => {
          const badge = (
            <span className="h-[72px] bg-white rounded-md flex items-center justify-center px-3 transition-opacity duration-200 group-hover:opacity-90">
              <Image
                src={item.logo.src}
                alt=""
                width={item.logo.width}
                height={item.logo.height}
                unoptimized
                className={badgeLogoClass[item.logo.shape]}
              />
            </span>
          );
          return (
            <li key={item.key} className="min-w-0 sm:w-[184px]">
              {item.comingSoon ? (
                <div className="flex flex-col gap-2">
                  {badge}
                  <span className="text-xs leading-snug text-white/60">
                    {item.name[lang]}{" "}
                    <span className="inline-block border border-white/30 text-white/70 text-[10px] tracking-wide px-1.5 py-px">
                      {t.comingSoon}
                    </span>
                  </span>
                </div>
              ) : (
                <a href={item.url[lang]} target="_blank" rel="noopener" className="group flex flex-col gap-2">
                  {badge}
                  <span className="text-xs leading-snug text-white/60 group-hover:text-white transition-colors">
                    {item.name[lang]}{"\u00a0"}<span aria-hidden="true">↗</span>
                    <span className="sr-only">{t.newTab}</span>
                  </span>
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
