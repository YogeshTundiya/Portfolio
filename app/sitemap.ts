import type { MetadataRoute } from "next";
import { FEATURED_PROJECTS, WRITING_POSTS } from "@/lib/data/portfolio";
import { SITE_URL } from "@/lib/seo";

const PORTFOLIO_LAST_UPDATED = new Date("2026-12-07T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const workEntries: MetadataRoute.Sitemap = FEATURED_PROJECTS.map((proj) => ({
    url: `${SITE_URL}/work/${proj.slug}`,
    lastModified: PORTFOLIO_LAST_UPDATED,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const writingEntries: MetadataRoute.Sitemap = WRITING_POSTS.map((post) => ({
    url: `${SITE_URL}/writing/${post.slug}`,
    lastModified: new Date(`${post.publishedIso}T00:00:00.000Z`),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: PORTFOLIO_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/writing`,
      lastModified: PORTFOLIO_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...workEntries,
    ...writingEntries,
  ];
}
