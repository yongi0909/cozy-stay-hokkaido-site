import fs from "node:fs";
import path from "node:path";
import type { Property } from "@/data/properties";

/**
 * 写真の指定がない施設について、public/images/rooms/<施設のid>/ に置かれた画像を自動で拾う。
 * 画像ファイルをそのフォルダに置いて公開し直すだけで、カードの写真枠が写真（複数ならスライド）に変わる。
 * ファイル名の順（01, 02, …）に並ぶ。サーバー側（ビルド時）だけで動くので、ページ本体からのみ呼ぶこと。
 */
const IMAGE_FILE = /\.(jpe?g|png|webp|avif)$/i;

export function withPhotos(list: Property[]): Property[] {
  return list.map((property) => {
    if (property.photos?.length) return property;
    let files: string[] = [];
    try {
      files = fs
        .readdirSync(path.join(process.cwd(), "public", "images", "rooms", property.id))
        .filter((file) => IMAGE_FILE.test(file))
        .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
    } catch {
      // フォルダがなければ写真なしのまま（写真準備中の枠を表示）
    }
    return files.length
      ? { ...property, photos: files.map((file) => `/images/rooms/${property.id}/${file}`) }
      : property;
  });
}
