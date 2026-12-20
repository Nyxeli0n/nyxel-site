import { readContent } from "./lib/content-store";
import { defaultBio } from "../../sanity/site-defaults";

export const dynamic = "force-dynamic";

const previousDefaultBio = [
  "Nyxel（ニクセル）といいます。東京で学生をしています。専攻は社会情報学です。",
  "ここでは作ったものや、考えていることや、みたものの感想などを載せています。",
  "Xのフォローもぜひ。",
];

export default async function Home() {
  const { bio } = await readContent();
  const paragraphs = bio
    .flatMap((text) => text.split(/\r?\n\s*\r?\n/))
    .map((text) => text.trim())
    .filter(Boolean);
  const isPreviousDefault =
    paragraphs.length === previousDefaultBio.length &&
    paragraphs.every((text, index) => text === previousDefaultBio[index]);
  const displayedBio = isPreviousDefault ? defaultBio : paragraphs;

  return (
    <div className="prose">
      {displayedBio.map((text, index) => (
        <p key={index}>{text}</p>
      ))}
    </div>
  );
}
