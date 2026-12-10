import { z } from "zod";
import { defineCollection, defineConfig, fields } from "v0-cms/config";

const fact = z.object({ label: z.string().min(1), value: z.string().min(1) });
const workSchema = z.object({
  title: z.string().min(1),
  creator: fields.text().optional(),
  cover: fields.image().optional(),
  coverUrl: fields.url().optional(),
  aspectRatio: fields.text().optional(),
  color: fields.color().optional(),
  note: fields.textarea().optional(),
  rating: z.number().int().min(1).max(5).default(5),
  order: z.number().default(0),
  facts: z.array(fact).default([]),
  links: z.array(z.object({ label: z.string().min(1), href: fields.url() })).default([]),
  review: fields.markdown().optional(),
});

export default defineConfig({
  collections: {
    about: defineCollection({
      label: "プロフィール",
      body: false,
      titleField: "title",
      schema: z.object({ title: z.string().min(1), bio: fields.markdown().default("") }),
    }),
    books: defineCollection({
      label: "本",
      titleField: "title",
      sortBy: "order",
      sortOrder: "asc",
      schema: workSchema,
    }),
    movies: defineCollection({
      label: "映画",
      titleField: "title",
      sortBy: "order",
      sortOrder: "asc",
      schema: workSchema.omit({ links: true }),
    }),
    diary: defineCollection({
      label: "日記",
      titleField: "title",
      sortBy: "date",
      sortOrder: "desc",
      schema: z.object({ title: z.string().min(1), date: fields.date() }),
    }),
  },
});
