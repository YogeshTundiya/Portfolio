"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import anime from "animejs";
import { NAV_ITEMS, SOCIAL_LINKS } from "@/lib/data/portfolio";
import { prefersReducedMotion } from "@/lib/animations/gsap";
import {
  scrollToAnchor,
  startSmoothScroll,
  stopSmoothScroll,
  subscribeToScroll,
} from "@/lib/animations/scroll";

interface HeaderAndNavProps {
  variant?: "home" | "blog";
}

export function HeaderAndNav({ variant = "home" }: HeaderAndNavProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [timeStr, setTimeStr] = useState<string>("");
  const headerRef = useRef<HTMLElement>(null);
  const navContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeToScroll((y) => {
      setScrolled(y > 50);
    });
    const onFallbackScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", onFallbackScroll, { passive: true });
    return () => {
      unsubscribe();
      window.removeEventListener("scroll", onFallbackScroll);
    };
  }, []);

  const clearNavInlineStyles = () => {
    anime.remove([".nav-item-inner", ".nav-info-col"]);
    document
      .querySelectorAll<HTMLElement>(".nav-item-inner, .nav-info-col")
      .forEach((el) => {
        el.style.opacity = "";
        el.style.transform = "";
      });
  };

  const closeMenu = () => {
    if (menuOpen) {
      clearNavInlineStyles();
      setMenuOpen(false);
      document.body.classList.remove("menu-open");
      startSmoothScroll();
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) {
        clearNavInlineStyles();
        setMenuOpen(false);
        document.body.classList.remove("menu-open");
        startSmoothScroll();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const toggleMenu = () => {
    const nextState = !menuOpen;
    setMenuOpen(nextState);
    anime.remove([".nav-item-inner", ".nav-info-col"]);

    if (nextState) {
      stopSmoothScroll();
      document.body.classList.add("menu-open");

      if (!prefersReducedMotion()) {
        anime({
          targets: ".nav-item-inner",
          translateY: [48, 0],
          opacity: [0, 1],
          duration: 650,
          delay: anime.stagger(45, { start: 220 }),
          easing: "cubicBezier(0.16, 1, 0.3, 1)",
          complete: () => {
            document
              .querySelectorAll<HTMLElement>(".nav-item-inner")
              .forEach((el) => {
                el.style.transform = "";
              });
          },
        });

        anime({
          targets: ".nav-info-col",
          opacity: [0, 1],
          translateY: [16, 0],
          duration: 520,
          delay: anime.stagger(80, { start: 420 }),
          easing: "easeOutQuad",
        });
      }
    } else {
      clearNavInlineStyles();
      startSmoothScroll();
      document.body.classList.remove("menu-open");
    }
  };

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      if (pathname === "/") {
        e.preventDefault();
        closeMenu();
        const headerHeight = headerRef.current?.offsetHeight ?? 0;
        scrollToAnchor(href, href === "#hero" ? 0 : -headerHeight);
      } else {
        closeMenu();
      }
    } else {
      closeMenu();
    }
  };

  return (
    <>
      <header
        className={`header${scrolled ? " scrolled" : ""}`}
        id="main-header"
        ref={headerRef}
      >
        <div className="header-logo" id="header-logo">
          {variant === "blog" ? (
            <Link href="/" className="logo-link" onClick={closeMenu}>
              <span className="logo-bold">
                YOGESH<span className="logo-orange-dot">.</span>
              </span>
              <span className="logo-light">TUNDIYA</span>
            </Link>
          ) : (
            <a
              href="#hero"
              className="logo-link"
              onClick={(e) => handleAnchorClick(e, "#hero")}
            >
              <span className="logo-bold">
                Portfolio<span className="logo-orange-dot">.</span>
              </span>
            </a>
          )}
        </div>

        <div className="header-center" id="header-status">
          <div className="status-pill">
            <span className="status-dot" />
            <span className="status-text">
              {variant === "blog" ? "DEVLOG" : "AVAILABLE FOR FREELANCE"}
            </span>
          </div>
        </div>

        <div className="header-right" id="header-nav-elements">
          <div className="local-time" id="local-time-widget">
            <span className="time-label">GUJARAT, IN</span>
            <span className="time-value" id="current-time">
              {timeStr || "--:--:--"}
            </span>
          </div>

          <button
            type="button"
            className={`nav-toggle${menuOpen ? " burger-open" : ""}`}
            id="menu-btn"
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            onClick={toggleMenu}
          >
            <span className="nav-toggle-text">
              {menuOpen ? "CLOSE" : "INDEX"}
            </span>
            <div className="nav-toggle-burger">
              <span className="burger-line line-1" />
              <span className="burger-line line-2" />
            </div>
          </button>
        </div>
      </header>

      <div
        className={`nav-overlay${menuOpen ? " active" : ""}`}
        id="nav-overlay"
        data-lenis-prevent
        aria-hidden={!menuOpen}
        inert={!menuOpen ? true : undefined}
      >
        <div className="nav-overlay-bg" />
        <div className="nav-container" ref={navContainerRef}>
          <nav className="nav-links" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const resolvedHref =
                item.href.startsWith("#") && pathname !== "/"
                  ? `/${item.href}`
                  : item.href;

              if (resolvedHref.startsWith("/")) {
                return (
                  <div className="nav-item" key={item.index}>
                    <div className="nav-item-inner">
                      <Link
                        href={resolvedHref}
                        className="nav-link"
                        data-index={item.index}
                        onClick={closeMenu}
                      >
                        {item.label}
                      </Link>
                    </div>
                  </div>
                );
              }

              return (
                <div className="nav-item" key={item.index}>
                  <div className="nav-item-inner">
                    <a
                      href={resolvedHref}
                      className="nav-link"
                      data-index={item.index}
                      onClick={(e) => handleAnchorClick(e, item.href)}
                    >
                      {item.label}
                    </a>
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="nav-info">
            <div className="nav-info-col">
              <h4>SOCIALS</h4>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="magnetic-item"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
              </a>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="magnetic-item"
              >
                <span>GitHub</span>
                <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
              </a>
              <a
                href={SOCIAL_LINKS.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="magnetic-item"
              >
                <span>Twitter / X</span>
                <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
            <div className="nav-info-col">
              <h4>CONTACT</h4>
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className="magnetic-item"
              >
                {SOCIAL_LINKS.email}
              </a>
              <span className="nav-location-meta">
                Bhavnagar, Gujarat, India
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
