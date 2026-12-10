"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { localizedHref } from "@/data/navigation";
import type { Translations } from "@/data/translations/ml";
import type { Locale, Personality, PersonalityGroup } from "@/types";
import { cn } from "@/lib/utils";

interface PersonalityDirectoryProps {
  locale: Locale;
  t: Translations;
  personalities: Personality[];
}

export function PersonalityDirectory({
  locale,
  t,
  personalities,
}: PersonalityDirectoryProps) {
  const [group, setGroup] = useState<"all" | PersonalityGroup>("all");

  const filters: Array<{ key: "all" | PersonalityGroup; label: string }> = [
    { key: "all", label: t.personalities.filterAll },
    { key: "core", label: t.personalities.filterCore },
    { key: "ayodhya", label: t.personalities.filterAyodhya },
    { key: "vanara-lanka", label: t.personalities.filterVanaraLanka },
    { key: "devotees-sages", label: t.personalities.filterDevotees },
  ];

  const filtered =
    group === "all"
      ? personalities
      : personalities.filter((p) => p.group === group);

  return (
    <div className="space-y-8">
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label={t.personalities.heading}
      >
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            role="tab"
            aria-selected={group === f.key}
            onClick={() => setGroup(f.key)}
            className={cn(
              "px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors min-h-[40px]",
              group === f.key
                ? "bg-[#702E32] text-[#FFFDF7] border-[#702E32]"
                : "bg-[#FFFDF7] text-[#382719] border-[#DCCDB5] hover:border-[#B18A45] hover:bg-[#E9DDC8]/50",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((person) => (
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
                <h2 className="text-xl font-bold text-[#382719] group-hover:text-[#702E32] transition-colors">
                  {locale === "en" ? person.name.en : person.name.ml}
                </h2>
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
    </div>
  );
}
