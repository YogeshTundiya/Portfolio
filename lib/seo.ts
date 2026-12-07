import {
  ARCHIVE_PROJECTS,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  EXPERTISE_DOMAINS,
  FEATURED_PROJECTS,
  PROTOTYPE_NOTES,
  SOCIAL_LINKS,
  WRITING_POSTS,
} from "@/lib/data/portfolio";

export const SITE_URL = "https://yogesh-tundiya.vercel.app";
export const SITE_NAME = "Yogesh Tundiya";

export const PRIMARY_SEO = {
  title: "Yogesh Tundiya — Full-Stack Software Engineer",
  description:
    "Full-Stack Software Engineer in Gujarat, India & Founder of CodeX Infotech. Building fast Next.js, TypeScript, Node.js, and Python web applications.",
  ogDescription:
    "Full-Stack Software Engineer & Founder at CodeX Infotech. Shipping Next.js, TypeScript, Node.js, and applied Python web systems.",
  googleVerification: "U3y8VCO2DjYVdYa69kUYuddE5tBunh9XgZlLKJqkmqQ",
  keywords: [
    "Yogesh Tundiya",
    "Full-Stack Software Engineer",
    "Next.js Developer India",
    "TypeScript Engineer",
    "React Developer",
    "Node.js Backend Developer",
    "Python Machine Learning Developer",
    "CodeX Infotech",
    "Software Engineer Gujarat",
    "Bhavnagar Software Developer",
  ],
};

export function buildPortfolioJsonLdGraph() {
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;
  const orgId = `${SITE_URL}/#codex-infotech`;
  const profilePageId = `${SITE_URL}/#profilepage`;
  const worksListId = `${SITE_URL}/#selected-works`;

  const allSkills = EXPERTISE_DOMAINS.flatMap((d) => d.skills);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: SITE_NAME,
        alternateName: [
          "Yogesh Tundiya Portfolio",
          "Yogesh Tundiya — CodeX Infotech",
        ],
        description: PRIMARY_SEO.description,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "Organization",
        "@id": orgId,
        name: "CodeX Infotech",
        url: SOCIAL_LINKS.codexInfotech,
        foundingDate: "2026-01",
        founder: { "@id": personId },
        location: {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Bhavnagar",
            addressRegion: "Gujarat",
            addressCountry: "IN",
          },
        },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: "Yogesh Tundiya",
        url: SITE_URL,
        image: `${SITE_URL}/assets/My.png`,
        email: `mailto:${SOCIAL_LINKS.email}`,
        jobTitle: "Full-Stack Software Engineer & Founder at CodeX Infotech",
        description: PRIMARY_SEO.ogDescription,
        worksFor: { "@id": orgId },
        affiliation: {
          "@type": "EducationalOrganization",
          name: "Technoglobe Institute",
        },
        alumniOf: EDUCATION_ITEMS.map((edu) => ({
          "@type": "EducationalOrganization",
          name: edu.school,
        })),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bhavnagar",
          addressRegion: "Gujarat",
          addressCountry: "IN",
        },
        knowsLanguage: ["en", "hi", "gu"],
        sameAs: [
          SOCIAL_LINKS.github,
          SOCIAL_LINKS.linkedin,
          SOCIAL_LINKS.twitter,
          SOCIAL_LINKS.codexInfotech,
        ],
        knowsAbout: allSkills,
      },
      {
        "@type": "ProfilePage",
        "@id": profilePageId,
        url: SITE_URL,
        name: PRIMARY_SEO.title,
        description: PRIMARY_SEO.description,
        dateModified: "2026-12-07",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        about: { "@id": personId },
        hasPart: { "@id": worksListId },
      },
      {
        "@type": "ItemList",
        "@id": worksListId,
        name: "Selected Software & Web Engineering Case Studies by Yogesh Tundiya",
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        numberOfItems: FEATURED_PROJECTS.length,
        itemListElement: FEATURED_PROJECTS.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.title,
            url: `${SITE_URL}/work/${project.slug}`,
            dateCreated: project.year,
            author: { "@id": personId },
            description: project.summary,
            image: `${SITE_URL}${project.image}`,
            keywords: project.tags.join(", "),
          },
        })),
      },
    ],
  };
}

export function buildWritingJsonLdGraph() {
  const personId = `${SITE_URL}/#person`;
  const writingUrl = `${SITE_URL}/writing`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${writingUrl}#blog`,
        url: writingUrl,
        name: "Yogesh Tundiya — Engineering Notes & Technical Articles",
        description:
          "Engineering postmortems and technical writeups on Node.js stream performance, Python ML pipelines, Solidity security, and Next.js frontend engineering.",
        author: {
          "@type": "Person",
          "@id": personId,
          name: "Yogesh Tundiya",
          url: SITE_URL,
        },
        blogPost: WRITING_POSTS.map((post) => ({
          "@type": "TechArticle",
          "@id": `${writingUrl}/${post.slug}`,
          headline: post.title,
          description: post.excerpt,
          datePublished: post.publishedIso,
          author: {
            "@type": "Person",
            name: "Yogesh Tundiya",
            url: SITE_URL,
          },
          keywords: post.tech.join(", "),
          url: `${writingUrl}/${post.slug}`,
        })),
      },
    ],
  };
}

