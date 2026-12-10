import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "コンテンツ編集 | Nyxel",
  robots: { index: false, follow: false },
};

export default function Admin() {
  return (
    <main className="prose">
      <h1>コンテンツ編集</h1>
      <p>v0のCMSタブから、プロフィール・本・映画・日記を編集できます。</p>
      <p>変更はこのプロジェクトのコンテンツファイルとして保存され、サイトに反映されます。</p>
    </main>
  );
}
