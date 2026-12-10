import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { OrnamentalDivider } from "@/components/common/OrnamentalDivider";
import { MainContainer } from "@/components/layout/MainContainer";
import { localizedHref } from "@/data/navigation";
import { getAllStories, getTranslations } from "@/lib/content";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { resolveLocale } from "@/lib/utils";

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
    path: "/stories",
    title: t.stories.heading,
    description: t.stories.introText,
  });
}

export default async function StoriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);
  const t = getTranslations(locale);
  const stories = getAllStories();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: t.common.breadcrumbHome, url: localizedHref(locale, "") },
    { name: t.stories.heading, url: localizedHref(locale, "/stories") },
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
            { label: t.stories.heading },
          ]}
        />

        <header className="max-w-3xl space-y-3 mb-10">
          <p className="font-en-heading text-xs sm:text-sm uppercase tracking-[0.2em] text-[#8F6D30] font-medium">
            {t.stories.subtitle}
          </p>
          <h1 className="heading-section-ml font-bold text-[#382719]">
            {t.stories.heading}
          </h1>
          <OrnamentalDivider className="justify-start py-1" />
          <p className="text-base text-[#5D4B3B] leading-relaxed">
            {t.stories.introText}
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stories.map((story) => (
            <article
              key={story.id}
              className="group flex flex-col rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] hover:border-[#B18A45] shadow-xs hover:shadow-md transition-all duration-300 overflow-hidden"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E9DDC8]">
                <Image
                  src={story.image.src}
                  alt={locale === "en" ? story.image.alt.en : story.image.alt.ml}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex-1 flex flex-col justify-between p-5 sm:p-6 space-y-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#776653]">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F8F3E8] border border-[#DCCDB5] text-[#702E32] font-medium">
                      <BookOpen className="w-3 h-3" aria-hidden="true" />
                      {locale === "en"
                        ? story.kandaReference.en
                        : story.kandaReference.ml}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#B18A45]" aria-hidden="true" />
                      {story.readingTimeMinutes} {t.stories.minuteRead}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-[#382719] group-hover:text-[#702E32] transition-colors">
                    {locale === "en" ? story.title.en : story.title.ml}
                  </h2>

                  <p className="text-sm text-[#776653] leading-relaxed">
                    {locale === "en"
                      ? story.shortDescription.en
                      : story.shortDescription.ml}
                  </p>

                  <p className="text-xs text-[#8F6D30] bg-[#F8F3E8] border border-[#DCCDB5] rounded-lg px-3 py-2">
                    <span className="font-semibold">{t.stories.sourceLabel}: </span>
                    {locale === "en"
                      ? story.traditionSource.en
                      : story.traditionSource.ml}
                  </p>
                </div>

                <Link
                  href={localizedHref(locale, `/stories/${story.slug}`)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#702E32] hover:text-[#5A2327] pt-2 border-t border-[#DCCDB5]/60"
                >
                  <span>{t.stories.readStoryCta}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </MainContainer>
    </div>
  );
}
