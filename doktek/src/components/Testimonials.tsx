import { Star, Quote } from "lucide-react";
import styles from "./Testimonials.module.css";

const testimonials = [
  {
    quote:
      "“DokTek understood our requirements perfectly and delivered a solution that exceeded our expectations.”",
    clientName: "Ravi Ranjan Pratap Maurya",
    rating: 4.9,
    stars: 5,
    initials: "RM",
    avatarType: "blue",
  },
  {
    quote:
      "“Professional, responsive, and technically strong. The entire development process was smooth and transparent.”",
    clientName: "Shashank Dubey",
    rating: 4.8,
    stars: 5,
    initials: "SD",
    avatarType: "orange",
  },
  {
    quote:
      "“They turned our idea into a modern digital product exactly the way we envisioned. Truly reliable developers.”",
    clientName: "Vedansh Shrivastav",
    rating: 4.7,
    stars: 5,
    initials: "VS",
    avatarType: "blue",
  },
  {
    quote:
      "“Their proactive engineering and clean architecture helped us launch our digital platform on schedule with zero downtime.”",
    clientName: "Shivam Sinha",
    rating: 4.9,
    stars: 5,
    initials: "SS",
    avatarType: "orange",
  },
  {
    quote:
      "“Exceptional attention to UI/UX detail and fast delivery. Our user engagement and retention increased significantly.”",
    clientName: "Gautam",
    rating: 4.6,
    stars: 4,
    initials: "G",
    avatarType: "blue",
  },
  {
    quote:
      "“DokTek built our custom workflow management platform with great precision and long-term scalability in mind.”",
    clientName: "Avinash Kumar",
    rating: 4.8,
    stars: 5,
    initials: "AK",
    avatarType: "orange",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.testimonialsSection}>
      <div className="container">
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className={styles.feedbackLabel}>
            <span className={styles.feedbackDot} />
            CLIENT FEEDBACK
          </div>
          <h2 className={styles.feedbackHeading}>
            What Our Clients <span>Say About DokTek.</span>
          </h2>
          <p className={styles.feedbackSub}>
            Real feedback from founders, product leaders, and businesses who
            trust DokTek for their digital engineering needs.
          </p>
        </div>

        {/* Testimonials 6-Card Grid */}
        <div className={styles.testimonialsGrid}>
          {testimonials.map((t) => {
            const isBlue = t.avatarType === "blue";

            return (
              <div key={t.clientName} className={styles.testimonialCard}>
                {/* Top: Rating Pill & Quote Icon */}
                <div className={styles.cardTop}>
                  <div className={styles.ratingGroup}>
                    <div className={styles.starsRow} aria-label={`${t.rating} out of 5 stars`}>
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={15}
                          className={
                            i < t.stars ? styles.starIcon : styles.starIconEmpty
                          }
                        />
                      ))}
                    </div>
                    <span className={styles.ratingValue}>{t.rating.toFixed(1)}</span>
                  </div>

                  <div className={styles.quoteIconWrap}>
                    <Quote size={16} strokeWidth={2.4} />
                  </div>
                </div>

                {/* Quote Text */}
                <p className={styles.quoteText}>{t.quote}</p>

                {/* Client Info (Only Client Name) */}
                <div className={styles.clientInfo}>
                  <div
                    className={`${styles.clientAvatar} ${
                      isBlue ? styles.avatarBlue : styles.avatarOrange
                    }`}
                  >
                    {t.initials}
                  </div>
                  <div className={styles.clientDetails}>
                    <h3 className={styles.clientName}>{t.clientName}</h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
