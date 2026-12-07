"use client";

import { CSSProperties, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ARCHIVE_PROJECTS, PROTOTYPE_NOTES } from "@/lib/data/portfolio";
import {
  gsap,
  ScrollTrigger,
  registerGsapPlugins,
  EDITORIAL_EASE,
} from "@/lib/animations/gsap";
import styles from "./OtherCraftsSection.module.css";

type ArchiveFilter = "all" | "engineering" | "client";

export function OtherCraftsSection() {
  const [filter, setFilter] = useState<ArchiveFilter>("all");

  const sectionRef = useRef<HTMLElement>(null);
  const headingInnerRef = useRef<HTMLSpanElement>(null);
  const rowListRef = useRef<HTMLDivElement>(null);

  // Heading masked reveal (descender-safe)
  useEffect(() => {
    registerGsapPlugins();
    const headingInner = headingInnerRef.current;
    if (!headingInner) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        headingInner,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          ease: EDITORIAL_EASE.quintOut,
          scrollTrigger: {
            trigger: headingInner,
            start: "top 86%",
            once: true,
          },
        }
      );
    });

    return () => {
      mm.revert();
    };
  }, []);

  // Exact Graphic Hunters (slater.app/11657/27634.js) 2D right-top paper-fan unfold:
  // - Row 01 is the static top anchor (highest z-index).
  // - Rows 02..N stack behind Row 01 and pivot around transformOrigin: "100% 0%" (right top),
  //   accumulating -5deg per active folded layer (-5deg, -10deg, -15deg) and exact cumulative
  //   row-height upward offsets with Power1.easeOut, synced to viewport bottom (scrub: 0 with Lenis).
  // - Each unfolding row carries a top-to-bottom linear-gradient(#000, transparent) shadow overlay
  //   starting at 0.15 / 0.30 / 0.45 opacity and fading linearly to 0 at 75% of its unfold.
  useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    const rowList = rowListRef.current;
    if (!section || !rowList) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
        isFallback: "(max-width: 899px), (prefers-reduced-motion: reduce)",
      },
      (ctx) => {
        const { isDesktop } = ctx.conditions as {
          isDesktop: boolean;
          isFallback: boolean;
        };

        const rows = gsap.utils.toArray<HTMLElement>(
          "[data-service-row]",
          rowList
        );
        const darks = rows.map((r) =>
          r.querySelector<HTMLElement>("[data-service-dark]")
        );

        if (!isDesktop || rows.length <= 1) {
          gsap.set(rows, { clearProps: "transform,visibility" });
          darks.forEach((d) => {
            if (d) gsap.set(d, { opacity: 0 });
          });
          return;
        }

        const count = rows.length;
        const transitions = count - 1;
        // For <=4 rows (like Graphic Hunters' 4 rows), all rows fan in unison (step = 0.08);
        // for 5–8 rows, a tight overlap step keeps ~3.5 rows actively fanning at -5/-10/-15deg.
        const step = transitions <= 3 ? 0.08 : 0.28;
        const unitDur = 1;
        const totalSpan = unitDur + (transitions - 1) * step;

        let rowHeights: number[] = rows.map((r) => r.offsetHeight);

        const measureHeights = () => {
          rowHeights = rows.map((r) => r.offsetHeight);
        };

        // Row 01 stays static on top; Rows 02..N hinge around "right top" (100% 0%)
        gsap.set(rows[0], { clearProps: "transform,visibility" });
        if (darks[0]) gsap.set(darks[0], { opacity: 0 });

        for (let i = 1; i < count; i++) {
          gsap.set(rows[i], {
            transformOrigin: "100% 0%",
            force3D: true,
          });
        }

        const applyProgress = (p: number) => {
          const timelinePos = p * totalSpan;

          // Compute remaining fold fraction r[k] (Power1.easeOut -> (1 - u)^2)
          // and linear dark-shadow factor d[k] (hits 0 at u = 0.75) for each transition k = 1..count-1
          const r: number[] = new Array(count).fill(0);
          const d: number[] = new Array(count).fill(0);
          const started: boolean[] = new Array(count).fill(false);

          for (let k = 1; k < count; k++) {
            const raw = (timelinePos - (k - 1) * step) / unitDur;
            const u = raw <= 0 ? 0 : raw >= 1 ? 1 : raw;
            started[k] = raw > -0.02;
            const inv = 1 - u;
            r[k] = inv * inv; // Exact Power1.easeOut on a .from() tween to 0
            d[k] = u >= 0.75 ? 0 : 1 - u / 0.75; // Exact linear fade to 0 at duration 0.75
          }

          let cumY = 0;
          let cumRot = 0;

          for (let i = 1; i < count; i++) {
            cumY -= rowHeights[i - 1] * r[i];
            cumRot -= 5 * r[i];

            const clampedRot = Math.max(-16, cumRot);
            const rowEl = rows[i];

            // Hide deeply queued rows until just before their preceding seam begins opening
            if (!started[i] && i > 2) {
              rowEl.style.visibility = "hidden";
            } else {
              rowEl.style.visibility = "visible";
              rowEl.style.transform =
                cumY === 0 && clampedRot === 0
                  ? "none"
                  : `translate3d(0px, ${cumY.toFixed(2)}px, 0px) rotate(${clampedRot.toFixed(3)}deg)`;
            }

            const darkEl = darks[i];
            if (darkEl) {
              // Exact Graphic Hunters layered fold shadow: 0.15 (1 deep), 0.30 (2 deep), 0.45 (3+ deep)
              const depthShadow =
                0.15 * d[i] +
                (i >= 2 ? 0.15 * d[i - 1] : 0) +
                (i >= 3 ? 0.15 * d[i - 2] : 0);
              const alpha = Math.min(0.45, depthShadow);
              darkEl.style.opacity = alpha <= 0.002 ? "0" : alpha.toFixed(3);
            }
          }
        };

        measureHeights();
        applyProgress(0);

        const st = ScrollTrigger.create({
          trigger: rowList,
          // Starts right as Row 01's bottom nears viewport bottom; finishes as the list bottom enters viewport
          start: () => `top+=${Math.round(rowHeights[0] * 0.85)} bottom`,
          end: "bottom 88%",
          scrub: 0,
          invalidateOnRefresh: true,
          onRefreshInit: () => {
            gsap.set(rows, { clearProps: "transform,visibility" });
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
          gsap.set(rows, { clearProps: "transform,visibility" });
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
  }, [filter]);

  const visibleProjects = ARCHIVE_PROJECTS.filter((item) =>
    filter === "all" ? true : item.kind === filter
  );

  const engCount = ARCHIVE_PROJECTS.filter(
    (p) => p.kind === "engineering"
  ).length;
  const clientCount = ARCHIVE_PROJECTS.filter(
    (p) => p.kind === "client"
  ).length;

  const tabs: { id: ArchiveFilter; label: string }[] = [
    { id: "all", label: `All (${ARCHIVE_PROJECTS.length})` },
    { id: "engineering", label: `Engineering & GitHub (${engCount})` },
    { id: "client", label: `Client Websites (${clientCount})` },
  ];

  const totalVisible = visibleProjects.length;

  return (
    <section
      id="archive"
      ref={sectionRef}
      className={styles.archiveSection}
      aria-labelledby="archive-heading"
    >
      {/* Full-Width Section Header */}
      <div className={styles.headerWrap}>
        <div className={styles.headerRow}>
          <div className={styles.titleBlock}>
            <h2 id="archive-heading" className={styles.sectionHeading}>
              <span className={styles.headingMask}>
                <span ref={headingInnerRef} className={styles.headingInner}>
                  Engineering Archive<span className={styles.emberDot}>.</span>
                </span>
              </span>
            </h2>
            <p className={styles.sectionDesc}>
              Full-stack CRM backends, Solidity + FastAPI voting contracts,
              WebAR computer vision, client-side cryptography, and commercial
              web platforms.
            </p>
          </div>

          <div
            className={styles.filterGroup}
            role="group"
            aria-label="Filter archive by project type"
          >
            {tabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  className={`${styles.filterTab}${
                    active ? ` ${styles.filterTabActive}` : ""
                  }`}
                  onClick={() => setFilter(tab.id)}
                >
                  {active && (
                    <motion.span
                      layoutId="archive-active-pill"
                      className={styles.activePillBg}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                  <span className={styles.filterTabLabel}>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Graphic Hunters Full-Bleed Unfolding List */}
      <div ref={rowListRef} className={styles.rowList}>
        {/* Top Outside Hairline Divider (above Row 01) */}
        <div className={styles.outsideTopBorder} aria-hidden="true" />

        {visibleProjects.map((item, idx) => {
          const words = item.title.split(" ");
          const stackItems = [item.kindLabel, ...item.tags.slice(0, 3)];

          return (
            <article
              key={item.id}
              className={styles.serviceRow}
              style={{ zIndex: totalVisible - idx + 2 }}
              data-service-row
            >
              <div className={styles.colNr}>
                <span className={styles.nrText}>
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>

              <div className={styles.colTitle}>
                <h3 className={styles.rowTitle} aria-label={item.title}>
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
              </div>

              <ul className={styles.colTags} aria-label="Category and stack">
                {stackItems.map((tag, tIdx) => (
                  <li key={tag} className={styles.tagLine}>
                    {tag}
                    {tIdx < stackItems.length - 1 ? "," : ""}
                  </li>
                ))}
              </ul>

              <div className={styles.colText}>
                <p className={styles.rowSummary}>{item.summary}</p>
              </div>

              <div className={styles.colActions}>
                <span className={styles.rowYear}>{item.year}</span>

                <div className={styles.linksCluster}>
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.actionLink}
                    >
                      <span>Live</span>
                      <span className={styles.arrowSlot} aria-hidden="true">
                        <ArrowUpRight
                          size={14}
                          strokeWidth={2}
                          className={styles.arrowPrimary}
                        />
                        <ArrowUpRight
                          size={14}
                          strokeWidth={2}
                          className={styles.arrowClone}
                        />
                      </span>
                    </a>
                  )}
                  {item.githubUrl && (
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.actionLink}
                    >
                      <span>GitHub</span>
                      <span className={styles.arrowSlot} aria-hidden="true">
                        <ArrowUpRight
                          size={14}
                          strokeWidth={2}
                          className={styles.arrowPrimary}
                        />
                        <ArrowUpRight
                          size={14}
                          strokeWidth={2}
                          className={styles.arrowClone}
                        />
                      </span>
                    </a>
                  )}
                </div>
              </div>

              {/* Exact Graphic Hunters .single-service__dark top-to-bottom fold shadow */}
              <div
                className={styles.rowDarkOverlay}
                data-service-dark
                aria-hidden="true"
              />

              {/* Bottom hairline divider inside the extended row */}
              <div className={styles.rowBottomBorder} aria-hidden="true" />
            </article>
          );
        })}
      </div>

      {/* Seamless Full-Width R&D Prototypes Strip */}
      <div className={styles.prototypesBand}>
        <div className={styles.prototypesInner}>
          <div className={styles.prototypesHead}>
            <h3 className={styles.prototypesTitle}>
              Local R&amp;D &amp; Academic Prototypes
            </h3>
            <span className={styles.prototypesNote}>
              Built locally for ML &amp; OCR experimentation (offline /
              undeployed)
            </span>
          </div>

          <div className={styles.prototypesGrid}>
            {PROTOTYPE_NOTES.map((proto) => (
              <div key={proto.title} className={styles.protoItem}>
                <div className={styles.protoMeta}>
                  <span>{proto.domain}</span>
                  <span>{proto.year}</span>
                </div>
                <h4 className={styles.protoName}>{proto.title}</h4>
                <p className={styles.protoSummary}>{proto.summary}</p>
                <p className={styles.protoStack}>{proto.stack.join(" · ")}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
