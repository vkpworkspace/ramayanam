import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Crown,
  Flame,
  HeartHandshake,
  Scale,
  ScrollText,
  Shield,
  Users,
} from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MainContainer } from "@/components/layout/MainContainer";
import { localizedHref } from "@/data/navigation";
import type { Translations } from "@/data/translations/ml";
import type { Lesson, Locale } from "@/types";

interface LifeLessonsProps {
  locale: Locale;
  t: Translations;
  lessons: Lesson[];
}

function LessonIcon({ name }: { name: string }) {
  const props = { className: "w-5 h-5 text-[#702E32]", "aria-hidden": true as const };
  switch (name) {
    case "Scale":
      return <Scale {...props} />;
    case "Users":
      return <Users {...props} />;
    case "ScrollText":
      return <ScrollText {...props} />;
    case "HeartHandshake":
      return <HeartHandshake {...props} />;
    case "Flame":
      return <Flame {...props} />;
    case "Shield":
      return <Shield {...props} />;
    case "Compass":
      return <Compass {...props} />;
    case "Crown":
      return <Crown {...props} />;
    default:
      return <Scale {...props} />;
  }
}

export function LifeLessons({ locale, t, lessons }: LifeLessonsProps) {
  return (
    <section
      id="lessons"
      aria-labelledby="lessons-heading"
      className="py-16 md:py-24 bg-[#F8F3E8]"
    >
      <MainContainer>
        <SectionHeading
          title={t.lessons.heading}
          subtitle={t.lessons.subtitle}
          description={t.lessons.introText}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {lessons.map((lesson) => (
            <article
              key={lesson.id}
              className="flex flex-col justify-between rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] hover:border-[#B18A45] p-5 sm:p-6 shadow-xs hover:shadow-md transition-all duration-300 space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#F8F3E8] border border-[#B18A45]/50">
                    <LessonIcon name={lesson.iconName} />
                  </span>
                  <span className="font-en-heading text-sm font-semibold text-[#B18A45]">
                    {String(lesson.number).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#382719]">
                  {locale === "en" ? lesson.title.en : lesson.title.ml}
                </h3>

                <p className="text-xs font-medium text-[#8F6D30]">
                  {locale === "en" ? lesson.subtitle.en : lesson.subtitle.ml}
                </p>

                <p className="text-sm text-[#776653] leading-relaxed">
                  {locale === "en" ? lesson.summary.en : lesson.summary.ml}
                </p>
              </div>

              <div className="pt-3 border-t border-[#DCCDB5]/70 space-y-2">
                <p className="text-xs text-[#776653]">
                  <span className="font-medium text-[#382719]">
                    {t.lessons.connectedPersonalityLabel}:{" "}
                  </span>
                  {locale === "en"
                    ? lesson.connectedPersonality.en
                    : lesson.connectedPersonality.ml}
                </p>
                <Link
                  href={localizedHref(locale, lesson.connectedStoryHref)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#702E32] hover:text-[#5A2327]"
                >
                  <span>
                    {locale === "en"
                      ? lesson.connectedStoryTitle.en
                      : lesson.connectedStoryTitle.ml}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href={localizedHref(locale, "/lessons")}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#B18A45] bg-[#FFFDF7] hover:bg-[#E9DDC8]/70 text-sm font-medium text-[#382719] transition-colors"
          >
            <span>{t.lessons.viewAllCta}</span>
            <ArrowRight className="w-4 h-4 text-[#702E32]" aria-hidden="true" />
          </Link>
        </div>
      </MainContainer>
    </section>
  );
}
