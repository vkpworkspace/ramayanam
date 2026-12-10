import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  getAllArticles,
  getAllEpisodes,
  getAllKandas,
  getAllLessons,
  getAllPersonalities,
  getAllStories,
  getFeaturedPersonalities,
} from "@/lib/content";
import { SANITY_SCHEMA_BLUEPRINTS } from "@/lib/sanity/schemas";
import {
  ArticleSchema,
  EpisodeSchema,
  KandaSchema,
  LessonSchema,
  PersonalitySchema,
  StorySchema,
} from "@/lib/schemas";
import { searchContent } from "@/lib/search";

describe("Content integrity & Zod schema validation", () => {
  it("validates all 7 Kandas and verifies image assets exist on disk", () => {
    const kandas = getAllKandas();
    expect(kandas).toHaveLength(7);
    for (const kanda of kandas) {
      expect(() => KandaSchema.parse(kanda)).not.toThrow();
      const diskPath = path.join(process.cwd(), "public", kanda.image.src);
      expect(fs.existsSync(diskPath)).toBe(true);
    }
  });

  it("validates all 19 Personalities (4 featured) and verifies portraits exist on disk", () => {
    const people = getAllPersonalities();
    const featured = getFeaturedPersonalities();
    expect(people).toHaveLength(19);
    expect(featured.map((p) => p.slug)).toEqual([
      "lord-rama",
      "sita",
      "lakshmana",
      "hanuman",
    ]);
    for (const person of people) {
      expect(() => PersonalitySchema.parse(person)).not.toThrow();
      const diskPath = path.join(process.cwd(), "public", person.image.src);
      expect(fs.existsSync(diskPath)).toBe(true);
    }
  });

  it("validates all 7 lesser-known Stories with tradition source attribution", () => {
    const stories = getAllStories();
    expect(stories).toHaveLength(7);
    for (const story of stories) {
      expect(() => StorySchema.parse(story)).not.toThrow();
      expect(story.traditionSource.ml.length).toBeGreaterThan(10);
      expect(story.traditionSource.en.length).toBeGreaterThan(10);
      const diskPath = path.join(process.cwd(), "public", story.image.src);
      expect(fs.existsSync(diskPath)).toBe(true);
    }
  });

  it("validates all 8 Life Lessons, 4 Episodes, and 5 Articles", () => {
    const lessons = getAllLessons();
    const episodes = getAllEpisodes();
    const articles = getAllArticles();

    expect(lessons).toHaveLength(8);
    expect(episodes).toHaveLength(4);
    expect(articles).toHaveLength(5);

    for (const lesson of lessons) {
      expect(() => LessonSchema.parse(lesson)).not.toThrow();
    }
    for (const episode of episodes) {
      expect(() => EpisodeSchema.parse(episode)).not.toThrow();
      const diskPath = path.join(process.cwd(), "public", episode.thumbnail.src);
      expect(fs.existsSync(diskPath)).toBe(true);
    }
    for (const article of articles) {
      expect(() => ArticleSchema.parse(article)).not.toThrow();
      const diskPath = path.join(process.cwd(), "public", article.image.src);
      expect(fs.existsSync(diskPath)).toBe(true);
    }
  });

  it("provides Sanity CMS schema blueprints for all core document types", () => {
    const names = SANITY_SCHEMA_BLUEPRINTS.map((s) => s.name);
    expect(names).toEqual([
      "kanda",
      "personality",
      "story",
      "article",
      "episode",
    ]);
  });
});

describe("Bilingual search engine", () => {
  it("finds results for Malayalam and English queries", () => {
    const mlResults = searchContent("സുന്ദരകാണ്ഡം");
    expect(mlResults.some((r) => r.slug === "sundara-kanda")).toBe(true);

    const enResults = searchContent("Guha");
    expect(enResults.some((r) => r.slug === "guha-and-rama")).toBe(true);
    expect(enResults.some((r) => r.slug === "guha")).toBe(true);
  });

  it("returns empty array for blank or unmatched queries", () => {
    expect(searchContent("   ")).toEqual([]);
    expect(searchContent("xyznotfound123")).toEqual([]);
  });
});
