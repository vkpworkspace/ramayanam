import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MainContainer } from "@/components/layout/MainContainer";
import { localizedHref } from "@/data/navigation";
import type { Translations } from "@/data/translations/ml";
import type { Locale, Story } from "@/types";

interface FeaturedStoriesProps {
  locale: Locale;
  t: Translations;
  stories: Story[];
}

export function FeaturedStories({ locale, t, stories }: FeaturedStoriesProps) {
  return (
    <section
      id="stories"
      aria-labelledby="stories-heading"
      className="py-16 md:py-24 bg-[#E9DDC8]/45 border-y border-[#DCCDB5]"
    >
      <MainContainer>
        <SectionHeading
          title={t.stories.heading}
          subtitle={t.stories.subtitle}
          description={t.stories.introText}
        />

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

                  <h3 className="text-lg sm:text-xl font-bold text-[#382719] group-hover:text-[#702E32] transition-colors">
                    {locale === "en" ? story.title.en : story.title.ml}
                  </h3>

                  <p className="text-sm text-[#776653] leading-relaxed">
                    {locale === "en"
                      ? story.shortDescription.en
                      : story.shortDescription.ml}
                  </p>

                  <p className="text-xs text-[#8F6D30] bg-[#F8F3E8]/80 border border-[#DCCDB5]/70 rounded-lg px-3 py-2 leading-relaxed">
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

        <div className="mt-10 text-center">
          <Link
            href={localizedHref(locale, "/stories")}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#B18A45] bg-[#FFFDF7] hover:bg-[#E9DDC8]/70 text-sm font-medium text-[#382719] transition-colors"
          >
            <span>{t.stories.viewAllCta}</span>
            <ArrowRight className="w-4 h-4 text-[#702E32]" aria-hidden="true" />
          </Link>
        </div>
      </MainContainer>
    </section>
  );
}
