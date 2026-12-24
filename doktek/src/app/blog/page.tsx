import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import BlogFilterGrid from "@/components/BlogFilterGrid";
import ContentPageAdSense from "@/components/ContentPageAdSense";
import { blogArticles } from "@/data/blog";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import styles from "../content-pages.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Engineering Blog & Technical Guides",
  description:
    "Original, practical software engineering articles by DokTek covering website development costs in India, Next.js vs WordPress, Shopify vs custom e-commerce, SaaS architecture, REST APIs, databases, AI automation, and web security.",
  path: "/blog",
  keywords: [
    "DokTek blog",
    "software engineering guides",
    "website development cost India",
    "Next.js vs WordPress",
    "SaaS development guide",
    "web security best practices",
  ],
});

export default function BlogIndexPage() {
  const featuredArticle =
    blogArticles.find((article) => article.featured) || blogArticles[0];

  return (
    <div className={styles.pageShell}>
      <ContentPageAdSense />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <Navbar />

      <header className={`${styles.pageHero} ${styles.pageHeroCentered}`}>
        <div className="container">
          <div className={`${styles.heroInner} ${styles.heroInnerCentered}`}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
              <Link href="/">Home</Link>
              <span className={styles.breadcrumbSep}>/</span>
              <span className={styles.breadcrumbCurrent}>Blog</span>
            </nav>

            <div>
              <div className={styles.pillBadgeBlue}>
                <span className={styles.pillDotBlue} />
                ENGINEERING KNOWLEDGE HUB
              </div>
            </div>

            <h1 className={styles.pageHeading}>
              Practical Guides on <span>Software, Architecture &amp; Web.</span>
            </h1>

            <p className={`${styles.pageSub} ${styles.pageSubCentered}`}>
              In-depth, original articles written by DokTek&apos;s engineering
              team to help founders, product owners, and developers evaluate
              costs, choose technology stacks, and build secure, fast digital
              products.
            </p>
          </div>
        </div>
      </header>

      <main className={`container ${styles.pageMain}`}>
        {/* Featured Guide Highlight */}
        {featuredArticle && (
          <section
            aria-label="Featured Technical Guide"
            className={styles.glassPanel}
            style={{ marginBottom: "2.75rem" }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                flexWrap: "wrap",
                marginBottom: "0.85rem",
              }}
            >
              <span className={`${styles.tagChip} ${styles.tagChipOrange}`}>
                FEATURED GUIDE
              </span>
              <span className={`${styles.tagChip} ${styles.tagChipBlue}`}>
                {featuredArticle.category}
              </span>
              <span className={styles.tagChip}>{featuredArticle.readingTime}</span>
            </div>

            <h2 className={styles.sectionHeading}>
              <Link href={`/blog/${featuredArticle.slug}`}>
                {featuredArticle.title}
              </Link>
            </h2>
            <p className={styles.sectionLead} style={{ marginBottom: "1.25rem" }}>
              {featuredArticle.subtitle}
            </p>

            <Link
              href={`/blog/${featuredArticle.slug}`}
              className={styles.btnPrimary}
            >
              <BookOpen size={16} />
              <span>Read Featured Article</span>
              <ArrowRight size={16} />
            </Link>
          </section>
        )}

        {/* Filterable All-Articles Grid (All 12 rendered in SSR HTML by default) */}
        <section aria-label="All Technical Articles">
          <BlogFilterGrid articles={blogArticles} />
        </section>

        {/* CTA Band */}
        <section className={styles.ctaBand}>
          <div className={styles.ctaBandContent}>
            <h2 className={styles.sectionHeading}>
              Need help applying these architectures to your product?
            </h2>
            <p className={styles.cardText}>
              Explore our dedicated engineering services or reach out to our
              team for a practical consultation.
            </p>
          </div>
          <div className={styles.btnRow} style={{ marginTop: 0 }}>
            <Link href="/services" className={styles.btnSecondary}>
              <span>Explore Services</span>
            </Link>
            <Link href="/contact" className={styles.btnPrimary}>
              <span>Talk to DokTek</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
