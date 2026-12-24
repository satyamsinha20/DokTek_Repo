"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { homepageFaqs } from "@/data/faqs";
import styles from "./FAQ.module.css";

export default function FAQ() {
  // First item open by default
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className={styles.faqSection}>
      <div className="container">
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className={styles.faqLabel}>
            <span className={styles.faqDot} />
            FAQ
          </div>
          <h2 className={styles.faqHeading}>
            Everything You Need to <span>Know Before We Build.</span>
          </h2>
          <p className={styles.faqSub}>
            Find answers to common questions about our technical capabilities,
            engagement models, and post-launch support.
          </p>
        </div>

        {/* FAQ Accordion List — answers remain in DOM (hidden when collapsed) for crawlability */}
        <div className={styles.accordionList}>
          {homepageFaqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.num}
                className={`${styles.faqItem} ${
                  isOpen ? styles.faqItemOpen : ""
                }`}
              >
                <button
                  type="button"
                  className={styles.faqTrigger}
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.num}`}
                >
                  <div className={styles.triggerLeft}>
                    <span className={styles.faqNum}>{faq.num}</span>
                    <h3 className={styles.faqQuestion}>{faq.question}</h3>
                  </div>

                  <div
                    className={`${styles.faqIconWrap} ${
                      isOpen ? styles.faqIconWrapOpen : ""
                    }`}
                  >
                    <ChevronDown size={18} strokeWidth={2.4} />
                  </div>
                </button>

                <div
                  id={`faq-panel-${faq.num}`}
                  className={styles.faqAnswerWrap}
                  hidden={!isOpen}
                >
                  <p className={styles.faqAnswer}>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
