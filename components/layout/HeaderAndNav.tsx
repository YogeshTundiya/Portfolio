"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/data/portfolio";
import { gsap, prefersReducedMotion } from "@/lib/animations/gsap";
import {
  scrollToAnchor,
  startSmoothScroll,
  stopSmoothScroll,
  subscribeToScroll,
} from "@/lib/animations/scroll";

const MENU_ITEMS = [
  { num: "01", label: "Introduction", href: "/#intro" },
  { num: "02", label: "Selected Work", href: "/#work" },
  { num: "03", label: "Archive & OSS", href: "/#archive" },
  { num: "04", label: "Tools I Use", href: "/#skills" },
  { num: "05", label: "Expertise", href: "/#expertise" },
  { num: "06", label: "Experience", href: "/#experience" },
  { num: "07", label: "Personal Journey", href: "/#journey" },
  { num: "08", label: "Engineering Notes", href: "/writing" },
  { num: "09", label: "Contact", href: "/#contact" },
] as const;

const CURVE_REST = "M80 0 Q80 500 80 1000 L80 1000 L80 0 Z";
const CURVE_BOW = "M80 0 Q0 500 80 1000 L80 1000 L80 0 Z";

function getPagePushTargets(): HTMLElement[] {
  if (typeof document === "undefined") return [];
  const main = document.getElementById("main-content");
  const footer = document.querySelector<HTMLElement>("footer");
  return [main, footer].filter((el): el is HTMLElement => Boolean(el));
}

function computePushOffset(): number {
  if (typeof window === "undefined") return -220;
  const vw = window.innerWidth;
  if (vw <= 640) return -Math.round(vw * 0.26);
  if (vw <= 1024) return -Math.round(Math.min(200, vw * 0.24));
  return -Math.round(Math.min(280, vw * 0.2));
}

