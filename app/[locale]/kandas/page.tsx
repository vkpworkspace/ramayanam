import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { OrnamentalDivider } from "@/components/common/OrnamentalDivider";
import { MainContainer } from "@/components/layout/MainContainer";
import { localizedHref } from "@/data/navigation";
import { getAllKandas, getTranslations } from "@/lib/content";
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
    path: "/kandas",
    title: t.kandas.heading,
    description: t.kandas.introText,
  });
}

export default async function KandasPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);
  const t = getTranslations(locale);
  const kandas = getAllKandas();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: t.common.breadcrumbHome, url: localizedHref(locale, "") },
    { name: t.nav.kandas, url: localizedHref(locale, "/kandas") },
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
            { label: t.nav.kandas },
          ]}
        />

        <header className="max-w-3xl space-y-3 mb-10">
          <p className="font-en-heading text-xs sm:text-sm uppercase tracking-[0.2em] text-[#8F6D30] font-medium">
            {t.kandas.subtitle}
          </p>
          <h1 className="heading-section-ml font-bold text-[#382719]">
            {t.kandas.heading}
          </h1>
          <OrnamentalDivider className="justify-start py-1" />
          <p className="text-base text-[#5D4B3B] leading-relaxed">
            {t.kandas.introText}
          </p>
        </header>

        <div className="space-y-6">
          {kandas.map((kanda) => (
            <article
              key={kanda.id}
              className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] hover:border-[#B18A45] overflow-hidden shadow-xs hover:shadow-md transition-all"
            >
              <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto min-h-[220px] bg-[#E9DDC8]">
                <Image
                  src={kanda.image.src}
                  alt={locale === "en" ? kanda.image.alt.en : kanda.image.alt.ml}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#E9DDC8] text-xs font-semibold text-[#702E32]">
                      {String(kanda.number).padStart(2, "0")} • {t.kandas.kandaLabel}
                    </span>
                    <span className="font-en-heading text-xs uppercase tracking-wider text-[#8F6D30]">
                      {locale === "en" ? kanda.title.ml : kanda.title.en}
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold text-[#382719]">
                    {locale === "en" ? kanda.title.en : kanda.title.ml}
                  </h2>

                  <p className="text-sm sm:text-base text-[#5D4B3B] leading-relaxed">
                    {locale === "en" ? kanda.overview.en : kanda.overview.ml}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {(locale === "en" ? kanda.themes.en : kanda.themes.ml).map(
                      (theme) => (
                        <span
                          key={theme}
                          className="px-2.5 py-1 rounded-md bg-[#F8F3E8] border border-[#DCCDB5] text-xs text-[#776653]"
                        >
                          {theme}
                        </span>
                      ),
                    )}
                  </div>
                </div>

                <div>
                  <Link
                    href={localizedHref(locale, `/kandas/${kanda.slug}`)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#702E32] hover:bg-[#5A2327] text-sm font-medium text-[#FFFDF7] transition-colors"
                  >
                    <span>{t.kandas.exploreCta}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </MainContainer>
    </div>
  );
}
