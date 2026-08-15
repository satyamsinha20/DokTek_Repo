import Link from "next/link";
import { Layout, Code2, Cpu, Sparkles, ArrowRight } from "lucide-react";
import styles from "./About.module.css";

const highlights = [
  "Design",
  "Development",
  "Technology",
  "Innovation",
];

const pillars = [
  {
    title: "Modern UI/UX Design",
    desc: "Intuitive, clean, and engaging interfaces crafted around user behavior and conversion.",
    icon: Layout,
    colorClass: styles.iconBlue,
  },
  {
    title: "Full-Stack Development",
    desc: "Robust, high-performance web, mobile, and custom applications built with modern stacks.",
    icon: Code2,
    colorClass: styles.iconOrange,
  },
  {
    title: "Scalable Technology",
    desc: "Cloud-first architecture and resilient infrastructure that effortlessly grows with your business.",
    icon: Cpu,
    colorClass: styles.iconBlue,
  },
  {
    title: "AI & Innovation",
    desc: "Intelligent automation and AI-driven capabilities to supercharge your digital products.",
    icon: Sparkles,
    colorClass: styles.iconOrange,
  },
];

export default function About() {
  return (
    <section id="about" className={styles.aboutSection}>
      <div className="container">
        <div className={styles.aboutGrid}>

          {/* ─── LEFT: CONTENT ─── */}
          <div className={styles.aboutContent}>
            {/* Small Label */}
            <div className={styles.aboutLabel}>
              <span className={styles.aboutDot} />
              WHO WE ARE
            </div>

            {/* Heading */}
            <h2 className={styles.aboutHeading}>
              We Turn Ideas Into{" "}
              <span>Digital Products.</span>
            </h2>

            {/* Description */}
            <p className={styles.aboutDesc}>
              DokTek is a software development company focused on building modern,
              scalable, and business-driven digital solutions. From websites and
              mobile apps to eCommerce platforms, custom software, and AI-powered
              solutions, we help businesses turn their ideas into reality.
            </p>

            {/* Short Highlight Bar */}
            <div className={styles.highlightBar}>
              {highlights.map((item, idx) => (
                <span key={item} style={{ display: "contents" }}>
                  <span className={styles.highlightItem}>{item}</span>
                  {idx < highlights.length - 1 && (
                    <span className={styles.highlightDivider}>•</span>
                  )}
                </span>
              ))}
            </div>

            {/* Button */}
            <Link href="#services" className={styles.aboutBtn} id="about-more-btn">
              <span>More About DokTek</span>
              <ArrowRight size={16} strokeWidth={2.4} />
            </Link>
          </div>

          {/* ─── RIGHT: PILLARS MATRIX ─── */}
          <div className={styles.pillarsGrid}>
            {pillars.map((pillar) => {
              const IconComp = pillar.icon;
              return (
                <div key={pillar.title} className={styles.pillarCard}>
                  <div className={`${styles.pillarIconWrap} ${pillar.colorClass}`}>
                    <IconComp size={22} strokeWidth={2.2} />
                  </div>
                  <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                  <p className={styles.pillarText}>{pillar.desc}</p>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
