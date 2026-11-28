"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/data/portfolio";
import { scrollToAnchor } from "@/lib/animations/scroll";
import {
  gsap,
  registerGsapPlugins,
  EDITORIAL_EASE,
} from "@/lib/animations/gsap";
import styles from "./FooterSection.module.css";

export function FooterSection() {
  const pathname = usePathname();
  const footerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    registerGsapPlugins();
    const footer = footerRef.current;
    const inner = innerRef.current;
    if (!footer || !inner) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1025px)",
        reduce: "(prefers-reduced-motion: reduce)",
      },
      (ctx) => {
        const { isDesktop, reduce } = ctx.conditions as {
          isDesktop: boolean;
          reduce: boolean;
        };
        if (reduce) return;

        if (isDesktop) {
          gsap.fromTo(
            inner,
            { y: 48, opacity: 0.78 },
            {
              y: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: footer,
                start: "top bottom",
                end: "top 35%",
                scrub: 0.5,
              },
            }
          );
        }

        if (wordmarkRef.current) {
          gsap.fromTo(
            wordmarkRef.current,
            { yPercent: 45, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.95,
              ease: EDITORIAL_EASE.quintOut,
              scrollTrigger: {
                trigger: wordmarkRef.current,
                start: "top 92%",
                toggleActions: "play none none none",
              },
            }
          );
        }
      },
      footer
    );

    return () => {
      mm.revert();
    };
  }, []);

  const handleAnchor = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: string
  ) => {
    if (pathname === "/") {
      e.preventDefault();
      const header = document.getElementById("main-header");
      const headerHeight = header ? header.offsetHeight : 0;
      scrollToAnchor(target, target === "#hero" ? 0 : -headerHeight);
    }
  };

  return (
    <footer className={styles.footerStage} ref={footerRef}>
      <div className={styles.footerInner} ref={innerRef}>
        <div className={styles.upperGrid}>
          <div className={styles.statementBlock}>
            <p className={styles.closingStatement}>
              BUILDING SOFTWARE IN GUJARAT, INDIA
              <span className={styles.orangeText}>.</span>
            </p>
          </div>

          <nav className={styles.navCol} aria-label="Footer Navigation">
            <span className={styles.colHeading}>NAVIGATION</span>
            {pathname === "/" ? (
              <>
                <a
                  href="#intro"
                  className={styles.footerLink}
                  onClick={(e) => handleAnchor(e, "#intro")}
                >
                  Introduction
                </a>
                <a
                  href="#about"
                  className={styles.footerLink}
                  onClick={(e) => handleAnchor(e, "#about")}
                >
                  Philosophy
                </a>
                <a
                  href="#work"
                  className={styles.footerLink}
                  onClick={(e) => handleAnchor(e, "#work")}
                >
                  Selected Works
                </a>
                <a
                  href="#tech"
                  className={styles.footerLink}
                  onClick={(e) => handleAnchor(e, "#tech")}
                >
                  Expertise
                </a>
                <a
                  href="#resume"
                  className={styles.footerLink}
                  onClick={(e) => handleAnchor(e, "#resume")}
                >
                  Experience
                </a>
                <a
                  href="#services"
                  className={styles.footerLink}
                  onClick={(e) => handleAnchor(e, "#services")}
                >
                  Capabilities
                </a>
                <a
                  href="#contact"
                  className={styles.footerLink}
                  onClick={(e) => handleAnchor(e, "#contact")}
                >
                  Contact
                </a>
                <Link href="/blog" className={styles.footerLink}>
                  Devlog
                </Link>
              </>
            ) : (
              <>
                <Link href="/#hero" className={styles.footerLink}>
                  Home
                </Link>
                <Link href="/#about" className={styles.footerLink}>
                  Philosophy
                </Link>
                <Link href="/#work" className={styles.footerLink}>
                  Selected Works
                </Link>
                <Link href="/#contact" className={styles.footerLink}>
                  Contact
                </Link>
              </>
            )}
          </nav>

          <div className={styles.socialCol}>
            <span className={styles.colHeading}>CONNECT</span>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerLink}
            >
              <span>GitHub</span>
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerLink}
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </a>
            <a
              href={SOCIAL_LINKS.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerLink}
            >
              <span>Twitter / X</span>
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </a>
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              className={styles.footerLink}
            >
              <span>Email</span>
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className={styles.wordmarkWrap}>
          <p className={styles.monumentalWordmark} ref={wordmarkRef}>
            YOGESH TUNDIYA<span className={styles.orangeText}>.</span>
          </p>
        </div>

        <div className={styles.bottomBar}>
          <span>
            &copy; 2026 YOGESH TUNDIYA &middot; POWERED BY{" "}
            <a
              href={SOCIAL_LINKS.codexInfotech}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.partnerLink}
            >
              CODEX INFOTECH
            </a>
          </span>

          <a
            href="#hero"
            className={`${styles.backTopBtn} magnetic-item`}
            data-cursor="cta"
            onClick={(e) => {
              e.preventDefault();
              scrollToAnchor("#hero", 0);
            }}
          >
            <span>BACK TO TOP</span>
            <ArrowUp size={13} strokeWidth={2.3} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
