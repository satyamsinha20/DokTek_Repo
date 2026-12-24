import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import {
  SITE_EMAIL,
  buildPageMetadata,
  getBreadcrumbSchema,
} from "@/lib/seo";
import styles from "../legal.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description:
    "Read the terms and conditions governing the software development, consulting, website content, and digital engineering services provided by DokTek.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className={styles.legalPage} data-no-ads="true">
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms & Conditions", path: "/terms" },
        ])}
      />
      <Navbar />

      <header className={styles.legalHero}>
        <div className="container">
          <div className={styles.legalLabel}>
            <span className={styles.legalDot} />
            LEGAL AGREEMENT
          </div>
          <h1 className={styles.legalHeading}>Terms &amp; Conditions</h1>
          <p className={styles.legalMeta}>Last updated: December 24, 2026</p>
        </div>
      </header>

      <main className="container">
        <div className={styles.legalContainer}>
          <div className={styles.legalBody}>
            <section className={styles.legalSection}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>01.</span> Acceptance of Terms
              </h2>
              <p>
                By accessing our website or engaging DokTek for custom software development, web applications, mobile apps, or consulting services, you agree to be bound by these Terms &amp; Conditions and any project-specific Statement of Work (SOW).
              </p>
            </section>

            <section className={styles.legalSection}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>02.</span> Scope of Services
              </h2>
              <p>
                DokTek provides custom software engineering, UI/UX design, mobile and web development, AI integrations, and ongoing technical support. Specific project milestones, deliverables, timelines, and payment structures are defined in mutual project agreements.
              </p>
            </section>

            <section className={styles.legalSection}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>03.</span> Intellectual Property Rights
              </h2>
              <p>
                Upon receipt of full payment for completed development services, all custom source code, design assets, and deliverables created specifically for the client become the exclusive intellectual property of the client, unless agreed otherwise in writing.
              </p>
            </section>

            <section className={styles.legalSection}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>04.</span> Client Responsibilities
              </h2>
              <p>To ensure project success and timely delivery, clients agree to:</p>
              <ul className={styles.legalList}>
                <li>Provide necessary brand assets, API credentials, and content in a timely manner.</li>
                <li>Participate in scheduled sprint reviews, milestone approvals, and user acceptance testing (UAT).</li>
                <li>Ensure all materials and third-party tools provided do not infringe on any intellectual property laws.</li>
              </ul>
            </section>

            <section className={styles.legalSection}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>05.</span> Warranties &amp; Maintenance
              </h2>
              <p>
                DokTek provides a standard bug-fix warranty period following project deployment to ensure deliverables function according to agreed specifications. Extended maintenance, security monitoring, and feature upgrades are covered under dedicated support retainers.
              </p>
            </section>

            <section className={styles.legalSection}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>06.</span> Informational Content Disclaimer
              </h2>
              <p>
                Technical articles, cost ranges, and architecture guides published on DokTek&apos;s blog are provided for educational and informational purposes. Indicative price ranges and architectural comparisons should be evaluated against your specific project requirements before making purchasing or engineering commitments.
              </p>
            </section>

            <section className={styles.legalSection}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>07.</span> Limitation of Liability
              </h2>
              <p>
                In no event shall DokTek be liable for any indirect, incidental, or consequential damages resulting from third-party server downtime, third-party API changes, or unauthorized modifications made to the codebase by external parties.
              </p>
            </section>

            <section className={styles.legalSection}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>08.</span> Contact Information
              </h2>
              <p>
                For questions regarding contracts, service agreements, or these Terms &amp; Conditions, please contact:
              </p>
              <div className={styles.legalContactBox}>
                <h3 className={styles.contactBoxTitle}>DokTek Legal &amp; Contracts</h3>
                <p>
                  Email:{" "}
                  <a
                    href={`mailto:${SITE_EMAIL}`}
                    className={styles.contactEmailLink}
                  >
                    {SITE_EMAIL}
                  </a>
                </p>
                <p>Location: India (Global Delivery)</p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
