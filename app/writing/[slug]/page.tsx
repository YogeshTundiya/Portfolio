import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { HeaderAndNav } from "@/components/layout/HeaderAndNav";
import { FooterSection } from "@/components/sections/FooterSection";
import { WRITING_POSTS, getPostBySlug } from "@/lib/data/portfolio";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import styles from "../Writing.module.css";

interface WritingPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return WRITING_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: WritingPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: "Article Not Found" };
  }

  const articleUrl = `${SITE_URL}/writing/${post.slug}`;

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: articleUrl,
    },
    openGraph: {
      type: "article",
      url: articleUrl,
      siteName: SITE_NAME,
      title: `${post.title} | ${SITE_NAME}`,
      description: post.excerpt,
      publishedTime: post.publishedIso,
      authors: [SITE_NAME],
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@YTundiya",
      creator: "@YTundiya",
      title: `${post.title} | ${SITE_NAME}`,
      description: post.excerpt,
      images: ["/twitter-image"],
    },
  };
}

export default async function WritingPostPage({
  params,
}: WritingPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const idx = WRITING_POSTS.findIndex((p) => p.slug === post.slug);
  const nextPost = WRITING_POSTS[(idx + 1) % WRITING_POSTS.length];

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedIso,
    url: `${SITE_URL}/writing/${post.slug}`,
    keywords: post.tech.join(", "),
    author: {
      "@type": "Person",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <HeaderAndNav />

      <main className="main-content" id="main-content">
        <article className={styles.postArticle}>
          <div className={styles.articleContainer}>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <Link href="/writing" className={styles.backBtn}>
                <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
                <span>All Engineering Notes</span>
              </Link>
            </nav>

            <header className={styles.articleHeader}>
              <div className={styles.articleMeta}>
                <span className={styles.cardCategory}>{post.categoryLabel}</span>
                <span className={styles.cardDate}>
                  {post.publishedDate} · {post.readingTime}
                </span>
              </div>

              <h1 className={styles.articleTitle}>{post.title}</h1>
              <p className={styles.articleLead}>{post.excerpt}</p>

              <ul className={styles.techPills} aria-label="Technologies covered">
                {post.tech.map((t) => (
                  <li key={t} className={styles.techPill}>
                    {t}
                  </li>
                ))}
              </ul>
            </header>

            <div className={styles.articleBody}>
              {post.sections.map((sec) => (
                <section key={sec.heading} className={styles.proseSection}>
                  <h2 className={styles.proseHeading}>{sec.heading}</h2>
                  {sec.paragraphs.map((para, pIdx) => (
                    <p key={pIdx} className={styles.proseParagraph}>
                      {para}
                    </p>
                  ))}

                  {sec.code && (
                    <pre className={styles.codeBlock}>
                      <code>{sec.code.snippet}</code>
                    </pre>
                  )}

                  {sec.bullets && (
                    <ul className={styles.proseList}>
                      {sec.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <footer className={styles.articleFooter}>
              <div className={styles.authorCard}>
                <Image
                  src="/assets/yogesh-avatar.png"
                  alt="Yogesh Tundiya"
                  width={52}
                  height={52}
                  className={styles.avatarImg}
                />
                <div>
                  <p className={styles.authorName}>Written by Yogesh Tundiya</p>
                  <p className={styles.authorRole}>
                    Founder at CodeX Infotech &amp; Full-Stack Software Engineer
                  </p>
                </div>
              </div>

              {nextPost && nextPost.slug !== post.slug && (
                <div className={styles.nextPostWrap}>
                  <span className={styles.nextPostLabel}>Next Article</span>
                  <Link
                    href={`/writing/${nextPost.slug}`}
                    className={styles.nextPostLink}
                  >
                    <span>{nextPost.title}</span>
                    <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
                  </Link>
                </div>
              )}
            </footer>
          </div>
        </article>
      </main>

      <FooterSection />
    </>
  );
}
