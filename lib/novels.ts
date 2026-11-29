import catalog from "@/data/novels.json";
export type Novel = {
  slug: string;
  title: string;
  category: string;
  series: string;
  order: number | null;
  hook: string;
  teaser: string;
  blurb: string[];
  motifs: string[];
  quote: string;
  excerpt: string[];
};
export const novels = catalog as Novel[];
export const getNovel = (slug: string) =>
  novels.find((novel) => novel.slug === slug);
export const novelCover = (novel: Novel) => `/images/${novel.slug}.webp`;
export const categories = ["Psychological", "Crime", "Conspiracy"];
