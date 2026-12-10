import { FeaturedArticles } from "@/components/home/FeaturedArticles";
import { FeaturedPersonalities } from "@/components/home/FeaturedPersonalities";
import { FeaturedStories } from "@/components/home/FeaturedStories";
import { HeroSection } from "@/components/home/HeroSection";
import { IntroductionSection } from "@/components/home/IntroductionSection";
import { KandaSection } from "@/components/home/KandaSection";
import { LatestEpisodes } from "@/components/home/LatestEpisodes";
import { LifeLessons } from "@/components/home/LifeLessons";
import {
  getAllKandas,
  getAllLessons,
  getAllPersonalities,
  getAllStories,
  getArticleCategories,
  getFeaturedArticles,
  getFeaturedPersonalities,
  getLatestEpisodes,
  getTranslations,
} from "@/lib/content";
import { resolveLocale } from "@/lib/utils";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const t = getTranslations(locale);

  const kandas = getAllKandas();
  const featuredPersonalities = getFeaturedPersonalities();
  const allPersonalities = getAllPersonalities();
  const stories = getAllStories();
  const lessons = getAllLessons();
  const episodes = getLatestEpisodes(4);
  const articles = getFeaturedArticles(3);
  const categories = getArticleCategories();

  return (
    <>
      <HeroSection locale={locale} t={t} />
      <IntroductionSection t={t} />
      <KandaSection locale={locale} t={t} kandas={kandas} />
      <FeaturedPersonalities
        locale={locale}
        t={t}
        featured={featuredPersonalities}
        quickNavPersonalities={allPersonalities}
      />
      <FeaturedStories locale={locale} t={t} stories={stories} />
      <LifeLessons locale={locale} t={t} lessons={lessons} />
      <LatestEpisodes locale={locale} t={t} episodes={episodes} />
      <FeaturedArticles
        locale={locale}
        t={t}
        articles={articles}
        categories={categories}
      />
    </>
  );
}
