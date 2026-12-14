import type { Locale } from "@/types";

export interface NavItem {
  key: "home" | "kandas" | "personalities" | "episodes" | "articles" | "specials";
  path: string;
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  { key: "home", path: "" },
  { key: "kandas", path: "/kandas" },
  { key: "personalities", path: "/personalities" },
  { key: "episodes", path: "/episodes" },
  { key: "articles", path: "/articles" },
  { key: "specials", path: "/stories" },
];

export const SITE_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://ramayanam.example",
  contactEmail: "ramayanam.malayalam@gmail.com",
  socialLinks: [
    {
      name: "YouTube",
      href:
        process.env.NEXT_PUBLIC_YOUTUBE_URL ||
        "https://www.youtube.com/@ramayanam.malayalam",
    },
    {
      name: "Facebook",
      href:
        process.env.NEXT_PUBLIC_FACEBOOK_URL ||
        "https://www.facebook.com/adhyathmikaramayanam/",
    },
    {
      name: "Instagram",
      href:
        process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
        "https://www.instagram.com/ramayanam.malayalam/?hl=en",
    },
  ],
};

export function localizedHref(locale: Locale, path: string): string {
  if (!path || path === "/") {
    return `/${locale}`;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${normalized}`;
}
