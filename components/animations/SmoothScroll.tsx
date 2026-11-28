"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import {
  gsap,
  ScrollTrigger,
  registerGsapPlugins,
  prefersReducedMotion,
} from "@/lib/animations/gsap";
import {
  setLenisInstance,
  notifyScrollSubscribers,
  scrollToAnchor,
} from "@/lib/animations/scroll";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    registerGsapPlugins();

    // Respect prefers-reduced-motion: use native scrolling while still updating subscribers
    if (prefersReducedMotion()) {
      const onNativeScroll = () => {
        notifyScrollSubscribers(window.scrollY);
        ScrollTrigger.update();
      };
      window.addEventListener("scroll", onNativeScroll, { passive: true });
      return () => {
        window.removeEventListener("scroll", onNativeScroll);
      };
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      infinite: false,
    });

    setLenisInstance(lenis);

    const onLenisScroll = (e: { scroll: number }) => {
      ScrollTrigger.update();
      notifyScrollSubscribers(e.scroll);
    };

    lenis.on("scroll", onLenisScroll);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger once fonts finish loading to avoid measurement drift
    let isMounted = true;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (isMounted) {
          ScrollTrigger.refresh();
        }
      });
    }

    return () => {
      isMounted = false;
      lenis.off("scroll", onLenisScroll);
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      setLenisInstance(null);
    };
  }, []);

  // Coordinate route transitions and hash anchor scrolling
  useEffect(() => {
    if (typeof window === "undefined") return;

    const hash = window.location.hash;
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      if (hash && hash.length > 1) {
        const header = document.getElementById("main-header");
        const headerHeight = header ? header.offsetHeight : 0;
        scrollToAnchor(hash, -headerHeight);
      }
    }, 120);

    return () => {
      window.clearTimeout(refreshTimer);
    };
  }, [pathname]);

  return <>{children}</>;
}