export function buildLlmsSummaryMarkdown(): string {
  const worksLines = FEATURED_PROJECTS.map(
    (w) =>
      `- **[${w.title}](${SITE_URL}/work/${w.slug})** (${w.year}, ${w.projectType}): ${w.summary}${w.liveUrl ? ` Live: ${w.liveUrl}.` : ""}${w.githubUrl ? ` Repo: ${w.githubUrl}.` : ""} Stack: ${w.tags.join(", ")}.`
  ).join("\n");

  const expertiseLines = EXPERTISE_DOMAINS.map(
    (d) => `- **${d.title}**: ${d.summary} (${d.skills.join(", ")})`
  ).join("\n");

  return `# Yogesh Tundiya

> Full-Stack Software Engineer & Founder at CodeX Infotech based in Bhavnagar, Gujarat, India. Building production Next.js, TypeScript, Node.js, and applied Python web systems.

## Canonical Links

- [Portfolio Home](${SITE_URL}/): Featured engineering case studies, open-source archive, expertise, experience, and contact.
- [Engineering Notes](${SITE_URL}/writing): Technical articles on Node.js streams, Python ML telemetry preprocessing, Solidity security, and Next.js motion.
- [Full LLM Context](${SITE_URL}/llms-full.txt): Complete project details, open-source repositories, experience timeline, and full article text.
- [CodeX Infotech](${SOCIAL_LINKS.codexInfotech}): Independent web engineering studio founded by Yogesh Tundiya.

## Profile Summary

- **Current Role**: Founder & Lead Full-Stack Engineer at CodeX Infotech (Jan 2026 – Present)
- **Teaching Role**: Technical Instructor — Software & Applied AI at Technoglobe Institute (Jul 2026 – Present)
- **Education**: B.Tech in Information Technology, GMIU (Jul 2023 – Jun 2026); Diploma in Computer Engineering, GTU (Jul 2020 – Jun 2023)
- **Location**: Bhavnagar, Gujarat, India (IST, UTC+5:30) — Open to full-time engineering roles, remote positions, and client projects

## Technical Expertise

${expertiseLines}

## Featured Case Studies

${worksLines}

## Direct Contact & Profiles

- Email: ${SOCIAL_LINKS.email}
- GitHub: ${SOCIAL_LINKS.github}
- LinkedIn: ${SOCIAL_LINKS.linkedin}
- X (Twitter): ${SOCIAL_LINKS.twitter}
`;
}

export function buildLlmsFullMarkdown(): string {
  const experienceMd = EXPERIENCE_ITEMS.map(
    (e) =>
      `### ${e.role} — ${e.company} (${e.dateRange} · ${e.badge})\n${e.description}`
  ).join("\n\n");

  const educationMd = EDUCATION_ITEMS.map(
    (ed) => `- **${ed.degree}**, ${ed.school} (${ed.dateRange}) — ${ed.note}`
  ).join("\n");

  const archiveMd = ARCHIVE_PROJECTS.map(
    (a) =>
      `- **${a.title}** (${a.year} · ${a.kindLabel}): ${a.summary}${a.liveUrl ? ` Live: ${a.liveUrl}.` : ""}${a.githubUrl ? ` GitHub: ${a.githubUrl}.` : ""} Stack: ${a.tags.join(", ")}`
  ).join("\n");

  const protoMd = PROTOTYPE_NOTES.map(
    (p) =>
      `- **${p.title}** (${p.year} · ${p.domain}): ${p.summary} Stack: ${p.stack.join(", ")}`
  ).join("\n");

  const articlesMd = WRITING_POSTS.map((post) => {
    const body = post.sections
      .map((s) => {
        const paras = s.paragraphs.join("\n\n");
        const code = s.code
          ? `\n\n\`\`\`${s.code.language}\n${s.code.snippet}\n\`\`\``
          : "";
        const bullets = s.bullets
          ? `\n\n${s.bullets.map((b) => `- ${b}`).join("\n")}`
          : "";
        return `### ${s.heading}\n\n${paras}${code}${bullets}`;
      })
      .join("\n\n");

    return `## ${post.title} (${post.publishedDate} · ${post.categoryLabel})\nURL: ${SITE_URL}/writing/${post.slug}\n\n${post.excerpt}\n\n${body}`;
  }).join("\n\n---\n\n");

  return `${buildLlmsSummaryMarkdown()}
---

## Archive & Open-Source Repositories

${archiveMd}

## Local R&D Prototypes

${protoMd}

## Professional Experience

${experienceMd}

## Education

${educationMd}

---

# Engineering Notes & Technical Articles

${articlesMd}
`;
}
