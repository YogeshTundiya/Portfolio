"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowDownRight } from "lucide-react";
import { ScrollTrigger } from "@/lib/animations/gsap";
import { scrollToAnchor } from "@/lib/animations/scroll";
import styles from "@/components/sections/PhilosophySection.module.css";

interface PillarData {
  num: string;
  title: string;
  detail: string;
}

const PILLARS: PillarData[] = [
  {
    num: "01",
    title: "Clean Systems",
    detail:
      "Modular frontend code structured for 60fps rendering and straightforward maintenance.",
  },
  {
    num: "02",
    title: "Fluid Motion",
    detail:
      "Scroll timing and transitions tuned to guide focus and clarify spatial hierarchy.",
  },
  {
    num: "03",
    title: "Minimal Design",
    detail:
      "Grid structure, generous whitespace, and clear typographic contrast.",
  },
];

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function PhilosophyDisciplineIndex() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={styles.pillarIndex} role="region" aria-label="Core engineering and design principles">
      {PILLARS.map((pillar, index) => {
        const isOpen = activeIndex === index;
        return (
          <div
            key={pillar.num}
            className={`${styles.pillarItem}${
              isOpen ? ` ${styles.pillarItemActive}` : ""
            }`}
          >
            <button
              type="button"
              className={styles.pillarTrigger}
              aria-expanded={isOpen}
              onClick={() =>
                setActiveIndex((prev) => (prev === index ? null : index))
              }
            >
              <span className={styles.pillarTriggerLeft}>
                <span className={styles.pillarNum}>{pillar.num}</span>
                <span className={styles.pillarTitle}>{pillar.title}</span>
              </span>
              <motion.span
                className={styles.pillarDot}
                animate={{
                  scale: isOpen ? 1.35 : 1,
                  opacity: isOpen ? 1 : 0.35,
                  backgroundColor: isOpen ? "#FA5F05" : "#333F48",
                }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.25,
                  ease: EDITORIAL_EASE,
                }}
              />
            </button>

            <AnimatePresence
              initial={false}
              onExitComplete={() => {
                ScrollTrigger.refresh();
              }}
            >
              {isOpen && (
                <motion.div
                  key="content"
                  className={styles.pillarDetailWrap}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1, height: "auto" }
                      : { opacity: 0, height: 0 }
                  }
                  animate={{ opacity: 1, height: "auto" }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0, height: 0 }
                      : { opacity: 0, height: 0 }
                  }
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.34,
                    ease: EDITORIAL_EASE,
                  }}
                  onAnimationComplete={() => {
                    ScrollTrigger.refresh();
                  }}
                >
                  <p className={styles.pillarDetail}>{pillar.detail}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function MagneticTechStackHandoff() {
  const ref = useRef<HTMLAnchorElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 220, damping: 20, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 220, damping: 20, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    rawX.set(offsetX * 0.22);
    rawY.set(offsetY * 0.22);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rawX.set(0);
    rawY.set(0);
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const header = document.getElementById("main-header");
    const headerHeight = header ? header.offsetHeight : 0;
    scrollToAnchor("#work", -headerHeight);
  };

  return (
    <motion.a
      ref={ref}
      href="#work"
      className={styles.magneticHandoffBtn}
      data-cursor="cta"
      style={shouldReduceMotion ? undefined : { x, y }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      <span className={styles.handoffIndex}>03</span>
      <span>VIEW SELECTED WORKS</span>
      <motion.span
        style={{ display: "inline-flex" }}
        animate={{
          x: hovered && !shouldReduceMotion ? 3 : 0,
          y: hovered && !shouldReduceMotion ? 3 : 0,
          color: hovered ? "#FA5F05" : "#0B0C0D",
        }}
        transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
      >
        <ArrowDownRight size={14} strokeWidth={2.2} aria-hidden="true" />
      </motion.span>
    </motion.a>
  );
}
