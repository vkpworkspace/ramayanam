import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Play } from "lucide-react";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { OrnamentalDivider } from "@/components/common/OrnamentalDivider";
import { MainContainer } from "@/components/layout/MainContainer";
import { localizedHref } from "@/data/navigation";
import { getAllEpisodes, getTranslations } from "@/lib/content";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { formatDisplayDate, resolveLocale } from "@/lib/utils";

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
    path: "/episodes",
    title: t.episodes.heading,
    description: t.episodes.introText,
  });
}

export default async function EpisodesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);
  const t = getTranslations(locale);
  const episodes = getAllEpisodes();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: t.common.breadcrumbHome, url: localizedHref(locale, "") },
    { name: t.nav.episodes, url: localizedHref(locale, "/episodes") },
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
            { label: t.nav.episodes },
          ]}
        />

        <header className="max-w-3xl space-y-3 mb-10">
          <p className="font-en-heading text-xs sm:text-sm uppercase tracking-[0.2em] text-[#8F6D30] font-medium">
            {t.episodes.subtitle}
          </p>
          <h1 className="heading-section-ml font-bold text-[#382719]">
            {t.episodes.heading}
          </h1>
          <OrnamentalDivider className="justify-start py-1" />
          <p className="text-base text-[#5D4B3B] leading-relaxed">
            {t.episodes.introText}
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {episodes.map((ep) => (
            <article
              key={ep.id}
              className="group flex flex-col rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] hover:border-[#B18A45] shadow-xs hover:shadow-md transition-all overflow-hidden"
            >
              <Link
                href={localizedHref(locale, `/episodes/${ep.slug}`)}
                className="relative aspect-video w-full overflow-hidden bg-[#382719]"
              >
                <Image
                  src={ep.thumbnail.src}
                  alt={
                    locale === "en" ? ep.thumbnail.alt.en : ep.thumbnail.alt.ml
                  }
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#382719]/25 flex items-center justify-center">
                  <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#FFFDF7]/95 border border-[#B18A45] text-[#702E32] shadow-lg transition-transform group-hover:scale-110">
                    <Play className="w-6 h-6 ml-0.5 fill-current" aria-hidden="true" />
                  </span>
                </div>
                <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded bg-[#382719]/85 text-[#FFFDF7] text-xs font-medium">
                  {ep.duration}
                </span>
              </Link>

              <div className="flex-1 flex flex-col justify-between p-6 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#776653]">
                    <span className="font-semibold text-[#702E32]">
                      {t.episodes.episodePrefix} {ep.episodeNumber}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#B18A45]" aria-hidden="true" />
                      {formatDisplayDate(ep.publishedAt, locale)}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-[#382719] group-hover:text-[#702E32] transition-colors">
                    {locale === "en" ? ep.title.en : ep.title.ml}
                  </h2>
                  <p className="text-sm text-[#776653] leading-relaxed">
                    {locale === "en"
                      ? ep.shortDescription.en
                      : ep.shortDescription.ml}
                  </p>
                </div>

                <Link
                  href={localizedHref(locale, `/episodes/${ep.slug}`)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#702E32] hover:text-[#5A2327] pt-2 border-t border-[#DCCDB5]"
                >
                  <span>{t.episodes.watchCta}</span>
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
