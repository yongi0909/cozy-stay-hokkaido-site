import type { Property } from "@/data/properties";
import roomPhotos from "@/data/roomPhotos.generated.json";

/**
 * 写真の指定がない施設について、public/images/rooms/<施設のid>/ に置かれた画像を使う。
 * 画像ファイルをそのフォルダに置いて公開し直すだけで、カードの写真枠が写真（複数ならスライド）に変わる。
 * ファイル名の順（01, 02, …）に並ぶ。
 *
 * フォルダの中身は scripts/list-room-photos.mjs がビルド前に調べて
 * src/data/roomPhotos.generated.json に書き出す。ここではその一覧を読むだけにしている
 * （ページからフォルダを直接読むと、写真フォルダ全体が配信用データに同梱されて公開に失敗する）。
 */
const listed: Record<string, string[] | undefined> = roomPhotos;

export function withPhotos(list: Property[]): Property[] {
  return list.map((property) => {
    if (property.photos?.length) return property;
    const photos = listed[property.id];
    return photos?.length ? { ...property, photos } : property;
  });
}
