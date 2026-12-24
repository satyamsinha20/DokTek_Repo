import Link from "next/link";
import { Mail } from "lucide-react";
import styles from "./Footer.module.css";

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog & Guides", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  { label: "Web Development", href: "/services/web-development" },
  { label: "Mobile App Development", href: "/services/mobile-app-development" },
  { label: "E-Commerce", href: "/services/ecommerce" },
  { label: "Custom Software", href: "/services/custom-software" },
  { label: "AI & Automation", href: "/services/ai-automation" },
  { label: "SaaS Development", href: "/services/saas-development" },
];

const exploreLinks = [
  { label: "Solutions", href: "/#solutions" },
  { label: "Technologies", href: "/#technology" },
  { label: "Engineering Blog", href: "/blog" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "FAQ", href: "/#faq" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerInner}`}>
        <div className={styles.footerGrid}>

          {/* ── Brand Column ── */}
          <div className={styles.brandCol}>
            <Link href="/" aria-label="DokTek Home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://res.cloudinary.com/dyzqidpfx/image/upload/v1786795750/doktek-logo_w9lnoj.png"
                alt="DokTek Logo"
                className={styles.logoImg}
              />
            </Link>
            <p className={styles.brandDesc}>
              Modern software development, web, mobile, custom platforms, AI
              solutions, and practical engineering guides built to move your
              business forward.
            </p>

            {/* Verified Social & Direct Contact Icons Only (No placeholder '#' links) */}
            <div className={styles.socialRow}>
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/company/dok-tek"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialIconBtn}
                aria-label="DokTek on LinkedIn"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>

              {/* Email */}
              <a
                href="mailto:doktek2026@gmail.com"
                className={styles.socialIconBtn}
                aria-label="Email DokTek"
              >
                <Mail size={17} strokeWidth={2} />
              </a>
            </div>
          </div>

          {/* ── Col 1: Company ── */}
          <div className={styles.linkCol}>
            <h4 className={styles.colHeading}>Company</h4>
            <ul className={styles.linkList}>
              {companyLinks.map((item) => (
                <li key={item.label} className={styles.linkItem}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 2: Services ── */}
          <div className={styles.linkCol}>
            <h4 className={styles.colHeading}>Services</h4>
            <ul className={styles.linkList}>
              {serviceLinks.map((item) => (
                <li key={item.label} className={styles.linkItem}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 3: Explore ── */}
          <div className={styles.linkCol}>
            <h4 className={styles.colHeading}>Explore</h4>
            <ul className={styles.linkList}>
              {exploreLinks.map((item) => (
                <li key={item.label} className={styles.linkItem}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 4: Contact ── */}
          <div className={styles.linkCol}>
            <h4 className={styles.colHeading}>Contact</h4>
            <div className={styles.contactInfo}>
              <a
                href="mailto:doktek2026@gmail.com"
                className={styles.contactEmailLink}
              >
                <Mail size={14} />
                <span>doktek2026@gmail.com</span>
              </a>
              <div className={styles.contactBadge}>
                <span>India &bull; Global Delivery</span>
              </div>
            </div>
          </div>

        </div>

        {/* ── Bottom Copyright & Legal ── */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            &copy; 2026 DokTek. All Rights Reserved.
          </p>

          <div className={styles.legalLinks}>
            <Link href="/privacy" className={styles.legalLink}>
              Privacy Policy
            </Link>
            <span className={styles.legalDivider}>&bull;</span>
            <Link href="/terms" className={styles.legalLink}>
              Terms &amp; Conditions
            </Link>
            <span className={styles.legalDivider}>&bull;</span>
            <Link href="/sitemap.xml" className={styles.legalLink}>
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
