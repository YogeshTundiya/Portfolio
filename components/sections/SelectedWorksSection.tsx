"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FEATURED_PROJECTS, CaseStudyProject } from "@/lib/data/portfolio";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import {
  gsap,
  SplitText,
  registerGsapPlugins,
  EDITORIAL_EASE,
} from "@/lib/animations/gsap";
import styles from "./SelectedWorksSection.module.css";

export function SelectedWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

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
          splitTitle = SplitText.create(headingRef.current, {
            type: "lines",
            mask: "lines",
            aria: "none",
          });

          gsap.fromTo(
            splitTitle.lines,
            { yPercent: 108, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.08,
              ease: EDITORIAL_EASE.quintOut,
              scrollTrigger: {
                trigger: headingRef.current,
                start: "top 84%",
                once: true,
              },
            }
          );
        }

        const mediaFrames = gsap.utils.toArray<HTMLElement>(
          "[data-work-frame]",
          section
        );
        mediaFrames.forEach((frame) => {
          gsap.fromTo(
            frame,
            { clipPath: "inset(12% 0% 12% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.05,
              ease: EDITORIAL_EASE.quintOut,
              scrollTrigger: {
                trigger: frame,
                start: "top 86%",
                once: true,
              },
            }
          );

          const innerImg = frame.querySelector<HTMLElement>(
            "[data-work-parallax]"
          );
          if (innerImg) {
            gsap.fromTo(
              innerImg,
              { yPercent: -4.5, scale: 1.05 },
              {
                yPercent: 4.5,
                scale: 1.05,
                ease: "none",
                scrollTrigger: {
                  trigger: frame,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.5,
                },
              }
            );
          }
        });

        const dossiers = gsap.utils.toArray<HTMLElement>(
          "[data-work-dossier]",
          section
        );
        dossiers.forEach((dossier) => {
          gsap.fromTo(
            dossier,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.78,
              ease: EDITORIAL_EASE.reveal,
              scrollTrigger: {
                trigger: dossier,
                start: "top 86%",
                once: true,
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

  const [p1, p2, p3, p4] = FEATURED_PROJECTS;

  const renderDossier = (project: CaseStudyProject) => (
    <div className={styles.dossier} data-work-dossier>
      <div className={styles.dossierMeta}>
        <span>
          <span className={styles.indexNum}>{project.index}</span> ·{" "}
          {project.projectType}
        </span>
        <span className={styles.yearStamp}>{project.year}</span>
      </div>

      <h3 className={styles.projectTitle}>
        <Link href={`/work/${project.slug}`}>{project.title}</Link>
      </h3>

      <p className={styles.roleLine}>
        <strong>Role:</strong> {project.role}
      </p>

      <p className={styles.projectSummary}>{project.summary}</p>

      <ul className={styles.tagRow} aria-label="Technology stack">
        {project.tags.map((tag) => (
          <li key={tag} className={styles.techTag}>
            {tag}
          </li>
        ))}
      </ul>

      <div className={styles.actionRow}>
        <MagneticWrap strength={0.18}>
          <Link
            href={`/work/${project.slug}`}
            className={styles.caseStudyLink}
          >
            <span>Case Study</span>
            <ArrowRight size={14} strokeWidth={2.2} aria-hidden="true" />
          </Link>
        </MagneticWrap>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.extLink}
          >
            <span>Live Site</span>
            <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
          </a>
        )}

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.extLink}
          >
            <span>GitHub</span>
            <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );

  const renderViewport = (project: CaseStudyProject, sizes: string) => (
    <Link
      href={`/work/${project.slug}`}
      className={styles.mediaAnchor}
      aria-label={`Open case study for ${project.title}`}
    >
      <div
        className={styles.showcaseFrame}
        data-work-frame
        data-cursor="view"
        data-cursor-label="CASE"
      >
        <div className={styles.frameChrome} aria-hidden="true">
          <span className={styles.chromeDots}>
            <span />
            <span />
            <span />
          </span>
          <span className={styles.chromeDomain}>
            {project.liveUrl
              ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
              : project.slug}
          </span>
        </div>
        <div className={styles.imageStage}>
          <div className={styles.parallaxInner} data-work-parallax>
            <Image
              src={project.image}
              alt={project.alt}
              width={project.imageWidth}
              height={project.imageHeight}
              sizes={sizes}
              className={styles.projectImg}
            />
          </div>
        </div>
      </div>
    </Link>
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      className={styles.worksSection}
      aria-labelledby="selected-work-heading"
    >
      <div className={styles.container}>
        <div className={styles.headerSpread}>
          <h2
            id="selected-work-heading"
            ref={headingRef}
            className={styles.displayHeading}
          >
            Selected
            <br />
            Engineering<span className={styles.emberDot}>.</span>
          </h2>

          <p className={styles.headerLead}>
            Shipped web applications, multi-role portals, and commercial studio
            platforms engineered with Next.js, React, and TypeScript.
          </p>
        </div>

        {/* Exhibit 01: Full-Width Asymmetric Flagship Spread */}
        {p1 && (
          <article className={styles.flagshipSpread}>
            <div className={styles.flagshipMedia}>
              {renderViewport(p1, "(max-width: 1024px) 94vw, 62vw")}
            </div>
            <div className={styles.flagshipDossier}>{renderDossier(p1)}</div>
          </article>
        )}

        {/* Exhibits 02 & 03: Staggered Editorial Dual Spread */}
        {p2 && p3 && (
          <div className={styles.staggeredDual}>
            <article className={styles.dualLeft}>
              {renderViewport(p2, "(max-width: 1024px) 94vw, 50vw")}
              {renderDossier(p2)}
            </article>

            <article className={styles.dualRight}>
              {renderViewport(p3, "(max-width: 1024px) 94vw, 44vw")}
              {renderDossier(p3)}
            </article>
          </div>
        )}

        {/* Exhibit 04: Reverse Editorial Feature Spread */}
        {p4 && (
          <article className={styles.reverseSpread}>
            <div className={styles.reverseDossier}>{renderDossier(p4)}</div>
            <div className={styles.reverseMedia}>
              {renderViewport(p4, "(max-width: 1024px) 94vw, 58vw")}
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
