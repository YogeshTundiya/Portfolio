"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WRITING_POSTS, WritingPost } from "@/lib/data/portfolio";
import styles from "@/app/writing/Writing.module.css";

type CategoryFilter = "all" | WritingPost["category"];

const FILTERS: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "All Articles" },
  { id: "backend", label: "Backend & Performance" },
  { id: "ai-ml", label: "Applied AI & Python" },
  { id: "web3", label: "Smart Contracts" },
  { id: "frontend", label: "Frontend Engineering" },
];

export function WritingIndexClient() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [query, setQuery] = useState("");

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return WRITING_POSTS.filter((post) => {
      if (activeCategory !== "all" && post.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = `${post.title} ${post.excerpt} ${post.tech.join(" ")}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, query]);

  return (
    <section className={styles.indexSection} aria-labelledby="writing-heading">
      <div className={styles.container}>
        <div className={styles.splitLayout}>
          <aside className={styles.sidebar}>
            <h1 id="writing-heading" className={styles.pageTitle}>
              Engineering Notes
            </h1>

            <p className={styles.sidebarLead}>
              Technical writeups, debugging notes, and architecture lessons from
              building full-stack Node.js, Next.js, Python ML, and Solidity
              systems.
            </p>

            <div className={styles.authorCard}>
              <Image
                src="/assets/yogesh-avatar.png"
                alt="Yogesh Tundiya"
                width={52}
                height={52}
                className={styles.avatarImg}
              />
              <div>
                <p className={styles.authorName}>Yogesh Tundiya</p>
                <p className={styles.authorRole}>
                  Full-Stack Software Engineer · Gujarat, IN
                </p>
              </div>
            </div>

            <div className={styles.searchBox}>
              <label htmlFor="writing-search" className={styles.srOnly}>
                Search articles
              </label>
              <input
                id="writing-search"
                type="search"
                className={styles.searchInput}
                placeholder="Filter by keyword or stack..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div
              className={styles.filterList}
              role="group"
              aria-label="Filter articles by topic"
            >
              {FILTERS.map((tab) => {
                const active = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    className={`${styles.filterItem}${
                      active ? ` ${styles.filterItemActive}` : ""
                    }`}
                    onClick={() => setActiveCategory(tab.id)}
                  >
                    <span>{tab.label}</span>
                    <span className={styles.filterDot} aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </aside>

          <div className={styles.feedCol}>
            <div className={styles.feedCount} aria-live="polite">
              Showing {filteredPosts.length}{" "}
              {filteredPosts.length === 1 ? "article" : "articles"}
            </div>

            {filteredPosts.length === 0 ? (
              <div className={styles.emptyState}>
                <p>No articles match your current filter.</p>
                <button
                  type="button"
                  className={styles.resetBtn}
                  onClick={() => {
                    setActiveCategory("all");
                    setQuery("");
                  }}
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className={styles.articleList}>
                {filteredPosts.map((post) => (
                  <article key={post.slug} className={styles.articleCard}>
                    <div className={styles.cardMeta}>
                      <span className={styles.cardCategory}>
                        {post.categoryLabel}
                      </span>
                      <span className={styles.cardDate}>
                        {post.publishedDate} · {post.readingTime}
                      </span>
                    </div>

                    <h2 className={styles.cardTitle}>
                      <Link href={`/writing/${post.slug}`}>{post.title}</Link>
                    </h2>

                    <p className={styles.cardExcerpt}>{post.excerpt}</p>

                    <div className={styles.cardBottom}>
                      <ul className={styles.techPills} aria-label="Topics">
                        {post.tech.map((t) => (
                          <li key={t} className={styles.techPill}>
                            {t}
                          </li>
                        ))}
                      </ul>

                      <Link
                        href={`/writing/${post.slug}`}
                        className={styles.readArticleLink}
                      >
                        <span>Read Article</span>
                        <ArrowRight
                          size={14}
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
