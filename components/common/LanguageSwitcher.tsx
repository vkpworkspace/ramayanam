"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import type { Locale } from "@/types";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  locale: Locale;
  label: string;
  ariaLabel: string;
  className?: string;
}

export function LanguageSwitcher({
  locale,
  label,
  ariaLabel,
  className,
}: LanguageSwitcherProps) {
  const pathname = usePathname() || `/${locale}`;
  const targetLocale: Locale = locale === "ml" ? "en" : "ml";

  const switchedPath = pathname.startsWith(`/${locale}`)
    ? `/${targetLocale}${pathname.slice(locale.length + 1)}`
    : `/${targetLocale}`;

  return (
    <Link
      href={switchedPath || `/${targetLocale}`}
      aria-label={ariaLabel}
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#DCCDB5] bg-[#FFFDF7] hover:bg-[#E9DDC8]/60 hover:border-[#B18A45] text-xs sm:text-sm font-medium text-[#382719] transition-colors min-h-[36px]",
        className,
      )}
    >
      <Languages className="w-3.5 h-3.5 text-[#B18A45]" aria-hidden="true" />
      <span>{label}</span>
    </Link>
  );
}
