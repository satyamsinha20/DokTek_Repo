import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./CTA.module.css";

export default function CTA() {
  return (
    <section className={styles.ctaSection}>
      <div className="container">
        <div className={styles.ctaContainer}>
          {/* Small Label */}
          <div className={styles.ctaLabel}>
            <span className={styles.ctaDot} />
            BUILD. INNOVATE. GROW.
          </div>

          {/* Heading */}
          <h2 className={styles.ctaHeading}>
            What Will You Build{" "}
            <span>With DokTek?</span>
          </h2>

          {/* Description */}
          <p className={styles.ctaDesc}>
            Whether it’s a website, app, software, e-commerce platform, or AI
            solution — we’re ready to build it.
          </p>

          {/* Button */}
          <Link href="/contact" className={styles.ctaBtn} id="cta-lets-talk-btn">
            <span>Let’s Talk</span>
            <ArrowRight size={18} strokeWidth={2.4} />
          </Link>
        </div>
      </div>
    </section>
  );
}
