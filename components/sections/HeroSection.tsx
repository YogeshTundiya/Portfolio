"use client";

import { useEffect, useRef } from "react";
import { HeroAnchorButton } from "@/components/ui/HeroAnchorButton";
import {
  gsap,
  SplitText,
  registerGsapPlugins,
  EDITORIAL_EASE,
} from "@/lib/animations/gsap";
import { scrollToAnchor } from "@/lib/animations/scroll";
import styles from "./HeroSection.module.css";

declare global {
  interface Window {
    __portfolioPreloaderDone?: boolean;
  }
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const atmosphereRef = useRef<HTMLDivElement>(null);
  const floorRuleRef = useRef<HTMLDivElement>(null);

  const typeScrollRef = useRef<HTMLDivElement>(null);
  const typeParallaxRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLHeadingElement>(null);

  const roleLineRef = useRef<HTMLSpanElement>(null);
  const roleDotRef = useRef<HTMLSpanElement>(null);
  const roleTextRef = useRef<HTMLSpanElement>(null);

  const portraitScrollRef = useRef<HTMLDivElement>(null);
  const portraitParallaxRef = useRef<HTMLDivElement>(null);

  const introClusterRef = useRef<HTMLDivElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    let splitWordmark: SplitText | null = null;

    mm.add(
      {
        isDesktop: "(min-width: 1081px)",
        isFinePointer: "(pointer: fine)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (ctx) => {
        const { isDesktop, isFinePointer, reduceMotion } = ctx.conditions as {
          isDesktop: boolean;
          isFinePointer: boolean;
          reduceMotion: boolean;
        };

        const introLines = gsap.utils.toArray<HTMLElement>(
          "[data-hero-intro-line]",
          section
        );

        if (reduceMotion) {
          gsap.set(
            [
              atmosphereRef.current,
              floorRuleRef.current,
              wordmarkRef.current,
              roleLineRef.current,
              roleDotRef.current,
              roleTextRef.current,
              portraitParallaxRef.current,
              ctaWrapRef.current,
              scrollCueRef.current,
              ...introLines,
            ].filter(Boolean),
            { clearProps: "all", opacity: 1 }
          );
          return;
        }

        /* ================================================================
           1. COORDINATED EDITORIAL ENTRANCE TIMELINE
           ================================================================ */
        let wordTargets: Element[] = wordmarkRef.current
          ? [wordmarkRef.current]
          : [];

        if (wordmarkRef.current) {
          splitWordmark = SplitText.create(wordmarkRef.current, {
            type: "chars",
            aria: "none",
          });
          if (splitWordmark.chars.length > 0) {
            wordTargets = splitWordmark.chars;
          }
        }

        // Pre-stage initial states so there is no flash when the preloader lifts
        if (atmosphereRef.current) {
          gsap.set(atmosphereRef.current, { opacity: 0 });
        }
        if (floorRuleRef.current) {
          gsap.set(floorRuleRef.current, { scaleX: 0, opacity: 0 });
        }
        gsap.set(wordTargets, { yPercent: 108, opacity: 0 });
        if (portraitParallaxRef.current) {
          gsap.set(portraitParallaxRef.current, {
            y: 38,
            scale: 1.022,
            opacity: 0,
          });
        }
        if (introLines.length > 0) {
          gsap.set(introLines, { yPercent: 110, opacity: 0 });
        }
        if (roleLineRef.current) {
          gsap.set(roleLineRef.current, { scaleX: 0 });
        }
        if (roleDotRef.current) {
          gsap.set(roleDotRef.current, { scale: 0, opacity: 0 });
        }
        if (roleTextRef.current) {
          gsap.set(roleTextRef.current, { yPercent: 115, opacity: 0 });
        }
        if (ctaWrapRef.current) {
          gsap.set(ctaWrapRef.current, { y: 16, opacity: 0 });
        }
        if (scrollCueRef.current) {
          gsap.set(scrollCueRef.current, { y: 12, opacity: 0 });
        }

        const entranceTl = gsap.timeline({ paused: true });

        // Step 1: Studio background atmosphere & floor rule settle
        if (atmosphereRef.current) {
          entranceTl.to(
            atmosphereRef.current,
            {
              opacity: 1,
              duration: 0.75,
              ease: "power2.out",
            },
            0
          );
        }
        if (floorRuleRef.current) {
          entranceTl.to(
            floorRuleRef.current,
            {
              scaleX: 1,
              opacity: 0.75,
              duration: 0.9,
              ease: EDITORIAL_EASE.accentLine,
            },
            0.12
          );
        }

        // Step 2: Monumental YOGESH masked character reveal
        entranceTl.to(
          wordTargets,
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.96,
            stagger: 0.042,
            ease: EDITORIAL_EASE.quintOut,
          },
          0.08
        );

        // Step 3: Cutout studio portrait rises smoothly in foreground
        if (portraitParallaxRef.current) {
          entranceTl.to(
            portraitParallaxRef.current,
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 1.08,
              ease: EDITORIAL_EASE.quintOut,
            },
            0.24
          );
        }

        // Step 4: Left introductory lines stagger in cleanly
        if (introLines.length > 0) {
          entranceTl.to(
            introLines,
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.72,
              stagger: 0.075,
              ease: EDITORIAL_EASE.quintOut,
            },
            0.46
          );
        }

        // Step 5: Independent developer role shelf reveal
        if (roleLineRef.current) {
          entranceTl.to(
            roleLineRef.current,
            {
              scaleX: 1,
              duration: 0.55,
              ease: EDITORIAL_EASE.accentLine,
            },
            0.54
          );
        }
        if (roleDotRef.current) {
          entranceTl.to(
            roleDotRef.current,
            {
              scale: 1,
              opacity: 1,
              duration: 0.4,
              ease: EDITORIAL_EASE.quintOut,
            },
            0.6
          );
        }
        if (roleTextRef.current) {
          entranceTl.to(
            roleTextRef.current,
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.65,
              ease: EDITORIAL_EASE.quintOut,
            },
            0.62
          );
        }

        // Step 6: Magnetic CTA & scroll cue complete the frame
        if (ctaWrapRef.current) {
          entranceTl.to(
            ctaWrapRef.current,
            {
              y: 0,
              opacity: 1,
              duration: 0.68,
              ease: EDITORIAL_EASE.quintOut,
            },
            0.7
          );
        }
        if (scrollCueRef.current) {
          entranceTl.to(
            scrollCueRef.current,
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              ease: EDITORIAL_EASE.reveal,
            },
            0.78
          );
        }

        const playEntrance = () => {
          entranceTl.play(0);
        };

        let fallbackTimer: number | undefined;
        if (window.__portfolioPreloaderDone) {
          playEntrance();
        } else {
          window.addEventListener("portfolio:preloader-complete", playEntrance, {
            once: true,
          });
          // Safety fallback in case preloader is absent
          fallbackTimer = window.setTimeout(() => {
            if (entranceTl.progress() === 0 && !entranceTl.isActive()) {
              playEntrance();
            }
          }, 2900);
        }

        /* ================================================================
           2. DIFFERENTIAL SCROLL PARALLAX (HERO -> INTRODUCTION)
           ================================================================ */
        if (isDesktop) {
          const scrollTl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: 0.55,
            },
          });

          if (typeScrollRef.current) {
            scrollTl.to(
              typeScrollRef.current,
              {
                yPercent: 18,
                scale: 0.965,
                opacity: 0.68,
                ease: "none",
              },
              0
            );
          }

          if (portraitScrollRef.current) {
            scrollTl.to(
              portraitScrollRef.current,
              {
                yPercent: 8,
                ease: "none",
              },
              0
            );
          }

          if (introClusterRef.current) {
            scrollTl.to(
              introClusterRef.current,
              {
                yPercent: -14,
                opacity: 0.25,
                ease: "none",
              },
              0
            );
          }

          if (scrollCueRef.current) {
            scrollTl.to(
              scrollCueRef.current,
              {
                opacity: 0,
                y: 12,
                ease: "none",
                duration: 0.35,
              },
              0
            );
          }
        }

        /* ================================================================
           3. RESTRAINED POINTER-BASED SPATIAL DEPTH (DESKTOP ONLY)
           ================================================================ */
        let removePointerListeners: (() => void) | undefined;

        if (isDesktop && isFinePointer && typeParallaxRef.current && portraitParallaxRef.current) {
          const typeX = gsap.quickTo(typeParallaxRef.current, "x", {
            duration: 0.95,
            ease: "power3.out",
          });
          const typeY = gsap.quickTo(typeParallaxRef.current, "y", {
            duration: 0.95,
            ease: "power3.out",
          });
          const portraitX = gsap.quickTo(portraitParallaxRef.current, "x", {
            duration: 0.75,
            ease: "power3.out",
          });

          const onPointerMove = (e: PointerEvent) => {
            if (entranceTl.isActive()) return;
            const nx = (e.clientX / window.innerWidth - 0.5) * 2; // -1 .. 1
            const ny = (e.clientY / window.innerHeight - 0.5) * 2;
            typeX(nx * 7);
            typeY(ny * 4);
            portraitX(nx * -10);
          };

          const onPointerLeave = () => {
            typeX(0);
            typeY(0);
            portraitX(0);
          };

          section.addEventListener("pointermove", onPointerMove, {
            passive: true,
          });
          section.addEventListener("pointerleave", onPointerLeave);

          removePointerListeners = () => {
            section.removeEventListener("pointermove", onPointerMove);
            section.removeEventListener("pointerleave", onPointerLeave);
          };
        }

        return () => {
          window.removeEventListener(
            "portfolio:preloader-complete",
            playEntrance
          );
          if (fallbackTimer) window.clearTimeout(fallbackTimer);
          removePointerListeners?.();
          splitWordmark?.revert();
          splitWordmark = null;
        };
      },
      section
    );

    return () => {
      splitWordmark?.revert();
      mm.revert();
    };
  }, []);

  const handleScrollDown = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const header = document.getElementById("main-header");
    const headerHeight = header ? header.offsetHeight : 0;
    scrollToAnchor("#intro", -headerHeight);
  };

  return (
    <section
      className={`section hero-overlap ${styles.heroSection}`}
      id="hero"
      ref={sectionRef}
      aria-label="Yogesh Tundiya — Full Stack Developer"
    >
      <div
        className={styles.studioAtmosphere}
        ref={atmosphereRef}
        aria-hidden="true"
      />
      <div
        className={styles.studioFloorRule}
        ref={floorRuleRef}
        aria-hidden="true"
      />

      <div className={styles.heroStage}>
        {/* Central Monumental Signature + Dedicated Role Shelf */}
        <div className={styles.typeStage}>
          <div className={styles.typeScrollLayer} ref={typeScrollRef}>
            <div className={styles.typeParallaxLayer} ref={typeParallaxRef}>
              <div className={styles.roleRow}>
                <span
                  className={styles.roleLine}
                  ref={roleLineRef}
                  aria-hidden="true"
                />
                <span
                  className={styles.roleAccentDot}
                  ref={roleDotRef}
                  aria-hidden="true"
                />
                <span className={styles.roleMask}>
                  <span className={styles.roleText} ref={roleTextRef}>
                    FULL STACK DEVELOPER
                  </span>
                </span>
              </div>

              <div className={styles.wordmarkMask}>
                <h1
                  className={styles.wordmark}
                  ref={wordmarkRef}
                  aria-label="YOGESH"
                >
                  YOGESH
                </h1>
              </div>
            </div>
          </div>
        </div>

        {/* Original Cutout Studio Portrait in Foreground */}
        <div className={styles.portraitStage}>
          <div className={styles.portraitScrollLayer} ref={portraitScrollRef}>
            <div
              className={styles.portraitParallaxLayer}
              ref={portraitParallaxRef}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/My.png"
                alt="Yogesh Tundiya"
                className={styles.portraitImg}
                width={1678}
                height={937}
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>
        </div>

        {/* Left Editorial Introduction & Magnetic CTA */}
        <div className={styles.introCluster} ref={introClusterRef}>
          <p className={styles.introCopy}>
            <span className={styles.introLineMask}>
              <span className={styles.introLineInner} data-hero-intro-line>
                <span className={styles.introPrimary}>
                  End-to-End Web Solutions
                </span>
                <span className={styles.introDivider} aria-hidden="true">
                  |
                </span>
              </span>
            </span>
            <span className={styles.introLineMask}>
              <span className={styles.introLineInner} data-hero-intro-line>
                <span>Frontend &amp; Backend</span>
                <span className={styles.introDivider} aria-hidden="true">
                  |
                </span>
              </span>
            </span>
            <span className={styles.introLineMask}>
              <span className={styles.introLineInner} data-hero-intro-line>
                <span>
                  Building Digital Excellence
                  <span className={styles.orangePeriod}>.</span>
                </span>
              </span>
            </span>
          </p>

          <div className={styles.ctaWrap} ref={ctaWrapRef}>
            <HeroAnchorButton />
          </div>
        </div>

        {/* Minimal Lower-Right Scroll Cue */}
        <a
          href="#intro"
          className={styles.scrollCue}
          ref={scrollCueRef}
          onClick={handleScrollDown}
          aria-label="Scroll to Introduction"
        >
          <span>SCROLL</span>
          <span className={styles.scrollTrack} aria-hidden="true">
            <span className={styles.scrollThumb} />
          </span>
        </a>
      </div>
    </section>
  );
}