export function HeaderAndNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerInteractive, setDrawerInteractive] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const curvePathRef = useRef<SVGPathElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const isOpenRef = useRef(false);

  useEffect(() => {
    const unsub = subscribeToScroll((y) => setScrolled(y > 36));
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      unsub();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Set initial off-canvas drawer geometry on mount
  useEffect(() => {
    if (panelRef.current) {
      gsap.set(panelRef.current, { xPercent: 100 });
    }
    if (scrimRef.current) {
      gsap.set(scrimRef.current, { opacity: 0 });
    }
    if (rootRef.current) {
      gsap.set(rootRef.current, { autoAlpha: 0 });
    }
    return () => {
      tlRef.current?.kill();
      const targets = getPagePushTargets();
      if (targets.length > 0) {
        gsap.set(targets, { clearProps: "transform,willChange" });
      }
      document.body.classList.remove("menu-open");
    };
  }, []);

  const animateDrawer = useCallback((open: boolean, immediate = false) => {
    isOpenRef.current = open;
    setMenuOpen(open);

    const root = rootRef.current;
    const scrim = scrimRef.current;
    const panel = panelRef.current;
    const curvePath = curvePathRef.current;
    const pushTargets = getPagePushTargets();

    tlRef.current?.kill();

    if (!root || !scrim || !panel) {
      if (!open) {
        document.body.classList.remove("menu-open");
        startSmoothScroll();
      }
      return;
    }

    const items = gsap.utils.toArray<HTMLElement>("[data-drawer-item]", panel);
    const metaBlocks = gsap.utils.toArray<HTMLElement>(
      "[data-drawer-meta]",
      panel
    );
    const reduce = immediate || prefersReducedMotion();

    if (open) {
      setDrawerInteractive(true);
      document.body.classList.add("menu-open");
      stopSmoothScroll();

      if (reduce) {
        gsap.set(root, { autoAlpha: 1 });
        gsap.set(scrim, { opacity: 1 });
        gsap.set(panel, { xPercent: 0 });
        gsap.set([...items, ...metaBlocks], { clearProps: "all", opacity: 1 });
        return;
      }

      const pushX = computePushOffset();
      gsap.set(root, { autoAlpha: 1 });
      if (pushTargets.length > 0) {
        gsap.set(pushTargets, { willChange: "transform" });
      }
      if (curvePath) {
        gsap.set(curvePath, { attr: { d: CURVE_BOW } });
      }

      const tl = gsap.timeline({ overwrite: "auto" });
      tlRef.current = tl;

      // Dimmed backdrop fade
      tl.to(
        scrim,
        {
          opacity: 1,
          duration: 0.48,
          ease: "power2.out",
        },
        0
      );

      // Main page glides sideways to make room for the drawer
      if (pushTargets.length > 0) {
        tl.to(
          pushTargets,
          {
            x: pushX,
            duration: 0.68,
            ease: "expo.out",
          },
          0
        );
      }

      // Right-side drawer slides smoothly into place
      tl.to(
        panel,
        {
          xPercent: 0,
          duration: 0.68,
          ease: "expo.out",
        },
        0
      );

      // Organic leading edge settles flat as drawer docks
      if (curvePath) {
        tl.to(
          curvePath,
          {
            attr: { d: CURVE_REST },
            duration: 0.72,
            ease: "expo.out",
          },
          0.06
        );
      }

      // Directional right-to-left cascade on navigation items
      if (items.length > 0) {
        tl.fromTo(
          items,
          { x: 34, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.52,
            stagger: 0.032,
            ease: "expo.out",
          },
          0.14
        );
      }

      if (metaBlocks.length > 0) {
        tl.fromTo(
          metaBlocks,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.46,
            stagger: 0.05,
            ease: "power3.out",
          },
          0.28
        );
      }
    } else {
      // Unlock scroll immediately so hash anchor jumps feel seamless during exit
      document.body.classList.remove("menu-open");
      startSmoothScroll();

      if (reduce) {
        gsap.set(panel, { xPercent: 100 });
        gsap.set(scrim, { opacity: 0 });
        gsap.set(root, { autoAlpha: 0 });
        if (pushTargets.length > 0) {
          gsap.set(pushTargets, { clearProps: "transform,willChange" });
        }
        setDrawerInteractive(false);
        return;
      }

      const tl = gsap.timeline({
        overwrite: "auto",
        onComplete: () => {
          gsap.set(root, { autoAlpha: 0 });
          if (pushTargets.length > 0) {
            gsap.set(pushTargets, { clearProps: "transform,willChange" });
          }
          setDrawerInteractive(false);
        },
      });
      tlRef.current = tl;

      // Asymmetric crisp exit (~1.4x faster than entrance)
      if (items.length > 0 || metaBlocks.length > 0) {
        tl.to(
          [...items, ...metaBlocks],
          {
            x: 20,
            opacity: 0,
            duration: 0.24,
            ease: "power2.in",
          },
          0
        );
      }

      if (curvePath) {
        tl.to(
          curvePath,
          {
            attr: { d: CURVE_BOW },
            duration: 0.24,
            ease: "power2.in",
          },
          0
        ).to(
          curvePath,
          {
            attr: { d: CURVE_REST },
            duration: 0.26,
            ease: "power2.out",
          },
          0.24
        );
      }

      tl.to(
        panel,
        {
          xPercent: 100,
          duration: 0.5,
          ease: "expo.inOut",
        },
        0.02
      );

      if (pushTargets.length > 0) {
        tl.to(
          pushTargets,
          {
            x: 0,
            duration: 0.52,
            ease: "expo.inOut",
          },
          0.02
        );
      }

      tl.to(
        scrim,
        {
          opacity: 0,
          duration: 0.4,
          ease: "power2.out",
        },
        0.06
      );
    }
  }, []);

  // Close drawer cleanly on route changes
  useEffect(() => {
    if (isOpenRef.current) {
      animateDrawer(false, true);
    }
  }, [pathname, animateDrawer]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpenRef.current) {
        animateDrawer(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [animateDrawer]);

  const toggleMenu = () => {
    animateDrawer(!isOpenRef.current);
  };

  const closeMenu = () => {
    if (isOpenRef.current) {
      animateDrawer(false);
    }
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    closeMenu();
    if (href.startsWith("/#") && pathname === "/") {
      e.preventDefault();
      const hash = href.slice(1);
      const headerEl = document.getElementById("main-header");
      const offset = headerEl ? -headerEl.offsetHeight : -76;
      scrollToAnchor(hash, offset);
      window.history.replaceState(null, "", hash);
    }
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header
        id="main-header"
        className={`editorial-header${scrolled ? " is-scrolled" : ""}${
          menuOpen ? " is-menu-open" : ""
        }`}
      >
        <Link
          href="/"
          className="header-brand"
          aria-label="Yogesh Tundiya — Home"
          tabIndex={menuOpen ? -1 : undefined}
          onClick={(e) => {
            if (pathname === "/") {
              e.preventDefault();
              closeMenu();
              scrollToAnchor("#hero", 0);
              window.history.replaceState(null, "", "/");
            } else {
              closeMenu();
            }
          }}
        >
          <span className="header-brand-wordmark">YOGESH TUNDIYA</span>
          <span className="header-brand-mark" aria-hidden="true" />
        </Link>
      </header>

      <div className="header-right-cluster">
        <button
          type="button"
          className={`menu-trigger-btn${menuOpen ? " is-open" : ""}`}
          aria-expanded={menuOpen}
          aria-controls="site-menu-drawer"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          onClick={toggleMenu}
        >
          <span className="menu-trigger-label">
            {menuOpen ? "Close" : "Menu"}
          </span>
          <span className="menu-burger" aria-hidden="true">
            <span className="menu-burger-line" />
            <span className="menu-burger-line" />
          </span>
        </button>
      </div>

      <div
        id="site-menu-drawer"
        ref={rootRef}
        className={`menu-drawer-root${drawerInteractive ? " is-mounted" : ""}`}
        aria-hidden={!menuOpen}
        inert={!drawerInteractive ? true : undefined}
      >
        <div
          ref={scrimRef}
          className="menu-drawer-scrim"
          onClick={closeMenu}
          aria-hidden="true"
        />

        <aside
          ref={panelRef}
          className="menu-drawer-panel"
          aria-label="Site Navigation"
          data-cursor-theme="dark"
          data-lenis-prevent
        >
          <svg
            className="menu-drawer-curve"
            viewBox="0 0 80 1000"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path ref={curvePathRef} d={CURVE_REST} />
          </svg>

          <div className="menu-drawer-inner">
            <nav className="menu-drawer-nav" aria-label="Primary Sections">
              {MENU_ITEMS.map((item) => (
                <div
                  className="menu-drawer-row"
                  key={item.num}
                  data-drawer-item
                >
                  <Link
                    href={item.href}
                    className="menu-drawer-link"
                    onClick={(e) => handleNavClick(e, item.href)}
                  >
                    <span className="menu-drawer-num">{item.num}</span>
                    <span className="menu-drawer-title">{item.label}</span>
                    <span className="menu-drawer-dot" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </nav>

            <div className="menu-drawer-footer">
              <div className="menu-drawer-meta-row" data-drawer-meta>
                <a
                  href={SOCIAL_LINKS.resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="menu-drawer-pill"
                  onClick={closeMenu}
                >
                  <span>Resume (PDF)</span>
                  <ArrowDownToLine size={13} strokeWidth={2} aria-hidden="true" />
                </a>
                <a
                  href={SOCIAL_LINKS.codexInfotech}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="menu-drawer-pill"
                  onClick={closeMenu}
                >
                  <span>CodeX Studio</span>
                  <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                </a>
              </div>

              <div className="menu-drawer-socials" data-drawer-meta>
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="menu-drawer-ext"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                </a>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="menu-drawer-ext"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                </a>
                <a
                  href={SOCIAL_LINKS.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="menu-drawer-ext"
                >
                  <span>X / Twitter</span>
                  <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                </a>
              </div>

              <div className="menu-drawer-direct" data-drawer-meta>
                <a
                  href={`mailto:${SOCIAL_LINKS.email}`}
                  className="menu-drawer-email"
                >
                  {SOCIAL_LINKS.email}
                </a>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
