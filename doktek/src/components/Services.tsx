"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, ArrowRight } from "lucide-react";
import { servicesData } from "@/data/services";
import ServiceIcon from "@/components/ServiceIcon";
import styles from "./Services.module.css";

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
  const featuredServices = servicesData.slice(0, 6);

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
            const isBlue = service.colorType === "blue";

            return (
              <article key={service.slug} className={styles.serviceCard}>
                <div className={styles.cardTop}>
                  <div
                    className={`${styles.iconWrap} ${
                      isBlue ? styles.iconBlue : styles.iconOrange
                    }`}
                  >
                    <ServiceIcon iconKey={service.iconKey} size={22} />
                  </div>
                  <span className={styles.cardNum}>{service.num}</span>
                </div>

                <h3 className={styles.serviceTitle}>
                  <Link href={`/services/${service.slug}`}>
                    {service.title}
                  </Link>
                </h3>
                <p className={styles.serviceDesc}>{service.shortDesc}</p>

                <Link
                  href={`/services/${service.slug}`}
                  className={styles.serviceDetailLink}
                >
                  <span>Explore Service</span>
                  <ArrowRight size={14} strokeWidth={2.4} />
                </Link>
              </article>
            );
          })}
        </div>

        {/* Actions: Quick Modal + Dedicated Services Directory */}
        <div className={styles.loadMoreWrapper}>
          <button
            type="button"
            className={styles.loadMoreBtn}
            onClick={() => setModalOpen(true)}
            aria-label="Quick preview all 12 services"
          >
            <span>Quick Preview All 12 Services</span>
            <ArrowRight size={16} strokeWidth={2.4} />
          </button>
          <Link href="/services" className={styles.allServicesLink}>
            <span>Browse Full Service Guides</span>
            <ArrowRight size={16} strokeWidth={2.4} />
          </Link>
        </div>
      </div>

      {/* ─── POPUP / MODAL (All 12 Services) ─── */}
      {modalOpen && (
        <div
          className={styles.modalOverlay}
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="All DokTek Services"
        >
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className={styles.modalHeader}>
              <div className={styles.modalTitleGroup}>
                <span className={styles.modalBadge}>All Capabilities</span>
                <h3 className={styles.modalTitle}>Complete Service Directory</h3>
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
                {servicesData.map((service) => {
                  const isBlue = service.colorType === "blue";

                  return (
                    <div key={service.slug} className={styles.modalCard}>
                      <div className={styles.cardTop}>
                        <div
                          className={`${styles.iconWrap} ${
                            isBlue ? styles.iconBlue : styles.iconOrange
                          }`}
                        >
                          <ServiceIcon iconKey={service.iconKey} size={20} />
                        </div>
                        <span className={styles.cardNum}>{service.num}</span>
                      </div>
                      <h4 className={styles.serviceTitle}>{service.title}</h4>
                      <p className={styles.serviceDesc}>{service.shortDesc}</p>
                      <Link
                        href={`/services/${service.slug}`}
                        className={styles.serviceDetailLink}
                        onClick={() => setModalOpen(false)}
                      >
                        <span>View Details</span>
                        <ArrowRight size={14} strokeWidth={2.4} />
                      </Link>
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
