import type { Metadata } from "next";
import { inter, leagueGothic, manrope, syne } from "@/lib/fonts";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ServicesHoverPreview } from "@/components/ui/ServicesHoverPreview";
import {
  PRIMARY_SEO,
  SITE_NAME,
  SITE_URL,
  buildPortfolioJsonLdGraph,
} from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: PRIMARY_SEO.title,
    template: `%s | ${SITE_NAME}`,
  },
  description: PRIMARY_SEO.description,
  applicationName: SITE_NAME,
  keywords: PRIMARY_SEO.keywords,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: "Codex Infotech",
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: PRIMARY_SEO.googleVerification,
  },
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    title: PRIMARY_SEO.title,
    description: PRIMARY_SEO.ogDescription,
  },
  twitter: {
    card: "summary_large_image",
    site: "@YTundiya",
    creator: "@YTundiya",
    title: PRIMARY_SEO.title,
    description: PRIMARY_SEO.ogDescription,
  },
};

const portfolioJsonLd = buildPortfolioJsonLdGraph();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${syne.variable} ${leagueGothic.variable} ${manrope.variable}`}
    >
      <head>
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLM Summary Context"
        />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms-full.txt"
          title="LLM Full Technical Context"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(portfolioJsonLd),
          }}
        />
      </head>
      <body>
        <SmoothScroll>
          <CustomCursor />
          <ServicesHoverPreview />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
