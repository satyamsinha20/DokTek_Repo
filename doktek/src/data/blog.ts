import { blogBatch1 } from "./blogBatch1";
import { blogBatch2 } from "./blogBatch2";
import { blogBatch3 } from "./blogBatch3";
import type { BlogArticle } from "./blogTypes";

export type { BlogArticle, BlogSection, BlogTable } from "./blogTypes";
export { DOKTEK_EDITORIAL_AUTHOR } from "./blogTypes";

export const blogArticles: BlogArticle[] = [
  ...blogBatch1,
  ...blogBatch2,
  ...blogBatch3,
];

export const blogCategories = [
  "All",
  "Web Development",
  "Architecture & Databases",
  "E-Commerce",
  "SaaS & Product",
  "Security & Performance",
  "AI & Mobile",
] as const;

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return blogArticles.find((article) => article.slug === slug);
}

export function getArticlesBySlugs(slugs: string[]): BlogArticle[] {
  return slugs
    .map((slug) => getArticleBySlug(slug))
    .filter((article): article is BlogArticle => Boolean(article));
}
