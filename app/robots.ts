import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

const bots = ["*", "GPTBot", "ClaudeBot", "PerplexityBot", "Google-Extended", "Applebot-Extended"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: bots.map((userAgent) => ({ userAgent, allow: "/" })),
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
