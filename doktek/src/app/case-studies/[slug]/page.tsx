import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, CheckCircle2, Layers } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import ContentPageAdSense from "@/components/ContentPageAdSense";
import { caseStudiesData, getCaseStudyBySlug } from "@/data/caseStudies";
import { getServiceBySlug } from "@/data/services";
import { getArticlesBySlugs } from "@/data/blog";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import styles from "../../content-pages.module.css";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return caseStudiesData.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return {
      title: "Case Study Not Found",
      robots: { index: false, follow: true },
    };
  }

  return buildPageMetadata({
    title: `${study.title} — Case Study`,
    description: study.summary,
    path: `/case-studies/${study.slug}`,
    keywords: [study.category, ...study.techStack, "DokTek case study"],
  });
}

export default async function CaseStudyDetailPage({
  params,
}: CaseStudyPageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const relatedService = getServiceBySlug(study.relatedServiceSlug);
  const relatedArticles = getArticlesBySlugs(study.relatedBlogSlugs);

  return (
    <div className={styles.pageShell}>
      <ContentPageAdSense />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies" },
          { name: study.title, path: `/case-studies/${study.slug}` },
        ])}
      />
      <Navbar />

      <header className={styles.pageHero}>
        <div className="container">
          <div className={styles.heroInner}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
              <Link href="/">Home</Link>
              <span className={styles.breadcrumbSep}>/</span>
              <Link href="/case-studies">Case Studies</Link>
              <span className={styles.breadcrumbSep}>/</span>
              <span className={styles.breadcrumbCurrent}>{study.category}</span>
            </nav>

            <div className={styles.pillBadgeBlue}>
              <span className={styles.pillDotBlue} />
              {study.engagementType} &bull; {study.category}
            </div>

            <h1 className={styles.pageHeading}>{study.title}</h1>
            <p className={styles.pageSub}>{study.summary}</p>

            <div className={styles.tagRow} style={{ marginTop: "1.25rem" }}>
              {study.techStack.map((tech) => (
                <span key={tech} className={styles.tagChip}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className={`container ${styles.pageMain}`}>
        {/* Context & Problem */}
        <section className={styles.gridTwo}>
          <div className={styles.glassPanel}>
            <h2 className={styles.sectionHeading}>Business &amp; Technical Context</h2>
            <p className={styles.proseP}>{study.context}</p>
            <h3 className={styles.proseH3}>Architecture Direction</h3>
            <p className={styles.proseP} style={{ marginBottom: 0 }}>
              {study.architectureOverview}
            </p>
          </div>

          <div className={styles.glassPanel}>
            <h2 className={styles.sectionHeading}>Core Challenges Addressed</h2>
            <ul className={styles.checkList}>
              {study.problemStatement.map((point) => (
                <li key={point} className={styles.checkListItem}>
                  <CheckCircle2 size={18} className={styles.checkIcon} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Solution Breakdown */}
        <section className={styles.sectionBlock}>
          <h2 className={styles.sectionHeading}>Solution Architecture Breakdown</h2>
          <p className={styles.sectionLead}>
            Key engineering decisions implemented to address reliability,
            usability, and long-term maintainability.
          </p>
          <div className={styles.gridThree}>
            {study.solutionDetails.map((detail, idx) => (
              <article key={detail.heading} className={styles.glassCard}>
                <span className={styles.stepNum}>0{idx + 1}</span>
                <h3 className={styles.cardTitle}>{detail.heading}</h3>
                <p className={styles.cardText}>{detail.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Deliverables + Engineering Qualities */}
        <section className={styles.sectionBlock}>
          <div className={styles.gridTwo}>
            <div className={styles.glassPanel}>
              <h2 className={styles.sectionHeading}>Key Deliverables</h2>
              <ul className={styles.checkList}>
                {study.deliverables.map((item) => (
                  <li key={item} className={styles.checkListItem}>
                    <CheckCircle2 size={18} className={styles.checkIcon} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.glassPanel}>
              <h2 className={styles.sectionHeading}>
                Verified Engineering Outcomes
              </h2>
              <ul className={styles.checkList}>
                {study.engineeringQualities.map((quality) => (
                  <li key={quality} className={styles.checkListItem}>
                    <CheckCircle2 size={18} className={styles.checkIcon} />
                    <span>{quality}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Engineering Lessons Learned */}
        <section className={styles.sectionBlock}>
          <div className={styles.glassPanel}>
            <h2 className={styles.sectionHeading}>Practical Engineering Lessons</h2>
            <ul className={styles.checkList}>
              {study.lessonsLearned.map((lesson) => (
                <li key={lesson} className={styles.checkListItem}>
                  <CheckCircle2 size={18} className={styles.checkIcon} />
                  <span>{lesson}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Related Service + Articles */}
        <section className={styles.sectionBlock}>
          <h2 className={styles.sectionHeading}>Related Service &amp; Guides</h2>
          <div className={styles.gridThree}>
            {relatedService && (
              <article className={styles.glassCard}>
                <span
                  className={`${styles.tagChip} ${styles.tagChipOrange}`}
                  style={{ width: "fit-content" }}
                >
                  Related Service
                </span>
                <h3 className={styles.cardTitle}>{relatedService.title}</h3>
                <p className={styles.cardText}>{relatedService.shortDesc}</p>
                <Link
                  href={`/services/${relatedService.slug}`}
                  className={styles.cardLink}
                >
                  <Layers size={15} />
                  <span>Explore {relatedService.title}</span>
                </Link>
              </article>
            )}

            {relatedArticles.map((article) => (
              <article key={article.slug} className={styles.glassCard}>
                <span
                  className={`${styles.tagChip} ${styles.tagChipBlue}`}
                  style={{ width: "fit-content" }}
                >
                  {article.category}
                </span>
                <h3 className={styles.cardTitle}>{article.title}</h3>
                <p className={styles.cardText}>{article.excerpt}</p>
                <Link
                  href={`/blog/${article.slug}`}
                  className={styles.cardLink}
                >
                  <BookOpen size={15} />
                  <span>Read Guide ({article.readingTime})</span>
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className={styles.ctaBand}>
          <div className={styles.ctaBandContent}>
            <h2 className={styles.sectionHeading}>
              Building a similar platform?
            </h2>
            <p className={styles.cardText}>
              Discuss your architecture, timeline, and stack trade-offs directly
              with DokTek&apos;s engineers.
            </p>
          </div>
          <div className={styles.btnRow} style={{ marginTop: 0 }}>
            <Link href="/case-studies" className={styles.btnSecondary}>
              <span>All Case Studies</span>
            </Link>
            <Link href="/contact" className={styles.btnPrimary}>
              <span>Request Consultation</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
