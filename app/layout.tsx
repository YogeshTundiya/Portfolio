import type { Metadata } from "next";
import { inter, leagueGothic, manrope, syneLogo } from "@/lib/fonts";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { InteractiveFieldCanvas } from "@/components/canvas/InteractiveFieldCanvas";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { PRIMARY_SEO, SITE_NAME, SITE_URL } from "@/lib/seo";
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
  publisher: "CodeX Infotech",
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
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: PRIMARY_SEO.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@YTundiya",
    creator: "@YTundiya",
    title: PRIMARY_SEO.title,
    description: PRIMARY_SEO.ogDescription,
    images: ["/twitter-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${leagueGothic.variable} ${manrope.variable} ${syneLogo.variable}`}
    >
      <body>
        <InteractiveFieldCanvas />
        <SmoothScroll>
          <CustomCursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
