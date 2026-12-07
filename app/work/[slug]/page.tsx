import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { HeaderAndNav } from "@/components/layout/HeaderAndNav";
import { FooterSection } from "@/components/sections/FooterSection";
import {
  FEATURED_PROJECTS,
  getProjectBySlug,
} from "@/lib/data/portfolio";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import styles from "./CaseStudy.module.css";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return FEATURED_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }

  const pageUrl = `${SITE_URL}/work/${project.slug}`;

  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: "article",
      url: pageUrl,
      siteName: SITE_NAME,
      title: `${project.title} | ${SITE_NAME}`,
      description: project.summary,
      images: [
        {
          url: project.image,
          width: project.imageWidth,
          height: project.imageHeight,
          alt: project.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@YTundiya",
      creator: "@YTundiya",
      title: `${project.title} | ${SITE_NAME}`,
      description: project.summary,
      images: [project.image],
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = FEATURED_PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject =
    FEATURED_PROJECTS[(currentIdx + 1) % FEATURED_PROJECTS.length];

  const caseStudyJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    dateCreated: project.year,
    url: `${SITE_URL}/work/${project.slug}`,
    image: `${SITE_URL}${project.image}`,
    keywords: project.tags.join(", "),
    author: {
      "@type": "Person",
      name: SITE_NAME,
      url: SITE_URL,
    },
    ...(project.liveUrl ? { mainEntityOfPage: project.liveUrl } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyJsonLd) }}
      />
      <HeaderAndNav />

      <main className="main-content" id="main-content">
        <article className={styles.caseStudyArticle}>
          <div className={styles.container}>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <Link href="/#work" className={styles.backLink}>
                <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
                <span>Back to Selected Work</span>
              </Link>
            </nav>

            <header className={styles.heroHeader}>
              <div className={styles.titleBlock}>
                <h1 className={styles.title}>{project.title}</h1>
                <p className={styles.summary}>{project.summary}</p>
              </div>

              <div className={styles.actionLinks}>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.primaryAction}
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRight size={15} strokeWidth={2.1} aria-hidden="true" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.secondaryAction}
                  >
                    <span>View GitHub Repository</span>
                    <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                  </a>
                )}
              </div>

              <dl className={styles.metaStrip}>
                <div>
                  <dt>Role</dt>
                  <dd>{project.role}</dd>
                </div>
                <div>
                  <dt>Category</dt>
                  <dd>{project.projectType}</dd>
                </div>
                <div>
                  <dt>Context</dt>
                  <dd>{project.clientOrContext}</dd>
                </div>
                <div>
                  <dt>Year</dt>
                  <dd className={styles.monoText}>{project.year}</dd>
                </div>
              </dl>
            </header>

            <div className={styles.showcaseFrame}>
              <div className={styles.browserTop} aria-hidden="true">
                <span className={styles.browserDots}>
                  <span />
                  <span />
                  <span />
                </span>
                <span className={styles.browserUrl}>
                  {project.liveUrl || `${SITE_URL}/work/${project.slug}`}
                </span>
              </div>
              <Image
                src={project.image}
                alt={project.alt}
                width={project.imageWidth}
                height={project.imageHeight}
                priority
                sizes="(max-width: 1360px) 94vw, 1280px"
                className={styles.heroImage}
              />
            </div>

            <div className={styles.bodyGrid}>
              <aside className={styles.sidebar}>
                <div className={styles.sideBlock}>
                  <h2 className={styles.sideHeading}>Technology Stack</h2>
                  <ul className={styles.stackList}>
                    {project.tags.map((tag) => (
                      <li key={tag} className={styles.stackTag}>
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.sideBlock}>
                  <h2 className={styles.sideHeading}>System Flow</h2>
                  <p className={styles.flowBox}>
                    {project.architecture.flowSummary}
                  </p>
                </div>
              </aside>

              <div className={styles.narrativeCol}>
                <section className={styles.sectionBlock}>
                  <h2 className={styles.blockHeading}>Problem Statement</h2>
                  <p className={styles.prose}>{project.problem}</p>
                </section>

                <section className={styles.sectionBlock}>
                  <h2 className={styles.blockHeading}>Project Objectives</h2>
                  <ul className={styles.bulletList}>
                    {project.objectives.map((obj) => (
                      <li key={obj}>{obj}</li>
                    ))}
                  </ul>
                </section>

                <section className={styles.sectionBlock}>
                  <h2 className={styles.blockHeading}>
                    My Specific Contributions
                  </h2>
                  <ul className={styles.bulletList}>
                    {project.contributions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>

                <section className={styles.sectionBlock}>
                  <h2 className={styles.blockHeading}>System Architecture</h2>
                  <div className={styles.archGrid}>
                    {project.architecture.layers.map((layer) => (
                      <div key={layer.label} className={styles.archCard}>
                        <h3 className={styles.archTitle}>{layer.label}</h3>
                        <p className={styles.archDetail}>{layer.detail}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section className={styles.sectionBlock}>
                  <h2 className={styles.blockHeading}>
                    Key Technical Decisions
                  </h2>
                  <div className={styles.decisionsStack}>
                    {project.technicalDecisions.map((dec) => (
                      <div key={dec.title} className={styles.decisionItem}>
                        <h3 className={styles.decisionTitle}>{dec.title}</h3>
                        <p className={styles.prose}>{dec.detail}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section className={styles.sectionBlock}>
                  <h2 className={styles.blockHeading}>
                    Engineering Challenges
                  </h2>
                  <ul className={styles.bulletList}>
                    {project.challenges.map((ch) => (
                      <li key={ch}>{ch}</li>
                    ))}
                  </ul>
                </section>

                <section className={styles.sectionBlock}>
                  <h2 className={styles.blockHeading}>Verified Outcomes</h2>
                  <ul className={styles.bulletList}>
                    {project.outcomes.map((out) => (
                      <li key={out}>{out}</li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>

            {nextProject && nextProject.slug !== project.slug && (
              <footer className={styles.nextProjectBar}>
                <span className={styles.nextLabel}>Next Case Study</span>
                <Link
                  href={`/work/${nextProject.slug}`}
                  className={styles.nextLink}
                >
                  <span>{nextProject.title}</span>
                  <ArrowRight size={20} strokeWidth={2} aria-hidden="true" />
                </Link>
              </footer>
            )}
          </div>
        </article>
      </main>

      <FooterSection />
    </>
  );
}
