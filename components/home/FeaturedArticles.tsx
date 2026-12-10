import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MainContainer } from "@/components/layout/MainContainer";
import { localizedHref } from "@/data/navigation";
import type { Translations } from "@/data/translations/ml";
import type { Article, ArticleCategory, Locale } from "@/types";

interface FeaturedArticlesProps {
  locale: Locale;
  t: Translations;
  articles: Article[];
  categories: ArticleCategory[];
}

export function FeaturedArticles({
  locale,
  t,
  articles,
  categories,
}: FeaturedArticlesProps) {
  const getCategoryLabel = (slug: string) => {
    const found = categories.find((c) => c.slug === slug);
    if (!found) return slug;
    return locale === "en" ? found.label.en : found.label.ml;
  };

  return (
    <section
      id="articles"
      aria-labelledby="articles-heading"
      className="py-16 md:py-24 bg-[#F8F3E8]"
    >
      <MainContainer>
        <SectionHeading
          title={t.articles.heading}
          subtitle={t.articles.subtitle}
          description={t.articles.introText}
        />

        {/* Category Filter Links */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={localizedHref(locale, `/articles?category=${cat.slug}`)}
              className="px-3.5 py-1.5 rounded-full border border-[#DCCDB5] bg-[#FFFDF7] hover:bg-[#E9DDC8] hover:border-[#B18A45] text-xs sm:text-sm text-[#382719] transition-colors"
            >
              {locale === "en" ? cat.label.en : cat.label.ml}
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] hover:border-[#B18A45] shadow-xs hover:shadow-md transition-all duration-300 overflow-hidden"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E9DDC8]">
                <Image
                  src={article.image.src}
                  alt={
                    locale === "en" ? article.image.alt.en : article.image.alt.ml
                  }
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex-1 flex flex-col justify-between p-5 sm:p-6 space-y-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#776653]">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#E9DDC8]/80 text-[#702E32] font-medium">
                      {getCategoryLabel(article.category)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#B18A45]" aria-hidden="true" />
                      {article.readingTimeMinutes} {t.stories.minuteRead}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#382719] group-hover:text-[#702E32] transition-colors">
                    {locale === "en" ? article.title.en : article.title.ml}
                  </h3>

                  <p className="text-sm text-[#776653] leading-relaxed">
                    {locale === "en" ? article.excerpt.en : article.excerpt.ml}
                  </p>
                </div>

                <Link
                  href={localizedHref(locale, `/articles/${article.slug}`)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#702E32] hover:text-[#5A2327] pt-2 border-t border-[#DCCDB5]/60"
                >
                  <span>{t.articles.readMoreCta}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href={localizedHref(locale, "/articles")}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#B18A45] bg-[#FFFDF7] hover:bg-[#E9DDC8]/70 text-sm font-medium text-[#382719] transition-colors"
          >
            <span>{t.articles.viewAllCta}</span>
            <ArrowRight className="w-4 h-4 text-[#702E32]" aria-hidden="true" />
          </Link>
        </div>
      </MainContainer>
    </section>
  );
}
