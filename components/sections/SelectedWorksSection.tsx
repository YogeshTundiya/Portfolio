"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { SELECTED_WORKS, ProjectItem } from "@/lib/data/portfolio";
import {
  gsap,
  SplitText,
  registerGsapPlugins,
  EDITORIAL_EASE,
} from "@/lib/animations/gsap";
import { scrollToAnchor } from "@/lib/animations/scroll";
import styles from "./SelectedWorksSection.module.css";

export function SelectedWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    let splitHeading: SplitText | null = null;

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
          splitHeading = split;

          gsap.fromTo(
            split.lines,
            { yPercent: 110, opacity: 0 },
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
        }

        const viewports = section.querySelectorAll<HTMLElement>(
          "[data-work-viewport]"
        );
        viewports.forEach((vp) => {
          gsap.fromTo(
            vp,
            { clipPath: "inset(14% 0% 14% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.1,
              ease: EDITORIAL_EASE.quintOut,
              scrollTrigger: {
                trigger: vp,
                start: "top 85%",
                toggleActions: "play none none none",
              },
            }
          );

          const img = vp.querySelector<HTMLElement>("[data-work-img]");
          if (img) {
            gsap.fromTo(
              img,
              { yPercent: -6 },
              {
                yPercent: 6,
                ease: "none",
                scrollTrigger: {
                  trigger: vp,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.55,
                },
              }
            );
          }
        });

        const dossiers = section.querySelectorAll<HTMLElement>(
          "[data-work-dossier]"
        );
        dossiers.forEach((dossier) => {
          gsap.fromTo(
            dossier,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: EDITORIAL_EASE.reveal,
              scrollTrigger: {
                trigger: dossier,
                start: "top 86%",
                toggleActions: "play none none none",
              },
            }
          );
        });
        return () => {
          splitHeading?.revert();
          splitHeading = null;
        };
      },
      section
    );

    return () => {
      splitHeading?.revert();
      mm.revert();
    };
  }, []);

  const handleProjectClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const header = document.getElementById("main-header");
      const headerHeight = header ? header.offsetHeight : 0;
      scrollToAnchor(href, -headerHeight);
    }
  };

  const [p1, p2, p3, p4] = SELECTED_WORKS;

  const renderDossier = (project: ProjectItem) => (
    <div className={styles.dossierTop} data-work-dossier>
      <div className={styles.metaRow}>
        <span>
          <span className={styles.projectNum}>{project.index}</span> &middot;{" "}
          {project.category}
        </span>
        <span>{project.year}</span>
      </div>

      <div className={styles.titleRow} data-cursor="link">
        <h3 className={styles.projectTitle}>{project.title}</h3>
        <span className={styles.titleArrow} aria-hidden="true">
          <ArrowUpRight size={22} strokeWidth={2} />
        </span>
      </div>

      <div className={styles.metricHighlight}>{project.metric}</div>

      <p className={styles.projectDesc}>{project.description}</p>
      <p className={styles.archNote}>{project.architectureNote}</p>

      <div className={styles.tagRow}>
        {project.tags.map((tag) => (
          <span key={tag} className={styles.techTag}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <section
      className={styles.worksSection}
      id="work"
      ref={sectionRef}
      aria-labelledby="works-heading"
    >
      <div className={styles.masthead}>
        <div className={styles.indexTag}>
          <span className={styles.orangeSquare} aria-hidden="true" />
          <span className={styles.indexNum}>03</span>
          <span className={styles.indexSlash} aria-hidden="true">
            /
          </span>
          <span className={styles.indexLabel}>SELECTED WORKS</span>
        </div>
      </div>

      <div className={styles.headerGrid}>
        <div className={styles.headingCol}>
          <h2
            id="works-heading"
            ref={headingRef}
            className={styles.displayHeading}
          >
            SELECTED
            <br />
            WORKS<span className={styles.orangeDot}>.</span>
          </h2>
        </div>
        <p className={styles.headerLead}>
          Recent projects across aircraft engine telemetry, network intrusion
          detection, Ethereum healthcare records, and mobile OCR.
        </p>
      </div>

      {/* Exhibit 01: Flagship Wide Spread */}
      {p1 && (
        <article className={`${styles.flagshipSpread} ${styles.projectTrigger}`}>
          <div className={styles.flagshipMediaCol}>
            <a
              href={p1.href}
              className={styles.projectLink}
              onClick={(e) => handleProjectClick(e, p1.href)}
            >
              <div
                className={`${styles.mediaViewport} ${styles.ratioWide}`}
                data-work-viewport
                data-cursor="view"
                data-cursor-tone="light"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p1.image}
                  alt={p1.alt}
                  className={styles.projectImage}
                  data-work-img
                />
              </div>
            </a>
          </div>
          <div className={styles.flagshipInfoCol}>
            <a
              href={p1.href}
              className={styles.projectLink}
              tabIndex={-1}
              aria-hidden="true"
              onClick={(e) => handleProjectClick(e, p1.href)}
            >
              {renderDossier(p1)}
            </a>
          </div>
        </article>
      )}

      {/* Exhibits 02 & 03: Asymmetric Staggered Gallery Spread */}
      {p2 && p3 && (
        <div className={styles.dualSpread}>
          <article className={`${styles.dualLeft} ${styles.projectTrigger}`}>
            <a
              href={p2.href}
              className={styles.projectLink}
              onClick={(e) => handleProjectClick(e, p2.href)}
            >
              <div
                className={`${styles.mediaViewport} ${styles.ratioEditorial}`}
                data-work-viewport
                data-cursor="view"
                data-cursor-tone="light"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p2.image}
                  alt={p2.alt}
                  className={styles.projectImage}
                  data-work-img
                  loading="lazy"
                />
              </div>
              <div style={{ marginTop: "1.85rem" }}>{renderDossier(p2)}</div>
            </a>
          </article>

          <article className={`${styles.dualRight} ${styles.projectTrigger}`}>
            <a
              href={p3.href}
              className={styles.projectLink}
              onClick={(e) => handleProjectClick(e, p3.href)}
            >
              <div
                className={`${styles.mediaViewport} ${styles.ratioTall}`}
                data-work-viewport
                data-cursor="view"
                data-cursor-tone="dark"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p3.image}
                  alt={p3.alt}
                  className={styles.projectImage}
                  data-work-img
                  loading="lazy"
                />
              </div>
              <div style={{ marginTop: "1.85rem" }}>{renderDossier(p3)}</div>
            </a>
          </article>
        </div>
      )}

      {/* Exhibit 04: Horizontal Reverse Editorial Feature */}
      {p4 && (
        <article className={`${styles.reverseSpread} ${styles.projectTrigger}`}>
          <div className={styles.reverseInfoCol}>
            <a
              href={p4.href}
              className={styles.projectLink}
              onClick={(e) => handleProjectClick(e, p4.href)}
            >
              {renderDossier(p4)}
            </a>
          </div>
          <div className={styles.reverseMediaCol}>
            <a
              href={p4.href}
              className={styles.projectLink}
              tabIndex={-1}
              aria-hidden="true"
              onClick={(e) => handleProjectClick(e, p4.href)}
            >
              <div
                className={`${styles.mediaViewport} ${styles.ratioWide}`}
                data-work-viewport
                data-cursor="view"
                data-cursor-tone="light"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p4.image}
                  alt={p4.alt}
                  className={styles.projectImage}
                  data-work-img
                  loading="lazy"
                />
              </div>
            </a>
          </div>
        </article>
      )}
    </section>
  );
}
