import "server-only";
import { createClient } from "@sanity/client";
import type { DiaryEntry } from "../content";
import { cache } from "react";
import { defaultBio } from "../../../sanity/site-defaults";

export type SiteContent = {
  bio: string[];
  diary: DiaryEntry[];
};
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  token: process.env.SANITY_API_READ_TOKEN,
  apiVersion: "2025-02-19",
  useCdn: false,
  perspective: "published",
});

const previousDefaultBio = [
  "Nyxel（ニクセル）といいます。東京で学生をしています。専攻は社会情報学です。",
  "ここでは作ったものや、考えていることや、みたものの感想などを載せています。",
  "Xのフォローもぜひ。",
];

export const readContent = cache(async (): Promise<SiteContent> => {
  const content = await client.fetch<SiteContent>(
    `{
    "bio":coalesce(*[_id=="site-settings"][0].bio,[]),
    "diary":*[_type=="diary"]|order(date desc){title,date,"slug":slug.current,body,"paragraphs":[]}
  }`,
    {},
    { cache: "no-store" },
  );
  const isPreviousDefault =
    content.bio.length === previousDefaultBio.length &&
    content.bio.every((paragraph, index) => paragraph === previousDefaultBio[index]);

  return {
    ...content,
    bio: content.bio.length === 0 || isPreviousDefault ? defaultBio : content.bio,
  };
});
