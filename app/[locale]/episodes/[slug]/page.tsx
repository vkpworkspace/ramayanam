import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, CheckCircle2, Info, PlayCircle } from "lucide-react";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { MainContainer } from "@/components/layout/MainContainer";
import { localizedHref } from "@/data/navigation";
import {
  getAllEpisodes,
  getEpisodeBySlug,
  getTranslations,
} from "@/lib/content";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { formatDisplayDate, resolveLocale } from "@/lib/utils";

export function generateStaticParams() {
  const episodes = getAllEpisodes();
  return ["ml", "en"].flatMap((locale) =>
    episodes.map((e) => ({ locale, slug: e.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = resolveLocale(raw);
  const ep = getEpisodeBySlug(slug);
  if (!ep) return {};

  return buildPageMetadata({
    locale,
    path: `/episodes/${ep.slug}`,
    title: locale === "en" ? ep.title.en : ep.title.ml,
    description:
      locale === "en" ? ep.shortDescription.en : ep.shortDescription.ml,
    image: ep.thumbnail.src,
  });
}

export default async function EpisodeDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = resolveLocale(raw);
  const t = getTranslations(locale);
  const ep = getEpisodeBySlug(slug);

  if (!ep) {
    notFound();
  }

  const title = locale === "en" ? ep.title.en : ep.title.ml;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: t.common.breadcrumbHome, url: localizedHref(locale, "") },
    { name: t.nav.episodes, url: localizedHref(locale, "/episodes") },
    { name: title, url: localizedHref(locale, `/episodes/${ep.slug}`) },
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
            { label: t.nav.episodes, href: localizedHref(locale, "/episodes") },
            { label: title },
          ]}
        />

        <header className="space-y-3 mb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#776653]">
            <span className="px-3 py-1 rounded-full bg-[#E9DDC8] text-[#702E32] font-semibold">
              {t.episodes.episodePrefix} {ep.episodeNumber}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#B18A45]" aria-hidden="true" />
              {formatDisplayDate(ep.publishedAt, locale)}
            </span>
            <span>• {ep.duration}</span>
          </div>

          <h1 className="heading-section-ml font-bold text-[#382719]">{title}</h1>
          <p className="text-base sm:text-lg text-[#5D4B3B] leading-relaxed">
            {locale === "en" ? ep.shortDescription.en : ep.shortDescription.ml}
          </p>
        </header>

        {/* Configurable Video Container */}
        <div className="rounded-2xl overflow-hidden border border-[#DCCDB5] bg-[#382719] shadow-md mb-8">
          {ep.videoAvailable && ep.videoPlaceholderUrl ? (
            <div className="aspect-video w-full">
              <iframe
                src={ep.videoPlaceholderUrl}
                title={title}
                className="w-full h-full"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="relative aspect-video w-full">
              <Image
                src={ep.thumbnail.src}
                alt={locale === "en" ? ep.thumbnail.alt.en : ep.thumbnail.alt.ml}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover opacity-55"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#382719]/55 text-[#FFFDF7] space-y-3">
                <PlayCircle className="w-12 h-12 text-[#E9DDC8]" aria-hidden="true" />
                <p className="text-sm sm:text-base max-w-lg leading-relaxed">
                  {t.episodes.placeholderNotice}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <section className="rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] p-6 sm:p-8 space-y-3">
            <p className="text-base text-[#382719] leading-relaxed">
              {locale === "en" ? ep.synopsis.en : ep.synopsis.ml}
            </p>
          </section>

          <section className="rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-bold text-[#382719]">
              {t.episodes.highlightsTitle}
            </h2>
            <ul className="space-y-3">
              {(locale === "en"
                ? ep.keyHighlights.en
                : ep.keyHighlights.ml
              ).map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-[#B18A45] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-sm sm:text-base text-[#5D4B3B]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {ep.kandaSlug && (
            <div className="rounded-2xl bg-[#E9DDC8]/60 border border-[#DCCDB5] p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm text-[#382719]">
                <Info className="w-4 h-4 text-[#702E32]" aria-hidden="true" />
                <span>{t.kandas.heading}</span>
              </div>
              <Link
                href={localizedHref(locale, `/kandas/${ep.kandaSlug}`)}
                className="px-4 py-2 rounded-xl bg-[#702E32] hover:bg-[#5A2327] text-xs sm:text-sm font-medium text-[#FFFDF7] transition-colors"
              >
                {t.kandas.exploreCta}
              </Link>
            </div>
          )}
        </div>
      </MainContainer>
    </article>
  );
}
