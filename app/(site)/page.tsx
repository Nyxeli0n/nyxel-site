import { readContent } from "./lib/content-store";
import Markdown from "./components/Markdown";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { bio } = await readContent();
  return (
    <div className="prose">
      <Markdown value={bio} />
    </div>
  );
}
