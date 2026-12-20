import type { PortableTextBlock } from "@portabletext/react";
export type DiaryEntry = {
  slug: string;
  date: string;
  title: string;
  paragraphs: string[];
  body?: PortableTextBlock[];
};
