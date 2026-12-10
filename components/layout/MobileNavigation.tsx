"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { MAIN_NAV_ITEMS, localizedHref } from "@/data/navigation";
import type { Translations } from "@/data/translations/ml";
import type { Locale } from "@/types";
import { cn } from "@/lib/utils";

interface MobileNavigationProps {
  locale: Locale;
  t: Translations;
  isOpen: boolean;
  pathname: string;
  onClose: () => void;
}

export function MobileNavigation({
  locale,
  t,
  isOpen,
  pathname,
  onClose,
}: MobileNavigationProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      className="fixed inset-0 z-50 lg:hidden flex justify-end bg-[#382719]/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.menuOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xs h-full bg-[#F8F3E8] border-l border-[#DCCDB5] shadow-2xl flex flex-col justify-between p-6 overflow-y-auto">
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-[#DCCDB5]">
            <div className="flex items-center gap-2.5">
              <Image
                src="/logos/ramayanam-mark.png"
                alt={`${t.site.brandName} logo`}
                width={40}
                height={40}
                className="w-10 h-10 rounded-lg shrink-0"
              />
              <div>
                <p className="text-lg font-bold text-[#382719] leading-tight">
                  {t.site.brandName}
                </p>
                <p className="font-en-body text-[10px] tracking-wider uppercase text-[#776653]">
                  {t.site.tagline}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.nav.menuClose}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#DCCDB5] bg-[#FFFDF7] text-[#382719] hover:bg-[#E9DDC8] transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="mt-6">
            <ul className="space-y-1.5">
              {MAIN_NAV_ITEMS.map((item) => {
                const href = localizedHref(locale, item.path);
                const isActive =
                  item.path === ""
                    ? pathname === `/${locale}` || pathname === `/${locale}/`
                    : pathname.startsWith(href);

                return (
                  <li key={item.key}>
                    <Link
                      href={href}
                      onClick={onClose}
                      className={cn(
                        "flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors min-h-[44px]",
                        isActive
                          ? "bg-[#702E32] text-[#FFFDF7]"
                          : "text-[#382719] hover:bg-[#E9DDC8]/70",
                      )}
                    >
                      <span>{t.nav[item.key]}</span>
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  href={localizedHref(locale, "/lessons")}
                  onClick={onClose}
                  className={cn(
                    "flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors min-h-[44px]",
                    pathname.startsWith(localizedHref(locale, "/lessons"))
                      ? "bg-[#702E32] text-[#FFFDF7]"
                      : "text-[#382719] hover:bg-[#E9DDC8]/70",
                  )}
                >
                  <span>{t.nav.lessons}</span>
                </Link>
              </li>
              <li>
                <Link
                  href={localizedHref(locale, "/about")}
                  onClick={onClose}
                  className={cn(
                    "flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors min-h-[44px]",
                    pathname.startsWith(localizedHref(locale, "/about"))
                      ? "bg-[#702E32] text-[#FFFDF7]"
                      : "text-[#382719] hover:bg-[#E9DDC8]/70",
                  )}
                >
                  <span>{t.nav.about}</span>
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="pt-6 border-t border-[#DCCDB5] space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#776653]">
              {locale === "ml" ? "ഭാഷ മാറ്റുക" : "Language"}
            </span>
            <LanguageSwitcher
              locale={locale}
              label={t.nav.switchLanguage}
              ariaLabel={t.nav.switchLanguageAria}
            />
          </div>
          <p className="text-xs text-[#776653] leading-relaxed">
            {t.site.brandName} • {t.site.brandEnglish}
          </p>
        </div>
      </div>
    </div>
  );
}
