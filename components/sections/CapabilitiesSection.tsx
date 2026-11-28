"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CAPABILITY_ITEMS } from "@/lib/data/portfolio";
import {
  gsap,
  ScrollTrigger,
  SplitText,
  registerGsapPlugins,
  EDITORIAL_EASE,
} from "@/lib/animations/gsap";
import styles from "./CapabilitiesSection.module.css";

const MOTION_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function CapabilitiesSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    if (!section) return;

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
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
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
      splitTitle?.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      className={styles.capabilitiesSection}
      id="services"
      ref={sectionRef}
      aria-labelledby="capabilities-heading"
    >
      <div className={styles.masthead}>
        <div className={styles.indexTag}>
          <span className={styles.orangeSquare} aria-hidden="true" />
          <span className={styles.indexNum}>06</span>
          <span className={styles.indexSlash} aria-hidden="true">
            /
          </span>
          <span className={styles.indexLabel}>CAPABILITIES</span>
        </div>
      </div>

      <div className={styles.headerRow}>
        <h2
          id="capabilities-heading"
          ref={headingRef}
          className={styles.displayHeading}
        >
          CORE
          <br />
          CAPABILITIES<span className={styles.orangeDot}>.</span>
        </h2>
        <p className={styles.headerNote}>
          Web applications, Python machine learning pipelines, and Solidity
          smart contracts.
        </p>
      </div>

      <div className={styles.accordionList}>
        {CAPABILITY_ITEMS.map((cap, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={cap.num}
              className={`${styles.serviceItem}${
                isOpen ? ` ${styles.serviceItemOpen}` : ""
              }`}
            >
              <button
                type="button"
                className={styles.serviceHeaderBtn}
                aria-expanded={isOpen}
                onClick={() =>
                  setOpenIndex((prev) => (prev === idx ? null : idx))
                }
              >
                <span className={styles.serviceNum}>{cap.num}</span>
                <h3 className={styles.serviceTitle}>{cap.title}</h3>
                <span className={styles.toggleMark} aria-hidden="true">
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              <AnimatePresence
                initial={false}
                onExitComplete={() => {
                  ScrollTrigger.refresh();
                }}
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
                      duration: shouldReduceMotion ? 0 : 0.42,
                      ease: MOTION_EASE,
                    }}
                    onAnimationComplete={() => {
                      ScrollTrigger.refresh();
                    }}
                  >
                    <div className={styles.panelGrid}>
                      <div className={styles.panelCopyCol}>
                        <p className={styles.panelDesc}>{cap.description}</p>

                        <ul className={styles.deliverablesList}>
                          {cap.deliverables.map((item) => (
                            <li key={item} className={styles.deliverableItem}>
                              <span
                                className={styles.deliverableTick}
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className={styles.tagStrip}>
                          {cap.tags.map((t) => (
                            <span key={t} className={styles.tagChip}>
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className={styles.panelMediaCol}>
                        <motion.div
                          className={styles.panelImageWrap}
                          data-cursor="view"
                          data-cursor-tone="light"
                          initial={
                            shouldReduceMotion
                              ? { scale: 1 }
                              : { scale: 0.96, opacity: 0.6 }
                          }
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{
                            duration: shouldReduceMotion ? 0 : 0.5,
                            ease: MOTION_EASE,
                          }}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={cap.image}
                            alt={cap.alt}
                            className={styles.panelImage}
                            loading="lazy"
                          />
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
