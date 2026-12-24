import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Compass,
  Cpu,
  Layout,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import ContentPageAdSense from "@/components/ContentPageAdSense";
import {
  SITE_EMAIL,
  SITE_LINKEDIN,
  buildPageMetadata,
  getBreadcrumbSchema,
} from "@/lib/seo";
import styles from "../content-pages.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "About DokTek — Engineering Team, Mission & Process",
  description:
    "Learn about DokTek, an India-based software development company delivering web applications, mobile apps, e-commerce stores, SaaS platforms, AI automation, and practical technical guides for global businesses.",
  path: "/about",
  keywords: [
    "About DokTek",
    "DokTek software development",
    "software engineering company India",
    "Next.js development team",
  ],
});

const coreValues = [
  {
    title: "Clarity Over Complexity",
    desc: "We favor clean, readable architectures and proven technologies over unnecessary abstraction so products stay fast to evolve long after launch.",
    icon: Layout,
    accent: "blue" as const,
  },
  {
    title: "Full-Stack Ownership",
    desc: "From frontend UI tokens and accessible HTML to REST APIs, database schemas, and email/payment integrations, we engineer systems as cohesive wholes.",
    icon: Code2,
    accent: "orange" as const,
  },
  {
    title: "Security & Privacy by Default",
    desc: "Server-side validation, rate-limited endpoints, least-privilege database access, and transparent privacy disclosures are built into every deliverable.",
    icon: ShieldCheck,
    accent: "blue" as const,
  },
  {
    title: "Practical Innovation",
    desc: "Whether applying AI automation or modernizing legacy workflows, we adopt new capabilities where they solve concrete operational problems.",
    icon: Sparkles,
    accent: "orange" as const,
  },
];

const workflowSteps = [
  {
    step: "Phase 01",
    title: "Discovery & Technical Scoping",
    desc: "We map business goals, user flows, edge cases, and integration dependencies before committing to timelines or code.",
  },
  {
    step: "Phase 02",
    title: "Architecture & UI Design",
    desc: "We define responsive component systems, database schemas, API contracts, and SEO structure upfront.",
  },
  {
    step: "Phase 03",
    title: "Iterative Engineering & QA",
    desc: "Features ship incrementally to staging environments with strict TypeScript safety, cross-device checks, and transparent updates.",
  },
  {
    step: "Phase 04",
    title: "Launch, Handover & Care",
    desc: "Upon completion, clients own their custom code and infrastructure, backed by optional ongoing maintenance and optimization.",
  },
];

const techGroups = [
  {
    label: "Frontend & Mobile",
    items: ["React", "Next.js", "TypeScript", "Flutter", "React Native", "Webflow"],
  },
  {
    label: "Backend & CMS",
    items: ["Node.js", "Python", "PHP", "Laravel", "Java", "WordPress", "Shopify", "WooCommerce"],
  },
  {
    label: "Data, Cloud & AI",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Firebase", "OpenAI", "AWS", "Google Cloud", "Docker"],
  },
];

