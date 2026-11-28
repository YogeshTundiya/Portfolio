"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, X } from "lucide-react";
import { BLOG_ENTRIES, BlogEntry } from "@/lib/data/portfolio";
import { startSmoothScroll, stopSmoothScroll } from "@/lib/animations/scroll";
import { FooterSection } from "@/components/sections/FooterSection";
import styles from "./BlogPage.module.css";

type FilterCategory = "all" | "frontend" | "ai-ml" | "web3";

export function BlogClient() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeArticle, setActiveArticle] = useState<BlogEntry | null>(null);
  const [readProgress, setReadProgress] = useState(0);
  const [mounted, setMounted] = useState(false);
  const readerScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return BLOG_ENTRIES.filter((entry) => {
      const matchesCategory =
        activeFilter === "all" || entry.category === activeFilter;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack =
        `${entry.title} ${entry.excerpt} ${entry.tech.join(" ")}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [activeFilter, searchQuery]);

  const openReader = (entry: BlogEntry) => {
    if (entry.postType !== "article" || !entry.articleHtml) return;
    setActiveArticle(entry);
    setReadProgress(0);
    if (readerScrollRef.current) {
      readerScrollRef.current.scrollTop = 0;
    }
    document.body.classList.add("reader-open");
    stopSmoothScroll();
  };

  const closeReader = () => {
    setActiveArticle(null);
    document.body.classList.remove("reader-open");
    startSmoothScroll();
    window.setTimeout(() => setReadProgress(0), 350);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && activeArticle) {
        closeReader();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeArticle]);

  const handleReaderScroll = () => {
    const el = readerScrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    setReadProgress(maxScroll > 0 ? (el.scrollTop / maxScroll) * 100 : 0);
  };

  const countLabel = `${filteredEntries.length} ${
    filteredEntries.length === 1 ? "post" : "posts"
  }`;

  return (
    <>
      <section className={styles.blogSection}>
        <div className={styles.splitGrid}>
          <aside className={styles.sidebar}>
            <div>
              <h1 className={styles.journalTitle}>
                DEVLOG<span className={styles.orangeDot}>.</span>
              </h1>
            </div>

            <div className={styles.authorRow}>
              <div className={styles.avatarWrap}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/WhatsAppImage2026-05-26at6.05.23PM.png"
                  alt="Yogesh Tundiya"
                  className={styles.avatarImg}
                />
              </div>
              <div>
                <h2 className={styles.authorName}>Yogesh Tundiya</h2>
                <p className={styles.authorMeta}>
                  Full-Stack &amp; Applied AI &middot; Gujarat, IN
                </p>
              </div>
            </div>

            <p className={styles.sidebarDesc}>
              Notes, performance fixes, and technical writeups on frontend
              motion, Python ML pipelines, and Solidity security.
            </p>

            <div className={styles.searchWrap}>
              <input
                type="text"
                id="blog-search"
                className={styles.searchInput}
                placeholder="SEARCH POSTS..."
                aria-label="Search devlog entries"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className={styles.filterGroup} id="blog-filter-tabs">
              {(
                [
                  { id: "all", label: "ALL" },
                  { id: "frontend", label: "FRONTEND" },
                  { id: "ai-ml", label: "AI & ML" },
                  { id: "web3", label: "BLOCKCHAIN" },
                ] as const
              ).map((tab) => {
                const active = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    className={`${styles.filterBtn}${
                      active ? ` ${styles.filterBtnActive}` : ""
                    }`}
                    onClick={() => setActiveFilter(tab.id)}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={styles.filterIndicator}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div className={styles.countStatus}>
              <span className={styles.orangeSquare} aria-hidden="true" />
              <span id="blog-count-display">{countLabel}</span>
            </div>
          </aside>

          <div className={styles.feedColumn} id="blog-grid">
            {filteredEntries.map((entry) => {
              const isArticle = entry.postType === "article";
              return (
                <article
                  key={entry.id}
                  className={`${styles.entryRow} ${
                    isArticle ? styles.entryArticle : styles.entryLog
                  }`}
                  data-cursor={isArticle ? "view" : undefined}
                  data-cursor-tone={isArticle ? "dark" : undefined}
                  onClick={isArticle ? () => openReader(entry) : undefined}
                >
                  <div className={styles.entryMetaRow}>
                    <span
                      className={
                        isArticle ? styles.badgeArticle : styles.badgeLog
                      }
                    >
                      {entry.badgeText}
                    </span>
                    <span className={styles.entryDate}>{entry.date}</span>
                  </div>

                  <h3 className={styles.entryTitle}>{entry.title}</h3>
                  <p className={styles.entryExcerpt}>{entry.excerpt}</p>

                  <div className={styles.techRow}>
                    {entry.tech.map((t) => (
                      <span key={t} className={styles.techChip}>
                        {t}
                      </span>
                    ))}
                  </div>

                  {isArticle && (
                    <div className={styles.entryFooter}>
                      <button
                        type="button"
                        className={styles.readDepthBtn}
                        onClick={(e) => {
                          e.stopPropagation();
                          openReader(entry);
                        }}
                      >
                        <span>READ ARTICLE</span>
                        <ArrowUpRight
                          size={13}
                          strokeWidth={2.2}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <FooterSection />

      {mounted &&
        createPortal(
          <div
            className={`${styles.readerOverlay}${
              activeArticle ? ` ${styles.readerOverlayActive}` : ""
            }`}
            id="blog-reader"
            aria-hidden={!activeArticle}
            data-lenis-prevent
          >
            <div className={styles.readerBackdrop} onClick={closeReader} />

            <div className={styles.readerDrawer} id="reader-container">
              <div className={styles.readerTopBar}>
                <span className={styles.countStatus}>
                  {activeArticle?.categoryLabel || "ARTICLE"}
                </span>
                <button
                  type="button"
                  className={styles.readerCloseBtn}
                  id="reader-close-btn"
                  aria-label="Close Reader"
                  onClick={closeReader}
                >
                  <span>CLOSE</span>
                  <X size={14} strokeWidth={2.2} aria-hidden="true" />
                </button>
              </div>

              <div className={styles.readerProgressTrack}>
                <div
                  className={styles.readerProgressFill}
                  style={{ width: `${readProgress}%` }}
                />
              </div>

              <div
                className={styles.readerScroll}
                data-lenis-prevent
                ref={readerScrollRef}
                onScroll={handleReaderScroll}
              >
                {activeArticle && (
                  <>
                    <div className={styles.readerMeta}>
                      <span>{activeArticle.categoryLabel}</span>
                      <span>&middot;</span>
                      <span>{activeArticle.date}</span>
                    </div>
                    <h2 className={styles.readerHeading}>
                      {activeArticle.title}
                    </h2>
                    <div
                      className={styles.readerProse}
                      dangerouslySetInnerHTML={{
                        __html: activeArticle.articleHtml || "",
                      }}
                    />
                  </>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
