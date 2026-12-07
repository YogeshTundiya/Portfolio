import { buildLlmsSummaryMarkdown } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  return new Response(buildLlmsSummaryMarkdown(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Robots-Tag": "noindex, follow",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
