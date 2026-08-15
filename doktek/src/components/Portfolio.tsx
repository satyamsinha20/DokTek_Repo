import styles from "./Portfolio.module.css";

const clients = [
  "KSDA",
  "ROHTAS PATRIKA",
  "SHIBHU GIFT",
  "CODEDGE",
  "TECH VERTOS",
  "SABAL",
];

export default function Portfolio() {
  return (
    <section id="work" className={styles.portfolioSection}>
      <div className="container">
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className={styles.workLabel}>
            <span className={styles.workDot} />
            OUR WORK
          </div>
          <h2 className={styles.workHeading}>
            Ideas We’ve Turned Into{" "}
            <span>Digital Experiences.</span>
          </h2>
          <p className={styles.workSub}>
            Explore some of the trusted businesses and brands we’ve engineered
            powerful digital solutions for.
          </p>
        </div>

        {/* Single Row 6-Client Grid */}
        <div className={styles.clientsRow}>
          {clients.map((client) => (
            <div key={client} className={styles.clientCard}>
              <span className={styles.clientName}>{client}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
