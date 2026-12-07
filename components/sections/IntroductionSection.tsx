  "use client";

import { useEffect, useRef } from "react";
import { SOCIAL_LINKS } from "@/lib/data/portfolio";
import {
  gsap,
  registerGsapPlugins,
  EDITORIAL_EASE,
} from "@/lib/animations/gsap";
import styles from "./IntroductionSection.module.css";

interface StatementPhrase {
  text: string;
  highlight?: boolean;
}

const STATEMENT_PHRASES: StatementPhrase[] = [
  { text: "I’m Yogesh Tundiya, a" },
  { text: "Full-Stack Software Engineer", highlight: true },
  { text: " and Founder building fast web platforms," },
  { text: "Node.js & Python backends,", highlight: true },
  { text: "and applied machine learning tools." },
];

export function IntroductionSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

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

        const words = gsap.utils.toArray<HTMLElement>(
          "[data-intro-word]",
          section
        );
        const accentRules = gsap.utils.toArray<HTMLElement>(
          "[data-intro-underline]",
          section
        );
        const bioCols = gsap.utils.toArray<HTMLElement>(
          "[data-intro-bio]",
          section
        );
        const ledgerRules = gsap.utils.toArray<HTMLElement>(
          "[data-ledger-rule]",
          section
        );
        const ledgerCells = gsap.utils.toArray<HTMLElement>(
          "[data-ledger-cell]",
          section
        );

        if (reduce) {
          gsap.set(words, { color: "#0E0F12" });
          gsap.set(accentRules, { scaleX: 1 });
          gsap.set([...bioCols, ...ledgerCells], { clearProps: "all", opacity: 1 });
          return;
        }

        // Scroll-linked editorial ink illumination across the primary statement
        const scrubTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 76%",
            end: "center 48%",
            scrub: 0.45,
          },
        });

        scrubTl.fromTo(
          words,
          { color: "rgba(85, 84, 79, 0.36)" },
          {
            color: "#0E0F12",
            stagger: 0.04,
            duration: 0.25,
            ease: "none",
          },
          0
        );

        if (accentRules.length > 0) {
          scrubTl.fromTo(
            accentRules,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.35,
              stagger: 0.14,
              ease: "power2.out",
            },
            0.22
          );
        }

        if (bioCols.length > 0) {
          gsap.fromTo(
            bioCols,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              stagger: 0.1,
              ease: EDITORIAL_EASE.reveal,
              scrollTrigger: {
                trigger: bioCols[0],
                start: "top 86%",
                once: true,
              },
            }
          );
        }

        if (ledgerRules.length > 0) {
          gsap.fromTo(
            ledgerRules,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.85,
              ease: EDITORIAL_EASE.accentLine,
              scrollTrigger: {
                trigger: ledgerRules[0],
                start: "top 88%",
                once: true,
              },
            }
          );
        }

        if (ledgerCells.length > 0) {
          gsap.fromTo(
            ledgerCells,
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.07,
              ease: EDITORIAL_EASE.reveal,
              scrollTrigger: {
                trigger: ledgerCells[0],
                start: "top 88%",
                once: true,
              },
            }
          );
        }
      },
      section
    );

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      id="intro"
      ref={sectionRef}
      className={styles.introSection}
      aria-labelledby="intro-statement"
    >
      <div className={styles.container}>
        <div className={styles.statementCol}>
          <h2 id="intro-statement" className={styles.statement}>
            {STATEMENT_PHRASES.map((phrase, pIdx) => {
              const tokens = phrase.text.split(" ");
              return (
                <span
                  key={pIdx}
                  className={
                    phrase.highlight ? styles.highlightGroup : undefined
                  }
                >
                  {tokens.map((word, wIdx) => (
                    <span key={wIdx}>
                      <span className={styles.wordSpan} data-intro-word>
                        {word}
                      </span>{" "}
                    </span>
                  ))}
                  {phrase.highlight && (
                    <span
                      className={styles.accentUnderline}
                      data-intro-underline
                      aria-hidden="true"
                    />
                  )}
                </span>
              );
            })}
          </h2>

          <div className={styles.bioSplit}>
            <p className={styles.bioCopy} data-intro-bio>
              As Founder &amp; Lead Engineer at{" "}
              <a
                href={SOCIAL_LINKS.codexInfotech}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.inlineLink}
              >
                CodeX Infotech
              </a>
              , I own end-to-end delivery across commercial web platforms, SaaS
              dashboards, and custom APIs, handling everything from responsive
              React and Next.js interfaces down to database indexing and
              deployment.
            </p>

            <p className={styles.bioCopy} data-intro-bio>
              Alongside studio engineering, I teach software architecture and
              applied Python machine learning at{" "}
              <strong>Technoglobe Institute</strong> and completed my B.Tech in
              Information Technology at <strong>GMIU</strong> (2023–2026)
              following a Computer Engineering Diploma at GTU.
            </p>
          </div>
        </div>

        <div className={styles.ledgerWrap}>
          <span
            className={styles.ledgerTopRule}
            data-ledger-rule
            aria-hidden="true"
          />
          <dl className={styles.ledgerGrid}>
            <div className={styles.ledgerCell} data-ledger-cell>
              <dt>Studio Leadership</dt>
              <dd>Founder &amp; Lead Engineer</dd>
              <span>CodeX Infotech · Jan 2026 – Present</span>
            </div>
            <div className={styles.ledgerCell} data-ledger-cell>
              <dt>Technical Mentorship</dt>
              <dd>Technical Instructor</dd>
              <span>Technoglobe Institute · Architecture &amp; AI</span>
            </div>
            <div className={styles.ledgerCell} data-ledger-cell>
              <dt>Academic Qualification</dt>
              <dd>B.Tech in Information Tech</dd>
              <span>Gyanmanjari Innovative University</span>
            </div>
            <div className={styles.ledgerCell} data-ledger-cell>
              <dt>Core Engineering</dt>
              <dd>Next.js · Node.js · Python</dd>
              <span>12+ Shipped Client &amp; Open-Source Builds</span>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
