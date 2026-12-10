"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import { localizedHref } from "@/data/navigation";
import { searchContent } from "@/lib/search";
import type { Locale } from "@/types";

interface SearchDialogProps {
  locale: Locale;
  isOpen: boolean;
  onClose: () => void;
  strings: {
    title: string;
    subtitle: string;
    placeholder: string;
    clear: string;
    close: string;
    emptyTitle: string;
    emptyDescription: string;
    initialPrompt: string;
    resultsCount: string;
  };
}

export function SearchDialog({
  locale,
  isOpen,
  onClose,
  strings,
}: SearchDialogProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => searchContent(query), [query]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#382719]/50 backdrop-blur-sm px-4 pt-16 sm:pt-24 pb-8 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-dialog-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-2xl rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#DCCDB5] bg-[#F8F3E8]">
          <div>
            <h2
              id="search-dialog-title"
              className="text-base sm:text-lg font-semibold text-[#382719]"
            >
              {strings.title}
            </h2>
            <p className="text-xs text-[#776653]">{strings.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={strings.close}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#776653] hover:text-[#382719] hover:bg-[#E9DDC8] transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 sm:p-5 border-b border-[#DCCDB5]">
          <div className="relative flex items-center">
            <Search
              className="w-4 h-4 text-[#B18A45] absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={strings.placeholder}
              aria-label={strings.title}
              className="w-full pl-10 pr-20 py-3 rounded-xl border border-[#DCCDB5] bg-[#F8F3E8]/60 text-sm sm:text-base text-[#382719] placeholder:text-[#776653]/70 focus:border-[#B18A45] focus:outline-none"
            />
            {query.trim().length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  inputRef.current?.focus();
                }}
                className="absolute right-2.5 px-2.5 py-1 rounded-md text-xs font-medium text-[#702E32] hover:bg-[#E9DDC8] transition-colors"
              >
                {strings.clear}
              </button>
            )}
          </div>
        </div>

        <div className="max-h-[58vh] overflow-y-auto p-4 sm:p-5">
          {query.trim().length === 0 ? (
            <p className="text-sm text-[#776653] text-center py-8">
              {strings.initialPrompt}
            </p>
          ) : results.length === 0 ? (
            <div className="text-center py-10 px-4">
              <p className="text-base font-semibold text-[#382719] mb-1">
                {strings.emptyTitle}
              </p>
              <p className="text-sm text-[#776653]">{strings.emptyDescription}</p>
            </div>
          ) : (
            <div>
              <p className="text-xs font-medium text-[#776653] mb-3">
                {results.length} {strings.resultsCount}
              </p>
              <ul className="space-y-2.5">
                {results.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={localizedHref(locale, item.href)}
                      onClick={onClose}
                      className="flex items-start justify-between gap-3 p-3.5 rounded-xl border border-[#DCCDB5]/70 bg-[#F8F3E8]/40 hover:bg-[#E9DDC8]/50 hover:border-[#B18A45] transition-colors group"
                    >
                      <div className="min-w-0">
                        <span className="inline-block text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#E9DDC8] text-[#702E32] mb-1.5">
                          {locale === "en" ? item.badge.en : item.badge.ml}
                        </span>
                        <h3 className="text-sm sm:text-base font-semibold text-[#382719] group-hover:text-[#702E32] transition-colors">
                          {locale === "en" ? item.title.en : item.title.ml}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#776653] line-clamp-2 mt-0.5">
                          {locale === "en" ? item.description.en : item.description.ml}
                        </p>
                      </div>
                      <ArrowRight
                        className="w-4 h-4 text-[#B18A45] shrink-0 mt-1 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
