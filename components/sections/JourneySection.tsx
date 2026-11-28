"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownToLine } from "lucide-react";
import { EDUCATION_ITEMS, EXPERIENCE_ITEMS } from "@/lib/data/portfolio";
import { subscribeToScroll } from "@/lib/animations/scroll";
import {
  gsap,
  registerGsapPlugins,
  EDITORIAL_EASE,
} from "@/lib/animations/gsap";
import styles from "./JourneySection.module.css";

export function JourneySection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [activeEra, setActiveEra] = useState<string>("PRESENT");
  const sectionRef = useRef<HTMLElement>(null);
  const chronicleRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsapPlugins();
    const chronicle = chronicleRef.current;
    const progressFill = progressFillRef.current;
    if (!chronicle) return;

    const rows = Array.from(
      chronicle.querySelectorAll<HTMLElement>("[data-journey-row]")
    );

    let colTop = 0;
    let colHeight = 1;
    let rowCenters: { idx: number; centerY: number; era: string }[] = [];

    const measure = () => {
      const rect = chronicle.getBoundingClientRect();
      const scrollY = window.scrollY || window.pageYOffset;
      colTop = rect.top + scrollY;
      colHeight = Math.max(1, rect.height);

      rowCenters = rows.map((el, idx) => {
        const r = el.getBoundingClientRect();
        return {
          idx,
          centerY: r.top + scrollY + r.height / 2,
          era: el.getAttribute("data-era") || "PRESENT",
        };
      });
    };

    const updateOnScroll = (currentY?: number) => {
      const scrollY = typeof currentY === "number" ? currentY : window.scrollY;
      const vh = window.innerHeight;

      const progress = Math.max(
        0,
        Math.min(1, (scrollY + vh * 0.45 - colTop) / colHeight)
      );
      if (progressFill) {
        progressFill.style.transform = `scaleY(${progress})`;
      }

      const readingLine = scrollY + vh * 0.42;
      let best = rowCenters[0];
      let minDist = Infinity;

      for (const item of rowCenters) {
        const d = Math.abs(item.centerY - readingLine);
        if (d < minDist) {
          minDist = d;
          best = item;
        }
      }

      if (best) {
        setActiveIndex(best.idx);
        setActiveEra(best.era);
      }
    };

    measure();
    updateOnScroll(window.scrollY);

    const onResize = () => {
      measure();
      updateOnScroll(window.scrollY);
    };

    const bodyRo = new ResizeObserver(() => {
      measure();
      updateOnScroll(window.scrollY);
    });
    bodyRo.observe(document.body);

    window.addEventListener("resize", onResize);
    window.addEventListener("load", onResize);
    const unsub = subscribeToScroll((y) => updateOnScroll(y));

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      rows.forEach((row) => {
        gsap.fromTo(
          row,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: EDITORIAL_EASE.reveal,
            scrollTrigger: {
              trigger: row,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    });

    return () => {
      bodyRo.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onResize);
      unsub();
      mm.revert();
    };
  }, []);

  return (
    <section
      className={styles.journeySection}
      id="resume"
      ref={sectionRef}
      aria-labelledby="journey-heading"
    >
      <div className={styles.masthead}>
        <div className={styles.indexTag}>
          <span className={styles.orangeSquare} aria-hidden="true" />
          <span className={styles.indexNum}>05</span>
          <span className={styles.indexSlash} aria-hidden="true">
            /
          </span>
          <span className={styles.indexLabel}>EXPERIENCE &amp; EDUCATION</span>
        </div>
      </div>

      <div className={styles.layoutGrid}>
        <div className={styles.stickyAnchorCol}>
          <h2 id="journey-heading" className={styles.displayHeading}>
            EXPERIENCE<span className={styles.orangeDot}>.</span>
          </h2>

          <div className={styles.eraReadoutWrap} aria-hidden="true">
            <div className={styles.progressTrack}>
              <div className={styles.progressFill} ref={progressFillRef} />
            </div>
            <div className={styles.eraTextCol}>
              <div className={styles.eraValue}>{activeEra}</div>
            </div>
          </div>

          <a
            href="/assets/Yogesh_Tundiya_Resume.pdf"
            download
            className={`${styles.resumeBtn} magnetic-item`}
            data-cursor="cta"
          >
            <span>DOWNLOAD RESUME (PDF)</span>
            <ArrowDownToLine size={15} strokeWidth={2.2} aria-hidden="true" />
          </a>
        </div>

        <div className={styles.chronicleCol} ref={chronicleRef}>
          <div className={styles.groupBlock}>
            <div className={styles.groupHeader}>
              <h3 className={styles.groupTitle}>WORK</h3>
            </div>

            {EXPERIENCE_ITEMS.map((exp, idx) => {
              const isActive = activeIndex === idx;
              return (
                <article
                  key={`${exp.company}-${exp.dateRange}`}
                  className={`${styles.roleRow}${
                    isActive ? ` ${styles.roleRowActive}` : ""
                  }`}
                  data-journey-row
                  data-era={exp.yearEra}
                >
                  <span className={styles.roleIndicator} aria-hidden="true" />

                  <div className={styles.roleDateCol}>
                    <span className={styles.roleIndex}>{exp.index}</span>
                    <span className={styles.roleDate}>{exp.dateRange}</span>
                  </div>

                  <div className={styles.roleBodyCol}>
                    <div className={styles.roleTitleRow}>
                      <h4 className={styles.roleTitle}>{exp.role}</h4>
                      <span className={styles.roleCompany}>{exp.company}</span>
                    </div>
                    <p className={styles.roleDesc}>{exp.description}</p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className={styles.groupBlock}>
            <div className={styles.groupHeader}>
              <h3 className={styles.groupTitle}>EDUCATION</h3>
            </div>

            {EDUCATION_ITEMS.map((edu, offset) => {
              const rowIdx = EXPERIENCE_ITEMS.length + offset;
              const isActive = activeIndex === rowIdx;
              return (
                <div
                  key={edu.degree}
                  className={`${styles.eduRow}${
                    isActive ? ` ${styles.roleRowActive}` : ""
                  }`}
                  data-journey-row
                  data-era={edu.yearEra}
                >
                  <span className={styles.roleIndicator} aria-hidden="true" />
                  <div className={styles.roleDateCol}>
                    <span className={styles.roleDate}>{edu.dateRange}</span>
                  </div>
                  <div>
                    <h4 className={styles.eduDegree}>{edu.degree}</h4>
                    <p className={styles.eduSchool}>{edu.school}</p>
                  </div>
                </div>
              );
            })}

            <div className={styles.profileSpecStrip}>
              <div className={styles.specCell}>
                <span className={styles.specKey}>LANGUAGES</span>
                <span className={styles.specValue}>
                  English, Hindi, Gujarati
                </span>
              </div>
              <div className={styles.specCell}>
                <span className={styles.specKey}>INTERESTS</span>
                <span className={styles.specValue}>
                  Blockchain, Applied AI, Open-Source Software
                </span>
              </div>
              <div className={styles.specCell}>
                <span className={styles.specKey}>AVAILABILITY</span>
                <span className={styles.specValue}>
                  Open to relocation &amp; remote work
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
