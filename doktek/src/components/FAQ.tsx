"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import styles from "./FAQ.module.css";

const faqs = [
  {
    num: "01",
    question: "What kind of digital products can DokTek build?",
    answer:
      "We build everything from business websites and e-commerce stores to mobile apps, SaaS platforms, custom software, AI applications, chatbots, and business automation solutions.",
  },
  {
    num: "02",
    question: "Can DokTek build a completely custom solution for my business?",
    answer:
      "Absolutely. We don't rely only on ready-made solutions. We can design and develop custom systems based on your exact business requirements, workflow, and future goals.",
  },
  {
    num: "03",
    question: "Do you work with platforms like WordPress and Shopify?",
    answer:
      "Yes. We work with WordPress, Shopify, WooCommerce, Webflow, and other platforms, while also providing fully custom development when a platform-based solution isn't enough.",
  },
  {
    num: "04",
    question: "Can you integrate AI into an existing website or application?",
    answer:
      "Yes. We can integrate AI-powered features such as chat assistants, intelligent automation, AI APIs, recommendation systems, and other AI capabilities into existing or new products.",
  },
  {
    num: "05",
    question: "What happens after my project is launched?",
    answer:
      "Our relationship doesn't have to end at launch. We can provide ongoing maintenance, technical support, updates, security improvements, performance optimization, and future feature development.",
  },
];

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

        {/* FAQ Accordion List */}
        <div className={styles.accordionList}>
          {faqs.map((faq, index) => {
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

                {isOpen && (
                  <div className={styles.faqAnswerWrap}>
                    <p className={styles.faqAnswer}>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
