import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, Clock, Info, User } from "lucide-react";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { MainContainer } from "@/components/layout/MainContainer";
import { localizedHref } from "@/data/navigation";
import {
  getAllArticles,
  getArticleBySlug,
  getArticleCategories,
  getRelatedArticles,
  getTranslations,
} from "@/lib/content";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import { formatDisplayDate, resolveLocale } from "@/lib/utils";

export function generateStaticParams() {
  const articles = getAllArticles();
  return ["ml", "en"].flatMap((locale) =>
    articles.map((a) => ({ locale, slug: a.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = resolveLocale(raw);
  const article = getArticleBySlug(slug);
  if (!article) return {};

  return buildPageMetadata({
    locale,
    path: `/articles/${article.slug}`,
    title: locale === "en" ? article.title.en : article.title.ml,
    description: locale === "en" ? article.excerpt.en : article.excerpt.ml,
    image: article.image.src,
    type: "article",
  });
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = resolveLocale(raw);
  const t = getTranslations(locale);
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const categories = getArticleCategories();
  const categoryObj = categories.find((c) => c.slug === article.category);
  const categoryLabel = categoryObj
    ? locale === "en"
      ? categoryObj.label.en
      : categoryObj.label.ml
    : article.category;

  const related = getRelatedArticles(article.slug, 3);
  const title = locale === "en" ? article.title.en : article.title.ml;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: t.common.breadcrumbHome, url: localizedHref(locale, "") },
    { name: t.nav.articles, url: localizedHref(locale, "/articles") },
    { name: title, url: localizedHref(locale, `/articles/${article.slug}`) },
  ]);
  const articleJsonLd = buildArticleJsonLd(article, locale);

  return (
    <article className="py-10 sm:py-14 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <MainContainer className="max-w-5xl">
        <Breadcrumb
          items={[
            { label: t.common.breadcrumbHome, href: localizedHref(locale, "") },
            { label: t.nav.articles, href: localizedHref(locale, "/articles") },
            { label: title },
          ]}
        />

        <header className="space-y-4 mb-8">
          <Link
            href={localizedHref(locale, `/articles?category=${article.category}`)}
            className="inline-block px-3 py-1 rounded-full bg-[#E9DDC8] text-xs font-semibold text-[#702E32]"
          >
            {categoryLabel}
          </Link>

          <h1 className="heading-section-ml font-bold text-[#382719]">{title}</h1>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#776653]">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-4 h-4 text-[#B18A45]" aria-hidden="true" />
              {locale === "en" ? article.author.en : article.author.ml}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#B18A45]" aria-hidden="true" />
              {formatDisplayDate(article.publishedAt, locale)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#B18A45]" aria-hidden="true" />
              {article.readingTimeMinutes} {t.stories.minuteRead}
            </span>
          </div>
        </header>

        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#DCCDB5] bg-[#E9DDC8] shadow-md mb-10">
          <Image
            src={article.image.src}
            alt={locale === "en" ? article.image.alt.en : article.image.alt.ml}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Table of Contents (Sidebar on Desktop, Top on Mobile) */}
          {article.sections.length > 1 && (
            <aside className="lg:col-span-4 lg:order-2">
              <div className="lg:sticky lg:top-24 rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] p-5 space-y-3">
                <h2 className="text-sm font-bold text-[#382719] uppercase tracking-wider">
                  {t.articles.tocTitle}
                </h2>
                <ul className="space-y-2 text-sm">
                  {article.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="text-[#776653] hover:text-[#702E32] transition-colors block py-0.5"
                      >
                        {locale === "en" ? section.heading.en : section.heading.ml}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          )}

          {/* Article Body */}
          <div className="lg:col-span-8 lg:order-1 space-y-6">
            {article.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] p-6 sm:p-8 space-y-4"
              >
                <h2 className="text-xl sm:text-2xl font-bold text-[#382719]">
                  {locale === "en" ? section.heading.en : section.heading.ml}
                </h2>
                {(locale === "en"
                  ? section.paragraphs.en
                  : section.paragraphs.ml
                ).map((para, i) => (
                  <p
                    key={i}
                    className="text-base text-[#5D4B3B] leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
              </section>
            ))}

            {/* References */}
            <section className="rounded-2xl bg-[#E9DDC8]/55 border border-[#DCCDB5] p-6 space-y-3">
              <h2 className="text-base font-bold text-[#382719]">
                {t.articles.referencesTitle}
              </h2>
              <ul className="list-disc list-inside space-y-1.5 text-sm text-[#5D4B3B]">
                {(locale === "en"
                  ? article.references.en
                  : article.references.ml
                ).map((ref) => (
                  <li key={ref}>{ref}</li>
                ))}
              </ul>
            </section>

            {/* Editorial Note */}
            {article.editorialNote && (
              <aside className="rounded-2xl bg-[#FFFDF7] border border-[#B18A45]/50 p-5 flex items-start gap-3">
                <Info
                  className="w-5 h-5 text-[#702E32] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="text-xs font-bold text-[#702E32]">
                    {t.articles.editorialNoteLabel}
                  </p>
                  <p className="text-xs sm:text-sm text-[#5D4B3B] leading-relaxed">
                    {locale === "en"
                      ? article.editorialNote.en
                      : article.editorialNote.ml}
                  </p>
                </div>
              </aside>
            )}
          </div>
        </div>

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="mt-14 pt-10 border-t border-[#DCCDB5]">
            <h2 className="text-xl sm:text-2xl font-bold text-[#382719] mb-6">
              {t.articles.relatedTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={localizedHref(locale, `/articles/${rel.slug}`)}
                  className="group rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] hover:border-[#B18A45] p-5 flex flex-col justify-between space-y-3 transition-colors"
                >
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-[#382719] group-hover:text-[#702E32] transition-colors">
                      {locale === "en" ? rel.title.en : rel.title.ml}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#776653] line-clamp-3">
                      {locale === "en" ? rel.excerpt.en : rel.excerpt.ml}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#702E32]">
                    {t.articles.readMoreCta}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </MainContainer>
    </article>
  );
}
