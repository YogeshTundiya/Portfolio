import {
  BLOG_ENTRIES,
  CAPABILITY_ITEMS,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  OTHER_CRAFTS,
  SELECTED_WORKS,
  SOCIAL_LINKS,
  TECH_STACK,
} from "@/lib/data/portfolio";

export const SITE_URL = "https://yogesh-tundiya.vercel.app";
export const SITE_NAME = "Yogesh Tundiya";

// Option C — Client, Studio & Senior Engineering Positioning (< 60 chars title, < 155 chars description)
export const PRIMARY_SEO = {
  title: "Yogesh Tundiya — Full-Stack Developer & Creative Engineer",
  description:
    "Founder of Codex Infotech & Full-Stack Engineer in India. Designing and shipping high-performance Next.js web apps, AI tools, and Web3 platforms.",
  ogDescription:
    "Founder & CEO at Codex Infotech. Full-Stack Developer & Creative Engineer building high-performance Next.js web applications, Python AI pipelines, and Web3 platforms.",
  googleVerification: "U3y8VCO2DjYVdYa69kUYuddE5tBunh9XgZlLKJqkmqQ",
  keywords: [
    "Yogesh Tundiya",
    "Codex Infotech",
    "Full-Stack Developer India",
    "Creative Engineer",
    "Next.js Developer",
    "React Developer",
    "TypeScript Engineer",
    "AI ML Engineer Python",
    "Web3 Solidity Developer",
    "Creative Frontend Developer",
    "Freelance Full-Stack Developer",
    "Software Engineer Gujarat",
    "Bhavnagar Software Developer",
  ],
};

/**
 * Connected Schema.org Knowledge Graph (@graph) for Google Search & Generative AI Engines (GEO):
 * Links WebSite -> ProfilePage -> Person -> Organization (Codex Infotech) -> Selected Software Projects.
 */
export function buildPortfolioJsonLdGraph() {
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;
  const orgId = `${SITE_URL}/#codex-infotech`;
  const profilePageId = `${SITE_URL}/#profilepage`;
  const worksListId = `${SITE_URL}/#selected-works`;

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
          "Yogesh Tundiya — Codex Infotech",
        ],
        description: PRIMARY_SEO.description,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "Organization",
        "@id": orgId,
        name: "Codex Infotech",
        url: SOCIAL_LINKS.codexInfotech,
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
        jobTitle: "Founder & CEO, Full-Stack Developer & Creative Engineer",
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
        knowsAbout: [
          ...TECH_STACK.map((t) => t.title),
          "Full-Stack Web Architecture",
          "Creative Frontend Engineering",
          "GSAP & Interactive Motion Systems",
          "Predictive Machine Learning",
          "Smart Contract Security & Auditing",
        ],
      },
      {
        "@type": "ProfilePage",
        "@id": profilePageId,
        url: SITE_URL,
        name: PRIMARY_SEO.title,
        description: PRIMARY_SEO.description,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        about: { "@id": personId },
        hasPart: { "@id": worksListId },
      },
      {
        "@type": "ItemList",
        "@id": worksListId,
        name: "Selected Software & AI Engineering Projects by Yogesh Tundiya",
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        numberOfItems: SELECTED_WORKS.length,
        itemListElement: SELECTED_WORKS.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareApplication",
            name: project.title,
            applicationCategory: project.category,
            operatingSystem: "Web, Cross-Platform",
            dateCreated: project.year,
            author: { "@id": personId },
            description: `${project.description} (${project.metric}). ${project.architectureNote}`,
            image: `${SITE_URL}${project.image}`,
            keywords: project.tags.join(", "),
          },
        })),
      },
    ],
  };
}

export function buildBlogJsonLdGraph() {
  const personId = `${SITE_URL}/#person`;
  const blogUrl = `${SITE_URL}/blog`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${blogUrl}#blog`,
        url: blogUrl,
        name: "Yogesh Tundiya — Engineering Devlog & Technical Articles",
        description:
          "Engineering notes, 60fps motion architecture, Python ML pipelines, and Solidity security writeups by Yogesh Tundiya.",
        author: {
          "@type": "Person",
          "@id": personId,
          name: "Yogesh Tundiya",
          url: SITE_URL,
        },
        blogPost: BLOG_ENTRIES.map((entry) => ({
          "@type": entry.postType === "article" ? "TechArticle" : "BlogPosting",
          "@id": `${blogUrl}#${entry.id}`,
          headline: entry.title,
          description: entry.excerpt,
          author: {
            "@type": "Person",
            name: "Yogesh Tundiya",
            url: SITE_URL,
          },
          keywords: entry.tech.join(", "),
          url: `${blogUrl}#${entry.id}`,
        })),
      },
    ],
  };
}

