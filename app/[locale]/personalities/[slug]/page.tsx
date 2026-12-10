import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Info, Sparkles } from "lucide-react";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { MainContainer } from "@/components/layout/MainContainer";
import { localizedHref } from "@/data/navigation";
import {
  getAllKandas,
  getAllPersonalities,
  getPersonalityBySlug,
  getTranslations,
} from "@/lib/content";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { resolveLocale } from "@/lib/utils";

export function generateStaticParams() {
  const people = getAllPersonalities();
  return ["ml", "en"].flatMap((locale) =>
    people.map((p) => ({ locale, slug: p.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = resolveLocale(raw);
  const person = getPersonalityBySlug(slug);
  if (!person) return {};

  return buildPageMetadata({
    locale,
    path: `/personalities/${person.slug}`,
    title: locale === "en" ? person.name.en : person.name.ml,
    description: locale === "en" ? person.shortIntro.en : person.shortIntro.ml,
    image: person.image.src,
  });
}

export default async function PersonalityDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = resolveLocale(raw);
  const t = getTranslations(locale);
  const person = getPersonalityBySlug(slug);

  if (!person) {
    notFound();
  }

  const allKandas = getAllKandas();
  const associatedKandas = allKandas.filter((k) =>
    person.associatedKandas.includes(k.slug),
  );

  const name = locale === "en" ? person.name.en : person.name.ml;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: t.common.breadcrumbHome, url: localizedHref(locale, "") },
    { name: t.nav.personalities, url: localizedHref(locale, "/personalities") },
    { name, url: localizedHref(locale, `/personalities/${person.slug}`) },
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
            {
              label: t.nav.personalities,
              href: localizedHref(locale, "/personalities"),
            },
            { label: name },
          ]}
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Portrait */}
          <div className="md:col-span-5">
            <div className="rounded-2xl p-2 bg-[#FFFDF7] border border-[#B18A45]/60 shadow-lg">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#E9DDC8]">
                <Image
                  src={person.image.src}
                  alt={locale === "en" ? person.image.alt.en : person.image.alt.ml}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Profile Content */}
          <div className="md:col-span-7 space-y-6">
            <header className="space-y-2.5">
              <p className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E9DDC8] text-xs font-semibold text-[#702E32]">
                <Sparkles className="w-3.5 h-3.5 text-[#B18A45]" aria-hidden="true" />
                {locale === "en" ? person.epithet.en : person.epithet.ml}
              </p>

              <h1 className="heading-section-ml font-bold text-[#382719]">{name}</h1>
              <p className="font-en-heading text-sm uppercase tracking-wider text-[#8F6D30]">
                {locale === "en" ? person.name.ml : person.name.en}
              </p>
              <p className="text-base font-medium text-[#702E32]">
                {locale === "en" ? person.role.en : person.role.ml}
              </p>
            </header>

            <div className="rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] p-6 space-y-4">
              <p className="text-base text-[#382719] leading-relaxed">
                {locale === "en" ? person.biography.en : person.biography.ml}
              </p>
            </div>

            {/* Qualities */}
            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#382719]">
                {t.personalities.qualitiesTitle}
              </h2>
              <div className="flex flex-wrap gap-2">
                {(locale === "en"
                  ? person.qualities.en
                  : person.qualities.ml
                ).map((q) => (
                  <span
                    key={q}
                    className="px-3.5 py-1.5 rounded-full bg-[#FFFDF7] border border-[#B18A45]/60 text-xs sm:text-sm font-medium text-[#382719]"
                  >
                    {q}
                  </span>
                ))}
              </div>
            </section>

            {/* Associated Kandas */}
            {associatedKandas.length > 0 && (
              <section className="space-y-3">
                <h2 className="text-lg font-bold text-[#382719]">
                  {t.personalities.kandasTitle}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {associatedKandas.map((kanda) => (
                    <Link
                      key={kanda.id}
                      href={localizedHref(locale, `/kandas/${kanda.slug}`)}
                      className="px-3.5 py-1.5 rounded-xl bg-[#E9DDC8]/70 hover:bg-[#E9DDC8] border border-[#DCCDB5] text-xs sm:text-sm font-medium text-[#702E32] transition-colors"
                    >
                      {locale === "en" ? kanda.title.en : kanda.title.ml}
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Tradition Context */}
            <aside className="rounded-2xl bg-[#E9DDC8]/60 border border-[#DCCDB5] p-5 space-y-2">
              <div className="flex items-center gap-2 text-[#702E32]">
                <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
                <h2 className="text-sm font-bold">
                  {t.personalities.traditionTitle}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#5D4B3B] leading-relaxed">
                {locale === "en"
                  ? person.traditionNote.en
                  : person.traditionNote.ml}
              </p>
            </aside>
          </div>
        </div>
      </MainContainer>
    </article>
  );
}
