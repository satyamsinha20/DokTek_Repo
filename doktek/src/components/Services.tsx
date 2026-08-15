"use client";

import { useState, useEffect } from "react";
import {
  Globe,
  Smartphone,
  Code2,
  ShoppingCart,
  FileCode2,
  ShoppingBag,
  Palette,
  Bot,
  Webhook,
  Cpu,
  Layers,
  Wrench,
  X,
  ArrowRight,
} from "lucide-react";
import styles from "./Services.module.css";

const allServices = [
  {
    num: "01",
    title: "Web Development",
    desc: "Custom, responsive, and high-performance websites and web applications built with modern frontend & backend architectures.",
    icon: Globe,
    colorType: "blue",
  },
  {
    num: "02",
    title: "Mobile App Development",
    desc: "Native and cross-platform mobile apps for iOS and Android, engineered for seamless performance and engaging UX.",
    icon: Smartphone,
    colorType: "orange",
  },
  {
    num: "03",
    title: "Custom Software Development",
    desc: "Tailored software systems built to solve specific business challenges, streamline workflows, and scale effortlessly.",
    icon: Code2,
    colorType: "blue",
  },
  {
    num: "04",
    title: "E-Commerce Development",
    desc: "Scalable and secure online stores designed to boost conversions, handle heavy traffic, and provide frictionless checkout.",
    icon: ShoppingCart,
    colorType: "orange",
  },
  {
    num: "05",
    title: "WordPress Development",
    desc: "Custom WordPress themes, plugins, and headless CMS implementations optimized for speed, SEO, and easy content management.",
    icon: FileCode2,
    colorType: "blue",
  },
  {
    num: "06",
    title: "Shopify Development",
    desc: "Bespoke Shopify store design, custom app integrations, theme customization, and optimization for maximum store revenue.",
    icon: ShoppingBag,
    colorType: "orange",
  },
  {
    num: "07",
    title: "UI/UX Design",
    desc: "User-centric interface design, interactive prototypes, and complete design systems that turn visitors into loyal customers.",
    icon: Palette,
    colorType: "blue",
  },
  {
    num: "08",
    title: "AI & Chatbot Development",
    desc: "Intelligent conversational agents, LLM integrations, predictive models, and smart automated customer support tools.",
    icon: Bot,
    colorType: "orange",
  },
  {
    num: "09",
    title: "API & Third-Party Integrations",
    desc: "Secure REST/GraphQL API development and seamless integration with payment gateways, CRMs, ERPs, and cloud tools.",
    icon: Webhook,
    colorType: "blue",
  },
  {
    num: "10",
    title: "Automation & Business Solutions",
    desc: "Workflow automation, data pipelines, and internal tools that eliminate repetitive tasks and increase operational efficiency.",
    icon: Cpu,
    colorType: "orange",
  },
  {
    num: "11",
    title: "SaaS Product Development",
    desc: "End-to-end multi-tenant SaaS engineering from MVP discovery and subscription billing to scalable cloud deployment.",
    icon: Layers,
    colorType: "blue",
  },
  {
    num: "12",
    title: "Maintenance & Support",
    desc: "Continuous monitoring, security patches, performance tuning, and 24/7 technical support to keep your systems running smoothly.",
    icon: Wrench,
    colorType: "orange",
  },
];

export default function Services() {
  const [modalOpen, setModalOpen] = useState(false);

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };

    if (modalOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [modalOpen]);

  // First 6 services displayed on page
  const featuredServices = allServices.slice(0, 6);

  return (
    <section id="services" className={styles.servicesSection}>
      <div className="container">
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className={styles.servicesLabel}>
            <span className={styles.servicesDot} />
            WHAT WE DO
          </div>
          <h2 className={styles.servicesHeading}>
            Technology Solutions Built{" "}
            <span>Around Your Business.</span>
          </h2>
          <p className={styles.servicesSub}>
            From modern web and mobile apps to custom software and AI systems,
            we deliver full-cycle engineering tailored to your growth goals.
          </p>
        </div>

        {/* First 6 Services Grid */}
        <div className={styles.servicesGrid}>
          {featuredServices.map((service) => {
            const IconComp = service.icon;
            const isBlue = service.colorType === "blue";

            return (
              <div key={service.title} className={styles.serviceCard}>
                <div className={styles.cardTop}>
                  <div
                    className={`${styles.iconWrap} ${
                      isBlue ? styles.iconBlue : styles.iconOrange
                    }`}
                  >
                    <IconComp size={22} strokeWidth={2.2} />
                  </div>
                  <span className={styles.cardNum}>{service.num}</span>
                </div>

                <h3 className={styles.serviceTitle}>{service.title}</h3>
                <p className={styles.serviceDesc}>{service.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Load More Button */}
        <div className={styles.loadMoreWrapper}>
          <button
            type="button"
            className={styles.loadMoreBtn}
            onClick={() => setModalOpen(true)}
            aria-label="View all services"
          >
            <span>View All Services</span>
            <ArrowRight size={16} strokeWidth={2.4} />
          </button>
        </div>
      </div>

      {/* ─── POPUP / MODAL (All 12 Services) ─── */}
      {modalOpen && (
        <div
          className={styles.modalOverlay}
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className={styles.modalHeader}>
              <div className={styles.modalTitleGroup}>
                <span className={styles.modalBadge}>All Capabilities</span>
                <h3 className={styles.modalTitle}>Complete Technology Stack</h3>
              </div>
              <button
                type="button"
                className={styles.modalCloseBtn}
                onClick={() => setModalOpen(false)}
                aria-label="Close popup"
              >
                <X size={20} strokeWidth={2.4} />
              </button>
            </div>

            {/* Modal Body - 12 Services Grid */}
            <div className={styles.modalBody}>
              <div className={styles.modalGrid}>
                {allServices.map((service) => {
                  const IconComp = service.icon;
                  const isBlue = service.colorType === "blue";

                  return (
                    <div key={service.title} className={styles.modalCard}>
                      <div className={styles.cardTop}>
                        <div
                          className={`${styles.iconWrap} ${
                            isBlue ? styles.iconBlue : styles.iconOrange
                          }`}
                        >
                          <IconComp size={20} strokeWidth={2.2} />
                        </div>
                        <span className={styles.cardNum}>{service.num}</span>
                      </div>
                      <h4 className={styles.serviceTitle}>{service.title}</h4>
                      <p className={styles.serviceDesc}>{service.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
