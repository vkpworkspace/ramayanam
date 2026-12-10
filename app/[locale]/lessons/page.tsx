import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { OrnamentalDivider } from "@/components/common/OrnamentalDivider";
import { MainContainer } from "@/components/layout/MainContainer";
import { localizedHref } from "@/data/navigation";
import { getAllLessons, getTranslations } from "@/lib/content";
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
    path: "/lessons",
    title: t.lessons.heading,
    description: t.lessons.introText,
  });
}

export default async function LessonsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);
  const t = getTranslations(locale);
  const lessons = getAllLessons();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: t.common.breadcrumbHome, url: localizedHref(locale, "") },
    { name: t.lessons.heading, url: localizedHref(locale, "/lessons") },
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
            { label: t.lessons.heading },
          ]}
        />

        <header className="max-w-3xl space-y-3 mb-10">
          <p className="font-en-heading text-xs sm:text-sm uppercase tracking-[0.2em] text-[#8F6D30] font-medium">
            {t.lessons.subtitle}
          </p>
          <h1 className="heading-section-ml font-bold text-[#382719]">
            {t.lessons.heading}
          </h1>
          <OrnamentalDivider className="justify-start py-1" />
          <p className="text-base text-[#5D4B3B] leading-relaxed">
            {t.lessons.introText}
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {lessons.map((lesson) => (
            <article
              key={lesson.id}
              className="rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] hover:border-[#B18A45] p-6 sm:p-8 flex flex-col justify-between space-y-5 shadow-xs transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-en-heading text-sm font-semibold px-3 py-1 rounded-full bg-[#E9DDC8] text-[#702E32]">
                    {String(lesson.number).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-medium text-[#8F6D30]">
                    {locale === "en"
                      ? lesson.connectedPersonality.en
                      : lesson.connectedPersonality.ml}
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-[#382719]">
                  {locale === "en" ? lesson.title.en : lesson.title.ml}
                </h2>
                <p className="text-sm font-medium text-[#702E32]">
                  {locale === "en" ? lesson.subtitle.en : lesson.subtitle.ml}
                </p>
                <p className="text-sm sm:text-base text-[#5D4B3B] leading-relaxed">
                  {locale === "en" ? lesson.summary.en : lesson.summary.ml}
                </p>

                <div className="rounded-xl bg-[#F8F3E8] border border-[#DCCDB5] p-4 space-y-1">
                  <p className="text-xs font-semibold text-[#8F6D30]">
                    {t.lessons.reflectionLabel}
                  </p>
                  <p className="text-sm text-[#382719] leading-relaxed">
                    {locale === "en"
                      ? lesson.reflection.en
                      : lesson.reflection.ml}
                  </p>
                </div>
              </div>

              <Link
                href={localizedHref(locale, lesson.connectedStoryHref)}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#702E32] hover:text-[#5A2327] pt-3 border-t border-[#DCCDB5]"
              >
                <span>
                  {t.lessons.connectedStoryLabel}:{" "}
                  {locale === "en"
                    ? lesson.connectedStoryTitle.en
                    : lesson.connectedStoryTitle.ml}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </MainContainer>
    </div>
  );
}
