"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WRITING_POSTS } from "@/lib/data/portfolio";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import {
  gsap,
  registerGsapPlugins,
  EDITORIAL_EASE,
} from "@/lib/animations/gsap";
import styles from "./PersonalJourneySection.module.css";

const JOURNEY_CHAPTERS = [
  {
    step: "01",
    years: "2020 – 2023",
    title: "Engineering Foundations at GTU",
    body: "Started with a three-year Diploma in Computer Engineering at Gujarat Technological University, learning relational databases, data structures, networking, and low-level software fundamentals before touching modern UI frameworks.",
  },
  {
    step: "02",
    years: "2023 – 2026",
    title: "B.Tech IT & University R&D at GMIU",
    body: "Completed my B.Tech in Information Technology at GMIU while shipping internal web tools with the university R&D team and building full-stack, Python ML, and Solidity systems across internships.",
  },
  {
    step: "03",
    years: "Jan 2026 – Present",
    title: "Founding CodeX Infotech & Teaching Architecture",
    body: "Founded CodeX Infotech in January 2026 to deliver commercial web platforms and applied Python builds, alongside teaching software architecture and machine learning at Technoglobe Institute.",
  },
] as const;

export function PersonalJourneySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>(
        "[data-journey-card]",
        section
      );
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: EDITORIAL_EASE.reveal,
            scrollTrigger: {
              trigger: cards[0],
              start: "top 86%",
              once: true,
            },
          }
        );
      }

      const notes = gsap.utils.toArray<HTMLElement>(
        "[data-note-row]",
        section
      );
      notes.forEach((row) => {
        gsap.fromTo(
          row,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: EDITORIAL_EASE.reveal,
            scrollTrigger: {
              trigger: row,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className={styles.journeySection}
      aria-labelledby="personal-journey-heading"
    >
      <div className={styles.container}>
        <div className={styles.narrativeHeader}>
          <h2 id="personal-journey-heading" className={styles.displayHeading}>
            From First Schemas
            <br />
            to Production Studio<span className={styles.emberDot}>.</span>
          </h2>
          <p className={styles.headerSub}>
            How six years of engineering study in Gujarat evolved into building
            client platforms, open-source tools, and technical curricula.
          </p>
        </div>

        <div className={styles.chaptersGrid}>
          {JOURNEY_CHAPTERS.map((ch) => (
            <article
              key={ch.step}
              className={styles.chapterCard}
              data-journey-card
            >
              <div className={styles.chapterTop}>
                <span className={styles.chapterNum}>{ch.step}</span>
                <span className={styles.chapterYears}>{ch.years}</span>
              </div>
              <h3 className={styles.chapterTitle}>{ch.title}</h3>
              <p className={styles.chapterBody}>{ch.body}</p>
            </article>
          ))}
        </div>

        <div className={styles.writingBlock}>
          <div className={styles.writingHeader}>
            <h3 className={styles.writingHeading}>
              Technical Writeups &amp; Postmortems
            </h3>

            <MagneticWrap strength={0.18}>
              <Link href="/writing" className={styles.allArticlesBtn}>
                <span>All Articles ({WRITING_POSTS.length})</span>
                <ArrowRight size={14} strokeWidth={2.2} aria-hidden="true" />
              </Link>
            </MagneticWrap>
          </div>

          <div className={styles.notesList}>
            {WRITING_POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/writing/${post.slug}`}
                className={styles.noteRow}
                data-note-row
              >
                <div className={styles.noteMeta}>
                  <span className={styles.noteCat}>{post.categoryLabel}</span>
                  <span className={styles.noteDate}>
                    {post.publishedDate} · {post.readingTime}
                  </span>
                </div>

                <div className={styles.noteMain}>
                  <h4 className={styles.noteTitle}>{post.title}</h4>
                  <p className={styles.noteExcerpt}>{post.excerpt}</p>
                </div>

                <span className={styles.noteArrow} aria-hidden="true">
                  <ArrowRight size={18} strokeWidth={2} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
