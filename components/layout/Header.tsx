"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search } from "lucide-react";
import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { SearchDialog } from "@/components/common/SearchDialog";
import { MainContainer } from "@/components/layout/MainContainer";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { MAIN_NAV_ITEMS, localizedHref } from "@/data/navigation";
import type { Translations } from "@/data/translations/ml";
import type { Locale } from "@/types";
import { cn } from "@/lib/utils";

interface HeaderProps {
  locale: Locale;
  t: Translations;
}

export function Header({ locale, t }: HeaderProps) {
  const pathname = usePathname() || `/${locale}`;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300 border-b",
          scrolled
            ? "bg-[#F8F3E8]/95 backdrop-blur-md border-[#DCCDB5] shadow-sm"
            : "bg-[#F8F3E8]/85 backdrop-blur-sm border-[#DCCDB5]/60",
        )}
      >
        <MainContainer className="px-3 sm:px-6 lg:px-6">
          <div className="flex items-center justify-between h-16 sm:h-[74px] gap-2 lg:gap-3">
            {/* Brand Logo + Responsive Lockups */}
            <Link
              href={localizedHref(locale, "")}
              className="flex items-center gap-2 sm:gap-3 min-w-0 shrink group"
              aria-label={`${t.site.brandName} - ${t.site.brandEnglish}`}
            >
              {/* Mobile Compact Icon Mark (< md) */}
              <div className="flex md:hidden items-center gap-2 min-w-0">
                <Image
                  src="/logos/ramayanam-mark.png"
                  alt=""
                  width={40}
                  height={40}
                  priority
                  className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-lg transition-transform duration-300 group-hover:scale-105"
                />
                <div className="flex flex-col justify-center gap-0.5 min-w-0">
                  <span className="block text-base sm:text-xl font-bold text-[#382719] tracking-tight leading-tight truncate">
                    {t.site.brandName}
                  </span>
                  <span className="block font-en-body text-[8.5px] sm:text-[10px] tracking-[0.04em] sm:tracking-[0.08em] text-[#776653] uppercase whitespace-nowrap leading-none">
                    {t.site.tagline}
                  </span>
                </div>
              </div>

              {/* Tablet & Desktop Wide Emblem Lockup (md+) */}
              <div className="hidden md:flex items-center gap-3 shrink-0">
                <Image
                  src="/logos/ramayanam-tagline.png"
                  alt={`${t.site.brandName} | ${t.site.brandEnglish} — ${t.site.tagline}`}
                  width={160}
                  height={130}
                  priority
                  className="h-14 lg:h-[62px] xl:h-[66px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
            </Link>

            {/* Primary Desktop Navigation */}
            <nav aria-label="Main navigation" className="hidden lg:flex items-center min-w-0">
              <ul className="flex items-center gap-0.5 xl:gap-1.5">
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
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "px-1.5 xl:px-3 py-2 rounded-lg text-[12px] xl:text-sm font-medium transition-colors relative whitespace-nowrap",
                          isActive
                            ? "text-[#702E32] bg-[#E9DDC8]/70"
                            : "text-[#382719] hover:text-[#702E32] hover:bg-[#E9DDC8]/45",
                        )}
                      >
                        {t.nav[item.key]}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <LanguageSwitcher
                locale={locale}
                label={t.nav.switchLanguage}
                ariaLabel={t.nav.switchLanguageAria}
                className="hidden sm:inline-flex lg:px-2.5 xl:px-3"
              />

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label={t.nav.searchLabel}
                title={`${t.nav.searchLabel} (⌘K)`}
                className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#DCCDB5] bg-[#FFFDF7] text-[#382719] hover:border-[#B18A45] hover:bg-[#E9DDC8]/60 transition-colors"
              >
                <Search className="w-4 h-4 text-[#702E32]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label={t.nav.menuOpen}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation-drawer"
                className="inline-flex lg:hidden items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#DCCDB5] bg-[#FFFDF7] text-[#382719] hover:border-[#B18A45] hover:bg-[#E9DDC8]/60 transition-colors"
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </MainContainer>
      </header>

      <MobileNavigation
        locale={locale}
        t={t}
        isOpen={mobileOpen}
        pathname={pathname}
        onClose={() => setMobileOpen(false)}
      />

      <SearchDialog
        locale={locale}
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        strings={t.search}
      />
    </>
  );
}
