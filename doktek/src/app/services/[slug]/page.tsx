import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, CheckCircle2, Layers } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import ServiceIcon from "@/components/ServiceIcon";
import ContentPageAdSense from "@/components/ContentPageAdSense";
import { getServiceBySlug, servicesData } from "@/data/services";
import { getArticlesBySlugs } from "@/data/blog";
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  getFaqSchema,
  getServiceSchema,
} from "@/lib/seo";
import styles from "../../content-pages.module.css";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
      robots: { index: false, follow: true },
    };
  }

  return buildPageMetadata({
    title: `${service.title} Services — Architecture, Process & FAQs`,
    description: `${service.shortDesc} Explore DokTek's deliverables, engineering process, practical examples, and recommended technology stack for ${service.title}.`,
    path: `/services/${service.slug}`,
    keywords: [
      service.title,
      `${service.title} India`,
      service.category,
      ...service.technologies.slice(0, 4),
    ],
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedArticles = getArticlesBySlugs(service.relatedBlogSlugs);
  const relatedServices = service.relatedServiceSlugs
    .map((s) => getServiceBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className={styles.pageShell}>
      <ContentPageAdSense />
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
          getServiceSchema(service),
          getFaqSchema(service.faqs),
        ]}
      />
      <Navbar />

      <header className={styles.pageHero}>
        <div className="container">
          <div className={styles.heroInner}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
              <Link href="/">Home</Link>
              <span className={styles.breadcrumbSep}>/</span>
              <Link href="/services">Services</Link>
              <span className={styles.breadcrumbSep}>/</span>
              <span className={styles.breadcrumbCurrent}>{service.title}</span>
            </nav>

            <div
              className={
                service.colorType === "blue"
                  ? styles.pillBadgeBlue
                  : styles.pillBadgeOrange
              }
            >
              <span
                className={
                  service.colorType === "blue"
                    ? styles.pillDotBlue
                    : styles.pillDotOrange
                }
              />
              SERVICE {service.num} &bull; {service.category}
            </div>

            <h1 className={styles.pageHeading}>{service.title}</h1>
            <p className={styles.pageSub}>{service.heroTagline}</p>

            <div className={styles.btnRow}>
              <Link href="/contact" className={styles.btnPrimary}>
                <span>Discuss Your Project</span>
                <ArrowRight size={17} />
              </Link>
              <Link href="/case-studies" className={styles.btnSecondary}>
                <Layers size={16} />
                <span>View Engineering Case Studies</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className={`container ${styles.pageMain}`}>
        {/* Overview + Key Deliverables */}
        <section className={styles.gridTwo}>
          <div className={styles.glassPanel}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
              <div
                className={
                  service.colorType === "blue"
                    ? styles.iconBoxBlue
                    : styles.iconBoxOrange
                }
              >
                <ServiceIcon iconKey={service.iconKey} size={21} />
              </div>
              <h2 className={styles.sectionHeading} style={{ marginBottom: 0 }}>
                Service Overview
              </h2>
            </div>

            {service.overview.map((paragraph, index) => (
              <p
                key={index}
                className={styles.proseP}
                style={
                  index === service.overview.length - 1
                    ? { marginBottom: 0 }
                    : undefined
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className={styles.glassPanel}>
            <h2 className={styles.sectionHeading}>What We Deliver</h2>
            <p className={styles.proseP}>
              Concrete engineering deliverables included in our{" "}
              {service.title.toLowerCase()} engagements:
            </p>
            <ul className={styles.checkList}>
              {service.deliverables.map((item) => (
                <li key={item} className={styles.checkListItem}>
                  <CheckCircle2 size={18} className={styles.checkIcon} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Development Process */}
        <section className={styles.sectionBlock}>
          <h2 className={styles.sectionHeading}>Our Development Process</h2>
          <p className={styles.sectionLead}>
            How DokTek structures {service.title.toLowerCase()} from initial
            requirements to production release.
          </p>
          <div className={styles.processGrid}>
            {service.process.map((step) => (
              <div key={step.step} className={styles.processCard}>
                <span className={styles.stepNum}>Step {step.step}</span>
                <h3 className={styles.cardTitle}>{step.title}</h3>
                <p className={styles.cardText}>{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Practical Use Cases */}
        <section className={styles.sectionBlock}>
          <h2 className={styles.sectionHeading}>Common Business Use Cases</h2>
          <p className={styles.sectionLead}>
            Where organizations get the highest technical and operational value
            from {service.title.toLowerCase()}.
          </p>
          <div className={styles.gridTwo}>
            {service.useCases.map((uc) => (
              <article key={uc.title} className={styles.glassCard}>
                <h3 className={styles.cardTitle}>{uc.title}</h3>
                <p className={styles.cardText}>{uc.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Practical Architecture Example + Tech Stack */}
        <section className={styles.sectionBlock}>
          <div className={styles.glassPanel}>
            <span className={`${styles.tagChip} ${styles.tagChipBlue}`} style={{ marginBottom: "0.85rem" }}>
              PRACTICAL ARCHITECTURE EXAMPLE
            </span>
            <h2 className={styles.sectionHeading}>
              {service.practicalExample.title}
            </h2>
            <p className={styles.proseP}>
              <strong>Scenario:</strong> {service.practicalExample.scenario}
            </p>
            <p className={styles.proseP}>
              <strong>Recommended Architecture:</strong>{" "}
              {service.practicalExample.architecture}
            </p>

            <h3 className={styles.proseH3}>Key Engineering Considerations</h3>
            <ul className={styles.checkList}>
              {service.practicalExample.keyConsiderations.map((point) => (
                <li key={point} className={styles.checkListItem}>
                  <CheckCircle2 size={18} className={styles.checkIcon} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <h3 className={styles.proseH3}>Core Technologies Used</h3>
            <div className={styles.tagRow}>
              {service.technologies.map((tech) => (
                <span key={tech} className={styles.tagChip}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Service FAQs */}
        <section className={styles.sectionBlock}>
          <h2 className={styles.sectionHeading}>
            Frequently Asked Questions About {service.title}
          </h2>
          <div className={styles.faqList}>
            {service.faqs.map((faq) => (
              <article key={faq.question} className={styles.faqCard}>
                <h3 className={styles.faqQuestion}>{faq.question}</h3>
                <p className={styles.faqAnswer}>{faq.answer}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Related Engineering Articles */}
        {relatedArticles.length > 0 && (
          <section className={styles.sectionBlock}>
            <h2 className={styles.sectionHeading}>Related Technical Guides</h2>
            <p className={styles.sectionLead}>
              Dive deeper into costs, architecture trade-offs, and best
              practices from our engineering blog.
            </p>
            <div className={styles.gridThree}>
              {relatedArticles.map((article) => (
                <article key={article.slug} className={styles.glassCard}>
                  <span
                    className={`${styles.tagChip} ${styles.tagChipBlue}`}
                    style={{ width: "fit-content" }}
                  >
                    {article.category}
                  </span>
                  <h3 className={styles.cardTitle}>{article.title}</h3>
                  <p className={styles.cardText}>{article.excerpt}</p>
                  <Link
                    href={`/blog/${article.slug}`}
                    className={styles.cardLink}
                  >
                    <BookOpen size={15} />
                    <span>Read Guide ({article.readingTime})</span>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <section className={styles.sectionBlock}>
            <h2 className={styles.sectionHeading}>Related Services</h2>
            <div className={styles.gridThree}>
              {relatedServices.map((rel) => (
                <article key={rel.slug} className={styles.glassCard}>
                  <h3 className={styles.cardTitle}>{rel.title}</h3>
                  <p className={styles.cardText}>{rel.shortDesc}</p>
                  <Link
                    href={`/services/${rel.slug}`}
                    className={styles.cardLink}
                  >
                    <span>Explore {rel.title}</span>
                    <ArrowRight size={15} />
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* CTA Band */}
        <section className={styles.ctaBand}>
          <div className={styles.ctaBandContent}>
            <h2 className={styles.sectionHeading}>
              Planning a {service.title.toLowerCase()} project?
            </h2>
            <p className={styles.cardText}>
              Send us an overview of your goals, timeline, and existing stack.
              Our engineering team responds within 24 hours.
            </p>
          </div>
          <Link href="/contact" className={styles.btnPrimary}>
            <span>Start a Project</span>
            <ArrowRight size={17} />
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
