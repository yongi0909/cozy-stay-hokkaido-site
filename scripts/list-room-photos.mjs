// 施設カード用の写真一覧を作る（ビルド・開発サーバーの起動前に自動で実行される）。
//
// public/images/rooms/<施設のid>/ に置かれた画像を調べ、
// src/data/roomPhotos.generated.json に「id → 画像のパス一覧」を書き出す。
// ページ側はこの小さなファイルだけを読むので、写真フォルダ本体が配信用データに
// 紛れ込まない（ページから直接フォルダを読むと、約1.4GBが同梱されて公開に失敗する）。
import { readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const roomsDir = join(root, "public", "images", "rooms");
const IMAGE_FILE = /\.(jpe?g|png|webp|avif)$/i;
const byName = (a, b) => a.localeCompare(b, "en", { numeric: true });

const photos = {};
for (const entry of readdirSync(roomsDir, { withFileTypes: true }).sort((a, b) => byName(a.name, b.name))) {
  if (!entry.isDirectory()) continue;
  const files = readdirSync(join(roomsDir, entry.name)).filter((file) => IMAGE_FILE.test(file)).sort(byName);
  if (files.length) photos[entry.name] = files.map((file) => `/images/rooms/${entry.name}/${file}`);
}

writeFileSync(join(root, "src", "data", "roomPhotos.generated.json"), JSON.stringify(photos, null, 2) + "\n");
console.log(`room photos: ${Object.keys(photos).length} folders listed`);
