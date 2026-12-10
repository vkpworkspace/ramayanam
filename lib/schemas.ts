import { z } from "zod";

export const LocalizedTextSchema = z.object({
  ml: z.string().min(1),
  en: z.string().min(1),
});

export const LocalizedStringArraySchema = z.object({
  ml: z.array(z.string().min(1)),
  en: z.array(z.string().min(1)),
});

export const ImageAssetSchema = z.object({
  src: z.string().min(1),
  alt: LocalizedTextSchema,
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

export const PublishStatusSchema = z.enum(["published", "draft"]);

export const KandaSchema = z.object({
  id: z.string().min(1),
  number: z.number().int().min(1).max(7),
  slug: z.string().min(1),
  title: LocalizedTextSchema,
  shortDescription: LocalizedTextSchema,
  overview: LocalizedTextSchema,
  keyEvents: LocalizedStringArraySchema,
  traditionNote: LocalizedTextSchema,
  themes: LocalizedStringArraySchema,
  image: ImageAssetSchema,
  status: PublishStatusSchema,
});

export const PersonalitySchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  name: LocalizedTextSchema,
  epithet: LocalizedTextSchema,
  role: LocalizedTextSchema,
  group: z.enum(["core", "ayodhya", "vanara-lanka", "devotees-sages"]),
  featured: z.boolean(),
  shortIntro: LocalizedTextSchema,
  biography: LocalizedTextSchema,
  qualities: LocalizedStringArraySchema,
  associatedKandas: z.array(z.string()),
  traditionNote: LocalizedTextSchema,
  image: ImageAssetSchema,
  status: PublishStatusSchema,
});

export const StorySchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  title: LocalizedTextSchema,
  shortDescription: LocalizedTextSchema,
  traditionSource: LocalizedTextSchema,
  kandaReference: LocalizedTextSchema,
  readingTimeMinutes: z.number().int().positive(),
  featured: z.boolean(),
  sections: z.array(
    z.object({
      heading: LocalizedTextSchema,
      body: LocalizedTextSchema,
    }),
  ),
  moralInsight: LocalizedTextSchema,
  relatedPersonalities: z.array(z.string()),
  image: ImageAssetSchema,
  status: PublishStatusSchema,
});

export const LessonSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  number: z.number().int().positive(),
  title: LocalizedTextSchema,
  subtitle: LocalizedTextSchema,
  summary: LocalizedTextSchema,
  reflection: LocalizedTextSchema,
  connectedStoryTitle: LocalizedTextSchema,
  connectedStoryHref: z.string().min(1),
  connectedPersonality: LocalizedTextSchema,
  iconName: z.string().min(1),
  status: PublishStatusSchema,
});

export const EpisodeSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  episodeNumber: z.number().int().positive(),
  title: LocalizedTextSchema,
  shortDescription: LocalizedTextSchema,
  synopsis: LocalizedTextSchema,
  publishedAt: z.string().min(1),
  duration: z.string().min(1),
  kandaSlug: z.string().optional(),
  videoPlaceholderUrl: z.string().url().nullable(),
  videoAvailable: z.boolean(),
  thumbnail: ImageAssetSchema,
  keyHighlights: LocalizedStringArraySchema,
  status: PublishStatusSchema,
});

export const ArticleSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  category: z.enum([
    "ramayana-study",
    "epic-personalities",
    "spiritual-reflections",
    "history-heritage",
    "ramayana-versions",
  ]),
  title: LocalizedTextSchema,
  excerpt: LocalizedTextSchema,
  author: LocalizedTextSchema,
  publishedAt: z.string().min(1),
  readingTimeMinutes: z.number().int().positive(),
  featured: z.boolean(),
  image: ImageAssetSchema,
  sections: z.array(
    z.object({
      id: z.string().min(1),
      heading: LocalizedTextSchema,
      paragraphs: LocalizedStringArraySchema,
    }),
  ),
  references: LocalizedStringArraySchema,
  editorialNote: LocalizedTextSchema.optional(),
  status: PublishStatusSchema,
});
