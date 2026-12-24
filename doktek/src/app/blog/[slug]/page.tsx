import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Layers,
  User,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import ContentPageAdSense from "@/components/ContentPageAdSense";
import {
  blogArticles,
  getArticleBySlug,
  getArticlesBySlugs,
} from "@/data/blog";
import { getServiceBySlug } from "@/data/services";
import {
  buildPageMetadata,
  getArticleSchema,
  getBreadcrumbSchema,
} from "@/lib/seo";
import styles from "../../content-pages.module.css";

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found",
      robots: { index: false, follow: true },
    };
  }

  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/blog/${article.slug}`,
    keywords: [article.category, ...article.tags],
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
    authors: [article.author.name],
  });
}

export default async function BlogArticlePage({
  params,
}: BlogArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getArticlesBySlugs(article.relatedArticleSlugs);
  const relatedService = getServiceBySlug(article.relatedServiceSlug);

  return (
    <div className={styles.pageShell}>
      <ContentPageAdSense />
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: article.title, path: `/blog/${article.slug}` },
          ]),
          getArticleSchema({
            title: article.title,
            slug: article.slug,
            excerpt: article.excerpt,
            publishedAt: article.publishedAt,
            updatedAt: article.updatedAt,
            authorName: article.author.name,
            category: article.category,
            tags: article.tags,
          }),
        ]}
      />
      <Navbar />

      <header className={styles.pageHero}>
        <div className="container">
          <div className={styles.heroInner}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
              <Link href="/">Home</Link>
              <span className={styles.breadcrumbSep}>/</span>
              <Link href="/blog">Blog</Link>
              <span className={styles.breadcrumbSep}>/</span>
              <span className={styles.breadcrumbCurrent}>
                {article.category}
              </span>
            </nav>

            <div className={styles.pillBadgeBlue}>
              <span className={styles.pillDotBlue} />
              {article.category}
            </div>

            <h1 className={styles.pageHeading}>{article.title}</h1>
            <p className={styles.pageSub}>{article.subtitle}</p>

            <div className={styles.articleMetaBar}>
              <span className={styles.metaItem}>
                <User size={15} />
                <span>{article.author.name}</span>
              </span>
              <span className={styles.metaItem}>
                <Calendar size={15} />
                <span>
                  Updated{" "}
                  <time dateTime={article.updatedAt}>{article.updatedAt}</time>
                </span>
              </span>
              <span className={styles.metaItem}>
                <Clock size={15} />
                <span>{article.readingTime}</span>
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className={`container ${styles.pageMain}`}>
        <div className={styles.articleLayout}>
          {/* Main Article Column */}
          <article className={styles.articleBody}>
            {/* Key Takeaways Box */}
            <section className={styles.calloutBox} style={{ marginTop: 0, marginBottom: "2rem" }}>
              <h2 className={styles.calloutTitle}>Key Takeaways</h2>
              <ul className={styles.checkList}>
                {article.keyTakeaways.map((point) => (
                  <li key={point} className={styles.checkListItem}>
                    <CheckCircle2 size={17} className={styles.checkIcon} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Structured Content Sections */}
            {article.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className={styles.proseSection}
              >
                <h2 className={styles.proseH2}>{section.heading}</h2>

                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className={styles.proseP}>
                    {paragraph}
                  </p>
                ))}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className={styles.proseList}>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className={styles.tableWrap}>
                    <table className={styles.dataTable}>
                      <thead>
                        <tr>
                          {section.table.headers.map((header) => (
                            <th key={header}>{header}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, rowIndex) => (
                          <tr key={rowIndex}>
                            {row.map((cell, cellIndex) => (
                              <td key={cellIndex}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.codeBlock && (
                  <div>
                    {section.codeBlock.title && (
                      <h3 className={styles.proseH3}>
                        {section.codeBlock.title}
                      </h3>
                    )}
                    <pre className={styles.codeBlock}>
                      <code>{section.codeBlock.code}</code>
                    </pre>
                  </div>
                )}

                {section.callout && (
                  <div className={styles.calloutBox}>
                    <h3 className={styles.calloutTitle}>
                      {section.callout.title}
                    </h3>
                    <p className={styles.calloutText}>
                      {section.callout.text}
                    </p>
                  </div>
                )}
              </section>
            ))}

            {/* Tags */}
            <div
              className={styles.tagRow}
              style={{
                marginTop: "2rem",
                paddingTop: "1.5rem",
                borderTop: "1px solid rgba(0, 27, 94, 0.08)",
              }}
            >
              {article.tags.map((tag) => (
                <span key={tag} className={styles.tagChip}>
                  #{tag}
                </span>
              ))}
            </div>

            {/* Author Card */}
            <div className={styles.authorCard}>
              <div className={styles.authorAvatar} aria-hidden="true">
                {article.author.initials}
              </div>
              <div>
                <h2 className={styles.authorName}>{article.author.name}</h2>
                <p className={styles.authorRole}>{article.author.role}</p>
                <p className={styles.authorBio}>{article.author.bio}</p>
              </div>
            </div>

            <div style={{ marginTop: "2rem" }}>
              <Link href="/blog" className={styles.cardLink}>
                <ArrowLeft size={15} />
                <span>Back to All Technical Guides</span>
              </Link>
            </div>
          </article>

          {/* Sticky Sidebar */}
          <aside className={styles.sidebarSticky} aria-label="Article Navigation">
            <div className={styles.sidebarCard}>
              <h2 className={styles.sidebarTitle}>On This Page</h2>
              <ul className={styles.tocList}>
                {article.sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>{section.heading}</a>
                  </li>
                ))}
              </ul>
            </div>

            {relatedService && (
              <div className={styles.sidebarCard}>
                <h2 className={styles.sidebarTitle}>Related Service</h2>
                <h3 className={styles.cardTitle} style={{ marginBottom: "0.5rem" }}>
                  {relatedService.title}
                </h3>
                <p
                  className={styles.cardText}
                  style={{ fontSize: "0.84rem", marginBottom: "1rem" }}
                >
                  {relatedService.shortDesc}
                </p>
                <Link
                  href={`/services/${relatedService.slug}`}
                  className={styles.cardLink}
                >
                  <Layers size={14} />
                  <span>Explore Service</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            )}

            <div className={styles.sidebarCard}>
              <h2 className={styles.sidebarTitle}>Need Technical Guidance?</h2>
              <p
                className={styles.cardText}
                style={{ fontSize: "0.84rem", marginBottom: "1rem" }}
              >
                Planning a web, mobile, e-commerce, or SaaS project? Talk
                directly with DokTek&apos;s engineers.
              </p>
              <Link
                href="/contact"
                className={styles.btnPrimary}
                style={{ width: "100%", padding: "0.7rem 1.1rem", fontSize: "0.84rem" }}
              >
                <span>Request Consultation</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </aside>
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className={styles.sectionBlock}>
            <h2 className={styles.sectionHeading}>Related Technical Guides</h2>
            <div className={styles.gridThree}>
              {relatedArticles.map((related) => (
                <article key={related.slug} className={styles.glassCard}>
                  <span
                    className={`${styles.tagChip} ${styles.tagChipBlue}`}
                    style={{ width: "fit-content" }}
                  >
                    {related.category}
                  </span>
                  <h3 className={styles.cardTitle}>{related.title}</h3>
                  <p className={styles.cardText}>{related.excerpt}</p>
                  <Link
                    href={`/blog/${related.slug}`}
                    className={styles.cardLink}
                  >
                    <BookOpen size={15} />
                    <span>Read Guide ({related.readingTime})</span>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
