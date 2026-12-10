import DOMPurify from "isomorphic-dompurify";
import { renderMarkdown } from "v0-cms";

export default function Markdown({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const html = String(DOMPurify.sanitize(renderMarkdown(value), { USE_PROFILES: { html: true } }));
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
