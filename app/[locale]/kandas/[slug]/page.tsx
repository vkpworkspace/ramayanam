import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Info } from "lucide-react";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { MainContainer } from "@/components/layout/MainContainer";
import { localizedHref } from "@/data/navigation";
import { getAllKandas, getKandaBySlug, getTranslations } from "@/lib/content";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { resolveLocale } from "@/lib/utils";

export function generateStaticParams() {
  const kandas = getAllKandas();
  return ["ml", "en"].flatMap((locale) =>
    kandas.map((k) => ({ locale, slug: k.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = resolveLocale(raw);
  const kanda = getKandaBySlug(slug);
  if (!kanda) return {};

  return buildPageMetadata({
    locale,
    path: `/kandas/${kanda.slug}`,
    title: locale === "en" ? kanda.title.en : kanda.title.ml,
    description:
      locale === "en" ? kanda.shortDescription.en : kanda.shortDescription.ml,
    image: kanda.image.src,
  });
}

export default async function KandaDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = resolveLocale(raw);
  const t = getTranslations(locale);
  const kanda = getKandaBySlug(slug);

  if (!kanda) {
    notFound();
  }

  const allKandas = getAllKandas();
  const prevKanda = allKandas.find((k) => k.number === kanda.number - 1);
  const nextKanda = allKandas.find((k) => k.number === kanda.number + 1);

  const title = locale === "en" ? kanda.title.en : kanda.title.ml;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: t.common.breadcrumbHome, url: localizedHref(locale, "") },
    { name: t.nav.kandas, url: localizedHref(locale, "/kandas") },
    { name: title, url: localizedHref(locale, `/kandas/${kanda.slug}`) },
  ]);

  return (
    <article className="py-10 sm:py-14 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <MainContainer className="max-w-5xl">
        <Breadcrumb
          items={[
            { label: t.common.breadcrumbHome, href: localizedHref(locale, "") },
            { label: t.nav.kandas, href: localizedHref(locale, "/kandas") },
            { label: title },
          ]}
        />

        <header className="space-y-4 mb-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full bg-[#E9DDC8] text-xs font-semibold text-[#702E32]">
              {String(kanda.number).padStart(2, "0")} • {t.kandas.kandaLabel}
            </span>
            <span className="font-en-heading text-xs uppercase tracking-[0.18em] text-[#8F6D30]">
              {locale === "en" ? kanda.title.ml : kanda.title.en}
            </span>
          </div>

          <h1 className="heading-section-ml font-bold text-[#382719]">{title}</h1>
          <p className="text-base sm:text-lg text-[#5D4B3B] leading-relaxed">
            {locale === "en"
              ? kanda.shortDescription.en
              : kanda.shortDescription.ml}
          </p>
        </header>

        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#DCCDB5] bg-[#E9DDC8] shadow-md mb-10">
          <Image
            src={kanda.image.src}
            alt={locale === "en" ? kanda.image.alt.en : kanda.image.alt.ml}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <section className="rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] p-6 sm:p-8 space-y-4">
              <p className="text-base text-[#382719] leading-relaxed">
                {locale === "en" ? kanda.overview.en : kanda.overview.ml}
              </p>
            </section>

            <section className="rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-bold text-[#382719]">
                {t.kandas.keyEventsTitle}
              </h2>
              <ul className="space-y-3">
                {(locale === "en"
                  ? kanda.keyEvents.en
                  : kanda.keyEvents.ml
                ).map((event) => (
                  <li key={event} className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#B18A45] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-sm sm:text-base text-[#5D4B3B] leading-relaxed">
                      {event}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] p-6 space-y-3">
              <h2 className="text-base font-bold text-[#382719]">
                {t.kandas.themesTitle}
              </h2>
              <div className="flex flex-wrap gap-2">
                {(locale === "en" ? kanda.themes.en : kanda.themes.ml).map(
                  (theme) => (
                    <span
                      key={theme}
                      className="px-3 py-1 rounded-full bg-[#F8F3E8] border border-[#DCCDB5] text-xs font-medium text-[#702E32]"
                    >
                      {theme}
                    </span>
                  ),
                )}
              </div>
            </div>

            <div className="rounded-2xl bg-[#E9DDC8]/60 border border-[#DCCDB5] p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-[#702E32]">
                <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
                <h2 className="text-sm font-bold">{t.kandas.traditionTitle}</h2>
              </div>
              <p className="text-xs sm:text-sm text-[#5D4B3B] leading-relaxed">
                {locale === "en"
                  ? kanda.traditionNote.en
                  : kanda.traditionNote.ml}
              </p>
            </div>
          </aside>
        </div>

        {/* Previous / Next Kanda Navigation */}
        <nav
          aria-label="Kanda sequence navigation"
          className="mt-12 pt-8 border-t border-[#DCCDB5] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
        >
          {prevKanda ? (
            <Link
              href={localizedHref(locale, `/kandas/${prevKanda.slug}`)}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#FFFDF7] border border-[#DCCDB5] hover:border-[#B18A45] text-sm font-medium text-[#382719] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-[#702E32]" aria-hidden="true" />
              <span>
                {locale === "en" ? prevKanda.title.en : prevKanda.title.ml}
              </span>
            </Link>
          ) : (
            <span />
          )}

          {nextKanda && (
            <Link
              href={localizedHref(locale, `/kandas/${nextKanda.slug}`)}
              className="inline-flex items-center justify-end gap-2 px-4 py-3 rounded-xl bg-[#FFFDF7] border border-[#DCCDB5] hover:border-[#B18A45] text-sm font-medium text-[#382719] transition-colors"
            >
              <span>
                {locale === "en" ? nextKanda.title.en : nextKanda.title.ml}
              </span>
              <ArrowRight className="w-4 h-4 text-[#702E32]" aria-hidden="true" />
            </Link>
          )}
        </nav>
      </MainContainer>
    </article>
  );
}
