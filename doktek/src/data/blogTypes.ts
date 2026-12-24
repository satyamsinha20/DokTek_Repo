export interface BlogTable {
  headers: string[];
  rows: string[][];
}

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: BlogTable;
  codeBlock?: {
    title?: string;
    code: string;
  };
  callout?: {
    title: string;
    text: string;
  };
}

export interface BlogArticle {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category:
    | "Web Development"
    | "Architecture & Databases"
    | "E-Commerce"
    | "SaaS & Product"
    | "Security & Performance"
    | "AI & Mobile";
  readingTime: string;
  publishedAt: string;
  updatedAt: string;
  author: {
    name: string;
    role: string;
    initials: string;
    bio: string;
  };
  tags: string[];
  featured?: boolean;
  keyTakeaways: string[];
  sections: BlogSection[];
  relatedServiceSlug: string;
  relatedArticleSlugs: string[];
}

export const DOKTEK_EDITORIAL_AUTHOR = {
  name: "DokTek Engineering Team",
  role: "Full-Stack & Cloud Engineering Editorial",
  initials: "DT",
  bio: "Practical engineering notes, architecture comparisons, and implementation guides written by the software developers and product engineers at DokTek (doktek.in).",
};
