export type Favorite = {
  name: string;
  creator?: string;
  href?: string;
  note?: string;
  cover?: string;
  color?: string;
  aspectRatio?: string;
  review?: string;
  rating?: number;
  facts?: { label: string; value: string }[];
  links?: { label: string; href: string }[];
};
export type DiaryEntry = {
  slug: string;
  date: string;
  title: string;
  paragraphs: string[];
  body?: string;
};
