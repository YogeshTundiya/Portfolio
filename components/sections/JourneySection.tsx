"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownToLine } from "lucide-react";
import {
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  SOCIAL_LINKS,
} from "@/lib/data/portfolio";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import { subscribeToScroll } from "@/lib/animations/scroll";
import {
  gsap,
  registerGsapPlugins,
  EDITORIAL_EASE,
} from "@/lib/animations/gsap";
import styles from "./JourneySection.module.css";

function extractYearEra(dateRange: string): string {
  if (dateRange.includes("Present")) return "2026";
  const match = dateRange.match(/20\d{2}/g);
  return match ? match[match.length - 1] : "2024";
}

export function JourneySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeEra, setActiveEra] = useState("2026");
  const chronicleRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsapPlugins();
    const chronicle = chronicleRef.current;
    const fill = fillRef.current;
    if (!chronicle) return;

    const rows = Array.from(
      chronicle.querySelectorAll<HTMLElement>("[data-exp-row]")
    );

    let topY = 0;
    let totalH = 1;
    let centers: { idx: number; cy: number; era: string }[] = [];

    const measure = () => {
      const rect = chronicle.getBoundingClientRect();
      const sy = window.scrollY;
      topY = rect.top + sy;
      totalH = Math.max(1, rect.height);
      centers = rows.map((el, idx) => {
        const r = el.getBoundingClientRect();
        return {
          idx,
          cy: r.top + sy + r.height / 2,
          era: el.getAttribute("data-era") || "2026",
        };
      });
    };

    const syncScroll = (y?: number) => {
      const sy = typeof y === "number" ? y : window.scrollY;
      const vh = window.innerHeight;
      const progress = Math.max(0, Math.min(1, (sy + vh * 0.45 - topY) / totalH));
      if (fill) {
        fill.style.transform = `scaleY(${progress})`;
      }

      const probe = sy + vh * 0.42;
      let closest = centers[0];
      let bestDist = Infinity;
      for (const c of centers) {
        const d = Math.abs(c.cy - probe);
        if (d < bestDist) {
          bestDist = d;
          closest = c;
        }
      }
      if (closest) {
        setActiveIndex(closest.idx);
        setActiveEra(closest.era);
      }
    };

    measure();
    syncScroll(window.scrollY);

    const ro = new ResizeObserver(() => {
      measure();
      syncScroll(window.scrollY);
    });
    ro.observe(chronicle);

    const onResize = () => {
      measure();
      syncScroll(window.scrollY);
    };
    window.addEventListener("resize", onResize);
    const unsub = subscribeToScroll((y) => syncScroll(y));

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      rows.forEach((row) => {
        gsap.fromTo(
          row,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: EDITORIAL_EASE.reveal,
            scrollTrigger: {
              trigger: row,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    });

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", onResize);
      unsub();
      mm.revert();
    };
  }, []);

  return (
    <section
      id="experience"
      className={styles.experienceSection}
      aria-labelledby="experience-heading"
    >
      <div className={styles.container}>
        <div className={styles.layoutGrid}>
          <div className={styles.stickyRail}>
            <h2 id="experience-heading" className={styles.displayHeading}>
              Experience<span className={styles.emberDot}>.</span>
            </h2>

            <div className={styles.eraReadout} aria-hidden="true">
              <div className={styles.progressTrack}>
                <div className={styles.progressFill} ref={fillRef} />
              </div>
              <span className={styles.eraYear}>{activeEra}</span>
            </div>

            <MagneticWrap strength={0.18}>
              <a
                href={SOCIAL_LINKS.resumePdf}
                download
                className={styles.resumeBtn}
              >
                <span>Download Resume (PDF)</span>
                <ArrowDownToLine size={14} strokeWidth={2.2} aria-hidden="true" />
              </a>
            </MagneticWrap>
          </div>

          <div className={styles.chronicleCol} ref={chronicleRef}>
            <div className={styles.groupBlock}>
              <h3 className={styles.groupHeading}>Professional Timeline</h3>

              {EXPERIENCE_ITEMS.map((exp, idx) => {
                const era = extractYearEra(exp.dateRange);
                const active = activeIndex === idx;
                return (
                  <article
                    key={`${exp.company}-${exp.dateRange}`}
                    className={`${styles.roleRow}${
                      active ? ` ${styles.roleRowActive}` : ""
                    }`}
                    data-exp-row
                    data-era={era}
                  >
                    <div className={styles.dateCol}>
                      <span className={styles.dateText}>{exp.dateRange}</span>
                      <span className={styles.scopeBadge}>{exp.badge}</span>
                    </div>

                    <div className={styles.detailCol}>
                      <div className={styles.titleRow}>
                        <h4 className={styles.roleTitle}>{exp.role}</h4>
                        <span className={styles.companyName}>
                          {exp.company} · {exp.location}
                        </span>
                      </div>
                      <p className={styles.roleDesc}>{exp.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className={styles.groupBlock}>
              <h3 className={styles.groupHeading}>Academic Qualifications</h3>

              {EDUCATION_ITEMS.map((edu, offset) => {
                const idx = EXPERIENCE_ITEMS.length + offset;
                const era = extractYearEra(edu.dateRange);
                const active = activeIndex === idx;
                return (
                  <article
                    key={edu.degree}
                    className={`${styles.roleRow}${
                      active ? ` ${styles.roleRowActive}` : ""
                    }`}
                    data-exp-row
                    data-era={era}
                  >
                    <div className={styles.dateCol}>
                      <span className={styles.dateText}>{edu.dateRange}</span>
                    </div>

                    <div className={styles.detailCol}>
                      <h4 className={styles.roleTitle}>{edu.degree}</h4>
                      <span className={styles.companyName}>{edu.school}</span>
                      <p className={styles.roleDesc}>{edu.note}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
