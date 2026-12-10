import type { Metadata } from "next";
import { Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ORGANIZATION_JSON_LD } from "@/data/group";

const notoSansJP = Noto_Sans_JP({
  weight: ["300", "400", "500", "700"],
  variable: "--font-sans-jp",
  display: "swap",
  preload: false,
});

// 見出し用の明朝体（日本語のページだけで使う。globals.css を参照）。
// 太さは、見出しで実際に使っている 400（細め）と 600（太め）だけを読み込む。
// font-bold を指定した見出しも 600 で表示される（700 は読み込まない）。
const notoSerifJP = Noto_Serif_JP({
  weight: ["400", "600"],
  variable: "--font-serif-jp",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "COZY STAY北海道株式会社 | 北海道の宿泊施設運営",
  description:
    "北海道（札幌・旭川）における宿泊施設の運営・管理を手がける企業。旅館業・民泊の運営、予約管理、ゲスト対応、清掃管理を一括で提供しています。",
  keywords: "北海道, 宿泊施設, 民泊, 旅館, 札幌, 旭川, COZY STAY",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${notoSansJP.variable} ${notoSerifJP.variable} antialiased`}
      >
        {/* 会社の構造化データ（JSON-LD）。この layout は日本語・英語の全ページに効くので、ここに1つだけ置く。中身は src/data/group.ts */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_JSON_LD).replace(/</g, "\\u003c"),
          }}
        />
        <Header />
        <main className="pt-16 lg:pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
