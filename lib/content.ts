import { ARTICLES, ARTICLE_CATEGORIES } from "@/data/articles";
import { EPISODES } from "@/data/episodes";
import { KANDAS } from "@/data/kandas";
import { LESSONS } from "@/data/lessons";
import { PERSONALITIES } from "@/data/personalities";
import { STORIES } from "@/data/stories";
import { en } from "@/data/translations/en";
import { ml, type Translations } from "@/data/translations/ml";
import type {
  Article,
  ArticleCategory,
  ArticleCategorySlug,
  Episode,
  Kanda,
  Lesson,
  Locale,
  Personality,
  Story,
} from "@/types";

/**
 * Unified Content Access Layer
 *
 * All UI routes read through these functions rather than importing raw data directly.
 * When Sanity CMS is connected, replace these implementations with GROQ client queries
 * while preserving the exact return types and draft/published filtering.
 */

export function getTranslations(locale: Locale): Translations {
  return (locale === "en" ? en : ml) as unknown as Translations;
}

export function getAllKandas(): Kanda[] {
  return KANDAS.filter((item) => item.status === "published").sort(
    (a, b) => a.number - b.number,
  );
}

export function getKandaBySlug(slug: string): Kanda | undefined {
  return getAllKandas().find((item) => item.slug === slug);
}

export function getAllPersonalities(): Personality[] {
  return PERSONALITIES.filter((item) => item.status === "published");
}

export function getFeaturedPersonalities(): Personality[] {
  return getAllPersonalities().filter((item) => item.featured);
}

export function getPersonalityBySlug(slug: string): Personality | undefined {
  return getAllPersonalities().find((item) => item.slug === slug);
}

export function getAllStories(): Story[] {
  return STORIES.filter((item) => item.status === "published");
}

export function getFeaturedStories(limit = 6): Story[] {
  return getAllStories()
    .filter((item) => item.featured)
    .slice(0, limit);
}

export function getStoryBySlug(slug: string): Story | undefined {
  return getAllStories().find((item) => item.slug === slug);
}

export function getAllLessons(): Lesson[] {
  return LESSONS.filter((item) => item.status === "published").sort(
    (a, b) => a.number - b.number,
  );
}

export function getAllEpisodes(): Episode[] {
  return EPISODES.filter((item) => item.status === "published").sort(
    (a, b) => b.episodeNumber - a.episodeNumber,
  );
}

export function getLatestEpisodes(limit = 4): Episode[] {
  return getAllEpisodes().slice(0, limit);
}

export function getEpisodeBySlug(slug: string): Episode | undefined {
  return getAllEpisodes().find((item) => item.slug === slug);
}

export function getArticleCategories(): ArticleCategory[] {
  return ARTICLE_CATEGORIES;
}

export function getAllArticles(): Article[] {
  return ARTICLES.filter((item) => item.status === "published");
}

export function getFeaturedArticles(limit = 3): Article[] {
  return getAllArticles()
    .filter((item) => item.featured)
    .slice(0, limit);
}

export function getArticlesByCategory(category: ArticleCategorySlug): Article[] {
  return getAllArticles().filter((item) => item.category === category);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return getAllArticles().find((item) => item.slug === slug);
}

export function getRelatedArticles(currentSlug: string, limit = 3): Article[] {
  const current = getArticleBySlug(currentSlug);
  const others = getAllArticles().filter((a) => a.slug !== currentSlug);
  if (!current) return others.slice(0, limit);
  const sameCategory = others.filter((a) => a.category === current.category);
  const rest = others.filter((a) => a.category !== current.category);
  return [...sameCategory, ...rest].slice(0, limit);
}
