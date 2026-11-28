import type { Metadata } from "next";
import { HeaderAndNav } from "@/components/layout/HeaderAndNav";
import { Preloader } from "@/components/ui/Preloader";
import { BlogClient } from "@/components/sections/BlogClient";
import { PortfolioInteractions } from "@/components/animations/PortfolioInteractions";
import { SITE_NAME, SITE_URL, buildBlogJsonLdGraph } from "@/lib/seo";

const BLOG_TITLE = "Devlog & Engineering Notes";
const BLOG_DESC =
  "Technical writeups and engineering logs by Yogesh Tundiya on 60fps GSAP motion, Node.js streams, Python ML pipelines, and Solidity smart contract security.";

export const metadata: Metadata = {
  title: BLOG_TITLE,
  description: BLOG_DESC,
  keywords: [
    "Yogesh Tundiya Devlog",
    "Frontend Motion GSAP",
    "Node.js Performance",
    "Python Machine Learning Telemetry",
    "Solidity Smart Contract Security",
    "Codex Infotech Engineering",
  ],
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/blog`,
    siteName: SITE_NAME,
    title: `${BLOG_TITLE} | ${SITE_NAME}`,
    description: BLOG_DESC,
  },
  twitter: {
    card: "summary_large_image",
    site: "@YTundiya",
    creator: "@YTundiya",
    title: `${BLOG_TITLE} | ${SITE_NAME}`,
    description: BLOG_DESC,
  },
};

const blogJsonLd = buildBlogJsonLdGraph();

export default function BlogPage() {
  return (
    <div className="blog-page-body">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />
      <Preloader word="DEVLOG" />
      <HeaderAndNav variant="blog" />
      <main className="main-content" id="main-content">
        <BlogClient />
      </main>
      <PortfolioInteractions />
    </div>
  );
}
