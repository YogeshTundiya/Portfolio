"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/data/portfolio";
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
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    if (!section) return;

    const updateStickyTop = () => {
      if (window.innerWidth <= 1024) {
        section.style.removeProperty("--contact-sticky-top");
        return;
      }
      const stickyTop = Math.min(0, window.innerHeight - section.offsetHeight);
      section.style.setProperty("--contact-sticky-top", `${stickyTop}px`);
    };

    updateStickyTop();
    const ro = new ResizeObserver(updateStickyTop);
    ro.observe(section);
    window.addEventListener("resize", updateStickyTop);

    const mm = gsap.matchMedia();
    let splitTitle: SplitText | null = null;

    mm.add(
      {
        motionOk: "(prefers-reduced-motion: no-preference)",
        reduce: "(prefers-reduced-motion: reduce)",
      },
      (ctx) => {
        const { reduce } = ctx.conditions as {
          motionOk: boolean;
          reduce: boolean;
        };
        if (reduce || !headingRef.current) return;

        const split = SplitText.create(headingRef.current, {
          type: "lines",
          mask: "lines",
          aria: "none",
        });
        splitTitle = split;

        gsap.fromTo(
          split.lines,
          { yPercent: 108, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.92,
            stagger: 0.08,
            ease: EDITORIAL_EASE.quintOut,
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 84%",
              toggleActions: "play none none none",
            },
          }
        );

        return () => {
          splitTitle?.revert();
          splitTitle = null;
        };
      },
      section
    );

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateStickyTop);
      splitTitle?.revert();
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
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      message: String(formData.get("message") || ""),
    };

    setStatus("sending");

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to send message");
      }

      setStatus("sent");
      form.reset();
    } catch (err) {
      console.error("Email sending error:", err);
      setStatus("error");
    } finally {
      window.setTimeout(() => {
        setStatus("idle");
      }, 3200);
    }
  };

  const buttonText =
    status === "sending"
      ? "SENDING..."
      : status === "sent"
        ? "MESSAGE SENT"
        : status === "error"
          ? "COULD NOT SEND — TRY AGAIN"
          : "SEND MESSAGE";

  return (
    <section
      className={styles.contactSection}
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
    >
      <div className={styles.masthead}>
        <div className={styles.indexTag}>
          <span className={styles.orangeSquare} aria-hidden="true" />
          <span className={styles.indexNum}>07</span>
          <span className={styles.indexSlash} aria-hidden="true">
            /
          </span>
          <span className={styles.indexLabel}>CONTACT</span>
        </div>
      </div>

      <h2
        id="contact-heading"
        ref={headingRef}
        className={styles.displayHeading}
      >
        LET&apos;S WORK TOGETHER
        <span className={styles.orangeDot}>.</span>
      </h2>

      <div className={styles.contentGrid}>
        <div className={styles.directChannelCol}>
          <div className={styles.channelBlock}>
            <span className={styles.channelLabel}>EMAIL</span>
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
                  <Check size={12} aria-hidden="true" />
                  <span>COPIED</span>
                </>
              ) : (
                <>
                  <Copy size={12} aria-hidden="true" />
                  <span>COPY EMAIL</span>
                </>
              )}
            </button>
          </div>

          <div className={styles.channelBlock}>
            <span className={styles.channelLabel}>LOCATION</span>
            <p className={styles.channelValue}>
              Bhavnagar, Gujarat, India (IST). Usually replies within 24 hours.
            </p>
          </div>

          <div className={styles.channelBlock}>
            <span className={styles.channelLabel}>SOCIALS</span>
            <div className={styles.socialRow}>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialAnchor}
              >
                <span>GITHUB</span>
                <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialAnchor}
              >
                <span>LINKEDIN</span>
                <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
              </a>
              <a
                href={SOCIAL_LINKS.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialAnchor}
              >
                <span>TWITTER / X</span>
                <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className={styles.formCol}>
          <form
            className={styles.form}
            id="portfolio-contact-form"
            ref={formRef}
            onSubmit={handleSubmit}
          >
            <div className={styles.fieldGrid}>
              <div className={styles.fieldGroup}>
                <label htmlFor="user-name" className={styles.fieldLabel}>
                  NAME
                </label>
                <input
                  type="text"
                  id="user-name"
                  name="name"
                  className={styles.input}
                  placeholder="Your name"
                  required
                  disabled={status !== "idle"}
                />
                <span className={styles.focusLine} aria-hidden="true" />
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="user-email" className={styles.fieldLabel}>
                  EMAIL
                </label>
                <input
                  type="email"
                  id="user-email"
                  name="email"
                  className={styles.input}
                  placeholder="you@example.com"
                  required
                  disabled={status !== "idle"}
                />
                <span className={styles.focusLine} aria-hidden="true" />
              </div>

              <div className={`${styles.fieldGroup} ${styles.fieldFull}`}>
                <label htmlFor="user-message" className={styles.fieldLabel}>
                  MESSAGE
                </label>
                <textarea
                  id="user-message"
                  name="message"
                  className={`${styles.input} ${styles.textarea}`}
                  placeholder="Tell me about your project..."
                  required
                  disabled={status !== "idle"}
                />
                <span className={styles.focusLine} aria-hidden="true" />
              </div>
            </div>

            <div className={styles.submitRow}>
              <button
                type="submit"
                className={`${styles.submitBtn} magnetic-item${
                  status === "sent"
                    ? ` ${styles.submitBtnSent}`
                    : status === "error"
                      ? ` ${styles.submitBtnError}`
                      : ""
                }`}
                id="form-submit-btn"
                data-cursor="cta"
                disabled={status !== "idle"}
              >
                <span>{buttonText}</span>
                <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
