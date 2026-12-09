import { OFFICES } from "@/data/offices";

/** 会社概要の「所在地」: 本社・旭川支店を並べて表示（スマホでは縦に積む） */
export default function OfficeCards({ lang }: { lang: "ja" | "en" }) {
  const en = lang === "en";
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {OFFICES.map((o) => (
        <div key={o.key} className="flex flex-col">
          <div className="bg-navy-800/5 border border-cream-200 p-6 sm:p-7 flex items-start gap-4 flex-1">
            <div className="flex-shrink-0 mt-0.5 text-gold-500">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs tracking-widest text-gold-600 font-sans mb-2">{en ? o.label.en.toUpperCase() : o.label.ja}</p>
              <p className="text-navy-800 font-medium text-base font-sans">{en ? `Postal Code: ${o.postal}` : `〒${o.postal}`}</p>
              <p className="text-gray-700 text-sm mt-1 font-sans leading-relaxed">
                {en ? o.address.en : o.address.ja}
              </p>
              {o.access && <p className="text-gray-500 text-xs mt-3 font-sans">{en ? o.access.en : o.access.ja}</p>}
              <a
                href={o.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-navy-600 text-xs mt-3 font-sans hover:text-navy-800 transition-colors"
              >
                {en ? "Open in Google Maps" : "Google Maps で開く"}
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
          <div className="mt-3 border border-cream-200 overflow-hidden relative w-full" style={{ paddingBottom: "62%" }}>
            <iframe
              src={o.embedUrl}
              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={en ? `Map: ${o.label.en}` : `地図：${o.label.ja}`}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
