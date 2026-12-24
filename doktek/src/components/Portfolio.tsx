import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { caseStudiesData, verifiedClients } from "@/data/caseStudies";
import styles from "./Portfolio.module.css";

export default function Portfolio() {
  const featuredStudies = caseStudiesData.slice(0, 3);

  return (
    <section id="work" className={styles.portfolioSection}>
      <div className="container">
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className={styles.workLabel}>
            <span className={styles.workDot} />
            OUR WORK &amp; CASE STUDIES
          </div>
          <h2 className={styles.workHeading}>
            Ideas We’ve Turned Into{" "}
            <span>Digital Experiences.</span>
          </h2>
          <p className={styles.workSub}>
            Trusted by growing brands and backed by transparent engineering
            case studies detailing real architectures and technical trade-offs.
          </p>
        </div>

        {/* Single Row 6-Client Grid (Verified Client Names) */}
        <div className={styles.clientsRow}>
          {verifiedClients.map((client) => (
            <div key={client} className={styles.clientCard}>
              <span className={styles.clientName}>{client}</span>
            </div>
          ))}
        </div>

        {/* Featured Engineering Case Studies */}
        <div className={styles.caseGrid}>
          {featuredStudies.map((study) => (
            <article key={study.slug} className={styles.caseCard}>
              <span className={styles.caseCategory}>{study.category}</span>
              <h3 className={styles.caseTitle}>
                <Link href={`/case-studies/${study.slug}`}>{study.title}</Link>
              </h3>
              <p className={styles.caseSummary}>{study.summary}</p>
              <div className={styles.caseStack}>
                {study.techStack.slice(0, 4).map((tech) => (
                  <span key={tech} className={styles.caseTechPill}>
                    {tech}
                  </span>
                ))}
              </div>
              <Link
                href={`/case-studies/${study.slug}`}
                className={styles.caseLink}
              >
                <Layers size={14} />
                <span>Read Case Study</span>
                <ArrowRight size={14} />
              </Link>
            </article>
          ))}
        </div>

        <div className={styles.portfolioFooter}>
          <Link href="/case-studies" className={styles.viewAllBtn}>
            <span>Explore All Case Studies</span>
            <ArrowRight size={16} strokeWidth={2.4} />
          </Link>
        </div>
      </div>
    </section>
  );
}
