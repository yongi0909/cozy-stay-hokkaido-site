/**
 * 本社・支店の所在地（登記どおり）。会社概要・お問い合わせ・フッターはここから表示する。
 * 旭川支店: 2026-11-09 設置・2026-11-11 登記（履歴事項全部証明書で確認）。
 */
export type Office = {
  key: "head" | "asahikawa";
  label: { ja: string; en: string };
  postal: string;
  address: { ja: string; en: string };
  /** 改行して見せる場合の区切り（日本語） */
  addressLinesJa: string[];
  addressLinesEn: string[];
  access?: { ja: string; en: string };
  mapsUrl: string;
  embedUrl: string;
};

const q = (s: string) => encodeURIComponent(s);
const ASAHIKAWA_JA = "北海道旭川市神楽6条7丁目4-2";

export const OFFICES: Office[] = [
  {
    key: "head",
    label: { ja: "本社", en: "Head Office" },
    postal: "064-0809",
    address: {
      ja: "北海道札幌市中央区南9条西4丁目3-15-202",
      en: "3-15-202, Nishi 4-chome, Minami 9-jo, Chuo-ku, Sapporo, Hokkaido 064-0809, Japan",
    },
    addressLinesJa: ["北海道札幌市中央区", "南9条西4丁目3-15-202"],
    addressLinesEn: ["3-15-202, Nishi 4-chome, Minami 9-jo,", "Chuo-ku, Sapporo, Hokkaido 064-0809"],
    access: {
      ja: "地下鉄南北線「中島公園駅」より徒歩約5分",
      en: "Approx. 5-minute walk from Nakajima Koen Station (Subway Namboku Line)",
    },
    mapsUrl: "https://maps.app.goo.gl/w4qhUGrHxzB1dEPV7",
    embedUrl: "https://maps.google.com/maps?q=Cozy+Stay+Sapporo+Central+Nakajima&ll=43.0489081,141.3534913&output=embed&hl=ja&z=17",
  },
  {
    key: "asahikawa",
    label: { ja: "旭川支店", en: "Asahikawa Branch" },
    postal: "070-8006",
    address: {
      ja: ASAHIKAWA_JA,
      en: "4-2, Kagura 6-jo 7-chome, Asahikawa, Hokkaido 070-8006, Japan",
    },
    addressLinesJa: ["北海道旭川市", "神楽6条7丁目4-2"],
    addressLinesEn: ["4-2, Kagura 6-jo 7-chome,", "Asahikawa, Hokkaido 070-8006"],
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${q(ASAHIKAWA_JA)}`,
    embedUrl: `https://maps.google.com/maps?q=${q(ASAHIKAWA_JA)}&output=embed&hl=ja&z=16`,
  },
];
