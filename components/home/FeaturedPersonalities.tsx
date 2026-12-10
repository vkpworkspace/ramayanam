import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MainContainer } from "@/components/layout/MainContainer";
import { localizedHref } from "@/data/navigation";
import type { Translations } from "@/data/translations/ml";
import type { Locale, Personality } from "@/types";

interface FeaturedPersonalitiesProps {
  locale: Locale;
  t: Translations;
  featured: Personality[];
  quickNavPersonalities: Personality[];
}

export function FeaturedPersonalities({
  locale,
  t,
  featured,
  quickNavPersonalities,
}: FeaturedPersonalitiesProps) {
  return (
    <section
      id="personalities"
      aria-labelledby="personalities-heading"
      className="py-16 md:py-24 bg-[#F8F3E8]"
    >
      <MainContainer>
        <SectionHeading
          title={t.personalities.heading}
          subtitle={t.personalities.subtitle}
          description={t.personalities.introText}
        />

        {/* 4 Core Devotional Portrait Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((person) => (
            <article
              key={person.id}
              className="group flex flex-col rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] hover:border-[#B18A45] shadow-xs hover:shadow-md transition-all duration-300 overflow-hidden"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E9DDC8]">
                <Image
                  src={person.image.src}
                  alt={locale === "en" ? person.image.alt.en : person.image.alt.ml}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex-1 flex flex-col justify-between p-5 space-y-3">
                <div className="space-y-1.5">
                  <h3 className="text-xl font-bold text-[#382719] group-hover:text-[#702E32] transition-colors">
                    {locale === "en" ? person.name.en : person.name.ml}
                  </h3>
                  <p className="font-en-heading text-xs uppercase tracking-wider text-[#8F6D30]">
                    {locale === "en" ? person.name.ml : person.name.en}
                  </p>
                  <p className="text-sm text-[#776653] leading-relaxed pt-1">
                    {locale === "en" ? person.shortIntro.en : person.shortIntro.ml}
                  </p>
                </div>

                <Link
                  href={localizedHref(locale, `/personalities/${person.slug}`)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#702E32] hover:text-[#5A2327] pt-2 border-t border-[#DCCDB5]/60"
                >
                  <span>{t.personalities.readMoreCta}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Quick Navigation Strip using required terminology */}
        <div className="mt-10 rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <h3 className="text-sm sm:text-base font-semibold text-[#382719]">
              {t.personalities.quickNavLabel}
            </h3>
            <Link
              href={localizedHref(locale, "/personalities")}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#702E32] hover:text-[#5A2327]"
            >
              <span>{t.personalities.viewAllCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {quickNavPersonalities.map((person) => (
              <Link
                key={person.id}
                href={localizedHref(locale, `/personalities/${person.slug}`)}
                className="px-3.5 py-1.5 rounded-full border border-[#DCCDB5] bg-[#F8F3E8] hover:bg-[#E9DDC8] hover:border-[#B18A45] text-xs sm:text-sm text-[#382719] transition-colors"
              >
                {locale === "en" ? person.name.en : person.name.ml}
              </Link>
            ))}
          </div>
        </div>
      </MainContainer>
    </section>
  );
}
