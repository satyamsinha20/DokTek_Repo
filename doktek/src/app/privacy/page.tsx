import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import styles from "../legal.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy — DokTek",
  description:
    "Learn how DokTek collects, protects, and handles your data across our website and software development services.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className={styles.legalPage}>
      <Navbar />

      <header className={styles.legalHero}>
        <div className="container">
          <div className={styles.legalLabel}>
            <span className={styles.legalDot} />
            LEGAL INFORMATION
          </div>
          <h1 className={styles.legalHeading}>Privacy Policy</h1>
          <p className={styles.legalMeta}>Last updated: August 2026</p>
        </div>
      </header>

      <main className="container">
        <div className={styles.legalContainer}>
          <div className={styles.legalBody}>
            <section className={styles.legalSection}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>01.</span> Introduction
              </h2>
              <p>
                Welcome to DokTek (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;). We respect your privacy and are committed to protecting any personal and business information you share with us through our website and consulting engagements.
              </p>
            </section>

            <section className={styles.legalSection}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>02.</span> Information We Collect
              </h2>
              <p>
                We may collect personal and project-related information directly from you when you interact with our website or contact us:
              </p>
              <ul className={styles.legalList}>
                <li><strong>Contact Details:</strong> Full name, email address, phone number, and company name.</li>
                <li><strong>Project Requirements:</strong> Scope documents, functional specifications, technical preferences, and budget estimates.</li>
                <li><strong>Technical Data:</strong> IP address, browser type, device information, and anonymous usage telemetry.</li>
              </ul>
            </section>

            <section className={styles.legalSection}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>03.</span> How We Use Your Information
              </h2>
              <p>The information we collect is utilized strictly to:</p>
              <ul className={styles.legalList}>
                <li>Respond to inquiries, project proposals, and quotation requests.</li>
                <li>Design, develop, test, and deliver custom digital solutions and software products.</li>
                <li>Provide ongoing maintenance, technical support, and critical security updates.</li>
                <li>Improve our website performance, user experience, and technical infrastructure.</li>
              </ul>
            </section>

            <section className={styles.legalSection}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>04.</span> Data Protection &amp; Confidentiality
              </h2>
              <p>
                We implement industry-standard encryption, secure cloud architecture, and strict internal access controls to safeguard your proprietary data and codebases. We do not sell, rent, or trade your personal data to third parties.
              </p>
            </section>

            <section className={styles.legalSection}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>05.</span> Third-Party Services
              </h2>
              <p>
                Our solutions may integrate with third-party tools, payment gateways, and cloud providers (such as AWS, Google Cloud, Stripe, OpenAI). We encourage clients to review the respective privacy policies of these third-party services.
              </p>
            </section>

            <section className={styles.legalSection}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>06.</span> Contact Us
              </h2>
              <p>
                If you have questions, concerns, or requests regarding this Privacy Policy, please reach out to our privacy team:
              </p>
              <div className={styles.legalContactBox}>
                <h3 className={styles.contactBoxTitle}>DokTek Privacy Officer</h3>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:skumarsinha1979@gmail.com"
                    className={styles.contactEmailLink}
                  >
                    skumarsinha1979@gmail.com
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
