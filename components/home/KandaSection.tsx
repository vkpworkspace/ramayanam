import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MainContainer } from "@/components/layout/MainContainer";
import { localizedHref } from "@/data/navigation";
import type { Translations } from "@/data/translations/ml";
import type { Kanda, Locale } from "@/types";

interface KandaSectionProps {
  locale: Locale;
  t: Translations;
  kandas: Kanda[];
}

export function KandaSection({ locale, t, kandas }: KandaSectionProps) {
  return (
    <section
      id="kandas"
      aria-labelledby="kandas-heading"
      className="py-16 md:py-24 bg-[#E9DDC8]/45 border-y border-[#DCCDB5]"
    >
      <MainContainer>
        <SectionHeading
          title={t.kandas.heading}
          subtitle={t.kandas.subtitle}
          description={t.kandas.introText}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {kandas.map((kanda) => (
            <article
              key={kanda.id}
              className="group flex flex-col rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] hover:border-[#B18A45] shadow-xs hover:shadow-md transition-all duration-300 overflow-hidden"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E9DDC8]">
                <Image
                  src={kanda.image.src}
                  alt={locale === "en" ? kanda.image.alt.en : kanda.image.alt.ml}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#FFFDF7]/95 border border-[#B18A45]/60 text-xs font-semibold text-[#702E32]">
                  {String(kanda.number).padStart(2, "0")} • {t.kandas.kandaLabel}
                </span>
              </div>

              <div className="flex-1 flex flex-col justify-between p-5 sm:p-6 space-y-4">
                <div className="space-y-2">
                  <div className="space-y-0.5">
                    <h3 className="text-xl font-bold text-[#382719] group-hover:text-[#702E32] transition-colors">
                      {locale === "en" ? kanda.title.en : kanda.title.ml}
                    </h3>
                    <p className="font-en-heading text-xs uppercase tracking-wider text-[#8F6D30]">
                      {locale === "en" ? kanda.title.ml : kanda.title.en}
                    </p>
                  </div>
                  <p className="text-sm text-[#776653] leading-relaxed">
                    {locale === "en"
                      ? kanda.shortDescription.en
                      : kanda.shortDescription.ml}
                  </p>
                </div>

                <Link
                  href={localizedHref(locale, `/kandas/${kanda.slug}`)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#702E32] hover:text-[#5A2327] pt-2 border-t border-[#DCCDB5]/60"
                >
                  <span>{t.kandas.exploreCta}</span>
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
            href={localizedHref(locale, "/kandas")}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#B18A45] bg-[#FFFDF7] hover:bg-[#E9DDC8]/70 text-sm font-medium text-[#382719] transition-colors"
          >
            <span>{t.kandas.viewAllCta}</span>
            <ArrowRight className="w-4 h-4 text-[#702E32]" aria-hidden="true" />
          </Link>
        </div>
      </MainContainer>
    </section>
  );
}
