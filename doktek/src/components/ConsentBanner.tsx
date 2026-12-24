"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ShieldCheck, X } from "lucide-react";
import styles from "./ConsentBanner.module.css";

const STORAGE_KEY = "doktek_cookie_consent_v1";

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        const timer = window.setTimeout(() => setVisible(true), 600);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Ignore storage access errors in private contexts
    }
  }, []);

  const handleChoice = (choice: "accepted" | "essential") => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ choice, updatedAt: new Date().toISOString() })
      );
    } catch {
      // Ignore storage write errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      className={styles.banner}
      role="dialog"
      aria-label="Cookie and privacy notice"
    >
      <div className={styles.inner}>
        <div className={styles.content}>
          <div className={styles.iconWrap} aria-hidden="true">
            <ShieldCheck size={18} strokeWidth={2.2} />
          </div>
          <p className={styles.text}>
            DokTek uses essential cookies for site functionality and may use
            third-party advertising cookies (including Google AdSense) on
            educational guides to support free technical content. Review our{" "}
            <Link href="/privacy" className={styles.link}>
              Privacy Policy
            </Link>{" "}
            for details and opt-out controls.
          </p>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.secondaryBtn}
            onClick={() => handleChoice("essential")}
          >
            Essential Only
          </button>
          <button
            type="button"
            className={styles.primaryBtn}
            onClick={() => handleChoice("accepted")}
          >
            Accept All
          </button>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={() => handleChoice("essential")}
            aria-label="Dismiss cookie notice"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}
