import type { MetadataRoute } from "next";
import { serviceSlugs } from "@/app/lib/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const configuredSiteUrl = process.env.SITE_URL;
  if (!configuredSiteUrl) return [];

  const siteUrl = new URL(configuredSiteUrl).origin;
  const paths = ["", ...serviceSlugs.map((slug) => `/${slug}`)];

  return ["ar", "en"].flatMap((lang) =>
    paths.map((path) => {
      const localizedPath = `/${lang}${path}`;
      const alternatePath = `/${lang === "ar" ? "en" : "ar"}${path}`;

      return {
        url: `${siteUrl}${localizedPath}`,
        changeFrequency: "monthly" as const,
        priority: path ? 0.7 : 1,
        alternates: {
          languages: {
            ar: `${siteUrl}${lang === "ar" ? localizedPath : alternatePath}`,
            en: `${siteUrl}${lang === "en" ? localizedPath : alternatePath}`,
          },
        },
      };
    }),
  );
}
