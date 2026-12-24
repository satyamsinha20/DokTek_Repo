import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import {
  SITE_EMAIL,
  SITE_URL,
  buildPageMetadata,
  getBreadcrumbSchema,
} from "@/lib/seo";
import styles from "../legal.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy — Data, Cookies & Google AdSense Disclosures",
  description:
    "Read DokTek's Privacy Policy covering contact form data, OTP verification, cookies, Google AdSense third-party advertising vendors, personalized ad opt-out options, and user privacy rights.",
  path: "/privacy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className={styles.legalPage} data-no-ads="true">
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ])}
      />
      <Navbar />

      <header className={styles.legalHero}>
        <div className="container">
          <div className={styles.legalLabel}>
            <span className={styles.legalDot} />
            LEGAL &amp; PRIVACY DISCLOSURES
          </div>
          <h1 className={styles.legalHeading}>Privacy Policy</h1>
          <p className={styles.legalMeta}>
            Last updated: December 24, 2026 &bull; Applies to {SITE_URL}
          </p>
        </div>
      </header>

      <main className="container">
        <div className={styles.legalContainer}>
          <div className={styles.legalBody}>
            <section className={styles.legalSection}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>01.</span>{" "}
                Introduction
              </h2>
              <p>
                Welcome to DokTek (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or
                &ldquo;us&rdquo;), operating at{" "}
                <strong>https://doktek.in</strong>. We respect your privacy and
                are committed to being transparent about how we collect, use,
                and safeguard personal information across our website, technical
                guides, inquiry forms, and software development engagements.
              </p>
            </section>

            <section className={styles.legalSection}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>02.</span>{" "}
                Information We Collect
              </h2>
              <p>
                We collect information directly from you when you submit an
                inquiry or interact with our website:
              </p>
              <ul className={styles.legalList}>
                <li>
                  <strong>Contact &amp; Inquiry Details:</strong> Name, email
                  address, requested service category, and project description
                  submitted via our{" "}
                  <Link href="/contact" className={styles.contactEmailLink}>
                    Contact page
                  </Link>
                  .
                </li>
                <li>
                  <strong>OTP Verification Logs:</strong> To prevent automated
                  spam, we temporarily store time-bound one-time passcodes
                  (OTPs), verification timestamps, and rate-limit records
                  associated with your email address.
                </li>
                <li>
                  <strong>Technical &amp; Usage Data:</strong> Standard server
                  and browser telemetry such as IP address, browser type, device
                  category, referring URL, and pages visited.
                </li>
              </ul>
            </section>

            <section className={styles.legalSection}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>03.</span> How We
                Use Your Information
              </h2>
              <p>We use collected information strictly to:</p>
              <ul className={styles.legalList}>
                <li>
                  Verify email ownership via OTP and respond to project
                  inquiries, proposals, and technical consultations.
                </li>
                <li>
                  Deliver custom software engineering, web/mobile development,
                  and ongoing maintenance services.
                </li>
                <li>
                  Protect our APIs and inquiry endpoints against spam, abuse,
                  and excessive automated requests.
                </li>
                <li>
                  Maintain, secure, and improve website usability, performance,
                  and educational content quality.
                </li>
              </ul>
            </section>

            <section className={styles.legalSection}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>04.</span> Cookies
                &amp; Similar Technologies
              </h2>
              <p>
                Cookies are small text files stored in your browser. DokTek and
                its authorized third-party partners may use cookies and local
                storage for:
              </p>
              <ul className={styles.legalList}>
                <li>
                  <strong>Essential Functionality:</strong> Remembering your
                  cookie preference choices and ensuring reliable site
                  navigation.
                </li>
                <li>
                  <strong>Advertising &amp; Measurement:</strong> Where
                  advertising is enabled on educational or informational pages,
                  third-party advertising partners may set or read cookies to
                  measure ad performance, limit ad frequency, and serve relevant
                  advertisements.
                </li>
              </ul>
              <p>
                You can control or delete cookies at any time through your
                browser settings. Please note that disabling cookies may affect
                certain third-party features.
              </p>
            </section>

            <section className={styles.legalSection}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>05.</span> Google
                AdSense &amp; Third-Party Advertising Vendors
              </h2>
              <p>
                DokTek participates in <strong>Google AdSense</strong>{" "}
                (authorized publisher ID <code>pub-2223719271139945</code>,
                listed in our{" "}
                <a href="/ads.txt" className={styles.contactEmailLink}>
                  ads.txt
                </a>{" "}
                file) to support our free technical articles and educational
                resources. Ads are intentionally excluded from non-content
                screens such as our Contact form, OTP confirmation states, legal
                pages, and error screens.
              </p>
              <ul className={styles.legalList}>
                <li>
                  <strong>Third-Party Vendors:</strong> Third-party vendors,
                  including Google, use cookies to serve ads based on a
                  visitor&apos;s prior visits to <strong>doktek.in</strong> or
                  other websites across the internet.
                </li>
                <li>
                  <strong>Personalized Advertising:</strong> Google&apos;s use
                  of advertising cookies enables Google and its partners to
                  serve personalized ads to visitors based on their browsing
                  activity across this site and other sites on the web.
                </li>
                <li>
                  <strong>How Google Uses Information:</strong> You can review
                  how Google collects and processes data from partner sites at{" "}
                  <a
                    href="https://policies.google.com/technologies/partner-sites"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.contactEmailLink}
                  >
                    Google Privacy &amp; Terms (Partner Sites)
                  </a>
                  .
                </li>
              </ul>
            </section>

            <section className={styles.legalSection}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>06.</span>{" "}
                Personalized Ad Opt-Out &amp; Consent Choices
              </h2>
              <p>
                Visitors have direct control over personalized advertising and
                cookie preferences:
              </p>
              <ul className={styles.legalList}>
                <li>
                  <strong>Google Ad Settings:</strong> Opt out of personalized
                  advertising served by Google at{" "}
                  <a
                    href="https://adssettings.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.contactEmailLink}
                  >
                    adssettings.google.com
                  </a>
                  .
                </li>
                <li>
                  <strong>Industry Opt-Out Tools:</strong> Opt out of many
                  third-party vendors&apos; use of cookies for personalized
                  advertising via{" "}
                  <a
                    href="https://www.aboutads.info/choices/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.contactEmailLink}
                  >
                    aboutads.info/choices
                  </a>{" "}
                  (US/Global) or{" "}
                  <a
                    href="https://www.youronlinechoices.eu/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.contactEmailLink}
                  >
                    youronlinechoices.eu
                  </a>{" "}
                  (Europe).
                </li>
                <li>
                  <strong>Regional Consent Rights:</strong> Visitors in the
                  European Economic Area (EEA), the United Kingdom, Switzerland,
                  California (CCPA/CPRA), and India (Digital Personal Data
                  Protection framework) may exercise applicable rights to
                  consent, withdraw consent, access, correct, or request
                  deletion of personal data held by DokTek.
                </li>
              </ul>
            </section>

            <section className={styles.legalSection}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>07.</span> Data
                Protection, Retention &amp; Third-Party Services
              </h2>
              <p>
                We implement HTTPS encryption, secure cloud database controls,
                and strict internal access practices to protect client inquiries
                and project communications. We do not sell, rent, or trade your
                contact form submissions to third-party data brokers.
              </p>
              <p>
                Our website and client deliverables may rely on trusted
                infrastructure providers (such as cloud hosting, managed
                databases, and email delivery services). We retain inquiry
                records only as long as reasonably needed to respond to your
                request, maintain client communications, or comply with legal
                obligations.
              </p>
            </section>

            <section className={styles.legalSection}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>08.</span>{" "}
                Children&apos;s Privacy &amp; Policy Updates
              </h2>
              <p>
                DokTek&apos;s website, software engineering services, and
                technical articles are intended for a general business and
                developer audience and are not directed to children under the
                age of 13. We may update this Privacy Policy periodically to
                reflect operational, regulatory, or advertising changes; the
                &ldquo;Last updated&rdquo; date at the top indicates the latest
                revision.
              </p>
            </section>

            <section className={styles.legalSection}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>09.</span> Contact
                Us About Privacy
              </h2>
              <p>
                If you have questions about this Privacy Policy, cookies,
                Google AdSense disclosures, or wish to request access or
                deletion of your submitted inquiry data, please contact:
              </p>
              <div className={styles.legalContactBox}>
                <h3 className={styles.contactBoxTitle}>
                  DokTek Privacy &amp; Data Protection Contact
                </h3>
                <p>
                  Email:{" "}
                  <a
                    href={`mailto:${SITE_EMAIL}`}
                    className={styles.contactEmailLink}
                  >
                    {SITE_EMAIL}
                  </a>
                </p>
                <p>Website: https://doktek.in</p>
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
