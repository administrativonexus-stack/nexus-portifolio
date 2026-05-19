export type Category =
  | "Websites"
  | "Landing Pages"
  | "E-commerce"
  | "Branding"
  | "Automation"
  | "AI Systems";

export interface Project {
  slug: string;
  title: string;
  category: Category;
  description: string;
  thumbnail: string;
  heroImage: string;
  gallery: string[];
  client: string;
  objective: string;
  challenge: string;
  solution: string;
  results: { label: string; value: string }[];
}

export const CATEGORIES: Category[] = [
  "Websites",
  "Landing Pages",
  "E-commerce",
  "Branding",
  "Automation",
  "AI Systems",
];
