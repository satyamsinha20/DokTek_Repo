import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { blogArticles } from "@/data/blog";
import styles from "./LatestGuides.module.css";

export default function LatestGuides() {
  const featured = blogArticles.filter((a) => a.featured).slice(0, 3);
  const displayArticles = featured.length === 3 ? featured : blogArticles.slice(0, 3);

  return (
    <section id="guides" className={styles.guidesSection}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <div className={styles.guidesLabel}>
            <span className={styles.guidesDot} />
            ENGINEERING KNOWLEDGE HUB
          </div>
          <h2 className={styles.guidesHeading}>
            Practical Technical Guides{" "}
            <span>For Builders &amp; Founders.</span>
          </h2>
          <p className={styles.guidesSub}>
            Original engineering guides covering realistic website costs in
            India, technology stack comparisons, web security, SaaS
            architecture, and Core Web Vitals performance.
          </p>
        </div>

        <div className={styles.guidesGrid}>
          {displayArticles.map((article) => (
            <article key={article.slug} className={styles.guideCard}>
              <div className={styles.cardMeta}>
                <span className={styles.categoryPill}>{article.category}</span>
                <span className={styles.readTime}>
                  <Clock size={13} />
                  <span>{article.readingTime}</span>
                </span>
              </div>

              <h3 className={styles.guideTitle}>
                <Link href={`/blog/${article.slug}`}>{article.title}</Link>
              </h3>

              <p className={styles.guideExcerpt}>{article.excerpt}</p>

              <Link href={`/blog/${article.slug}`} className={styles.readLink}>
                <BookOpen size={14} />
                <span>Read Guide</span>
                <ArrowRight size={14} />
              </Link>
            </article>
          ))}
        </div>

        <div className={styles.guidesFooter}>
          <Link href="/blog" className={styles.allGuidesBtn}>
            <span>Explore All {blogArticles.length} Technical Articles</span>
            <ArrowRight size={16} strokeWidth={2.4} />
          </Link>
        </div>
      </div>
    </section>
  );
}
