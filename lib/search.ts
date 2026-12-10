import {
  getAllArticles,
  getAllEpisodes,
  getAllKandas,
  getAllPersonalities,
  getAllStories,
} from "@/lib/content";
import type { SearchResultItem } from "@/types";

export function buildSearchIndex(): SearchResultItem[] {
  const kandaItems: SearchResultItem[] = getAllKandas().map((k) => ({
    id: k.id,
    type: "kanda",
    slug: k.slug,
    href: `/kandas/${k.slug}`,
    title: k.title,
    description: k.shortDescription,
    badge: { ml: `കാണ്ഡം ${k.number}`, en: `Kanda ${k.number}` },
    keywords: [
      k.title.ml,
      k.title.en,
      k.shortDescription.ml,
      k.shortDescription.en,
      ...k.themes.ml,
      ...k.themes.en,
    ],
  }));

  const personalityItems: SearchResultItem[] = getAllPersonalities().map((p) => ({
    id: p.id,
    type: "personality",
    slug: p.slug,
    href: `/personalities/${p.slug}`,
    title: p.name,
    description: p.shortIntro,
    badge: { ml: "ഇതിഹാസ വ്യക്തിത്വം", en: "Personality" },
    keywords: [
      p.name.ml,
      p.name.en,
      p.epithet.ml,
      p.epithet.en,
      p.role.ml,
      p.role.en,
      p.shortIntro.ml,
      p.shortIntro.en,
    ],
  }));

  const storyItems: SearchResultItem[] = getAllStories().map((s) => ({
    id: s.id,
    type: "story",
    slug: s.slug,
    href: `/stories/${s.slug}`,
    title: s.title,
    description: s.shortDescription,
    badge: { ml: "അറിയപ്പെടാത്ത കഥ", en: "Story" },
    keywords: [
      s.title.ml,
      s.title.en,
      s.shortDescription.ml,
      s.shortDescription.en,
      s.traditionSource.ml,
      s.traditionSource.en,
    ],
  }));

  const articleItems: SearchResultItem[] = getAllArticles().map((a) => ({
    id: a.id,
    type: "article",
    slug: a.slug,
    href: `/articles/${a.slug}`,
    title: a.title,
    description: a.excerpt,
    badge: { ml: "ലേഖനം", en: "Article" },
    keywords: [
      a.title.ml,
      a.title.en,
      a.excerpt.ml,
      a.excerpt.en,
      a.category,
    ],
  }));

  const episodeItems: SearchResultItem[] = getAllEpisodes().map((e) => ({
    id: e.id,
    type: "episode",
    slug: e.slug,
    href: `/episodes/${e.slug}`,
    title: e.title,
    description: e.shortDescription,
    badge: { ml: `എപ്പിസോഡ് ${e.episodeNumber}`, en: `Episode ${e.episodeNumber}` },
    keywords: [
      e.title.ml,
      e.title.en,
      e.shortDescription.ml,
      e.shortDescription.en,
    ],
  }));

  return [
    ...kandaItems,
    ...personalityItems,
    ...storyItems,
    ...articleItems,
    ...episodeItems,
  ];
}

export function searchContent(query: string): SearchResultItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return [];
  }

  const tokens = normalized.split(/\s+/).filter(Boolean);
  const index = buildSearchIndex();

  return index.filter((item) => {
    const haystack = [
      item.title.ml,
      item.title.en,
      item.description.ml,
      item.description.en,
      item.badge.ml,
      item.badge.en,
      ...item.keywords,
    ]
      .join(" ")
      .toLowerCase();

    return tokens.every((token) => haystack.includes(token));
  });
}
