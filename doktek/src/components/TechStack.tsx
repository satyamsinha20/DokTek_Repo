import styles from "./TechStack.module.css";

const technologies = [
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "PHP",
  "Laravel",
  "Java",
  "Flutter",
  "React Native",
  "WordPress",
  "Shopify",
  "WooCommerce",
  "Webflow",
  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "Firebase",
  "OpenAI",
  "AWS",
  "Google Cloud",
  "Docker",
];

export default function TechStack() {
  return (
    <section id="technology" className={styles.techSection}>
      <div className="container">
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className={styles.techLabel}>
            <span className={styles.techDot} />
            OUR TECHNOLOGY
          </div>
          <h2 className={styles.techHeading}>
            Built With the <span>Right Technology.</span>
          </h2>
          <p className={styles.techSub}>
            We build with modern, production-tested frameworks and cloud platforms
            engineered for speed, security, and long-term scalability.
          </p>
        </div>

        {/* Simple Clean Floating Tech Pills */}
        <div className={styles.techCloud}>
          {technologies.map((tech) => (
            <span key={tech} className={styles.techPill}>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
