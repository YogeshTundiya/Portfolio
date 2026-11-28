"use client";

import { useEffect } from "react";
import {
  gsap,
  ScrollTrigger,
  SplitText,
  registerGsapPlugins,
  EDITORIAL_EASE,
} from "@/lib/animations/gsap";

interface PhilosophyAnimationsProps {
  sectionSelector?: string;
}

export function PhilosophyAnimations({
  sectionSelector = "#about",
}: PhilosophyAnimationsProps) {
  useEffect(() => {
    registerGsapPlugins();

    const section = document.querySelector<HTMLElement>(sectionSelector);
    if (!section) return;

    const mm = gsap.matchMedia();
    const splitInstances: SplitText[] = [];

    mm.add(
      {
        isDesktop: "(min-width: 1025px)",
        isTabletOrMobile: "(max-width: 1024px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions as {
          isDesktop: boolean;
          isTabletOrMobile: boolean;
          reduceMotion: boolean;
        };

        const indicator = section.querySelector<HTMLElement>(
          "[data-phil-indicator]"
        );
        const wordMy = section.querySelector<HTMLElement>("[data-phil-my]");
        const wordPhilosophy = section.querySelector<HTMLElement>(
          "[data-phil-philosophy]"
        );
        const leadTick = section.querySelector<HTMLElement>(
          "[data-phil-lead-tick]"
        );
        const leadText = section.querySelector<HTMLElement>(
          "[data-phil-lead-text]"
        );

        const narrativeContainer = section.querySelector<HTMLElement>(
          "[data-phil-narrative]"
        );
        const scrubWords = gsap.utils.toArray<HTMLElement>(
          "[data-phil-word]",
          section
        );
        const accentLines = gsap.utils.toArray<HTMLElement>(
          "[data-phil-accent-line]",
          section
        );
        const progressBar = section.querySelector<HTMLElement>(
          "[data-phil-progress-fill]"
        );

        const closingWrap = section.querySelector<HTMLElement>(
          "[data-phil-closing]"
        );
        const closingLine1 = section.querySelector<HTMLElement>(
          "[data-phil-closing-line-1]"
        );
        const closingLine2 = section.querySelector<HTMLElement>(
          "[data-phil-closing-line-2]"
        );
        const closingVerbs = gsap.utils.toArray<HTMLElement>(
          "[data-phil-closing-verb]",
          section
        );
        const closingDots = gsap.utils.toArray<HTMLElement>(
          "[data-phil-closing-dot]",
          section
        );
        const handoffRow = section.querySelector<HTMLElement>(
          "[data-phil-handoff]"
        );

        // Accessible immediate render when prefers-reduced-motion is active
        if (reduceMotion) {
          gsap.set(
            [
              indicator,
              wordMy,
              wordPhilosophy,
              leadText,
              closingLine1,
              closingLine2,
              handoffRow,
            ].filter(Boolean),
            { clearProps: "all", opacity: 1 }
          );
          gsap.set(scrubWords, { color: "#0B0C0D" });
          gsap.set(accentLines, { scaleX: 1 });
          if (progressBar) gsap.set(progressBar, { scaleY: 1 });
          return;
        }

        /* ==================================================================
           SIGNATURE ANIMATION 01 — KINETIC HEADING REVEAL
           ================================================================== */
        const localSplits: SplitText[] = [];
        let myTargets: Element[] = wordMy ? [wordMy] : [];
        let philTargets: Element[] = wordPhilosophy ? [wordPhilosophy] : [];

        if (wordMy && wordPhilosophy) {
          const splitMy = SplitText.create(wordMy, {
            type: "chars",
            aria: "none",
          });
          const splitPhil = SplitText.create(wordPhilosophy, {
            type: "chars",
            aria: "none",
          });
          localSplits.push(splitMy, splitPhil);
          splitInstances.push(splitMy, splitPhil);
          if (splitMy.chars.length > 0) myTargets = splitMy.chars;
          if (splitPhil.chars.length > 0) philTargets = splitPhil.chars;
        }

        const headingTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            toggleActions: "play none none none",
          },
        });

        if (indicator) {
          headingTl.fromTo(
            indicator,
            { opacity: 0, y: 12 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: EDITORIAL_EASE.reveal,
            },
            0
          );
        }

        if (myTargets.length > 0) {
          headingTl.fromTo(
            myTargets,
            { yPercent: 112, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.035,
              ease: EDITORIAL_EASE.quintOut,
            },
            0.14
          );
        }

        if (philTargets.length > 0) {
          headingTl.fromTo(
            philTargets,
            { yPercent: 115, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.92,
              stagger: 0.026,
              ease: EDITORIAL_EASE.quintOut,
            },
            0.28
          );
        }

        if (leadTick) {
          headingTl.fromTo(
            leadTick,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.7,
              ease: EDITORIAL_EASE.accentLine,
            },
            0.48
          );
        }

        if (leadText) {
          headingTl.fromTo(
            leadText,
            { y: 22, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: EDITORIAL_EASE.reveal,
            },
            0.54
          );
        }

        /* ==================================================================
           SIGNATURE ANIMATION 02 — SCROLL-LINKED PHILOSOPHY NARRATIVE
           ================================================================== */
        if (narrativeContainer && scrubWords.length > 0) {
          if (isDesktop) {
            // Smooth scrub-linked word progression on desktop
            const scrubTl = gsap.timeline({
              scrollTrigger: {
                trigger: narrativeContainer,
                start: "top 74%",
                end: "bottom 42%",
                scrub: 0.55,
                onUpdate: (self) => {
                  if (progressBar) {
                    gsap.set(progressBar, { scaleY: self.progress });
                  }
                },
              },
            });

            scrubTl.fromTo(
              scrubWords,
              { color: "#605D5B" },
              {
                color: "#0B0C0D",
                stagger: 0.06,
                duration: 0.25,
                ease: EDITORIAL_EASE.smoothScrub,
              },
              0
            );

            if (accentLines.length > 0) {
              accentLines.forEach((line, idx) => {
                const ratio = (idx + 1) / (accentLines.length + 1);
                scrubTl.fromTo(
                  line,
                  { scaleX: 0 },
                  {
                    scaleX: 1,
                    duration: 0.35,
                    ease: "power2.out",
                  },
                  ratio * (scrubWords.length * 0.06)
                );
              });
            }
          } else {
            // Simplified natural scroll reveals per stanza on tablet & mobile
            const stanzas = gsap.utils.toArray<HTMLElement>(
              "[data-phil-stanza]",
              section
            );
            stanzas.forEach((stanza, index) => {
              const wordsInStanza =
                stanza.querySelectorAll<HTMLElement>("[data-phil-word]");
              const linesInStanza = stanza.querySelectorAll<HTMLElement>(
                "[data-phil-accent-line]"
              );

              const syncMobileStep = () => {
                if (progressBar) {
                  gsap.to(progressBar, {
                    scaleY: (index + 1) / stanzas.length,
                    duration: 0.4,
                    ease: "power2.out",
                  });
                }
              };

              const stanzaTl = gsap.timeline({
                scrollTrigger: {
                  trigger: stanza,
                  start: "top 84%",
                  end: "bottom 55%",
                  scrub: 0.4,
                  onEnter: syncMobileStep,
                  onEnterBack: syncMobileStep,
                },
              });

              stanzaTl.fromTo(
                wordsInStanza,
                { color: "#605D5B" },
                {
                  color: "#0B0C0D",
                  stagger: 0.04,
                  duration: 0.2,
                  ease: "none",
                },
                0
              );

              if (linesInStanza.length > 0) {
                stanzaTl.fromTo(
                  linesInStanza,
                  { scaleX: 0 },
                  { scaleX: 1, duration: 0.25, stagger: 0.1 },
                  0.15
                );
              }
            });
          }
        }

        /* ==================================================================
           SIGNATURE ANIMATION 03 — CLOSING STATEMENT CLIMAX
           ================================================================== */
        if (closingWrap && closingLine1 && closingLine2) {
          const closingTl = gsap.timeline({
            scrollTrigger: {
              trigger: closingWrap,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          });

          closingTl.fromTo(
            closingLine1,
            { yPercent: 108, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.88,
              ease: EDITORIAL_EASE.quintOut,
            },
            0.05
          );

          closingTl.fromTo(
            closingLine2,
            { yPercent: 108, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.92,
              ease: EDITORIAL_EASE.quintOut,
            },
            0.26
          );

          if (closingVerbs.length > 0) {
            closingTl.fromTo(
              closingVerbs,
              { color: "#605D5B" },
              {
                color: "#0B0C0D",
                duration: 0.75,
                stagger: 0.14,
                ease: "power2.out",
              },
              0.52
            );
          }

          if (closingDots.length > 0) {
            closingTl.fromTo(
              closingDots,
              { scale: 0.4, opacity: 0 },
              {
                scale: 1,
                opacity: 1,
                duration: 0.45,
                stagger: 0.12,
                ease: EDITORIAL_EASE.reveal,
              },
              0.68
            );
          }

          if (handoffRow) {
            closingTl.fromTo(
              handoffRow,
              { y: 18, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.7,
                ease: EDITORIAL_EASE.reveal,
              },
              0.74
            );
          }
        }
        return () => {
          localSplits.forEach((s) => s.revert());
        };
      },
      section
    );

    const refreshTimeout = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    return () => {
      window.clearTimeout(refreshTimeout);
      splitInstances.forEach((s) => s.revert());
      mm.revert();
    };
  }, [sectionSelector]);

  return null;
}
