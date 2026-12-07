"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { EXPERTISE_DOMAINS, SOCIAL_LINKS } from "@/lib/data/portfolio";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import {
  gsap,
  ScrollTrigger,
  SplitText,
  registerGsapPlugins,
  EDITORIAL_EASE,
} from "@/lib/animations/gsap";
import { scrollToAnchor } from "@/lib/animations/scroll";
import styles from "./TechStackSection.module.css";

const ACCORDION_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function TechStackSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    let split: SplitText | null = null;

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
        if (reduce) return;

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
              duration: 0.88,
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

        const items = gsap.utils.toArray<HTMLElement>(
          "[data-expertise-row]",
          section
        );
        items.forEach((row, i) => {
          gsap.fromTo(
            row,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              delay: i * 0.05,
              ease: EDITORIAL_EASE.reveal,
              scrollTrigger: {
                trigger: row,
                start: "top 88%",
                once: true,
              },
            }
          );
        });

        return () => {
          split?.revert();
          split = null;
        };
      },
      section
    );

    return () => {
      split?.revert();
      mm.revert();
    };
  }, []);

  const handleContactJump = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const header = document.getElementById("main-header");
    const offset = header ? -header.offsetHeight : -76;
    scrollToAnchor("#contact", offset);
    window.history.replaceState(null, "", "#contact");
  };

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className={styles.expertiseSection}
      aria-labelledby="expertise-heading"
    >
      <div className={styles.container}>
        <div className={styles.headerSpread}>
          <h2
            id="expertise-heading"
            ref={headingRef}
            className={styles.displayHeading}
          >
            Core
            <br />
            Disciplines<span className={styles.emberDot}>.</span>
          </h2>

          <p className={styles.headerLead}>
            Production capabilities grounded in shipped Next.js platforms,
            Node.js and FastAPI backends, Scikit-Learn pipelines, and Ethereum
            smart contracts.
          </p>
        </div>

        <div className={styles.accordionStack}>
          {EXPERTISE_DOMAINS.map((domain, idx) => {
            const isOpen = openIndex === idx;
            const num = String(idx + 1).padStart(2, "0");

            return (
              <div
                key={domain.id}
                className={`${styles.domainItem}${
                  isOpen ? ` ${styles.domainItemOpen}` : ""
                }`}
                data-expertise-row
              >
                <button
                  type="button"
                  className={styles.domainTrigger}
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpenIndex((prev) => (prev === idx ? null : idx))
                  }
                >
                  <span className={styles.domainNum}>{num}</span>
                  <h3 className={styles.domainTitle}>{domain.title}</h3>
                  <span className={styles.domainToggle} aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                <AnimatePresence
                  initial={false}
                  onExitComplete={() => ScrollTrigger.refresh()}
                >
                  {isOpen && (
                    <motion.div
                      key="panel"
                      className={styles.panelOuter}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1, height: "auto" }
                          : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.4,
                        ease: ACCORDION_EASE,
                      }}
                      onAnimationComplete={() => ScrollTrigger.refresh()}
                    >
                      <div className={styles.panelInner}>
                        <p className={styles.panelSummary}>{domain.summary}</p>

                        <ul className={styles.deliverableList}>
                          {domain.deliverables.map((item) => (
                            <li key={item} className={styles.deliverableRow}>
                              <span
                                className={styles.accentTick}
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className={styles.studioCallout}>
          <div className={styles.studioTextCol}>
            <p className={styles.studioCopy}>
              Looking for a technical partner to architect and ship a custom web
              product? I take on select commercial engagements through{" "}
              <a
                href={SOCIAL_LINKS.codexInfotech}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.studioAnchor}
              >
                CodeX Infotech
              </a>
              .
            </p>
          </div>

          <MagneticWrap strength={0.2}>
            <a
              href="#contact"
              className={styles.studioBtn}
              onClick={handleContactJump}
            >
              <span>Start a Conversation</span>
              <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </MagneticWrap>
        </div>
      </div>
    </section>
  );
}
