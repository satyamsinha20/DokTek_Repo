import Link from "next/link";
import { Zap, Headphones, TrendingUp } from "lucide-react";
import styles from "./Hero.module.css";

const tags = [
  "Web Development",
  "Mobile Apps",
  "eCommerce",
  "Custom Software",
  "AI Solutions",
];

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className="container">
        <div className={styles.heroGrid}>

          {/* ── LEFT — Image Visual ── */}
          <div className={styles.heroImage}>
            <div className={styles.heroImageWrapper}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://res.cloudinary.com/dyzqidpfx/image/upload/v1786800873/hero-visual_bvg3di.jpg"
                alt="DokTek Digital Solutions — Laptop and Mobile Dashboard UI"
                fetchPriority="high"
              />
            </div>

            {/* Floating feature cards (No Emojis, Sleek SVG Icons) */}
            <div className={`${styles.floatCard} ${styles.floatCardTop}`}>
              <div className={`${styles.iconWrap} ${styles.iconOrange}`}>
                <Zap size={16} strokeWidth={2.5} />
              </div>
              <div>
                <div className={styles.floatLabel}>Agile &amp; Rapid</div>
                <div className={styles.floatValue}>Fast Development</div>
              </div>
            </div>

            <div className={`${styles.floatCard} ${styles.floatCardMid}`}>
              <div className={`${styles.iconWrap} ${styles.iconBlue}`}>
                <Headphones size={16} strokeWidth={2.5} />
              </div>
              <div>
                <div className={styles.floatLabel}>Complete Lifecycle</div>
                <div className={styles.floatValue}>End-to-End Support</div>
              </div>
            </div>

            <div className={`${styles.floatCard} ${styles.floatCardBottom}`}>
              <div className={`${styles.iconWrap} ${styles.iconNavy}`}>
                <TrendingUp size={16} strokeWidth={2.5} />
              </div>
              <div>
                <div className={styles.floatLabel}>Built to Grow</div>
                <div className={styles.floatValue}>Scalable Architecture</div>
              </div>
            </div>
          </div>

          {/* ── RIGHT — Content ── */}
          <div className={styles.heroContent}>

            {/* Label pill */}
            <div className={styles.heroLabel}>
              <span className={styles.heroDot} />
              Digital Solutions &nbsp;•&nbsp; Development &nbsp;•&nbsp; Innovation
            </div>

            {/* Heading */}
            <h1 className={styles.heroHeading}>
              We Build Digital Solutions That{" "}
              <span>Move Your Business Forward.</span>
            </h1>

            {/* Description */}
            <p className={styles.heroDesc}>
              Websites, mobile apps, eCommerce platforms, custom software and
              AI-powered solutions —{" "}
              <strong>built around your business needs.</strong>
            </p>

            {/* CTA Buttons */}
            <div className={styles.heroButtons}>
              <Link href="/contact" className={styles.btnPrimary} id="hero-cta-primary">
                Start a Project →
              </Link>
            </div>

            {/* Service tags */}
            <div className={styles.heroTags}>
              {tags.map((tag, i) => (
                <span key={tag} style={{ display: "contents" }}>
                  <span className={styles.heroTag}>{tag}</span>
                  {i < tags.length - 1 && (
                    <span className={styles.heroTagDivider}>•</span>
                  )}
                </span>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
