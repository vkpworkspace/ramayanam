import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { OrnamentalDivider } from "@/components/common/OrnamentalDivider";
import { MainContainer } from "@/components/layout/MainContainer";
import { localizedHref } from "@/data/navigation";
import {
  getAllArticles,
  getArticleCategories,
  getArticlesByCategory,
  getTranslations,
} from "@/lib/content";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { cn, formatDisplayDate, resolveLocale } from "@/lib/utils";
import type { ArticleCategorySlug } from "@/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);
  const t = getTranslations(locale);
  return buildPageMetadata({
    locale,
    path: "/articles",
    title: t.articles.heading,
    description: t.articles.introText,
  });
}

export default async function ArticlesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string }>;
}) {
  const { locale: raw } = await params;
  const { category } = await searchParams;
  const locale = resolveLocale(raw);
  const t = getTranslations(locale);
  const categories = getArticleCategories();

  const validCategory = categories.find((c) => c.slug === category)?.slug as
    | ArticleCategorySlug
    | undefined;

  const articles = validCategory
    ? getArticlesByCategory(validCategory)
    : getAllArticles();

  const getCategoryLabel = (slug: string) => {
    const found = categories.find((c) => c.slug === slug);
    if (!found) return slug;
    return locale === "en" ? found.label.en : found.label.ml;
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: t.common.breadcrumbHome, url: localizedHref(locale, "") },
    { name: t.nav.articles, url: localizedHref(locale, "/articles") },
  ]);

  return (
    <div className="py-10 sm:py-14 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <MainContainer>
        <Breadcrumb
          items={[
            { label: t.common.breadcrumbHome, href: localizedHref(locale, "") },
            { label: t.nav.articles },
          ]}
        />

        <header className="max-w-3xl space-y-3 mb-8">
          <p className="font-en-heading text-xs sm:text-sm uppercase tracking-[0.2em] text-[#8F6D30] font-medium">
            {t.articles.subtitle}
          </p>
          <h1 className="heading-section-ml font-bold text-[#382719]">
            {t.articles.heading}
          </h1>
          <OrnamentalDivider className="justify-start py-1" />
          <p className="text-base text-[#5D4B3B] leading-relaxed">
            {t.articles.introText}
          </p>
        </header>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          <Link
            href={localizedHref(locale, "/articles")}
            className={cn(
              "px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors",
              !validCategory
                ? "bg-[#702E32] text-[#FFFDF7] border-[#702E32]"
                : "bg-[#FFFDF7] text-[#382719] border-[#DCCDB5] hover:border-[#B18A45]",
            )}
          >
            {t.articles.allCategories}
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={localizedHref(locale, `/articles?category=${cat.slug}`)}
              className={cn(
                "px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors",
                validCategory === cat.slug
                  ? "bg-[#702E32] text-[#FFFDF7] border-[#702E32]"
                  : "bg-[#FFFDF7] text-[#382719] border-[#DCCDB5] hover:border-[#B18A45]",
              )}
            >
              {locale === "en" ? cat.label.en : cat.label.ml}
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] hover:border-[#B18A45] shadow-xs hover:shadow-md transition-all overflow-hidden"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E9DDC8]">
                <Image
                  src={article.image.src}
                  alt={
                    locale === "en" ? article.image.alt.en : article.image.alt.ml
                  }
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex-1 flex flex-col justify-between p-5 sm:p-6 space-y-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#776653]">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#E9DDC8] text-[#702E32] font-medium">
                      {getCategoryLabel(article.category)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#B18A45]" aria-hidden="true" />
                      {article.readingTimeMinutes} {t.stories.minuteRead}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-[#382719] group-hover:text-[#702E32] transition-colors">
                    {locale === "en" ? article.title.en : article.title.ml}
                  </h2>

                  <p className="text-sm text-[#776653] leading-relaxed">
                    {locale === "en" ? article.excerpt.en : article.excerpt.ml}
                  </p>

                  <p className="text-xs text-[#8F6D30]">
                    {formatDisplayDate(article.publishedAt, locale)}
                  </p>
                </div>

                <Link
                  href={localizedHref(locale, `/articles/${article.slug}`)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#702E32] hover:text-[#5A2327] pt-2 border-t border-[#DCCDB5]/60"
                >
                  <span>{t.articles.readMoreCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </MainContainer>
    </div>
  );
}
