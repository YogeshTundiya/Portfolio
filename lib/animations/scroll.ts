"use client";

import type Lenis from "lenis";

type ScrollSubscriber = (scrollY: number) => void;

let lenisInstance: Lenis | null = null;
const subscribers = new Set<ScrollSubscriber>();

export function setLenisInstance(instance: Lenis | null) {
  lenisInstance = instance;
}

export function getLenisInstance(): Lenis | null {
  return lenisInstance;
}

export function subscribeToScroll(callback: ScrollSubscriber): () => void {
  subscribers.add(callback);
  return () => {
    subscribers.delete(callback);
  };
}

export function notifyScrollSubscribers(scrollY: number) {
  subscribers.forEach((cb) => cb(scrollY));
}

export function stopSmoothScroll() {
  if (lenisInstance) {
    lenisInstance.stop();
  }
}

export function startSmoothScroll() {
  if (lenisInstance) {
    lenisInstance.start();
  }
}

function getTrueDocumentTop(el: HTMLElement): number {
  const computed = window.getComputedStyle(el);
  if (computed.position === "sticky") {
    const nextSibling = el.nextElementSibling as HTMLElement | null;
    if (nextSibling) {
      const nextTop =
        nextSibling.getBoundingClientRect().top + window.scrollY;
      return Math.max(0, nextTop - el.offsetHeight);
    }
  }
  return el.getBoundingClientRect().top + window.scrollY;
}

export function scrollToAnchor(targetSelector: string, offset = 0) {
  if (typeof window === "undefined") return;
  if (!targetSelector || targetSelector === "#") return;

  if (targetSelector === "#hero") {
    if (lenisInstance) {
      lenisInstance.scrollTo(0, {
        duration: 1.3,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    return;
  }

  const targetEl = document.querySelector<HTMLElement>(targetSelector);
  if (!targetEl) return;

  const targetTop = Math.max(0, getTrueDocumentTop(targetEl) + offset);

  if (lenisInstance) {
    lenisInstance.scrollTo(targetTop, {
      duration: 1.3,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
  } else {
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  }
}
