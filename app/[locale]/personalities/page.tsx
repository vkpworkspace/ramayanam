import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { OrnamentalDivider } from "@/components/common/OrnamentalDivider";
import { MainContainer } from "@/components/layout/MainContainer";
import { PersonalityDirectory } from "@/components/personalities/PersonalityDirectory";
import { localizedHref } from "@/data/navigation";
import { getAllPersonalities, getTranslations } from "@/lib/content";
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
    path: "/personalities",
    title: t.personalities.heading,
    description: t.personalities.introText,
  });
}

export default async function PersonalitiesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);
  const t = getTranslations(locale);
  const personalities = getAllPersonalities();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: t.common.breadcrumbHome, url: localizedHref(locale, "") },
    { name: t.nav.personalities, url: localizedHref(locale, "/personalities") },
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
            { label: t.nav.personalities },
          ]}
        />

        <header className="max-w-3xl space-y-3 mb-10">
          <p className="font-en-heading text-xs sm:text-sm uppercase tracking-[0.2em] text-[#8F6D30] font-medium">
            {t.personalities.subtitle}
          </p>
          <h1 className="heading-section-ml font-bold text-[#382719]">
            {t.personalities.heading}
          </h1>
          <OrnamentalDivider className="justify-start py-1" />
          <p className="text-base text-[#5D4B3B] leading-relaxed">
            {t.personalities.introText}
          </p>
        </header>

        <PersonalityDirectory
          locale={locale}
          t={t}
          personalities={personalities}
        />
      </MainContainer>
    </div>
  );
}
