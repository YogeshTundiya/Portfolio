"use client";

import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { scrollToAnchor } from "@/lib/animations/scroll";
import styles from "@/components/sections/HeroSection.module.css";

export function HeroAnchorButton() {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 230, damping: 22, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 230, damping: 22, mass: 0.45 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (shouldReduceMotion || !buttonRef.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(dx * 0.18);
    rawY.set(dy * 0.22);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const header = document.getElementById("main-header");
    const headerHeight = header ? header.offsetHeight : 0;
    scrollToAnchor("#contact", -headerHeight);
  };

  return (
    <motion.a
      ref={buttonRef}
      href="#contact"
      className={styles.ctaButton}
      data-cursor="cta"
      style={shouldReduceMotion ? undefined : { x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      <span className={styles.ctaLeadGroup}>
        <span className={styles.ctaIndicator} aria-hidden="true" />
        <span className={styles.ctaLabel}>CONNECT WITH YOGESH</span>
      </span>
      <span className={styles.ctaArrow} aria-hidden="true">
        <ArrowUpRight size={14} strokeWidth={2.2} />
      </span>
    </motion.a>
  );
}
