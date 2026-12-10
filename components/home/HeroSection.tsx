"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { KodandaBow } from "@/components/common/KodandaBow";
import { MainContainer } from "@/components/layout/MainContainer";
import { localizedHref } from "@/data/navigation";
import type { Translations } from "@/data/translations/ml";
import type { Locale } from "@/types";

interface HeroSectionProps {
  locale: Locale;
  t: Translations;
}

export function HeroSection({ locale, t }: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#F8F3E8] via-[#F4ECDC] to-[#E9DDC8]/55 border-b border-[#DCCDB5]"
    >
      {/* Subtle temple sunrise atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 72% 32%, rgba(177, 138, 69, 0.16), transparent 55%), radial-gradient(circle at 20% 25%, rgba(233, 221, 200, 0.7), transparent 50%)",
        }}
      />

      {/* Subtle distant temple arch silhouette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#E9DDC8]/40 to-transparent"
      />

      {/* Signature Visual Identity: Vertical Kodanda Bow on Desktop (far left) */}
      <div
        aria-hidden="true"
        className="hidden lg:flex items-center absolute left-2 xl:left-6 inset-y-0 z-10 pointer-events-none"
      >
        <KodandaBow variant="desktop" />
      </div>

      {/* Tablet Kodanda Bow (reduced size & prominence) */}
      <div
        aria-hidden="true"
        className="hidden md:flex lg:hidden items-center absolute left-1 inset-y-0 z-10 pointer-events-none"
      >
        <KodandaBow variant="tablet" />
      </div>

      <MainContainer className="relative z-20 py-10 sm:py-14 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center md:pl-14 lg:pl-20 xl:pl-24">
          {/* Left / Center Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7 text-center lg:text-left space-y-5"
          >
            {/* Mobile Decorative Kodanda Bow (non-overlapping flow) */}
            <div className="flex justify-center md:hidden pb-1">
              <KodandaBow variant="mobile" />
            </div>

            <p className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFFDF7]/90 border border-[#DCCDB5] text-xs sm:text-sm font-medium text-[#702E32] tracking-wide shadow-xs">
              <span>{t.hero.introLabel}</span>
            </p>

            <div className="space-y-2.5">
              <h1
                id="hero-heading"
                className="heading-hero-ml font-bold text-[#382719] tracking-tight"
              >
                {t.hero.heading}
              </h1>
              <p className="font-en-heading text-lg sm:text-xl md:text-2xl text-[#8F6D30] font-medium">
                {t.hero.englishSubtitle}
              </p>
            </div>

            <p className="text-base sm:text-lg text-[#5D4B3B] leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {t.hero.description}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 pt-2">
              <Link
                href={localizedHref(locale, "/kandas")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#702E32] hover:bg-[#5A2327] text-[#FFFDF7] font-medium text-sm sm:text-base shadow-sm transition-colors min-h-[48px]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href={localizedHref(locale, "/personalities")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#FFFDF7] hover:bg-[#E9DDC8]/70 border border-[#B18A45]/70 text-[#382719] font-medium text-sm sm:text-base transition-colors min-h-[48px]"
              >
                <Sparkles className="w-4 h-4 text-[#B18A45]" aria-hidden="true" />
                <span>{t.hero.secondaryCta}</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Lord Rama Devotional Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[400px]">
              {/* Soft golden halo behind portrait */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-t-[180px] rounded-b-3xl bg-gradient-to-b from-[#B18A45]/25 via-[#E9DDC8]/40 to-transparent blur-xl"
              />
              {/* Temple Arch Portrait Frame */}
              <div className="relative rounded-t-[170px] rounded-b-2xl p-2 sm:p-2.5 bg-[#FFFDF7] border border-[#B18A45]/70 shadow-xl">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[160px] rounded-b-xl border border-[#DCCDB5]">
                  <Image
                    src="/images/hero-rama.jpg"
                    alt={t.hero.portraitAlt}
                    fill
                    priority
                    sizes="(max-width: 640px) 320px, (max-width: 1024px) 360px, 400px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </MainContainer>
    </section>
  );
}
