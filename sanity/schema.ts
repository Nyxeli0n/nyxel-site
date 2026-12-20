import { defineField, defineType, type SchemaTypeDefinition } from "sanity";
import { defaultBio } from "./site-defaults";
import { blogSlug } from "./blog-slug";

const richText = (name: string, title: string) =>
  defineField({ name, title, type: "array", of: [{ type: "block" }] });
export const schemaTypes: SchemaTypeDefinition[] = [
  defineType({
    name: "diary",
    title: "Blog",
    type: "document",
    fields: [
      defineField({
        name: "title",
        title: "タイトル",
        type: "string",
        validation: (r) => r.required(),
      }),
      defineField({
        name: "slug",
        title: "URLの末尾",
        type: "slug",
        options: { source: "title", slugify: blogSlug },
        validation: (r) => r.required(),
      }),
      defineField({
        name: "date",
        title: "日付",
        type: "date",
        validation: (r) => r.required(),
      }),
      richText("body", "本文"),
    ],
    preview: { select: { title: "title", subtitle: "date" } },
  }),
  defineType({
    name: "siteSettings",
    title: "About",
    type: "document",
    fields: [
      defineField({
        name: "bio",
        title: "自己紹介",
        description:
          "未入力の場合は初期の自己紹介を表示します。文章を変更する場合は、ここに段落を追加してください。",
        type: "array",
        initialValue: defaultBio,
        of: [{ type: "text", rows: 5 }],
      }),
    ],
    preview: { prepare: () => ({ title: "About" }) },
  }),
];
