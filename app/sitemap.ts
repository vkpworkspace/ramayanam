import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/navigation";
import {
  getAllArticles,
  getAllEpisodes,
  getAllKandas,
  getAllPersonalities,
  getAllStories,
} from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.baseUrl;
  const locales = ["ml", "en"] as const;
  const staticPaths = [
    "",
    "/kandas",
    "/personalities",
    "/stories",
    "/lessons",
    "/episodes",
    "/articles",
    "/about",
    "/privacy-policy",
    "/terms",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${baseUrl}/${locale}${path}`,
        changeFrequency: "weekly",
        priority: path === "" ? 1 : 0.8,
      });
    }

    for (const kanda of getAllKandas()) {
      entries.push({
        url: `${baseUrl}/${locale}/kandas/${kanda.slug}`,
        changeFrequency: "monthly",
        priority: 0.85,
      });
    }

    for (const person of getAllPersonalities()) {
      entries.push({
        url: `${baseUrl}/${locale}/personalities/${person.slug}`,
        changeFrequency: "monthly",
        priority: 0.75,
      });
    }

    for (const story of getAllStories()) {
      entries.push({
        url: `${baseUrl}/${locale}/stories/${story.slug}`,
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }

    for (const episode of getAllEpisodes()) {
      entries.push({
        url: `${baseUrl}/${locale}/episodes/${episode.slug}`,
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }

    for (const article of getAllArticles()) {
      entries.push({
        url: `${baseUrl}/${locale}/articles/${article.slug}`,
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
  }

  return entries;
}
