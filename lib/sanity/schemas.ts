/**
 * Sanity CMS Schema Blueprints (Phase 6 CMS Readiness)
 *
 * These declarative schema definitions mirror the TypeScript models in `types/index.ts`
 * and `lib/schemas.ts` so Sanity Studio can be connected without refactoring UI components.
 */

export interface SanityFieldBlueprint {
  name: string;
  title: string;
  type: string;
  of?: Array<{ type: string }>;
  options?: Record<string, unknown>;
}

export interface SanityDocumentBlueprint {
  name: string;
  title: string;
  type: "document";
  fields: SanityFieldBlueprint[];
}

export const localizedStringFields: SanityFieldBlueprint[] = [
  { name: "ml", title: "Malayalam", type: "string" },
  { name: "en", title: "English", type: "string" },
];

export const SANITY_SCHEMA_BLUEPRINTS: SanityDocumentBlueprint[] = [
  {
    name: "kanda",
    title: "Kanda (കാണ്ഡം)",
    type: "document",
    fields: [
      { name: "number", title: "Kanda Number", type: "number" },
      { name: "slug", title: "Slug", type: "slug", options: { source: "title.en" } },
      { name: "title", title: "Title (ML / EN)", type: "localizedText" },
      { name: "shortDescription", title: "Short Description", type: "localizedText" },
      { name: "overview", title: "Overview", type: "localizedText" },
      { name: "traditionNote", title: "Tradition Variations Note", type: "localizedText" },
      { name: "image", title: "Cover Image", type: "image" },
      { name: "status", title: "Publish State", type: "string" },
    ],
  },
  {
    name: "personality",
    title: "Epic Personality (ഇതിഹാസ വ്യക്തിത്വം)",
    type: "document",
    fields: [
      { name: "slug", title: "Slug", type: "slug", options: { source: "name.en" } },
      { name: "name", title: "Name (ML / EN)", type: "localizedText" },
      { name: "epithet", title: "Epithet", type: "localizedText" },
      { name: "role", title: "Role", type: "localizedText" },
      { name: "group", title: "Group", type: "string" },
      { name: "featured", title: "Featured on Homepage", type: "boolean" },
      { name: "shortIntro", title: "Short Introduction", type: "localizedText" },
      { name: "biography", title: "Biography", type: "localizedText" },
      { name: "image", title: "Portrait", type: "image" },
      { name: "status", title: "Publish State", type: "string" },
    ],
  },
  {
    name: "story",
    title: "Lesser-Known Story (അറിയപ്പെടാത്ത കഥ)",
    type: "document",
    fields: [
      { name: "slug", title: "Slug", type: "slug", options: { source: "title.en" } },
      { name: "title", title: "Title", type: "localizedText" },
      { name: "traditionSource", title: "Tradition / Textual Source", type: "localizedText" },
      { name: "readingTimeMinutes", title: "Reading Time (minutes)", type: "number" },
      { name: "image", title: "Illustration", type: "image" },
      { name: "status", title: "Publish State", type: "string" },
    ],
  },
  {
    name: "article",
    title: "Article (ലേഖനം)",
    type: "document",
    fields: [
      { name: "slug", title: "Slug", type: "slug", options: { source: "title.en" } },
      { name: "category", title: "Category", type: "reference", of: [{ type: "articleCategory" }] },
      { name: "title", title: "Title", type: "localizedText" },
      { name: "excerpt", title: "Excerpt", type: "localizedText" },
      { name: "publishedAt", title: "Publication Date", type: "datetime" },
      { name: "image", title: "Cover Image", type: "image" },
      { name: "status", title: "Publish State", type: "string" },
    ],
  },
  {
    name: "episode",
    title: "Video Episode (എപ്പിസോഡ്)",
    type: "document",
    fields: [
      { name: "episodeNumber", title: "Episode Number", type: "number" },
      { name: "slug", title: "Slug", type: "slug", options: { source: "title.en" } },
      { name: "title", title: "Title", type: "localizedText" },
      { name: "videoUrl", title: "Configurable Video URL", type: "url" },
      { name: "publishedAt", title: "Publication Date", type: "datetime" },
      { name: "thumbnail", title: "16:9 Thumbnail", type: "image" },
      { name: "status", title: "Publish State", type: "string" },
    ],
  },
];