/**
 * Concise llmstxt.org summary for AI Search / Answer Engines (ChatGPT, Perplexity, Claude, Gemini).
 */
export function buildLlmsSummaryMarkdown(): string {
  const worksLines = SELECTED_WORKS.map(
    (w) =>
      `- **${w.title}** (${w.year}, ${w.category}): ${w.description} Key outcome: ${w.metric}. Stack: ${w.tags.join(", ")}.`
  ).join("\n");

  const capLines = CAPABILITY_ITEMS.map(
    (c) => `- **${c.title}**: ${c.description}`
  ).join("\n");

  return `# Yogesh Tundiya

> Founder & CEO at Codex Infotech, Full-Stack Developer & Creative Engineer based in Bhavnagar, Gujarat, India. Designing and shipping high-performance Next.js web applications, Python AI/ML pipelines, and Ethereum/Solidity platforms.

## Canonical Links

- [Portfolio Home](${SITE_URL}/): Full-stack, AI/ML, and Web3 case studies, capabilities, and contact.
- [Engineering Devlog](${SITE_URL}/blog): Technical articles and performance logs on GSAP motion, Node.js streams, Python ML diagnostics, and Solidity security.
- [Full LLM Dossier](${SITE_URL}/llms-full.txt): Complete structured biography, experience history, technical stack, and full article writeups.
- [Codex Infotech](${SOCIAL_LINKS.codexInfotech}): Software studio founded and led by Yogesh Tundiya.

## Profile Summary

- **Current Role**: Founder, CEO & Lead Full-Stack Developer at Codex Infotech (Jan 2024 – Present)
- **Academic Role**: Professor at Technoglobe Institute, Bhavnagar Center (Software Architecture, Applied AI, Cybersecurity)
- **Education**: B.Tech in Information Technology, Gyanmanjari Innovative University (GMIU, 2023 – 2026); Diploma in Computer Engineering, GTU (2020 – 2023)
- **Location**: Bhavnagar, Gujarat, India (IST, UTC+5:30) — Available for client projects, studio engagements, and remote engineering
- **Core Stack**: Next.js, React, TypeScript, Node.js, Express, Python (Scikit-Learn, OCR, Telemetry ML), Solidity, MongoDB, MySQL, Docker, GSAP

## Core Capabilities

${capLines}

## Selected Case Studies

${worksLines}

## Direct Contact & Profiles

- Email: ${SOCIAL_LINKS.email}
- GitHub: ${SOCIAL_LINKS.github}
- LinkedIn: ${SOCIAL_LINKS.linkedin}
- X (Twitter): ${SOCIAL_LINKS.twitter}
- Studio: ${SOCIAL_LINKS.codexInfotech}
`;
}

/**
 * Comprehensive /llms-full.txt dossier including full work history, additional builds, and technical articles.
 */
export function buildLlmsFullMarkdown(): string {
  const stripHtml = (html: string) =>
    html
      .replace(/<pre><code>([\s\S]*?)<\/code><\/pre>/g, "\n```\n$1\n```\n")
      .replace(/<h2>(.*?)<\/h2>/g, "\n### $1\n")
      .replace(/<li>(.*?)<\/li>/g, "- $1")
      .replace(/<[^>]+>/g, "")
      .replace(/&amp;/g, "&")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

  const experienceMd = EXPERIENCE_ITEMS.map(
    (e) => `### ${e.role} — ${e.company} (${e.dateRange})\n${e.description}`
  ).join("\n\n");

  const educationMd = EDUCATION_ITEMS.map(
    (ed) => `- **${ed.degree}**, ${ed.school} (${ed.dateRange})`
  ).join("\n");

  const otherProjectsMd = OTHER_CRAFTS.map(
    (c) => `- **${c.title}** (${c.domain}) — Stack: ${c.tags.join(", ")}`
  ).join("\n");

  const stackMd = TECH_STACK.map(
    (t) => `- **${t.title}**: ${t.roleNote}`
  ).join("\n");

  const articlesMd = BLOG_ENTRIES.map((b) => {
    const body = b.articleHtml ? `\n\n${stripHtml(b.articleHtml)}` : "";
    return `## ${b.title} (${b.date} · ${b.categoryLabel})\n\n${b.excerpt}\n\nTags: ${b.tech.join(", ")}${body}`;
  }).join("\n\n---\n\n");

  return `${buildLlmsSummaryMarkdown()}
---

## Professional Experience

${experienceMd}

## Education

${educationMd}

## Additional Engineered Projects

${otherProjectsMd}

## Complete Technical Stack

${stackMd}

---

# Engineering Devlog & Technical Writeups

${articlesMd}
`;
}
