"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

let isRegistered = false;

export function registerGsapPlugins() {
  if (typeof window !== "undefined" && !isRegistered) {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    ScrollTrigger.config({
      ignoreMobileResize: true,
    });
    isRegistered = true;
  }
}

export const EDITORIAL_EASE = {
  reveal: "power4.out",
  quintOut: "expo.out",
  smoothScrub: "none",
  accentLine: "power3.inOut",
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, ScrollTrigger, SplitText };
