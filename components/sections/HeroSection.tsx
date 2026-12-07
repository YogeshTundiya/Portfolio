"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import {
  gsap,
  registerGsapPlugins,
  EDITORIAL_EASE,
} from "@/lib/animations/gsap";
import { scrollToAnchor } from "@/lib/animations/scroll";
import styles from "./HeroSection.module.css";

const HERO_NAME = ["Y", "O", "G", "E", "S", "H"] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const plinthRef = useRef<HTMLDivElement>(null);
  const roleRuleRef = useRef<HTMLSpanElement>(null);
  const roleDotRef = useRef<HTMLSpanElement>(null);
  const roleLabelRef = useRef<HTMLSpanElement>(null);
  const typeLayerRef = useRef<HTMLDivElement>(null);
  const portraitScrollRef = useRef<HTMLDivElement>(null);
  const portraitDepthRef = useRef<HTMLDivElement>(null);
  const lockupRef = useRef<HTMLDivElement>(null);
  const ctaClusterRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1025px)",
        isFine: "(pointer: fine)",
        reduce: "(prefers-reduced-motion: reduce)",
      },
      (ctx) => {
        const { isDesktop, isFine, reduce } = ctx.conditions as {
          isDesktop: boolean;
          isFine: boolean;
          reduce: boolean;
        };

        const charEls = gsap.utils.toArray<HTMLElement>(
          "[data-hero-char]",
          section
        );
        const introLines = gsap.utils.toArray<HTMLElement>(
          "[data-hero-line]",
          section
        );

        if (reduce) {
          gsap.set(
            [
              plinthRef.current,
              roleRuleRef.current,
              roleDotRef.current,
              roleLabelRef.current,
              portraitDepthRef.current,
              ctaClusterRef.current,
              scrollCueRef.current,
              ...charEls,
              ...introLines,
            ].filter(Boolean),
            { clearProps: "all", opacity: 1 }
          );
          return;
        }

        // Initial pre-reveal staging
        if (plinthRef.current) {
          gsap.set(plinthRef.current, { scaleX: 0, opacity: 0 });
        }
        gsap.set(charEls, { yPercent: 112, opacity: 0 });
        if (portraitDepthRef.current) {
          gsap.set(portraitDepthRef.current, {
            y: 36,
            opacity: 0,
          });
        }
        if (roleRuleRef.current) {
          gsap.set(roleRuleRef.current, { scaleX: 0 });
        }
        if (roleDotRef.current) {
          gsap.set(roleDotRef.current, { scale: 0, opacity: 0 });
        }
        if (roleLabelRef.current) {
          gsap.set(roleLabelRef.current, { yPercent: 115, opacity: 0 });
        }
        gsap.set(introLines, { yPercent: 110, opacity: 0 });
        if (ctaClusterRef.current) {
          gsap.set(ctaClusterRef.current, { y: 16, opacity: 0 });
        }
        if (scrollCueRef.current) {
          gsap.set(scrollCueRef.current, { y: 12, opacity: 0 });
        }

        const openTl = gsap.timeline({ paused: true });

        // Beat 1: Plinth architectural line & coordinate bar
        if (plinthRef.current) {
          openTl.to(
            plinthRef.current,
            {
              scaleX: 1,
              opacity: 1,
              duration: 0.92,
              ease: EDITORIAL_EASE.accentLine,
            },
            0.04
          );
        }

        // Beat 2: Monumental YOGESH character columns rise with staggered precision
        openTl.to(
          charEls,
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.02,
            stagger: 0.048,
            ease: EDITORIAL_EASE.quintOut,
          },
          0.08
        );

        // Beat 3: Studio cutout portrait enters foreground layer
        if (portraitDepthRef.current) {
          openTl.to(
            portraitDepthRef.current,
            {
              y: 0,
              opacity: 1,
              duration: 1.08,
              ease: EDITORIAL_EASE.quintOut,
              clearProps: "transform",
            },
            0.22
          );
        }

        // Beat 4: Role shelf & editorial lockup
        if (roleRuleRef.current) {
          openTl.to(
            roleRuleRef.current,
            {
              scaleX: 1,
              duration: 0.52,
              ease: EDITORIAL_EASE.accentLine,
            },
            0.44
          );
        }
        if (roleDotRef.current) {
          openTl.to(
            roleDotRef.current,
            {
              scale: 1,
              opacity: 1,
              duration: 0.36,
              ease: EDITORIAL_EASE.quintOut,
            },
            0.5
          );
        }
        if (roleLabelRef.current) {
          openTl.to(
            roleLabelRef.current,
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.62,
              ease: EDITORIAL_EASE.quintOut,
            },
            0.52
          );
        }

        if (introLines.length > 0) {
          openTl.to(
            introLines,
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.72,
              stagger: 0.068,
              ease: EDITORIAL_EASE.quintOut,
            },
            0.48
          );
        }

        // Beat 5: CTA & scroll indicator settle
        if (ctaClusterRef.current) {
          openTl.to(
            ctaClusterRef.current,
            {
              y: 0,
              opacity: 1,
              duration: 0.68,
              ease: EDITORIAL_EASE.quintOut,
            },
            0.66
          );
        }
        if (scrollCueRef.current) {
          openTl.to(
            scrollCueRef.current,
            {
              y: 0,
              opacity: 1,
              duration: 0.62,
              ease: EDITORIAL_EASE.reveal,
            },
            0.74
          );
        }

        const triggerOpen = () => {
          openTl.play(0);
        };

        let safetyId: number | undefined;
        if (window.__yogeshPortfolioReady) {
          triggerOpen();
        } else {
          window.addEventListener("portfolio:ready", triggerOpen, {
            once: true,
          });
          safetyId = window.setTimeout(() => {
            if (openTl.progress() === 0 && !openTl.isActive()) {
              triggerOpen();
            }
          }, 2100);
        }

        // Differential scroll depth between monumental typography, portrait, and copy
        if (isDesktop) {
          const scrollTl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: 0.55,
            },
          });

          if (typeLayerRef.current) {
            scrollTl.to(
              typeLayerRef.current,
              {
                yPercent: 16,
                scale: 0.97,
                opacity: 0.58,
                ease: "none",
              },
              0
            );
          }

          if (portraitScrollRef.current) {
            scrollTl.to(
              portraitScrollRef.current,
              {
                yPercent: 7,
                ease: "none",
              },
              0
            );
          }

          if (lockupRef.current) {
            scrollTl.to(
              lockupRef.current,
              {
                yPercent: -12,
                opacity: 0.25,
                ease: "none",
              },
              0
            );
          }
        }

        // Subtle opposite-vector cursor parallax between YOGESH and foreground portrait
        let removePointer: (() => void) | undefined;
        if (
          isDesktop &&
          isFine &&
          typeLayerRef.current &&
          portraitDepthRef.current
        ) {
          const typeX = gsap.quickTo(typeLayerRef.current, "x", {
            duration: 0.9,
            ease: "power3.out",
          });
          const typeY = gsap.quickTo(typeLayerRef.current, "y", {
            duration: 0.9,
            ease: "power3.out",
          });
          const portX = gsap.quickTo(portraitDepthRef.current, "x", {
            duration: 0.72,
            ease: "power3.out",
          });
          const portY = gsap.quickTo(portraitDepthRef.current, "y", {
            duration: 0.72,
            ease: "power3.out",
          });

          const onMove = (e: PointerEvent) => {
            if (openTl.isActive()) return;
            const nx = (e.clientX / window.innerWidth - 0.5) * 2;
            const ny = (e.clientY / window.innerHeight - 0.5) * 2;
            typeX(nx * 8);
            typeY(ny * 4.5);
            portX(nx * -11);
            portY(ny * -4);
          };

          const onLeave = () => {
            typeX(0);
            typeY(0);
            portX(0);
            portY(0);
          };

          section.addEventListener("pointermove", onMove, { passive: true });
          section.addEventListener("pointerleave", onLeave);

          removePointer = () => {
            section.removeEventListener("pointermove", onMove);
            section.removeEventListener("pointerleave", onLeave);
          };
        }

        return () => {
          window.removeEventListener("portfolio:ready", triggerOpen);
          window.clearTimeout(safetyId);
          removePointer?.();
        };
      },
      section
    );

    return () => {
      mm.revert();
    };
  }, []);

  const jumpTo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    selector: string
  ) => {
    e.preventDefault();
    const header = document.getElementById("main-header");
    const offset = header ? -header.offsetHeight : -76;
    scrollToAnchor(selector, offset);
    window.history.replaceState(null, "", selector);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className={styles.heroSection}
      aria-label="Yogesh Tundiya — Full-Stack & AI Software Engineer"
    >
      <div className={styles.studioHalo} aria-hidden="true" />
      <div className={styles.floorPlinth} ref={plinthRef} aria-hidden="true" />

      <div className={styles.heroStage}>
        {/* Monumental Oversized YOGESH Typography */}
        <div className={styles.monumentStage}>
          <div className={styles.monumentLayer} ref={typeLayerRef}>
            <div className={styles.roleShelf}>
              <span
                className={styles.roleLine}
                ref={roleRuleRef}
                aria-hidden="true"
              />
              <span
                className={styles.roleSquare}
                ref={roleDotRef}
                aria-hidden="true"
              />
              <span className={styles.roleMask}>
                <span className={styles.roleText} ref={roleLabelRef}>
                  FULL-STACK &amp; AI SOFTWARE ENGINEER
                </span>
              </span>
            </div>

            <h1 className={styles.wordmark} aria-label="Yogesh Tundiya">
              {HERO_NAME.map((letter, idx) => (
                <span
                  key={idx}
                  className={styles.charMask}
                  aria-hidden="true"
                >
                  <span className={styles.charGlyph} data-hero-char>
                    {letter}
                  </span>
                </span>
              ))}
            </h1>
          </div>
        </div>

        {/* Foreground Studio Cutout Portrait */}
        <div className={styles.portraitStage}>
          <div className={styles.portraitScrollWrap} ref={portraitScrollRef}>
            <div className={styles.portraitDepthWrap} ref={portraitDepthRef}>
              <Image
                src="/assets/My.png"
                alt="Portrait of Yogesh Tundiya"
                width={1678}
                height={937}
                priority
                unoptimized
                className={styles.portraitImg}
              />
            </div>
          </div>
        </div>

        {/* Lower-Left Editorial Value Lockup & Magnetic Actions */}
        <div className={styles.introLockup} ref={lockupRef}>
          <p className={styles.valueLines}>
            <span className={styles.lineClip}>
              <span className={styles.lineInner} data-hero-line>
                <strong className={styles.lineStrong}>
                  Next.js &amp; TypeScript Systems
                </strong>
                <span className={styles.pipeSep} aria-hidden="true">
                  |
                </span>
              </span>
            </span>
            <span className={styles.lineClip}>
              <span className={styles.lineInner} data-hero-line>
                <span>Node.js APIs &amp; Applied Python ML</span>
                <span className={styles.pipeSep} aria-hidden="true">
                  |
                </span>
              </span>
            </span>
            <span className={styles.lineClip}>
              <span className={styles.lineInner} data-hero-line>
                <span>
                  Engineered in Gujarat, India
                  <span className={styles.accentPeriod}>.</span>
                </span>
              </span>
            </span>
          </p>

          <div className={styles.ctaCluster} ref={ctaClusterRef}>
            <MagneticWrap strength={0.2} className={styles.ctaWrap}>
              <a
                href="#work"
                className={styles.primaryCta}
                onClick={(e) => jumpTo(e, "#work")}
              >
                <span className={styles.ctaDot} aria-hidden="true" />
                <span>Selected Work</span>
                <ArrowDownRight
                  size={15}
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </a>
            </MagneticWrap>

            <MagneticWrap strength={0.22} className={styles.ctaWrap}>
              <a
                href="#contact"
                className={styles.secondaryCta}
                onClick={(e) => jumpTo(e, "#contact")}
              >
                <span>Connect</span>
                <ArrowUpRight size={14} strokeWidth={2.1} aria-hidden="true" />
              </a>
            </MagneticWrap>
          </div>
        </div>

        {/* Lower-Right Scroll Indicator */}
        <a
          href="#intro"
          ref={scrollCueRef}
          className={styles.scrollCue}
          onClick={(e) => jumpTo(e, "#intro")}
          aria-label="Scroll to Introduction"
        >
          <span>SCROLL</span>
          <span className={styles.scrollRail} aria-hidden="true">
            <span className={styles.scrollRunner} />
          </span>
        </a>
      </div>
    </section>
  );
}
