"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { prefersReducedMotion } from "@/lib/animations/gsap";

interface PreloaderProps {
  word?: string;
}

let hasShownInitialPreloader = false;

export function Preloader({ word = "PORTFOLIO" }: PreloaderProps) {
  const [dismissed, setDismissed] = useState(false);
  const preloaderRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLHeadingElement>(null);
  const liquidFgRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const signalHeroReady = () => {
      window.__portfolioPreloaderDone = true;
      window.dispatchEvent(new CustomEvent("portfolio:preloader-complete"));
    };

    const runHeaderEntrance = () => {
      if (prefersReducedMotion()) {
        document
          .querySelectorAll<HTMLElement>(
            ".header-logo, #header-status, #header-nav-elements"
          )
          .forEach((el) => {
            el.style.opacity = "1";
          });
        signalHeroReady();
        return;
      }

      anime({
        targets: [".header-logo", "#header-status", "#header-nav-elements"],
        translateY: [-20, 0],
        opacity: [0, 1],
        duration: 850,
        delay: anime.stagger(80),
        easing: "easeOutQuart",
      });

      signalHeroReady();
    };

    // Skip full 2s preloader on subsequent client-side navigations or reduced-motion
    if (hasShownInitialPreloader || prefersReducedMotion()) {
      setDismissed(true);
      runHeaderEntrance();
      return;
    }

    hasShownInitialPreloader = true;

    let count = 0;
    const duration = 1250;
    const interval = 16;
    const step = 100 / (duration / interval);
    let heroSignalTimer: number | undefined;

    const timer = window.setInterval(() => {
      count += step;
      if (count >= 100) {
        count = 100;
        window.clearInterval(timer);

        anime({
          targets: [progressRef.current, counterRef.current],
          opacity: 0,
          translateY: 10,
          duration: 400,
          easing: "easeOutCubic",
        });

        anime({
          targets: "#preloader-word",
          scale: 1.05,
          opacity: 0,
          duration: 520,
          easing: "cubicBezier(0.16, 1, 0.3, 1)",
          complete: () => {
            // Trigger Hero choreography mid-curtain-lift so it unfolds seamlessly
            heroSignalTimer = window.setTimeout(() => {
              runHeaderEntrance();
            }, 340);

            anime({
              targets: ".preloader-panel",
              translateY: "-100%",
              duration: 850,
              easing: "cubicBezier(0.85, 0, 0.15, 1)",
              complete: () => {
                setDismissed(true);
              },
            });
          },
        });
      }

      if (counterRef.current) {
        counterRef.current.textContent = Math.floor(count)
          .toString()
          .padStart(3, "0");
      }
      if (liquidFgRef.current) {
        liquidFgRef.current.style.clipPath = `inset(${100 - count}% 0px 0px 0px)`;
      }
      if (progressRef.current) {
        progressRef.current.style.setProperty("--progress-width", `${count}%`);
      }
    }, interval);

    return () => {
      window.clearInterval(timer);
      if (heroSignalTimer) window.clearTimeout(heroSignalTimer);
    };
  }, []);

  if (dismissed) return null;

  return (
    <div className="preloader" id="preloader" ref={preloaderRef} aria-hidden="true">
      <div className="preloader-bg">
        <div className="preloader-panel" />
      </div>
      <div className="preloader-content">
        <div className="preloader-word-wrapper">
          <span className="preloader-word" id="preloader-word">
            <span className="liquid-text-bg">{word}</span>
            <span className="liquid-text-fg" ref={liquidFgRef}>
              {word}
            </span>
          </span>
        </div>
        <div className="preloader-progress-line" ref={progressRef} />
        <div className="preloader-counter-wrapper">
          <div className="preloader-counter" id="preloader-counter" ref={counterRef}>
            000
          </div>
        </div>
      </div>
    </div>
  );
}
