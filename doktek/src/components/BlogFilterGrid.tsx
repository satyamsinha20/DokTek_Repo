"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import type { BlogArticle } from "@/data/blog";
import { blogCategories } from "@/data/blog";
import styles from "@/app/content-pages.module.css";

interface BlogFilterGridProps {
  articles: BlogArticle[];
}

export default function BlogFilterGrid({ articles }: BlogFilterGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredArticles =
    selectedCategory === "All"
      ? articles
      : articles.filter((article) => article.category === selectedCategory);

  return (
    <div>
      {/* Category Filter Buttons */}
      <div
        className={styles.filterRow}
        role="tablist"
        aria-label="Filter articles by category"
      >
        {blogCategories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`${styles.filterBtn} ${
                isActive ? styles.filterBtnActive : ""
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Article Cards Grid */}
      <div className={styles.gridThree}>
        {filteredArticles.map((article) => (
          <article key={article.slug} className={styles.glassCard}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "0.5rem",
                flexWrap: "wrap",
              }}
            >
              <span className={`${styles.tagChip} ${styles.tagChipBlue}`}>
                {article.category}
              </span>
              <span
                className={styles.metaItem}
                style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 600 }}
              >
                <Clock size={13} />
                <span>{article.readingTime}</span>
              </span>
            </div>

            <h2 className={styles.cardTitle}>
              <Link href={`/blog/${article.slug}`}>{article.title}</Link>
            </h2>

            <p className={styles.cardText}>{article.excerpt}</p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "0.75rem",
                flexWrap: "wrap",
                fontSize: "0.78rem",
                color: "var(--text-muted)",
                fontWeight: 600,
                paddingTop: "0.25rem",
              }}
            >
              <span className={styles.metaItem}>
                <User size={13} />
                <span>{article.author.name}</span>
              </span>
              <span className={styles.metaItem}>
                <Calendar size={13} />
                <time dateTime={article.updatedAt}>{article.updatedAt}</time>
              </span>
            </div>

            <Link href={`/blog/${article.slug}`} className={styles.cardLink}>
              <span>Read Full Guide</span>
              <ArrowRight size={15} />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
