export type Locale = "ml" | "en";

export interface LocalizedText {
  ml: string;
  en: string;
}

export interface LocalizedStringArray {
  ml: string[];
  en: string[];
}

export type PublishStatus = "published" | "draft";

export interface ImageAsset {
  src: string;
  alt: LocalizedText;
  width: number;
  height: number;
}

export interface SeoMetadata {
  title?: LocalizedText;
  description?: LocalizedText;
}

export interface Kanda {
  id: string;
  number: number;
  slug: string;
  title: LocalizedText;
  shortDescription: LocalizedText;
  overview: LocalizedText;
  keyEvents: LocalizedStringArray;
  traditionNote: LocalizedText;
  themes: LocalizedStringArray;
  image: ImageAsset;
  status: PublishStatus;
  seo?: SeoMetadata;
}

export type PersonalityGroup = "core" | "ayodhya" | "vanara-lanka" | "devotees-sages";

export interface Personality {
  id: string;
  slug: string;
  name: LocalizedText;
  epithet: LocalizedText;
  role: LocalizedText;
  group: PersonalityGroup;
  featured: boolean;
  shortIntro: LocalizedText;
  biography: LocalizedText;
  qualities: LocalizedStringArray;
  associatedKandas: string[];
  traditionNote: LocalizedText;
  image: ImageAsset;
  status: PublishStatus;
}

export interface Story {
  id: string;
  slug: string;
  title: LocalizedText;
  shortDescription: LocalizedText;
  traditionSource: LocalizedText;
  kandaReference: LocalizedText;
  readingTimeMinutes: number;
  featured: boolean;
  sections: {
    heading: LocalizedText;
    body: LocalizedText;
  }[];
  moralInsight: LocalizedText;
  relatedPersonalities: string[];
  image: ImageAsset;
  status: PublishStatus;
}

export interface Lesson {
  id: string;
  slug: string;
  number: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  reflection: LocalizedText;
  connectedStoryTitle: LocalizedText;
  connectedStoryHref: string;
  connectedPersonality: LocalizedText;
  iconName: string;
  status: PublishStatus;
}

export interface Episode {
  id: string;
  slug: string;
  episodeNumber: number;
  title: LocalizedText;
  shortDescription: LocalizedText;
  synopsis: LocalizedText;
  publishedAt: string;
  duration: string;
  kandaSlug?: string;
  videoPlaceholderUrl: string | null;
  videoAvailable: boolean;
  thumbnail: ImageAsset;
  keyHighlights: LocalizedStringArray;
  status: PublishStatus;
}

export type ArticleCategorySlug =
  | "ramayana-study"
  | "epic-personalities"
  | "spiritual-reflections"
  | "history-heritage"
  | "ramayana-versions";

export interface ArticleCategory {
  slug: ArticleCategorySlug;
  label: LocalizedText;
}

export interface ArticleSection {
  id: string;
  heading: LocalizedText;
  paragraphs: LocalizedStringArray;
}

export interface Article {
  id: string;
  slug: string;
  category: ArticleCategorySlug;
  title: LocalizedText;
  excerpt: LocalizedText;
  author: LocalizedText;
  publishedAt: string;
  readingTimeMinutes: number;
  featured: boolean;
  image: ImageAsset;
  sections: ArticleSection[];
  references: LocalizedStringArray;
  editorialNote?: LocalizedText;
  status: PublishStatus;
}

export type SearchItemType =
  | "kanda"
  | "personality"
  | "story"
  | "article"
  | "episode";

export interface SearchResultItem {
  id: string;
  type: SearchItemType;
  slug: string;
  href: string;
  title: LocalizedText;
  description: LocalizedText;
  badge: LocalizedText;
  keywords: string[];
}
