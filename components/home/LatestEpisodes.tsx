import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Play } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MainContainer } from "@/components/layout/MainContainer";
import { localizedHref } from "@/data/navigation";
import type { Translations } from "@/data/translations/ml";
import { formatDisplayDate } from "@/lib/utils";
import type { Episode, Locale } from "@/types";

interface LatestEpisodesProps {
  locale: Locale;
  t: Translations;
  episodes: Episode[];
}

export function LatestEpisodes({ locale, t, episodes }: LatestEpisodesProps) {
  return (
    <section
      id="episodes"
      aria-labelledby="episodes-heading"
      className="py-16 md:py-24 bg-[#E9DDC8]/45 border-y border-[#DCCDB5]"
    >
      <MainContainer>
        <SectionHeading
          title={t.episodes.heading}
          subtitle={t.episodes.subtitle}
          description={t.episodes.introText}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {episodes.map((episode) => (
            <article
              key={episode.id}
              className="group flex flex-col rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] hover:border-[#B18A45] shadow-xs hover:shadow-md transition-all duration-300 overflow-hidden"
            >
              <Link
                href={localizedHref(locale, `/episodes/${episode.slug}`)}
                className="relative aspect-video w-full overflow-hidden bg-[#382719]"
              >
                <Image
                  src={episode.thumbnail.src}
                  alt={
                    locale === "en"
                      ? episode.thumbnail.alt.en
                      : episode.thumbnail.alt.ml
                  }
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-95"
                />
                <div className="absolute inset-0 bg-[#382719]/25 group-hover:bg-[#382719]/15 transition-colors flex items-center justify-center">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#FFFDF7]/95 border border-[#B18A45] shadow-md text-[#702E32] transition-transform group-hover:scale-110">
                    <Play className="w-5 h-5 ml-0.5 fill-current" aria-hidden="true" />
                  </span>
                </div>
                <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-[#382719]/85 text-[#FFFDF7] text-[11px] font-medium">
                  {episode.duration}
                </span>
              </Link>

              <div className="flex-1 flex flex-col justify-between p-5 space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#776653]">
                    <span className="font-semibold text-[#8F6D30]">
                      {t.episodes.episodePrefix} {episode.episodeNumber}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#B18A45]" aria-hidden="true" />
                      {formatDisplayDate(episode.publishedAt, locale)}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[#382719] group-hover:text-[#702E32] transition-colors">
                    {locale === "en" ? episode.title.en : episode.title.ml}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#776653] leading-relaxed line-clamp-3">
                    {locale === "en"
                      ? episode.shortDescription.en
                      : episode.shortDescription.ml}
                  </p>
                </div>

                <Link
                  href={localizedHref(locale, `/episodes/${episode.slug}`)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#702E32] hover:text-[#5A2327] pt-2 border-t border-[#DCCDB5]/60"
                >
                  <span>{t.episodes.watchCta}</span>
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
            href={localizedHref(locale, "/episodes")}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#702E32] hover:bg-[#5A2327] text-sm font-medium text-[#FFFDF7] shadow-xs transition-colors"
          >
            <span>{t.episodes.viewAllCta}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </MainContainer>
    </section>
  );
}
