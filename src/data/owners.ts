/**
 * オーナー様向けページ（/unei-daikou・/en/owners）で使う数字。
 * 数字を変えるときは、このファイルだけ直せば日本語・英語の両ページに反映されます。
 */

import { AIRBNB_STATS, FACILITY_COUNTS } from "@/data/stats";

export type OwnerArea = "sapporo" | "asahikawa" | "miyako";

export const OWNER_AREAS: OwnerArea[] = ["sapporo", "asahikawa", "miyako"];

/**
 * 運営代行の受付枠（各エリアの「残り○枠」）。
 * 契約が決まったら、ここの数字を減らしてください。0 にすると「満枠」と表示されます。
 */
export const OWNER_SLOTS: Record<OwnerArea, number> = {
  sapporo: 5,
  asahikawa: 5,
  miyako: 5,
};

/** 第1期の募集数（各エリア）。冒頭の「第1期募集：各エリア○施設」に使います。 */
export const FIRST_ROUND_PER_AREA = 5;

/** 実績。施設数・レビュー件数・評価は src/data/stats.ts（サイト共通）から読む。 */
export const OWNER_STATS = {
  facilities: FACILITY_COUNTS.group,
  ownFacilities: FACILITY_COUNTS.own,
  entrustedFacilities: FACILITY_COUNTS.entrusted,
  reviews: AIRBNB_STATS.reviews,
  rating: AIRBNB_STATS.rating,
  asOf: { ja: "2026年12月", en: "December 2026" },
};

/** 料金の目安（すべて税別）。 */
export const OWNER_PRICING = {
  managementRatePercent: 20,
  cleaningFromYen: 6000,
  switchInitialYen: 0,
  launchInitialYen: 500000,
  cleaningOnlyFromYen: 6500,
};

/** 住宅宿泊管理業者の登録情報。 */
export const KANRI_REGISTRATION = {
  number: "F03046",
  dateJa: "令和5年12月12日",
  dateEn: "December 12, 2023",
};

export const OWNERS_PATH = { ja: "/unei-daikou", en: "/en/owners" } as const;
