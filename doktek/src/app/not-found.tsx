import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Compass, Home, Layers, Mail } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import styles from "./content-pages.module.css";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you are looking for could not be found on DokTek. Explore our services, technical guides, case studies, or contact our team.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className={styles.pageShell} data-no-ads="true">
      <Navbar />

      <main className={`container ${styles.notFoundWrap}`}>
        <div className={styles.notFoundCard}>
          <div className={styles.pillBadgeOrange}>
            <span className={styles.pillDotOrange} />
            404 — PAGE NOT FOUND
          </div>
          <h1 className={styles.notFoundTitle}>
            We couldn&apos;t locate that page.
          </h1>
          <p className={styles.notFoundDesc}>
            The URL may have moved, been renamed, or never existed. Use one of
            the verified sections below to continue exploring DokTek.
          </p>

          <div className={styles.notFoundLinks}>
            <Link href="/" className={styles.btnPrimary}>
              <Home size={16} />
              <span>Back to Homepage</span>
            </Link>
            <Link href="/services" className={styles.btnSecondary}>
              <Layers size={16} />
              <span>Explore Services</span>
            </Link>
            <Link href="/blog" className={styles.btnSecondary}>
              <BookOpen size={16} />
              <span>Technical Guides</span>
            </Link>
            <Link href="/case-studies" className={styles.btnSecondary}>
              <Compass size={16} />
              <span>Case Studies</span>
            </Link>
            <Link href="/contact" className={styles.btnSecondary}>
              <Mail size={16} />
              <span>Contact Team</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
