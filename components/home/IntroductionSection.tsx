import Image from "next/image";
import { OrnamentalDivider } from "@/components/common/OrnamentalDivider";
import { MainContainer } from "@/components/layout/MainContainer";
import type { Translations } from "@/data/translations/ml";

interface IntroductionSectionProps {
  t: Translations;
}

export function IntroductionSection({ t }: IntroductionSectionProps) {
  return (
    <section
      id="introduction"
      aria-labelledby="intro-heading"
      className="py-16 md:py-24 bg-[#F8F3E8]"
    >
      <MainContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Traditional Supporting Illustration */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative rounded-2xl p-2 bg-[#FFFDF7] border border-[#DCCDB5] shadow-md">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                <Image
                  src="/images/intro-heritage.jpg"
                  alt={t.intro.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Editorial Narrative */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-5">
            <div className="space-y-2">
              <p className="font-en-heading text-xs sm:text-sm uppercase tracking-[0.2em] text-[#8F6D30] font-medium">
                {t.intro.subtitle}
              </p>
              <h2
                id="intro-heading"
                className="heading-section-ml font-bold text-[#382719]"
              >
                {t.intro.heading}
              </h2>
            </div>

            <OrnamentalDivider className="justify-start py-1" />

            <div className="space-y-4 text-base text-[#5D4B3B] leading-relaxed max-w-2xl">
              <p>{t.intro.paragraph1}</p>
              <p>{t.intro.paragraph2}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3">
              {t.intro.highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl bg-[#FFFDF7] border border-[#DCCDB5] p-4 space-y-1.5"
                >
                  <h3 className="text-sm font-semibold text-[#702E32]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#776653] leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </MainContainer>
    </section>
  );
}
