"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { OFFICES } from "@/data/offices";
import { GroupFooterLinks } from "@/components/GroupLinks";

const jpNavItems = [
  { href: "/", label: "ホーム" },
  { href: "/gaisha-gaiyo", label: "会社概要" },
  { href: "/jigyou-naiyo", label: "事業内容" },
  { href: "/shukuhaku-shisetsu", label: "宿泊施設一覧" },
  { href: "/unei-taisei", label: "運営体制" },
  { href: "/unei-daikou", label: "オーナー様へ" },
  { href: "/otoiawase", label: "お問い合わせ" },
];

const enNavItems = [
  { href: "/en", label: "Home" },
  { href: "/en/company", label: "Company" },
  { href: "/en/business", label: "Business" },
  { href: "/en/properties", label: "Properties" },
  { href: "/en/operations", label: "Operations" },
  { href: "/en/owners", label: "For Owners" },
  { href: "/en/contact", label: "Contact" },
];

export default function Footer() {
  const pathname = usePathname();
  const isEnglish = pathname === "/en" || pathname.startsWith("/en/");
  const navItems = isEnglish ? enNavItems : jpNavItems;

  return (
    <footer className="bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Brand */}
          <div className="max-w-xs">
            <Link href={isEnglish ? "/en" : "/"} className="inline-flex items-center gap-3 mb-5 group">
              <div className="relative w-12 h-12 flex-shrink-0">
                <Image
                  src="/images/company-logo1.jpg"
                  alt="COZY STAY北海道株式会社 ロゴ"
                  fill
                  className="object-contain"
                  unoptimized
                />
              </div>
              <span
                style={{
                  fontFamily: "var(--font-serif)",
                  letterSpacing: "0.06em",
                  fontFeatureSettings: "'palt'",
                }}
                className="text-white text-lg font-semibold leading-snug"
              >
                {/* 日本語：1行に収まらないときは「COZY STAY」の後ろで改行する（社名の途中で折り返さない） */}
                {isEnglish ? (
                  "COZY STAY HOKKAIDO"
                ) : (
                  <>
                    COZY STAY<span className="inline-block">北海道株式会社</span>
                  </>
                )}
              </span>
            </Link>
            <p className="text-sm text-white/60 leading-relaxed">
              {isEnglish ? (
                <>Providing quality accommodation experiences<br />in Hokkaido, Japan.</>
              ) : (
                <>旅人が「また来たい」と思える宿泊空間を<br />北海道で運営・提供しています。</>
              )}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs tracking-widest text-gold-400 uppercase mb-4">Navigation</p>
            <nav className="flex flex-col gap-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-white/70 hover:text-white transition-colors duration-200"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Company Info */}
          <div>
            <p className="text-xs tracking-widest text-gold-400 uppercase mb-4">Company Info</p>
            <dl className="flex flex-col gap-2.5 text-sm text-white/70">
              {OFFICES.map((o) => (
                <div key={o.key}>
                  <dt className="text-white/40 text-xs mb-0.5">{isEnglish ? o.label.en : o.label.ja}</dt>
                  <dd>
                    {isEnglish ? (
                      <>{o.addressLinesEn[0]}<br />{o.addressLinesEn[1]}</>
                    ) : (
                      <>〒{o.postal}<br />{o.address.ja}</>
                    )}
                  </dd>
                </div>
              ))}
              <div>
                <dt className="text-white/40 text-xs mb-0.5">{isEnglish ? "CEO" : "代表"}</dt>
                <dd>{isEnglish ? "Yongi Nishihara" : "西原 龍起"}</dd>
              </div>
              <div>
                <dt className="text-white/40 text-xs mb-0.5">{isEnglish ? "Contact" : "お問い合わせ"}</dt>
                <dd>
                  <a href="tel:011-555-3951" className="hover:text-white transition-colors">011-555-3951</a>
                  <br />
                  <a href="mailto:guest@cozystayhokkaido.jp" className="hover:text-white transition-colors break-all">
                    guest@cozystayhokkaido.jp
                  </a>
                </dd>
              </div>
            </dl>

            <a
              href="https://booking.cozystayhokkaido.jp/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 px-4 py-2.5 text-xs font-medium tracking-wider text-gold-400 border border-gold-500/50 hover:bg-gold-500/10 transition-colors duration-200"
            >
              {isEnglish ? "Booking Website" : "宿泊予約サイトへ"}
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>

        {/* グループの会社とサイト（このサイト自身は外す） */}
        <GroupFooterLinks lang={isEnglish ? "en" : "ja"} />

        {/* Copyright */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/30">
          <p>© {new Date().getFullYear()} {isEnglish ? "COZY STAY HOKKAIDO Co., Ltd." : "COZY STAY北海道株式会社."} All rights reserved.</p>
          <p>Sapporo / Asahikawa, Hokkaido, Japan</p>
        </div>
      </div>
    </footer>
  );
}
