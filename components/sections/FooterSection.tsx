"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SOCIAL_LINKS } from "@/lib/data/portfolio";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import { getLenisInstance, scrollToAnchor } from "@/lib/animations/scroll";
import {
  gsap,
  registerGsapPlugins,
  EDITORIAL_EASE,
} from "@/lib/animations/gsap";
import styles from "./FooterSection.module.css";

export function FooterSection() {
  const pathname = usePathname();
  const footerRef = useRef<HTMLElement>(null);
  const signatureRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    registerGsapPlugins();
    const footer = footerRef.current;
    if (!footer) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (signatureRef.current) {
        gsap.fromTo(
          signatureRef.current,
          { yPercent: 45, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.95,
            ease: EDITORIAL_EASE.quintOut,
            scrollTrigger: {
              trigger: signatureRef.current,
              start: "top 94%",
              once: true,
            },
          }
        );
      }
    });

    return () => {
      mm.revert();
    };
  }, []);

  const handleAnchor = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("/#") && pathname === "/") {
      e.preventDefault();
      const hash = href.slice(1);
      const header = document.getElementById("main-header");
      const offset = header ? -header.offsetHeight : -76;
      scrollToAnchor(hash, offset);
      window.history.replaceState(null, "", hash);
    }
  };

  const handleBackToTop = () => {
    const lenis = getLenisInstance();
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer
      ref={footerRef}
      className={styles.footerStage}
      data-cursor-theme="dark"
    >
      <div className={styles.container}>
        <div className={styles.upperGrid}>
          <div className={styles.statementCol}>
            <p className={styles.closingLine}>
              Engineering fast web systems &amp; applied AI experiences
              <span className={styles.emberDot}>.</span>
            </p>
          </div>

          <nav className={styles.navCol} aria-label="Footer Sitemap">
            <span className={styles.colLabel}>Navigation</span>
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={styles.footerLink}
                onClick={(e) => handleAnchor(e, item.href)}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={SOCIAL_LINKS.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerLink}
            >
              Resume (PDF)
            </a>
          </nav>

          <div className={styles.navCol}>
            <span className={styles.colLabel}>Connect</span>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerLink}
            >
              <span>GitHub</span>
              <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerLink}
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
            </a>
            <a
              href={SOCIAL_LINKS.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerLink}
            >
              <span>X / Twitter</span>
              <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
            </a>
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              className={styles.footerLink}
            >
              <span>Email</span>
              <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className={styles.wordmarkBand}>
          <p className={styles.monumentSignature} ref={signatureRef}>
            YOGESH TUNDIYA<span className={styles.emberDot}>.</span>
          </p>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} YOGESH TUNDIYA · STUDIO:{" "}
            <a
              href={SOCIAL_LINKS.codexInfotech}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.studioLink}
            >
              CODEX INFOTECH
            </a>
          </p>

          <MagneticWrap strength={0.2}>
            <button
              type="button"
              className={styles.topBtn}
              onClick={handleBackToTop}
            >
              <span>Back to Top</span>
              <ArrowUp size={13} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </MagneticWrap>
        </div>
      </div>
    </footer>
  );
}
