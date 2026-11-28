"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { TECH_DOMAINS, TECH_STACK, TechStackItem } from "@/lib/data/portfolio";
import {
  gsap,
  SplitText,
  registerGsapPlugins,
  EDITORIAL_EASE,
} from "@/lib/animations/gsap";
import styles from "./TechStackSection.module.css";

export function TechStackSection() {
  const [activeTech, setActiveTech] = useState<TechStackItem>(TECH_STACK[0]);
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
        if (reduce) return;

        if (headingRef.current) {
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
              stagger: 0.09,
              ease: EDITORIAL_EASE.quintOut,
              scrollTrigger: {
                trigger: headingRef.current,
                start: "top 84%",
                toggleActions: "play none none none",
              },
            }
          );
        }

        const dividers = section.querySelectorAll("[data-tech-divider]");
        dividers.forEach((line) => {
          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.9,
              ease: EDITORIAL_EASE.accentLine,
              scrollTrigger: {
                trigger: line,
                start: "top 88%",
                toggleActions: "play none none none",
              },
            }
          );
        });

        const rows = section.querySelectorAll("[data-tech-row]");
        rows.forEach((row) => {
          gsap.fromTo(
            row,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: EDITORIAL_EASE.reveal,
              scrollTrigger: {
                trigger: row,
                start: "top 86%",
                toggleActions: "play none none none",
              },
            }
          );
        });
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

  const activeDomain = TECH_DOMAINS.find((d) => d.id === activeTech.category);

  return (
    <section
      className={styles.techSection}
      id="tech"
      ref={sectionRef}
      aria-labelledby="tech-heading"
    >
      <div className={styles.topMasthead}>
        <div className={styles.indexGroup}>
          <span className={styles.orangeSquare} aria-hidden="true" />
          <span className={styles.indexNum}>04</span>
          <span className={styles.indexSlash} aria-hidden="true">
            /
          </span>
          <span className={styles.indexLabel}>SKILLS &amp; EXPERTISE</span>
        </div>
      </div>

      <div className={styles.headerSpread}>
        <div className={styles.headingWrap}>
          <h2
            id="tech-heading"
            ref={headingRef}
            className={styles.sectionHeading}
          >
            SKILLS &amp;
            <br />
            TOOLS<span className={styles.orangeDot}>.</span>
          </h2>
        </div>

        <div className={styles.specReadout} aria-live="polite">
          <div className={styles.specTopRow}>
            <div className={styles.specTitleGroup}>
              <svg
                className={styles.specGlyph}
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d={activeTech.svgPath} />
              </svg>
              <span className={styles.specName}>{activeTech.title}</span>
            </div>
            <span className={styles.specBadge}>{activeDomain?.title}</span>
          </div>
          <p className={styles.specDescription}>{activeTech.roleNote}</p>
        </div>
      </div>

      <div className={styles.domainList}>
        {TECH_DOMAINS.map((domain) => {
          const items = TECH_STACK.filter((t) => t.category === domain.id);
          return (
            <div
              key={domain.id}
              className={styles.domainRow}
              data-tech-row
            >
              <span
                className={styles.domainTopDivider}
                data-tech-divider
                aria-hidden="true"
              />

              <div className={styles.domainMeta}>
                <div className={styles.domainMetaHeader}>
                  <span className={styles.domainNum}>{domain.index}</span>
                  <h3 className={styles.domainTitle}>{domain.title}</h3>
                </div>
                <p className={styles.domainSummary}>{domain.summary}</p>
              </div>

              <div className={styles.skillRoster}>
                {items.map((tech, idx) => {
                  const isSelected = activeTech.name === tech.name;
                  return (
                    <Fragment key={tech.name}>
                      <button
                        type="button"
                        className={`${styles.skillButton}${
                          isSelected ? ` ${styles.skillButtonActive}` : ""
                        }`}
                        onMouseEnter={() => setActiveTech(tech)}
                        onFocus={() => setActiveTech(tech)}
                        onClick={() => setActiveTech(tech)}
                      >
                        <svg
                          className={styles.skillMiniIcon}
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d={tech.svgPath} />
                        </svg>
                        <span>{tech.name}</span>
                        {isSelected && (
                          <motion.span
                            layoutId="active-tech-underline"
                            className={styles.skillActiveUnderline}
                            transition={{
                              duration: shouldReduceMotion ? 0 : 0.28,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                          />
                        )}
                      </button>
                      {idx < items.length - 1 && (
                        <span className={styles.skillSeparator} aria-hidden="true">
                          /
                        </span>
                      )}
                    </Fragment>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
