"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/animations/gsap";
import { subscribeToScroll } from "@/lib/animations/scroll";

export function ServicesHoverPreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const hoverContainer = containerRef.current;
    const hoverImg = imgRef.current;
    if (!hoverContainer || !hoverImg) return;

    if (
      window.matchMedia("(pointer: coarse)").matches ||
      prefersReducedMotion()
    ) {
      return;
    }

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let rafId = 0;
    let activeRow: HTMLElement | null = null;

    const hidePreview = () => {
      if (activeRow) {
        activeRow = null;
        hoverContainer.style.opacity = "0";
        hoverContainer.style.transform =
          "translate3d(0, -50%, 0) scale(0.92)";
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      const target = e.target as HTMLElement | null;
      const row = target?.closest("[data-service-img]") as HTMLElement | null;

      if (row !== activeRow) {
        activeRow = row;
        if (row) {
          const imgSrc = row.getAttribute("data-service-img");
          if (imgSrc) {
            hoverImg.src = imgSrc;
            hoverContainer.style.opacity = "1";
            hoverContainer.style.transform =
              "translate3d(0, -50%, 0) scale(1)";
          }
        } else {
          hoverContainer.style.opacity = "0";
          hoverContainer.style.transform =
            "translate3d(0, -50%, 0) scale(0.92)";
        }
      }
    };

    const updatePosition = () => {
      targetX += (mouseX - targetX) * 0.14;
      targetY += (mouseY - targetY) * 0.14;

      const maxLeft = window.innerWidth - 360;
      const clampedX = Math.min(targetX + 36, Math.max(24, maxLeft));

      hoverContainer.style.left = `${clampedX}px`;
      hoverContainer.style.top = `${targetY}px`;
      rafId = window.requestAnimationFrame(updatePosition);
    };

    const unsubScroll = subscribeToScroll(() => hidePreview());
    window.addEventListener("scroll", hidePreview, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    rafId = window.requestAnimationFrame(updatePosition);

    return () => {
      unsubScroll();
      window.removeEventListener("scroll", hidePreview);
      window.removeEventListener("mousemove", onMouseMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className="services-hover-image-container"
      ref={containerRef}
      aria-hidden="true"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={imgRef} className="services-hover-img" alt="" />
    </div>
  );
}
