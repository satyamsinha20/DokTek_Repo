import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Layers, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import ContentPageAdSense from "@/components/ContentPageAdSense";
import { caseStudiesData, verifiedClients } from "@/data/caseStudies";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import styles from "../content-pages.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Case Studies & Engineering Architecture Blueprints",
  description:
    "Explore DokTek's engineering case studies across digital publishing, e-commerce storefronts, developer education portals, institutional websites, multi-tenant SaaS, and AI automation.",
  path: "/case-studies",
  keywords: [
    "DokTek portfolio",
    "software engineering case studies",
    "Next.js architecture examples",
    "e-commerce case study",
    "SaaS architecture blueprint",
  ],
});

export default function CaseStudiesPage() {
  return (
    <div className={styles.pageShell}>
      <ContentPageAdSense />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies" },
        ])}
      />
      <Navbar />

      <header className={`${styles.pageHero} ${styles.pageHeroCentered}`}>
        <div className="container">
          <div className={`${styles.heroInner} ${styles.heroInnerCentered}`}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
              <Link href="/">Home</Link>
              <span className={styles.breadcrumbSep}>/</span>
              <span className={styles.breadcrumbCurrent}>Case Studies</span>
            </nav>

            <div>
              <div className={styles.pillBadgeBlue}>
                <span className={styles.pillDotBlue} />
                PORTFOLIO &amp; SOLUTION BLUEPRINTS
              </div>
            </div>

            <h1 className={styles.pageHeading}>
              Engineering Case Studies &amp;{" "}
              <span>Real-World Architectures.</span>
            </h1>

            <p className={`${styles.pageSub} ${styles.pageSubCentered}`}>
              Detailed breakdowns of the business challenges, technical
              constraints, system architectures, and lessons learned behind the
              platforms DokTek engineers.
            </p>
          </div>
        </div>
      </header>

      <main className={`container ${styles.pageMain}`}>
        {/* Transparency Note */}
        <div className={styles.noteBanner} style={{ marginBottom: "2rem" }}>
          <strong>Editorial Integrity Note:</strong> To respect client
          confidentiality and avoid exaggerated claims, our public case studies
          focus on verified engineering architecture, constraints, technology
          choices, and implementation lessons rather than fabricated revenue
          multipliers or unverified metrics.
        </div>

        {/* Case Studies Grid */}
        <section aria-label="Engineering Case Studies">
          <div className={styles.gridTwo}>
            {caseStudiesData.map((study) => (
              <article key={study.slug} className={styles.glassCard}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "0.75rem",
                    flexWrap: "wrap",
                  }}
                >
                  <span className={`${styles.tagChip} ${styles.tagChipBlue}`}>
                    {study.category}
                  </span>
                  <span className={styles.stepNum}>{study.engagementType}</span>
                </div>

                <h2 className={styles.cardTitle}>{study.title}</h2>
                <p className={styles.cardText}>{study.summary}</p>

                <div className={styles.tagRow}>
                  {study.techStack.map((tech) => (
                    <span key={tech} className={styles.tagChip}>
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/case-studies/${study.slug}`}
                  className={styles.cardLink}
                >
                  <Layers size={15} />
                  <span>Read Full Case Study</span>
                  <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* Verified Clients Bar */}
        <section className={styles.sectionBlock}>
          <div className={styles.glassPanel}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.6rem" }}>
              <div className={styles.iconBoxOrange}>
                <ShieldCheck size={20} strokeWidth={2.2} />
              </div>
              <h2 className={styles.sectionHeading} style={{ marginBottom: 0 }}>
                Brands &amp; Organizations We Have Worked With
              </h2>
            </div>
            <p className={styles.sectionLead}>
              DokTek has collaborated with growing businesses, digital media
              initiatives, and technology organizations across India:
            </p>
            <div className={styles.tagRow}>
              {verifiedClients.map((client) => (
                <span
                  key={client}
                  className={styles.tagChip}
                  style={{
                    padding: "0.6rem 1.15rem",
                    fontSize: "0.8125rem",
                    fontWeight: 800,
                    letterSpacing: "0.05em",
                  }}
                >
                  {client}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Band */}
        <section className={styles.ctaBand}>
          <div className={styles.ctaBandContent}>
            <h2 className={styles.sectionHeading}>
              Want to walk through a technical architecture for your own
              project?
            </h2>
            <p className={styles.cardText}>
              Share your requirements with our engineers and get practical
              feedback on scope, stack selection, and delivery milestones.
            </p>
          </div>
          <Link href="/contact" className={styles.btnPrimary}>
            <span>Start a Project</span>
            <ArrowRight size={17} />
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
