"use client";

import { useEffect } from "react";
import {
  gsap,
  registerGsapPlugins,
  prefersReducedMotion,
} from "@/lib/animations/gsap";

export function PortfolioInteractions() {
  useEffect(() => {
    registerGsapPlugins();
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      prefersReducedMotion()
    ) {
      return;
    }

    const cleanups: (() => void)[] = [];
    const magneticItems = Array.from(
      document.querySelectorAll<HTMLElement>(".magnetic-item")
    ).filter((el) => !el.closest("#about"));

    const ctx = gsap.context(() => {
      magneticItems.forEach((item) => {
        let rect: DOMRect | null = null;
        const xTo = gsap.quickTo(item, "x", {
          duration: 0.35,
          ease: "power3.out",
        });
        const yTo = gsap.quickTo(item, "y", {
          duration: 0.35,
          ease: "power3.out",
        });

        const onEnter = () => {
          rect = item.getBoundingClientRect();
        };
        const onMove = (e: MouseEvent) => {
          if (!rect) rect = item.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.24;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.24;
          xTo(dx);
          yTo(dy);
        };
        const onLeave = () => {
          rect = null;
          xTo(0);
          yTo(0);
        };

        item.addEventListener("mouseenter", onEnter);
        item.addEventListener("mousemove", onMove);
        item.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          item.removeEventListener("mouseenter", onEnter);
          item.removeEventListener("mousemove", onMove);
          item.removeEventListener("mouseleave", onLeave);
        });
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return null;
}
