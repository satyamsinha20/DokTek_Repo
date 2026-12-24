"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, CheckCircle2, ArrowRight, ShieldCheck, KeyRound, Loader2 } from "lucide-react";
import styles from "./contact.module.css";

const MAX_WORDS = 300;
const API_BASE = process.env.NEXT_PUBLIC_API_URL || "";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Web Development",
    message: "",
  });

  // OTP State Management
  const [otpSent, setOtpSent] = useState(false);
  const [demoOtp, setDemoOtp] = useState("");
  const [userOtp, setUserOtp] = useState("");
  const [isVerified, setIsVerified] = useState(false);
  const [verificationToken, setVerificationToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [otpError, setOtpError] = useState("");
  const [validationError, setValidationError] = useState("");

  // Helper to count words
  const countWords = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  };

  const wordCount = countWords(formData.message);

  const handleMessageChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    const words = text.trim().split(/\s+/);
    if (words.length > MAX_WORDS && text.length > formData.message.length) {
      return;
    }
    setFormData({ ...formData, message: text });
  };

  // 1. Generate & Send OTP via Backend API
  const handleSendOtp = async () => {
    if (!formData.email || !formData.email.includes("@")) {
      setValidationError("Please enter a valid email address first.");
      return;
    }

    setValidationError("");
    setOtpError("");
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email, name: formData.name }),
      });

      let data: { success?: boolean; demoOtp?: string; error?: string } = {};
      try {
        data = await res.json();
      } catch (parseErr) {
        console.error("Non-JSON response received:", parseErr);
      }

      if (res.ok && data.success) {
        setOtpSent(true);
        setUserOtp("");
        if (data.demoOtp) {
          setDemoOtp(data.demoOtp);
        }
      } else {
        const errorMsg = data.error || (res.status === 429 ? "Your limit exceeded" : "Failed to send OTP. Please try again.");
        setValidationError(errorMsg);
      }
    } catch (err: unknown) {
      console.error("Error sending OTP:", err);
      setValidationError(
        err instanceof Error
          ? err.message
          : "Failed to send OTP. Please check your network connection."
      );
    } finally {
      setLoading(false);
    }
  };

  // 2. Verify OTP via Backend API
  const handleVerifyOtp = async () => {
    if (!userOtp || userOtp.length < 6) {
      setOtpError("Please enter the complete 6-digit OTP code.");
      return;
    }

    setOtpError("");
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email, otp: userOtp }),
      });

      let data: { success?: boolean; verified?: boolean; token?: string; error?: string } = {};
      try {
        data = await res.json();
      } catch (parseErr) {
        console.error("Non-JSON response received:", parseErr);
      }

      if (res.ok && data.success && data.verified) {
        setIsVerified(true);
        setOtpSent(false);
        setVerificationToken(data.token || "");
        setOtpError("");
        setValidationError("");
      } else {
        setOtpError(data.error || "Incorrect OTP code. Please try again.");
      }
    } catch (err: unknown) {
      console.error("Error verifying OTP:", err);
      setOtpError("Verification request failed. Please check network connection.");
    } finally {
      setLoading(false);
    }
  };

  // 3. Submit Inquiry Form & Send Thank You Email via Backend API
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isVerified) {
      setValidationError("Please verify your email address using OTP before submitting.");
      return;
    }

    setValidationError("");
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/submit-inquiry`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          token: verificationToken,
        }),
      });

      let data: { success?: boolean; error?: string } = {};
      try {
        data = await res.json();
      } catch (parseErr) {
        console.error("Non-JSON response received:", parseErr);
      }

      if (res.ok && data.success) {
        setSubmitted(true);
      } else {
        setValidationError(data.error || "Failed to submit inquiry.");
      }
    } catch (err: unknown) {
      console.error("Error submitting inquiry:", err);
      setValidationError(err instanceof Error ? err.message : "Failed to submit inquiry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.contactPage}>
      <Navbar />

      <header className={styles.contactHero}>
        <div className="container">
          <div className={styles.contactLabel}>
            <span className={styles.contactDot} />
            GET IN TOUCH
          </div>
          <h1 className={styles.contactHeading}>
            Let’s Build Something <span>Great Together.</span>
          </h1>
          <p className={styles.contactSub}>
            Have a project in mind or need technical guidance? Reach out and
            our engineering team will get back to you within 24 hours.
          </p>
        </div>
      </header>

      <main className="container">
        <div className={styles.mainGrid}>

          {/* ── Left Column: Contact Info ── */}
          <div className={styles.infoCol}>
            <div className={styles.infoCard}>
              <h2 className={styles.infoHeading}>Direct Channels</h2>
              <div className={styles.contactChannels}>
                {/* Email Channel */}
                <a
                  href="mailto:doktek2026@gmail.com"
                  className={styles.channelItem}
                >
                  <div className={`${styles.channelIconWrap} ${styles.iconBlue}`}>
                    <Mail size={20} strokeWidth={2.2} />
                  </div>
                  <div>
                    <span className={styles.channelLabel}>Email Us Directly</span>
                    <p className={styles.channelValue}>doktek2026@gmail.com</p>
                  </div>
                </a>

                {/* LinkedIn Channel */}
                <a
                  href="https://www.linkedin.com/company/dok-tek"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.channelItem}
                >
                  <div className={`${styles.channelIconWrap} ${styles.iconOrange}`}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" r="2" />
                    </svg>
                  </div>
                  <div>
                    <span className={styles.channelLabel}>Connect on LinkedIn</span>
                    <p className={styles.channelValue}>linkedin.com/company/dok-tek</p>
                  </div>
                </a>
              </div>

              {/* Reassurance Box */}
              <div className={styles.reassuranceBox}>
                <div className={styles.reassuranceItem}>
                  <CheckCircle2 size={18} className={styles.checkIcon} />
                  <span><strong>24-Hour Response:</strong> Quick feedback on your requirements.</span>
                </div>
                <div className={styles.reassuranceItem}>
                  <CheckCircle2 size={18} className={styles.checkIcon} />
                  <span><strong>NDA Protected:</strong> Your ideas and code remain 100% confidential.</span>
                </div>
                <div className={styles.reassuranceItem}>
                  <CheckCircle2 size={18} className={styles.checkIcon} />
                  <span><strong>Free Consultation:</strong> Technical architecture review included.</span>
                </div>
              </div>
            </div>
          </div>

          {/* ── Right Column: Interactive Form ── */}
          <div className={styles.formCard}>
            <div className={styles.formHeader}>
              <h2 className={styles.formTitle}>Send Us a Message</h2>
              <p className={styles.formDesc}>
                Verify your email address and submit your project overview.
              </p>
            </div>

            {submitted ? (
              <div className={styles.successMessage}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
                  <CheckCircle2 size={26} color="#10B981" />
                  <span style={{ fontSize: "1.15rem", fontWeight: 800 }}>Inquiry &amp; Confirmation Dispatched!</span>
                </div>
                <p>
                  Thank you, <strong>{formData.name}</strong>! Your inquiry has been verified and received. We have dispatched a confirmation email to <strong>{formData.email}</strong>, and our engineering team will reach out within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.contactForm}>
                {/* 1. Name */}
                <div className={styles.formGroup}>
                  <label htmlFor="name" className={styles.formLabel}>
                    Your Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="e.g. John Doe"
                    className={styles.formInput}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                {/* 2. Email + Real OTP Verification Flow */}
                <div className={styles.formGroup} style={{ marginTop: "1rem" }}>
                  <div className={styles.formLabelRow}>
                    <label htmlFor="email" className={styles.formLabel}>
                      Email Address *
                    </label>
                    {isVerified && (
                      <span className={styles.verifiedBadge}>
                        <ShieldCheck size={14} />
                        Email Verified
                      </span>
                    )}
                  </div>

                  <div className={styles.emailInputGroup}>
                    <input
                      id="email"
                      type="email"
                      required
                      disabled={isVerified || loading}
                      placeholder="john@company.com"
                      className={styles.formInput}
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        setIsVerified(false);
                        setOtpSent(false);
                        setValidationError("");
                      }}
                    />
                    {!isVerified && (
                      <button
                        type="button"
                        className={styles.sendOtpBtn}
                        onClick={handleSendOtp}
                        disabled={loading}
                      >
                        {loading ? <Loader2 size={15} className="spin" /> : <KeyRound size={15} />}
                        <span>{otpSent ? "Resend OTP" : "Verify Email"}</span>
                      </button>
                    )}
                  </div>

                  {/* OTP Verification Box */}
                  {otpSent && !isVerified && (
                    <div className={styles.otpBox}>
                      <div className={styles.otpHeader}>
                        <span className={styles.otpHint}>
                          Enter 6-digit OTP sent to <strong>{formData.email}</strong>
                        </span>
                        {demoOtp && (
                          <span className={styles.otpDemoNotice}>
                            OTP: <strong>{demoOtp}</strong>
                          </span>
                        )}
                      </div>

                      <div className={styles.otpRow}>
                        <input
                          type="text"
                          maxLength={6}
                          placeholder="••••••"
                          className={styles.otpInput}
                          value={userOtp}
                          onChange={(e) => setUserOtp(e.target.value)}
                        />
                        <button
                          type="button"
                          className={styles.verifyOtpBtn}
                          onClick={handleVerifyOtp}
                          disabled={loading}
                        >
                          {loading ? "Verifying..." : "Confirm OTP"}
                        </button>
                      </div>

                      {otpError && (
                        <p className={styles.errorText}>⚠️ {otpError}</p>
                      )}

                      <button
                        type="button"
                        className={styles.resendBtn}
                        onClick={handleSendOtp}
                        disabled={loading}
                      >
                        Didn’t receive code? Resend new OTP
                      </button>
                    </div>
                  )}
                </div>

                {/* Validation Error Message */}
                {validationError && (
                  <p className={styles.errorText} style={{ marginTop: "0.5rem" }}>
                    ⚠️ {validationError}
                  </p>
                )}

                {/* 3. Service Required */}
                <div className={styles.formGroup} style={{ marginTop: "1rem" }}>
                  <label htmlFor="service" className={styles.formLabel}>
                    Service Required *
                  </label>
                  <select
                    id="service"
                    className={styles.formSelect}
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  >
                    <option value="Web Development">Web Development</option>
                    <option value="Mobile App Development">Mobile App Development</option>
                    <option value="Custom Software Development">Custom Software Development</option>
                    <option value="E-Commerce Store">E-Commerce Store</option>
                    <option value="WordPress Development">WordPress Development</option>
                    <option value="Shopify Development">Shopify Development</option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="AI & Automation">AI & Automation</option>
                    <option value="SaaS Product Development">SaaS Product Development</option>
                    <option value="Maintenance & Support">Maintenance & Support</option>
                  </select>
                </div>

                {/* 4. Message Box (300 Words Limit) */}
                <div className={styles.formGroup} style={{ marginTop: "1rem" }}>
                  <div className={styles.formLabelRow}>
                    <label htmlFor="message" className={styles.formLabel}>
                      Message *
                    </label>
                    <span
                      className={`${styles.wordCounter} ${
                        wordCount >= MAX_WORDS ? styles.wordCounterWarning : ""
                      }`}
                    >
                      {wordCount} / {MAX_WORDS} words
                    </span>
                  </div>
                  <textarea
                    id="message"
                    required
                    placeholder="Tell us about your project requirements, goals, or timeline (max 300 words)..."
                    className={styles.formTextarea}
                    value={formData.message}
                    onChange={handleMessageChange}
                  />
                </div>

                <button
                  type="submit"
                  className={styles.submitBtn}
                  disabled={!isVerified || loading}
                >
                  {loading ? (
                    <span>Submitting...</span>
                  ) : (
                    <>
                      <span>{isVerified ? "Submit Inquiry" : "Verify Email First"}</span>
                      <ArrowRight size={18} strokeWidth={2.4} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
