import "server-only";
import { cache } from "react";
import { createCms } from "v0-cms";
import config from "../../../v0-cms.config";
import type { Favorite, DiaryEntry } from "../content";
import { safeHttpsUrl, safeLink } from "./urls";

const cms = createCms({ config });

export type SiteContent = {
  bio: string;
  books: Favorite[];
  movies: Favorite[];
  diary: DiaryEntry[];
};

export const readContent = cache(async (): Promise<SiteContent> => {
  const [aboutEntries, bookEntries, movieEntries, diaryEntries] = await Promise.all([
    cms.getEntries("about"),
    cms.getEntries("books"),
    cms.getEntries("movies"),
    cms.getEntries("diary"),
  ]);

  const cleanWork = (entry: {
    data: {
      title: string;
      creator?: string;
      cover?: string;
      coverUrl?: string;
      color?: string;
      note?: string;
      aspectRatio?: string;
      rating: number;
      facts: { label: string; value: string }[];
      links?: { label: string; href: string }[];
      review?: string;
    };
  }): Favorite => {
    const { data } = entry;
    const cover = safeHttpsUrl(data.cover ?? data.coverUrl);
    const links = "links" in data ? (data.links ?? []) : [];
    return {
      name: data.title,
      creator: data.creator,
      cover,
      color: data.color,
      note: data.note,
      aspectRatio: data.aspectRatio,
      rating: data.rating,
      facts: data.facts,
      links: links.flatMap((link) => {
        const href = safeLink(link.href);
        return href ? [{ ...link, href }] : [];
      }),
      review: data.review,
    };
  };

  return {
    bio: aboutEntries[0]?.data.bio ?? "",
    books: bookEntries.map(cleanWork),
    movies: movieEntries.map(cleanWork),
    diary: diaryEntries.map((entry) => ({
      slug: entry.slug,
      date: entry.data.date,
      title: entry.data.title,
      paragraphs: [],
      body: entry.body,
    })),
  };
});
