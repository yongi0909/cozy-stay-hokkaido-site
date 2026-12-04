import type { Property } from "@/data/properties";

interface PropertyCardProps {
  property: Property;
  buttonLabel?: string;
  areaLabelOverride?: string;
  placeholderLabel?: string;
}

export default function PropertyCard({ property, buttonLabel = "予約・詳細を見る", areaLabelOverride, placeholderLabel = "写真準備中" }: PropertyCardProps) {
  return (
    <div className="bg-white border border-cream-200 hover:border-navy-300 hover:shadow-md transition-all duration-200 group">
      {/* 写真枠（写真つきカードと同じ高さ）。public/images/rooms/<id>/ に画像を置くと写真に切り替わる */}
      <div className="h-52 bg-cream-100 border-b border-cream-200 flex flex-col items-center justify-center gap-2 text-navy-500/60">
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <span className="text-xs font-sans tracking-wider">{placeholderLabel}</span>
      </div>

      {/* Content */}
      <div className="p-5">
        <span className="inline-block px-2 py-0.5 text-xs font-medium text-navy-700 bg-navy-50 border border-navy-100 mb-3 font-sans">
          {areaLabelOverride ?? property.areaLabel}
        </span>
        <h3
          style={{ fontFamily: "var(--font-serif)" }}
          className="text-navy-800 text-sm font-semibold leading-snug mb-3 group-hover:text-navy-600 transition-colors"
        >
          {property.name}
        </h3>
        <p className="text-gray-500 text-xs leading-relaxed mb-5 font-sans line-clamp-2">
          {property.description}
        </p>
        <a
          href={property.detailUrl ?? property.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-navy-700 border border-navy-600 px-4 py-2 hover:bg-navy-800 hover:text-white hover:border-navy-800 transition-all duration-200 font-sans"
        >
          {buttonLabel}
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>
    </div>
  );
}