export default function AboutPage() {
  return (
    <div className={styles.pageShell}>
      <ContentPageAdSense />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />
      <Navbar />

      <header className={styles.pageHero}>
        <div className="container">
          <div className={styles.heroInner}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
              <Link href="/">Home</Link>
              <span className={styles.breadcrumbSep}>/</span>
              <span className={styles.breadcrumbCurrent}>About Us</span>
            </nav>

            <div className={styles.pillBadgeBlue}>
              <span className={styles.pillDotBlue} />
              ABOUT DOKTEK
            </div>

            <h1 className={styles.pageHeading}>
              Engineering Reliable <span>Digital Products</span> From Start to
              Finish.
            </h1>

            <p className={styles.pageSub}>
              DokTek is a software development company based in India serving
              businesses globally. We design, engineer, and maintain web
              applications, mobile apps, e-commerce storefronts, custom
              software, and AI automation systems — and we publish practical
              engineering guides to help founders make sound technical
              decisions.
            </p>

            <div className={styles.btnRow}>
              <Link href="/services" className={styles.btnPrimary}>
                <span>Explore Our Services</span>
                <ArrowRight size={17} />
              </Link>
              <Link href="/blog" className={styles.btnSecondary}>
                <BookOpen size={16} />
                <span>Read Technical Guides</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className={`container ${styles.pageMain}`}>
        {/* Mission & What We Do */}
        <section className={styles.glassPanel}>
          <h2 className={styles.sectionHeading}>Who We Are &amp; What Drives Us</h2>
          <p className={styles.proseP}>
            Software projects rarely fail because of a missing programming
            language feature — they stall when business requirements, user
            experience, and technical architecture are treated as separate
            silos. DokTek was built to bridge that gap with direct, practical
            engineering.
          </p>
          <p className={styles.proseP}>
            We work with startups launching their first digital product as well
            as established businesses modernizing legacy portals, automating
            internal workflows, or scaling online commerce. Every engagement
            emphasizes clean source code ownership, measurable usability across
            mobile and desktop devices, and transparent communication throughout
            development.
          </p>
          <p className={styles.proseP} style={{ marginBottom: 0 }}>
            Alongside client delivery, DokTek maintains an open{" "}
            <Link href="/blog" style={{ color: "var(--blue-electric)", fontWeight: 700 }}>
              Engineering Knowledge Hub
            </Link>{" "}
            covering realistic software budgeting, technology stack decisions,
            database architecture, security hygiene, and performance tuning —
            giving business owners and developers actionable resources before
            they write a single line of code.
          </p>
        </section>

        {/* Core Engineering Principles */}
        <section className={styles.sectionBlock}>
          <h2 className={styles.sectionHeading}>Our Engineering Principles</h2>
          <p className={styles.sectionLead}>
            Four practical standards that shape how we design interfaces, write
            code, and support production systems.
          </p>

          <div className={styles.gridTwo}>
            {coreValues.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className={styles.glassCard}>
                  <div
                    className={
                      item.accent === "blue"
                        ? styles.iconBoxBlue
                        : styles.iconBoxOrange
                    }
                  >
                    <Icon size={21} strokeWidth={2.2} />
                  </div>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardText}>{item.desc}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* How We Work */}
        <section className={styles.sectionBlock}>
          <h2 className={styles.sectionHeading}>How DokTek Delivers Projects</h2>
          <p className={styles.sectionLead}>
            A transparent four-phase process designed to eliminate ambiguity and
            keep stakeholders informed at every milestone.
          </p>

          <div className={styles.processGrid}>
            {workflowSteps.map((phase) => (
              <div key={phase.step} className={styles.processCard}>
                <span className={styles.stepNum}>{phase.step}</span>
                <h3 className={styles.cardTitle}>{phase.title}</h3>
                <p className={styles.cardText}>{phase.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Technology Focus */}
        <section className={styles.sectionBlock}>
          <div className={styles.glassPanel}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
              <div className={styles.iconBoxBlue}>
                <Cpu size={20} strokeWidth={2.2} />
              </div>
              <h2 className={styles.sectionHeading} style={{ marginBottom: 0 }}>
                Production-Tested Technology Ecosystem
              </h2>
            </div>
            <p className={styles.sectionLead}>
              We select well-supported frameworks and databases suited to each
              project&apos;s scale, SEO needs, and long-term maintenance budget.
            </p>

            <div className={styles.gridThree}>
              {techGroups.map((group) => (
                <div key={group.label} className={styles.processCard}>
                  <h3 className={styles.cardTitle}>{group.label}</h3>
                  <div className={styles.tagRow}>
                    {group.items.map((tech) => (
                      <span key={tech} className={styles.tagChip}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Verified Company Details & Editorial Standards */}
        <section className={styles.sectionBlock}>
          <div className={styles.gridTwo}>
            <div className={styles.glassPanel}>
              <h2 className={styles.sectionHeading}>Editorial &amp; Transparency Standards</h2>
              <ul className={styles.checkList}>
                <li className={styles.checkListItem}>
                  <CheckCircle2 size={18} className={styles.checkIcon} />
                  <span>
                    Technical articles on DokTek are written to explain real
                    engineering trade-offs, security practices, and realistic
                    architecture options.
                  </span>
                </li>
                <li className={styles.checkListItem}>
                  <CheckCircle2 size={18} className={styles.checkIcon} />
                  <span>
                    We do not publish fabricated client statistics, invented
                    revenue multipliers, or misleading claims.
                  </span>
                </li>
                <li className={styles.checkListItem}>
                  <CheckCircle2 size={18} className={styles.checkIcon} />
                  <span>
                    Our privacy practices, third-party advertising disclosures,
                    and client IP ownership terms are documented openly in our{" "}
                    <Link href="/privacy" style={{ color: "var(--blue-electric)", fontWeight: 700 }}>
                      Privacy Policy
                    </Link>{" "}
                    and{" "}
                    <Link href="/terms" style={{ color: "var(--blue-electric)", fontWeight: 700 }}>
                      Terms &amp; Conditions
                    </Link>
                    .
                  </span>
                </li>
              </ul>
            </div>

            <div className={styles.glassPanel}>
              <h2 className={styles.sectionHeading}>Verified Company Information</h2>
              <ul className={styles.checkList}>
                <li className={styles.checkListItem}>
                  <Compass size={18} className={styles.checkIcon} />
                  <span>
                    <strong>Location &amp; Delivery:</strong> Based in India,
                    delivering remote software engineering globally.
                  </span>
                </li>
                <li className={styles.checkListItem}>
                  <Mail size={18} className={styles.checkIcon} />
                  <span>
                    <strong>Direct Email:</strong>{" "}
                    <a
                      href={`mailto:${SITE_EMAIL}`}
                      style={{ color: "var(--blue-electric)", fontWeight: 700 }}
                    >
                      {SITE_EMAIL}
                    </a>
                  </span>
                </li>
                <li className={styles.checkListItem}>
                  <CheckCircle2 size={18} className={styles.checkIcon} />
                  <span>
                    <strong>Official LinkedIn:</strong>{" "}
                    <a
                      href={SITE_LINKEDIN}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "var(--blue-electric)", fontWeight: 700 }}
                    >
                      linkedin.com/company/dok-tek
                    </a>
                  </span>
                </li>
              </ul>

              <div className={styles.btnRow}>
                <Link href="/case-studies" className={styles.btnSecondary}>
                  <span>View Case Studies</span>
                </Link>
                <Link href="/contact" className={styles.btnPrimary}>
                  <span>Start a Conversation</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
