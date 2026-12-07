import type { Metadata } from "next";
import { HeaderAndNav } from "@/components/layout/HeaderAndNav";
import { FooterSection } from "@/components/sections/FooterSection";
import { WritingIndexClient } from "@/components/sections/WritingIndexClient";
import { SITE_NAME, SITE_URL, buildWritingJsonLdGraph } from "@/lib/seo";

const WRITING_TITLE = "Engineering Notes & Technical Articles";
const WRITING_DESC =
  "Technical articles and engineering postmortems by Yogesh Tundiya on Node.js stream performance, Python ML telemetry preprocessing, Solidity security, and Next.js motion.";

export const metadata: Metadata = {
  title: WRITING_TITLE,
  description: WRITING_DESC,
  alternates: {
    canonical: `${SITE_URL}/writing`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/writing`,
    siteName: SITE_NAME,
    title: `${WRITING_TITLE} | ${SITE_NAME}`,
    description: WRITING_DESC,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${WRITING_TITLE} | ${SITE_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@YTundiya",
    creator: "@YTundiya",
    title: `${WRITING_TITLE} | ${SITE_NAME}`,
    description: WRITING_DESC,
    images: ["/twitter-image"],
  },
};

const writingJsonLd = buildWritingJsonLdGraph();

export default function WritingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(writingJsonLd) }}
      />
      <HeaderAndNav />
      <main className="main-content" id="main-content">
        <WritingIndexClient />
      </main>
      <FooterSection />
    </>
  );
}
