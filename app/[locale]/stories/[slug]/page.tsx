import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, Clock, Info } from "lucide-react";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { MainContainer } from "@/components/layout/MainContainer";
import { localizedHref } from "@/data/navigation";
import {
  getAllPersonalities,
  getAllStories,
  getStoryBySlug,
  getTranslations,
} from "@/lib/content";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { resolveLocale } from "@/lib/utils";

export function generateStaticParams() {
  const stories = getAllStories();
  return ["ml", "en"].flatMap((locale) =>
    stories.map((s) => ({ locale, slug: s.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = resolveLocale(raw);
  const story = getStoryBySlug(slug);
  if (!story) return {};

  return buildPageMetadata({
    locale,
    path: `/stories/${story.slug}`,
    title: locale === "en" ? story.title.en : story.title.ml,
    description:
      locale === "en" ? story.shortDescription.en : story.shortDescription.ml,
    image: story.image.src,
    type: "article",
  });
}

export default async function StoryDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = resolveLocale(raw);
  const t = getTranslations(locale);
  const story = getStoryBySlug(slug);

  if (!story) {
    notFound();
  }

  const relatedPeople = getAllPersonalities().filter((p) =>
    story.relatedPersonalities.includes(p.slug),
  );

  const title = locale === "en" ? story.title.en : story.title.ml;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: t.common.breadcrumbHome, url: localizedHref(locale, "") },
    { name: t.stories.heading, url: localizedHref(locale, "/stories") },
    { name: title, url: localizedHref(locale, `/stories/${story.slug}`) },
  ]);

  return (
    <article className="py-10 sm:py-14 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <MainContainer className="max-w-4xl">
        <Breadcrumb
          items={[
            { label: t.common.breadcrumbHome, href: localizedHref(locale, "") },
            { label: t.stories.heading, href: localizedHref(locale, "/stories") },
            { label: title },
          ]}
        />

        <header className="space-y-4 mb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#776653]">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E9DDC8] text-[#702E32] font-medium">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              {locale === "en" ? story.kandaReference.en : story.kandaReference.ml}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#B18A45]" aria-hidden="true" />
              {story.readingTimeMinutes} {t.stories.minuteRead}
            </span>
          </div>

          <h1 className="heading-section-ml font-bold text-[#382719]">{title}</h1>
          <p className="text-base sm:text-lg text-[#5D4B3B] leading-relaxed">
            {locale === "en"
              ? story.shortDescription.en
              : story.shortDescription.ml}
          </p>
        </header>

        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#DCCDB5] bg-[#E9DDC8] shadow-md mb-8">
          <Image
            src={story.image.src}
            alt={locale === "en" ? story.image.alt.en : story.image.alt.ml}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        {/* Source & Tradition Clarification Banner */}
        <div className="rounded-2xl bg-[#E9DDC8]/65 border border-[#B18A45]/50 p-5 mb-8 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#702E32] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <h2 className="text-sm font-bold text-[#382719]">
              {t.stories.sourceLabel}
            </h2>
            <p className="text-xs sm:text-sm text-[#5D4B3B] leading-relaxed">
              {locale === "en"
                ? story.traditionSource.en
                : story.traditionSource.ml}
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {story.sections.map((section) => (
            <section
              key={section.heading.en}
              className="rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] p-6 sm:p-8 space-y-3"
            >
              <h2 className="text-xl font-bold text-[#382719]">
                {locale === "en" ? section.heading.en : section.heading.ml}
              </h2>
              <p className="text-base text-[#5D4B3B] leading-relaxed">
                {locale === "en" ? section.body.en : section.body.ml}
              </p>
            </section>
          ))}

          {/* Reflective Insight */}
          <aside className="rounded-2xl bg-[#702E32] text-[#FFFDF7] p-6 sm:p-8 space-y-2">
            <p className="text-xs uppercase tracking-[0.18em] text-[#E9DDC8]">
              {t.stories.moralLabel}
            </p>
            <p className="text-base sm:text-lg font-medium leading-relaxed">
              {locale === "en" ? story.moralInsight.en : story.moralInsight.ml}
            </p>
          </aside>

          {/* Related Personalities */}
          {relatedPeople.length > 0 && (
            <div className="pt-4">
              <h2 className="text-base font-bold text-[#382719] mb-3">
                {t.nav.personalities}
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {relatedPeople.map((person) => (
                  <Link
                    key={person.id}
                    href={localizedHref(locale, `/personalities/${person.slug}`)}
                    className="px-4 py-2 rounded-full bg-[#FFFDF7] border border-[#DCCDB5] hover:border-[#B18A45] text-sm font-medium text-[#382719] hover:text-[#702E32] transition-colors"
                  >
                    {locale === "en" ? person.name.en : person.name.ml}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </MainContainer>
    </article>
  );
}
