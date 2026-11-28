"use client";

import { useEffect, useRef } from "react";
import {
  gsap,
  SplitText,
  registerGsapPlugins,
  EDITORIAL_EASE,
} from "@/lib/animations/gsap";
import styles from "./IntroductionSection.module.css";

export function IntroductionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLHeadingElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    let splitHeadline: SplitText | null = null;

    mm.add(
      {
        isMotionAllowed: "(prefers-reduced-motion: no-preference)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (ctx) => {
        const { reduceMotion } = ctx.conditions as {
          isMotionAllowed: boolean;
          reduceMotion: boolean;
        };

        if (reduceMotion) return;

        if (statementRef.current) {
          const split = SplitText.create(statementRef.current, {
            type: "lines",
            mask: "lines",
            aria: "none",
          });
          splitHeadline = split;

          gsap.fromTo(
            split.lines,
            { yPercent: 108, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.95,
              stagger: 0.08,
              ease: EDITORIAL_EASE.quintOut,
              scrollTrigger: {
                trigger: statementRef.current,
                start: "top 82%",
                toggleActions: "play none none none",
              },
            }
          );
        }

        const bioBlocks = section.querySelectorAll("[data-intro-bio]");
        if (bioBlocks.length > 0) {
          gsap.fromTo(
            bioBlocks,
            { y: 22, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.12,
              ease: EDITORIAL_EASE.reveal,
              scrollTrigger: {
                trigger: bioBlocks[0],
                start: "top 86%",
                toggleActions: "play none none none",
              },
            }
          );
        }

        if (frameRef.current) {
          gsap.fromTo(
            frameRef.current,
            { clipPath: "inset(16% 0% 16% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.15,
              ease: EDITORIAL_EASE.quintOut,
              scrollTrigger: {
                trigger: frameRef.current,
                start: "top 84%",
                toggleActions: "play none none none",
              },
            }
          );
        }

        if (imageRef.current && frameRef.current) {
          gsap.fromTo(
            imageRef.current,
            { yPercent: -7 },
            {
              yPercent: 7,
              ease: "none",
              scrollTrigger: {
                trigger: frameRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        }

        const factCells = section.querySelectorAll("[data-intro-fact]");
        if (factCells.length > 0) {
          gsap.fromTo(
            factCells,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.08,
              ease: EDITORIAL_EASE.reveal,
              scrollTrigger: {
                trigger: factCells[0],
                start: "top 88%",
                toggleActions: "play none none none",
              },
            }
          );
        }
        return () => {
          splitHeadline?.revert();
          splitHeadline = null;
        };
      },
      section
    );

    return () => {
      splitHeadline?.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      id="intro"
      ref={sectionRef}
      className={styles.introSection}
      aria-labelledby="intro-heading"
    >
      <div className={styles.container}>
        <div className={styles.topRuleBar}>
          <div className={styles.indexTag}>
            <span className={styles.orangeSquare} aria-hidden="true" />
            <span className={styles.indexNum}>01</span>
            <span className={styles.indexDivider} aria-hidden="true">
              /
            </span>
            <span className={styles.indexText}>INTRODUCTION</span>
          </div>
        </div>

        <div className={styles.mainGrid}>
          <div className={styles.statementColumn}>
            <h2
              id="intro-heading"
              ref={statementRef}
              className={styles.editorialStatement}
            >
              I build full-stack web applications,{" "}
              <span className={styles.mutedStatement}>
                machine learning pipelines, and Solidity smart contracts
              </span>
              <span className={styles.accentHighlight}>.</span>
            </h2>

            <div className={styles.bioColumns}>
              <p className={styles.bioParagraph} data-intro-bio>
                As Founder &amp; CEO of <strong>Codex Infotech</strong>, I lead
                architecture and engineering across React, Next.js, and Node.js
                products, from the interface layer down to the APIs and
                databases behind it.
              </p>
              <p className={styles.bioParagraph} data-intro-bio>
                I also teach as a{" "}
                <strong>Professor at Technoglobe Institute</strong>{" "}
                and hold a B.Tech in Information Technology from{" "}
                <strong>GMIU</strong> (2023–2026), mentoring students in
                software architecture, applied AI, and cybersecurity.
              </p>
            </div>
          </div>

          <div className={styles.portraitColumn}>
            <div className={styles.portraitFrame} ref={frameRef}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={imageRef}
                src="/assets/ChatGPT Image Jul 9, 2026, 10_55_26 AM.png"
                alt="Yogesh Tundiya"
                className={styles.portraitImage}
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div className={styles.factLedger}>
          <div className={styles.factCell} data-intro-fact>
            <span className={styles.factKey}>ROLE</span>
            <span className={styles.factVal}>CEO &amp; Lead Full-Stack Dev</span>
            <span className={styles.factMeta}>Codex Infotech &middot; 2024 – Present</span>
          </div>

          <div className={styles.factCell} data-intro-fact>
            <span className={styles.factKey}>TEACHING</span>
            <span className={styles.factVal}>Professor</span>
            <span className={styles.factMeta}>
              Technoglobe Institute &middot; Architecture &amp; AI
            </span>
          </div>

          <div className={styles.factCell} data-intro-fact>
            <span className={styles.factKey}>EDUCATION</span>
            <span className={styles.factVal}>B.Tech in Information Tech</span>
            <span className={styles.factMeta}>
              Gyanmanjari Innovative University (GMIU)
            </span>
          </div>

          <div className={styles.factCell} data-intro-fact>
            <span className={styles.factKey}>FOCUS</span>
            <span className={styles.factVal}>Web &middot; AI/ML &middot; Solidity</span>
            <span className={styles.factMeta}>
              Available for freelance &amp; remote roles
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
