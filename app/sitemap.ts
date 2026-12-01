import type { MetadataRoute } from "next";
import { allPaths } from "@/lib/seo";
import { locPath, siteUrl } from "@/lib/site";
import type { Locale } from "@/content/types";

export default function sitemap(): MetadataRoute.Sitemap {
  const locales: Locale[] = ["sk", "en"];
  return allPaths().flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteUrl}${locPath(locale, path)}`,
      changeFrequency: "weekly" as const,
      priority: path === "/" ? 1 : 0.6,
    })),
  );
}
