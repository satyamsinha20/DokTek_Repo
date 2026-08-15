import {
  Globe,
  ShoppingBag,
  Smartphone,
  Code2,
  Sparkles,
  CalendarCheck,
} from "lucide-react";
import styles from "./Solutions.module.css";

const solutions = [
  {
    num: "01",
    title: "Web & Business Solutions",
    category: "Web & Digital Presence",
    desc: "Modern corporate websites, landing pages, and interactive web portals built for high performance, brand credibility, and search visibility.",
    icon: Globe,
    colorType: "blue",
  },
  {
    num: "02",
    title: "E-Commerce Solutions",
    category: "Online Stores & Retail",
    desc: "Scalable multi-channel eCommerce platforms with seamless checkout, secure payment gateways, and automated inventory sync.",
    icon: ShoppingBag,
    colorType: "orange",
  },
  {
    num: "03",
    title: "Mobile App Solutions",
    category: "iOS & Android",
    desc: "Intuitive, feature-rich native and cross-platform apps designed to keep your customers engaged and connected on the go.",
    icon: Smartphone,
    colorType: "blue",
  },
  {
    num: "04",
    title: "Custom Software Solutions",
    category: "Bespoke Engineering",
    desc: "Tailor-made internal business tools, SaaS architectures, and cloud systems engineered specifically around your company workflows.",
    icon: Code2,
    colorType: "orange",
  },
  {
    num: "05",
    title: "AI & Automation Solutions",
    category: "Smart Tech & Workflows",
    desc: "AI chatbots, automated customer assistance, intelligent data processing, and workflow bots that eliminate repetitive manual tasks.",
    icon: Sparkles,
    colorType: "blue",
  },
  {
    num: "06",
    title: "Booking & Management Solutions",
    category: "Operations & Scheduling",
    desc: "Automated appointment scheduling, client booking portals, resource management, and CRM integrations to streamline operations.",
    icon: CalendarCheck,
    colorType: "orange",
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className={styles.solutionsSection}>
      <div className="container">
        {/* Header */}
        <div className={styles.sectionHeader}>
          <div className={styles.solutionsLabel}>
            <span className={styles.solutionsDot} />
            WHAT WE BUILD
          </div>
          <h2 className={styles.solutionsHeading}>
            Digital Solutions Built to{" "}
            <span>Solve Real Business Problems.</span>
          </h2>
          <p className={styles.solutionsSub}>
            We engineer high-performance platforms, products, and applications
            built precisely around your operational workflows.
          </p>
        </div>

        {/* 6 Solutions Grid */}
        <div className={styles.solutionsGrid}>
          {solutions.map((item) => {
            const IconComp = item.icon;
            const isBlue = item.colorType === "blue";

            return (
              <div key={item.title} className={styles.solutionCard}>
                <div className={styles.cardHeader}>
                  <div
                    className={`${styles.iconWrap} ${
                      isBlue ? styles.iconBlue : styles.iconOrange
                    }`}
                  >
                    <IconComp size={22} strokeWidth={2.2} />
                  </div>
                  <span className={styles.cardNum}>{item.num}</span>
                </div>

                <div className={styles.solutionInfo}>
                  <span className={styles.solutionTag}>{item.category}</span>
                  <h3 className={styles.solutionTitle}>{item.title}</h3>
                  <p className={styles.solutionDesc}>{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
