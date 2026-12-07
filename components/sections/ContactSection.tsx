"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/data/portfolio";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import {
  gsap,
  SplitText,
  registerGsapPlugins,
  EDITORIAL_EASE,
} from "@/lib/animations/gsap";
import styles from "./ContactSection.module.css";

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    let split: SplitText | null = null;

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (headingRef.current) {
        split = SplitText.create(headingRef.current, {
          type: "lines",
          mask: "lines",
          aria: "none",
        });

        gsap.fromTo(
          split.lines,
          { yPercent: 108, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.08,
            ease: EDITORIAL_EASE.quintOut,
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }

      return () => {
        split?.revert();
        split = null;
      };
    });

    return () => {
      split?.revert();
      mm.revert();
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form || status === "sending") return;

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      message: String(formData.get("message") || "").trim(),
      website: String(formData.get("website") || "").trim(),
    };

    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Unable to deliver message right now.");
      }

      setStatus("sent");
      form.reset();
      window.setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Message delivery failed. Please email me directly."
      );
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={styles.contactSection}
      aria-labelledby="contact-heading"
    >
      <div className={styles.container}>
        <h2
          id="contact-heading"
          ref={headingRef}
          className={styles.displayHeading}
        >
          Let&apos;s Build
          <br />
          Together<span className={styles.emberDot}>.</span>
        </h2>

        <div className={styles.contentGrid}>
          <div className={styles.directCol}>
            <div className={styles.channelBlock}>
              <span className={styles.channelLabel}>Email</span>
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className={styles.emailLink}
              >
                {SOCIAL_LINKS.email}
              </a>
              <button
                type="button"
                className={`${styles.copyBtn}${
                  copied ? ` ${styles.copyBtnActive}` : ""
                }`}
                onClick={handleCopyEmail}
              >
                {copied ? (
                  <>
                    <Check size={12} strokeWidth={2.3} aria-hidden="true" />
                    <span>Copied to Clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy size={12} strokeWidth={2} aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>

            <div className={styles.channelBlock}>
              <span className={styles.channelLabel}>Location</span>
              <p className={styles.channelText}>
                Bhavnagar, Gujarat, India · Open to Full-Time Remote /
                Relocation &amp; Studio Projects via CodeX Infotech.
              </p>
            </div>

            <div className={styles.channelBlock}>
              <span className={styles.channelLabel}>Profiles</span>
              <div className={styles.socialRow}>
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialAnchor}
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                </a>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialAnchor}
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                </a>
                <a
                  href={SOCIAL_LINKS.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialAnchor}
                >
                  <span>X / Twitter</span>
                  <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className={styles.formCol}>
            <form
              ref={formRef}
              className={styles.form}
              onSubmit={handleSubmit}
            >
              <div className={styles.honeypot} aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  type="text"
                  id="contact-website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className={styles.twoColFields}>
                <div className={styles.fieldGroup}>
                  <label htmlFor="contact-name" className={styles.fieldLabel}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    className={styles.input}
                    placeholder="Full name"
                    required
                    maxLength={100}
                    disabled={status === "sending"}
                  />
                  <span className={styles.focusFilament} aria-hidden="true" />
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="contact-email" className={styles.fieldLabel}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    className={styles.input}
                    placeholder="you@company.com"
                    required
                    maxLength={160}
                    disabled={status === "sending"}
                  />
                  <span className={styles.focusFilament} aria-hidden="true" />
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="contact-message" className={styles.fieldLabel}>
                  Role or Project Brief
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className={`${styles.input} ${styles.textarea}`}
                  placeholder="Tell me about the engineering role, timeline, or system you want to build..."
                  required
                  maxLength={3000}
                  disabled={status === "sending"}
                />
                <span className={styles.focusFilament} aria-hidden="true" />
              </div>

              <div className={styles.submitRow}>
                <MagneticWrap strength={0.18}>
                  <button
                    type="submit"
                    className={styles.submitBtn}
                    disabled={status === "sending"}
                  >
                    <span>
                      {status === "sending" ? "Sending..." : "Send Message"}
                    </span>
                    <ArrowUpRight
                      size={15}
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                  </button>
                </MagneticWrap>

                <div
                  className={styles.statusWrap}
                  role="status"
                  aria-live="polite"
                >
                  {status === "sent" && (
                    <p className={styles.sentNote}>
                      Message delivered directly to Yogesh. Thank you!
                    </p>
                  )}
                  {status === "error" && (
                    <p className={styles.errorNote}>
                      {errorMessage} Or email{" "}
                      <a href={`mailto:${SOCIAL_LINKS.email}`}>
                        {SOCIAL_LINKS.email}
                      </a>
                      .
                    </p>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
