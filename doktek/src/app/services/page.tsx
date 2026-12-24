import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import ServiceIcon from "@/components/ServiceIcon";
import ContentPageAdSense from "@/components/ContentPageAdSense";
import { servicesData } from "@/data/services";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import styles from "../content-pages.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Software Development Services — Web, Mobile, SaaS & AI",
  description:
    "Explore DokTek's full-cycle software development services: web development, mobile apps, custom software, e-commerce, WordPress, Shopify, UI/UX design, SaaS engineering, API integrations, and AI automation.",
  path: "/services",
  keywords: [
    "software development services",
    "web development India",
    "mobile app development",
    "custom software development",
    "SaaS development",
    "AI automation services",
  ],
});

export default function ServicesIndexPage() {
  return (
    <div className={styles.pageShell}>
      <ContentPageAdSense />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <Navbar />

      <header className={`${styles.pageHero} ${styles.pageHeroCentered}`}>
        <div className="container">
          <div className={`${styles.heroInner} ${styles.heroInnerCentered}`}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
              <Link href="/">Home</Link>
              <span className={styles.breadcrumbSep}>/</span>
              <span className={styles.breadcrumbCurrent}>Services</span>
            </nav>

            <div>
              <div className={styles.pillBadgeOrange}>
                <span className={styles.pillDotOrange} />
                FULL-CYCLE CAPABILITIES
              </div>
            </div>

            <h1 className={styles.pageHeading}>
              Software Engineering Services Built{" "}
              <span>Around Your Business.</span>
            </h1>

            <p className={`${styles.pageSub} ${styles.pageSubCentered}`}>
              Every service below has a dedicated technical guide detailing our
              deliverables, development workflow, practical architecture
              examples, technology stack, and answers to common questions.
            </p>
          </div>
        </div>
      </header>

      <main className={`container ${styles.pageMain}`}>
        <section aria-label="All DokTek Services">
          <div className={styles.gridThree}>
            {servicesData.map((service) => (
              <article key={service.slug} className={styles.glassCard}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div
                    className={
                      service.colorType === "blue"
                        ? styles.iconBoxBlue
                        : styles.iconBoxOrange
                    }
                  >
                    <ServiceIcon iconKey={service.iconKey} size={21} />
                  </div>
                  <span className={styles.stepNum}>{service.num}</span>
                </div>

                <span
                  className={`${styles.tagChip} ${
                    service.colorType === "blue"
                      ? styles.tagChipBlue
                      : styles.tagChipOrange
                  }`}
                  style={{ width: "fit-content" }}
                >
                  {service.category}
                </span>

                <h2 className={styles.cardTitle}>{service.title}</h2>
                <p className={styles.cardText}>{service.shortDesc}</p>

                <div className={styles.tagRow}>
                  {service.technologies.slice(0, 4).map((tech) => (
                    <span key={tech} className={styles.tagChip}>
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/services/${service.slug}`}
                  className={styles.cardLink}
                >
                  <span>View Service Guide</span>
                  <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* How Engagement Works */}
        <section className={styles.sectionBlock}>
          <div className={styles.glassPanel}>
            <h2 className={styles.sectionHeading}>
              What Every DokTek Engagement Includes
            </h2>
            <p className={styles.sectionLead}>
              Regardless of which technical track you choose, every project
              follows clear ownership and production-readiness standards.
            </p>

            <div className={styles.gridTwo}>
              <ul className={styles.checkList}>
                <li className={styles.checkListItem}>
                  <CheckCircle2 size={18} className={styles.checkIcon} />
                  <span>
                    <strong>Clear Technical Scope:</strong> Defined milestones,
                    architecture decisions, and transparent deliverables before
                    implementation begins.
                  </span>
                </li>
                <li className={styles.checkListItem}>
                  <CheckCircle2 size={18} className={styles.checkIcon} />
                  <span>
                    <strong>Full Code Ownership:</strong> Custom source code and
                    project assets transfer directly to your organization upon
                    completion.
                  </span>
                </li>
              </ul>

              <ul className={styles.checkList}>
                <li className={styles.checkListItem}>
                  <CheckCircle2 size={18} className={styles.checkIcon} />
                  <span>
                    <strong>SEO &amp; Mobile Readiness:</strong> Responsive
                    viewports, semantic HTML, clean metadata, and fast page
                    loads built in from Day 1.
                  </span>
                </li>
                <li className={styles.checkListItem}>
                  <CheckCircle2 size={18} className={styles.checkIcon} />
                  <span>
                    <strong>Post-Launch Support Options:</strong> Warranty
                    stabilization and optional ongoing maintenance retainers for
                    peace of mind.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* CTA Band */}
        <section className={styles.ctaBand}>
          <div className={styles.ctaBandContent}>
            <h2 className={styles.sectionHeading}>
              Not sure which architecture or service fits your project?
            </h2>
            <p className={styles.cardText}>
              Share your goals and current setup — our engineering team will
              help you compare practical options and plan an achievable scope.
            </p>
          </div>
          <div className={styles.btnRow} style={{ marginTop: 0 }}>
            <Link href="/blog" className={styles.btnSecondary}>
              <span>Read Cost &amp; Stack Guides</span>
            </Link>
            <Link href="/contact" className={styles.btnPrimary}>
              <span>Request a Consultation</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
