import type { Metadata } from "next";
import OwnersPage from "@/components/owners/OwnersPage";
import { OWNER_STATS } from "@/data/owners";

const title = "札幌・旭川・宮古島の民泊運営代行・清掃代行｜COZY STAY北海道";
const description = `札幌・旭川・宮古島で、民泊・旅館業の運営代行を承ります。運営${OWNER_STATS.facilities}施設すべてがAirbnbゲストチョイス、レビュー${OWNER_STATS.reviews}件超・平均${OWNER_STATS.rating}。予約対応から清掃まで現地チームが自社で行います。札幌は民泊の清掃代行のみのご依頼も可能です。`;

export const metadata: Metadata = {
  title,
  description,
  keywords:
    "札幌 民泊 運営代行, 旭川 民泊 運営代行, 宮古島 民泊 運営代行, 札幌 民泊 清掃代行, 民泊 運営代行, 旅館業 運営代行, 住宅宿泊管理業者",
  alternates: {
    canonical: "https://www.cozystayhokkaido.jp/unei-daikou",
    languages: {
      ja: "https://www.cozystayhokkaido.jp/unei-daikou",
      en: "https://www.cozystayhokkaido.jp/en/owners",
    },
  },
  openGraph: {
    title,
    description,
    url: "https://www.cozystayhokkaido.jp/unei-daikou",
    locale: "ja_JP",
    type: "website",
  },
};

export default function UneiDaikouPage() {
  return <OwnersPage lang="ja" />;
}
