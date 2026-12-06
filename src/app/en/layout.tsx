/**
 * 英語のページの目印（.en-page）を付けるだけの枠。見た目には影響しない。
 * globals.css がこの目印を見て、見出しの明朝体を日本語のページだけに効かせている。
 */
export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <div className="en-page contents">{children}</div>;
}
