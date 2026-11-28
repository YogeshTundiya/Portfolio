import { Fragment } from "react";
import styles from "@/components/sections/PhilosophySection.module.css";
import { PhilosophyAnimations } from "@/components/animations/PhilosophyAnimations";
import {
  MagneticTechStackHandoff,
  PhilosophyDisciplineIndex,
} from "@/components/ui/PhilosophyMicroInteractions";

interface NarrativeToken {
  text: string;
  accent?: boolean;
}

const STANZAS: NarrativeToken[][] = [
  [
    { text: "Great digital experiences happen when" },
    { text: "thoughtful engineering", accent: true },
    { text: "meets" },
    { text: "purposeful design.", accent: true },
  ],
  [
    {
      text: "Good software pairs visual restraint with reliable, maintainable",
    },
    { text: "system architecture.", accent: true },
  ],
  [
    { text: "Every interaction, every" },
    { text: "frame of motion,", accent: true },
    { text: "and every line of code should contribute to a" },
    { text: "bigger experience.", accent: true },
  ],
];

function renderScrubTokens(tokens: NarrativeToken[]) {
  return tokens.map((token, tokenIdx) => {
    const words = token.text.trim().split(/\s+/);

    if (token.accent) {
      return (
        <Fragment key={tokenIdx}>
          <span className={styles.keywordPhrase}>
            {words.map((word, wIdx) => (
              <Fragment key={wIdx}>
                <span className={styles.scrubWord} data-phil-word>
                  {word}
                </span>
                {wIdx < words.length - 1 ? " " : ""}
              </Fragment>
            ))}
            <span
              className={styles.keywordUnderline}
              data-phil-accent-line
              aria-hidden="true"
            />
          </span>
          {tokenIdx < tokens.length - 1 ? " " : ""}
        </Fragment>
      );
    }

    return (
      <Fragment key={tokenIdx}>
        {words.map((word, wIdx) => (
          <Fragment key={wIdx}>
            <span className={styles.scrubWord} data-phil-word>
              {word}
            </span>
            {wIdx < words.length - 1 ? " " : ""}
          </Fragment>
        ))}
        {tokenIdx < tokens.length - 1 ? " " : ""}
      </Fragment>
    );
  });
}

export function PhilosophySection() {
  return (
    <section
      id="about"
      className={styles.philosophySection}
      aria-labelledby="philosophy-heading"
    >
      <div className={styles.editorialContainer}>
        {/* Editorial Masthead Rule */}
        <div className={styles.mastheadBar}>
          <div className={styles.indicatorGroup} data-phil-indicator>
            <span className={styles.indicatorSquare} aria-hidden="true" />
            <span className={styles.indicatorNum}>02</span>
            <span className={styles.indicatorSlash} aria-hidden="true">
              /
            </span>
            <span className={styles.indicatorLabel}>PHILOSOPHY</span>
          </div>
        </div>

        {/* ACT I: Upper Asymmetric Display Composition */}
        <div className={styles.upperSpread}>
          <div className={styles.headingColumn}>
            <h2
              id="philosophy-heading"
              className={styles.displayHeading}
              aria-label="MY PHILOSOPHY."
            >
              <span className={styles.headingLineMask} aria-hidden="true">
                <span className={styles.headingWordInner} data-phil-my>
                  MY
                </span>
              </span>
              <span
                className={`${styles.headingLineMask} ${styles.headingLineOffset}`}
                aria-hidden="true"
              >
                <span className={styles.headingWordInner} data-phil-philosophy>
                  PHILOSOPHY<span className={styles.orangeDot}>.</span>
                </span>
              </span>
            </h2>
          </div>

          <div className={styles.leadStatementWrap}>
            <span
              className={styles.leadStatementTick}
              data-phil-lead-tick
              aria-hidden="true"
            />
            <p className={styles.leadStatement} data-phil-lead-text>
              Good software makes complex work feel simple.{" "}
              <span className={styles.leadSubtle}>
                Interfaces should respond fast, guide focus without clutter, and
                hold up under real production traffic.
              </span>
            </p>
          </div>
        </div>

        {/* ACT II: Middle Scroll-Linked Philosophy & Sticky Architectural Index */}
        <div className={styles.middleSpread}>
          <aside className={styles.stickyRail} aria-label="Philosophy principles">
            <div className={styles.railProgressHeader}>
              <div className={styles.railTrack} aria-hidden="true">
                <div
                  className={styles.railFill}
                  data-phil-progress-fill
                />
              </div>
              <span className={styles.railCaption}>PRINCIPLES</span>
            </div>

            <PhilosophyDisciplineIndex />
          </aside>

          <div className={styles.narrativeColumn} data-phil-narrative>
            {STANZAS.map((tokens, idx) => (
              <p
                key={idx}
                className={styles.narrativeStanza}
                data-phil-stanza
              >
                {renderScrubTokens(tokens)}
              </p>
            ))}
          </div>
        </div>

        {/* ACT III: Lower Signature Closing Statement */}
        <div className={styles.lowerSpread} data-phil-closing>
          <div
            className={styles.closingStatementWrap}
            aria-label="Design with intention. Build with purpose."
          >
            <div className={styles.closingLineMask} aria-hidden="true">
              <p
                className={styles.closingLineInner}
                data-phil-closing-line-1
              >
                <span className={styles.closingVerb} data-phil-closing-verb>
                  DESIGN WITH
                </span>{" "}
                <span className={styles.closingNoun}>INTENTION</span>
                <span className={styles.orangeDot} data-phil-closing-dot>
                  .
                </span>
              </p>
            </div>

            <div
              className={`${styles.closingLineMask} ${styles.closingLineSecond}`}
              aria-hidden="true"
            >
              <p
                className={styles.closingLineInner}
                data-phil-closing-line-2
              >
                <span className={styles.closingVerb} data-phil-closing-verb>
                  BUILD WITH
                </span>{" "}
                <span className={styles.closingNoun}>PURPOSE</span>
                <span className={styles.orangeDot} data-phil-closing-dot>
                  .
                </span>
              </p>
            </div>
          </div>

          <div className={styles.handoffRow} data-phil-handoff>
            <MagneticTechStackHandoff />
          </div>
        </div>
      </div>

      <PhilosophyAnimations sectionSelector="#about" />
    </section>
  );
}
