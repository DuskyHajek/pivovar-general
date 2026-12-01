export type Locale = "sk" | "en";

export type Copy = { sk: string; en: string };

export type FormatKind = "can" | "party" | "keg";

export type BeerFamily = "lager" | "hop" | "sour" | "none" | "special";

export type BeerFormat = {
  kind: FormatKind;
  label: Copy;
};

export type Beer = {
  slug: string;
  name: string;
  family: BeerFamily;
  style: Copy;
  summary: Copy;
  plato: string | null;
  abv: Copy | null;
  image: string;
  detailImage?: string;
  formats: BeerFormat[];
};

export type ArticleSection = {
  heading: Copy;
  paragraphs: Copy[];
};

export type Article = {
  slug: string;
  title: Copy;
  description: Copy;
  date: string;
  image: string;
  sections: ArticleSection[];
};

export type FaqItem = {
  question: Copy;
  answer: Copy;
};
