import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/navigation";
import { getTranslations } from "@/lib/content";
import type { Article, Locale } from "@/types";

interface MetadataOptions {
  locale: Locale;
  path?: string;
  title?: string;
  description?: string;
  image?: string;
  type?: "website" | "article";
}

export function buildPageMetadata({
  locale,
  path = "",
  title,
  description,
  image = "/images/hero-rama.jpg",
  type = "website",
}: MetadataOptions): Metadata {
  const t = getTranslations(locale);
  const normalizedPath = path ? (path.startsWith("/") ? path : `/${path}`) : "";
  const canonicalPath = `/${locale}${normalizedPath}`;
  const alternateMl = `/ml${normalizedPath}`;
  const alternateEn = `/en${normalizedPath}`;

  const pageTitle = title ? `${title} | ${t.site.brandName}` : t.site.defaultTitle;
  const pageDescription = description || t.site.defaultDescription;

  return {
    metadataBase: new URL(SITE_CONFIG.baseUrl),
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical: canonicalPath,
      languages: {
        ml: alternateMl,
        en: alternateEn,
        "x-default": alternateMl,
      },
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: canonicalPath,
      siteName: `${t.site.brandName} | ${t.site.brandEnglish}`,
      locale: locale === "ml" ? "ml_IN" : "en_US",
      type,
      images: [
        {
          url: image,
          width: 1200,
          height: 675,
          alt: pageTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [image],
    },
  };
}

export function buildWebsiteJsonLd(locale: Locale) {
  const t = getTranslations(locale);
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${t.site.brandName} | ${t.site.brandEnglish}`,
    description: t.site.defaultDescription,
    url: `${SITE_CONFIG.baseUrl}/${locale}`,
    inLanguage: locale === "ml" ? "ml-IN" : "en-US",
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; url: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.baseUrl}${item.url}`,
    })),
  };
}

export function buildArticleJsonLd(article: Article, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: locale === "en" ? article.title.en : article.title.ml,
    description: locale === "en" ? article.excerpt.en : article.excerpt.ml,
    datePublished: article.publishedAt,
    author: {
      "@type": "Organization",
      name: locale === "en" ? article.author.en : article.author.ml,
    },
    image: `${SITE_CONFIG.baseUrl}${article.image.src}`,
    inLanguage: locale === "ml" ? "ml-IN" : "en-US",
    mainEntityOfPage: `${SITE_CONFIG.baseUrl}/${locale}/articles/${article.slug}`,
  };
}
