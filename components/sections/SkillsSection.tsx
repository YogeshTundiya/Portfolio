"use client";

import { CSSProperties, useEffect, useRef } from "react";
import { SKILL_CATEGORIES } from "@/lib/data/portfolio";
import {
  gsap,
  ScrollTrigger,
  SplitText,
  registerGsapPlugins,
  EDITORIAL_EASE,
} from "@/lib/animations/gsap";
import styles from "./SkillsSection.module.css";

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const leadRef = useRef<HTMLParagraphElement>(null);
  const rowListRef = useRef<HTMLDivElement>(null);

  // Heading & lead copy entrance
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

        if (reduce) {
          if (leadRef.current) {
            gsap.set(leadRef.current, { clearProps: "all", opacity: 1 });
          }
          return;
        }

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

        if (leadRef.current) {
          gsap.fromTo(
            leadRef.current,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              delay: 0.1,
              ease: EDITORIAL_EASE.reveal,
              scrollTrigger: {
                trigger: leadRef.current,
                start: "top 88%",
                once: true,
              },
            }
          );
        }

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

  // Same Graphic Hunters right-top (100% 0%) 2D cumulative paper-fan unfold as Engineering Archive:
  // Row 01 sits static on top; Rows 02, 03, and 04 fan open from behind Row 01 (-5deg, -10deg, -15deg)
  // with Power1.easeOut and linear 0.15 / 0.30 / 0.45 top-to-bottom fold shadows fading out at 75%.
  useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    const rowList = rowListRef.current;
    if (!section || !rowList) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop:
          "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
        isFallback: "(max-width: 899px), (prefers-reduced-motion: reduce)",
      },
      (ctx) => {
        const { isDesktop } = ctx.conditions as {
          isDesktop: boolean;
          isFallback: boolean;
        };

        const rows = gsap.utils.toArray<HTMLElement>(
          "[data-skill-row]",
          rowList
        );
        const darks = rows.map((r) =>
          r.querySelector<HTMLElement>("[data-skill-dark]")
        );

        if (!isDesktop || rows.length <= 1) {
          gsap.set(rows, { clearProps: "transform,visibility" });
          darks.forEach((d) => {
            if (d) gsap.set(d, { opacity: 0 });
          });
          return;
        }

        const count = rows.length; // 4 rows
        let rowHeights: number[] = rows.map((r) => r.offsetHeight);

        const measureHeights = () => {
          rowHeights = rows.map((r) => r.offsetHeight);
        };

        gsap.set(rows[0], { clearProps: "transform,visibility" });
        if (darks[0]) gsap.set(darks[0], { opacity: 0 });

        for (let i = 1; i < count; i++) {
          gsap.set(rows[i], {
            transformOrigin: "100% 0%",
            force3D: true,
          });
        }

        const applyProgress = (p: number) => {
          const u = p <= 0 ? 0 : p >= 1 ? 1 : p;
          const inv = 1 - u;
          const r = inv * inv; // Exact Power1.easeOut on a .from() tween to 0
          const d = u >= 0.75 ? 0 : 1 - u / 0.75; // Linear fade to 0 at 0.75

          let cumY = 0;

          for (let i = 1; i < count; i++) {
            cumY -= rowHeights[i - 1] * r;
            const rot = -5 * i * r; // -5deg, -10deg, -15deg

            rows[i].style.transform =
              cumY === 0 && rot === 0
                ? "none"
                : `translate3d(0px, ${cumY.toFixed(2)}px, 0px) rotate(${rot.toFixed(3)}deg)`;

            const darkEl = darks[i];
            if (darkEl) {
              const alpha = Math.min(0.45, 0.15 * i * d); // 0.15, 0.30, 0.45
              darkEl.style.opacity = alpha <= 0.002 ? "0" : alpha.toFixed(3);
            }
          }
        };

        measureHeights();
        applyProgress(0);

        const st = ScrollTrigger.create({
          trigger: rowList,
          start: () => `top+=${Math.round(rowHeights[0] * 0.85)} bottom`,
          end: "bottom 88%",
          scrub: 0,
          invalidateOnRefresh: true,
          onRefreshInit: () => {
            gsap.set(rows, { clearProps: "transform" });
            measureHeights();
          },
          onRefresh: (self) => {
            for (let i = 1; i < count; i++) {
              rows[i].style.transformOrigin = "100% 0%";
            }
            applyProgress(self.progress);
          },
          onUpdate: (self) => {
            applyProgress(self.progress);
          },
        });

        ScrollTrigger.refresh();

        return () => {
          st.kill();
          gsap.set(rows, { clearProps: "transform" });
          darks.forEach((d) => {
            if (d) gsap.set(d, { opacity: 0 });
          });
        };
      },
      section
    );

    return () => {
      mm.revert();
    };
  }, []);

  const totalRows = SKILL_CATEGORIES.length;

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={styles.skillsSection}
      aria-labelledby="skills-heading"
    >
      <div className={styles.headerWrap}>
        <div className={styles.headerSpread}>
          <h2
            id="skills-heading"
            ref={headingRef}
            className={styles.displayHeading}
          >
            Tools
            <br />
            I Use<span className={styles.emberDot}>.</span>
          </h2>

          <p ref={leadRef} className={styles.headerLead}>
            Languages, frameworks, databases, and engineering tools I use across
            commercial web platforms, backend APIs, and applied Python builds.
          </p>
        </div>
      </div>

      <div ref={rowListRef} className={styles.rowList}>
        <div className={styles.outsideTopBorder} aria-hidden="true" />

        {SKILL_CATEGORIES.map((group, idx) => {
          const indexLabel = String(idx + 1).padStart(2, "0");
          const words = group.category.split(" ");

          return (
            <div
              key={group.id}
              className={styles.skillRow}
              style={{ zIndex: totalRows - idx + 2 }}
              data-skill-row
            >
              <div className={styles.colNr}>
                <span className={styles.categoryIndex}>{indexLabel}</span>
              </div>

              <div className={styles.categoryCol}>
                <h3 className={styles.categoryTitle} aria-label={group.category}>
                  {words.map((word, wIdx) => (
                    <span
                      key={wIdx}
                      className={styles.wordSlot}
                      aria-hidden="true"
                    >
                      <span
                        className={styles.wordInner}
                        style={
                          {
                            "--word-idx": wIdx,
                          } as CSSProperties
                        }
                      >
                        <span className={styles.wordPrimary}>{word}</span>
                        <span className={styles.wordClone}>{word}</span>
                      </span>
                      {wIdx < words.length - 1 ? "\u00A0" : ""}
                    </span>
                  ))}
                </h3>
                <p className={styles.categoryFocus}>{group.focus}</p>
              </div>

              <ul
                className={styles.itemsList}
                aria-label={`${group.category} skills and languages`}
              >
                {group.items.map((tool) => (
                  <li key={tool} className={styles.skillItem}>
                    <span className={styles.itemMarker} aria-hidden="true" />
                    <span className={styles.itemName}>{tool}</span>
                  </li>
                ))}
              </ul>

              <div
                className={styles.rowDarkOverlay}
                data-skill-dark
                aria-hidden="true"
              />

              <div className={styles.rowBottomBorder} aria-hidden="true" />
            </div>
          );
        })}
      </div>
    </section>
  );
}
