import type { Locale, LocalizedText } from "@/types";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function isValidLocale(value: string): value is Locale {
  return value === "ml" || value === "en";
}

export function resolveLocale(value: string | undefined): Locale {
  return value === "en" ? "en" : "ml";
}

export function tText(text: LocalizedText, locale: Locale): string {
  return locale === "en" ? text.en : text.ml;
}

export function formatDisplayDate(isoDate: string, locale: Locale): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat(locale === "ml" ? "ml-IN" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}
