/**
 * サイト全体で使う実績の数字。数字が変わったら、まずこのファイルを直してください。
 * （文章の中に直接書かれている数字は、各ページ側も合わせて直す必要があります。
 *   「29施設」「23施設」「6施設」「2,100」で検索すると見つかります。）
 *
 * お預かり施設の所在地はサイトに載せない方針です。
 */
export const FACILITY_COUNTS = {
  /** グループ全体 */
  group: 35,
  /** うち自社 */
  own: 33,
  /** うちお預かり */
  entrusted: 2,
  /** 北海道（札幌＋旭川・東川エリア） */
  hokkaido: 29,
  sapporo: 23,
  asahikawaHigashikawa: 6,
};

/** Airbnb のレビュー件数（「○件超」の○）と平均評価。 */
export const AIRBNB_STATS = {
  reviews: "2,100",
  rating: "4.97",
};

/**
 * Airbnb が公表している「ゲストチョイス全体の平均評価」。当社の数字ではない。
 * Airbnb の公表値が変わったら、ここを直す。
 */
export const AIRBNB_GUEST_FAVORITE_AVERAGE = "4.92";
