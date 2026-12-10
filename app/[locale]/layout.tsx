import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackToTop } from "@/components/common/BackToTop";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { getTranslations } from "@/lib/content";
import { buildPageMetadata, buildWebsiteJsonLd } from "@/lib/seo";
import { isValidLocale } from "@/lib/utils";
import type { Locale } from "@/types";

export function generateStaticParams() {
  return [{ locale: "ml" }, { locale: "en" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : "ml";
  return buildPageMetadata({ locale: resolvedLocale });
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const t = getTranslations(locale);
  const websiteJsonLd = buildWebsiteJsonLd(locale);

  return (
    <div lang={locale} className="min-h-screen flex flex-col bg-[#F8F3E8] text-[#382719]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <Header locale={locale} t={t} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer locale={locale} t={t} />
      <BackToTop label={t.common.backToTop} />
    </div>
  );
}
