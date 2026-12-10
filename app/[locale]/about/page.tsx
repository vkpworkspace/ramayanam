import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { OrnamentalDivider } from "@/components/common/OrnamentalDivider";
import { MainContainer } from "@/components/layout/MainContainer";
import { SITE_CONFIG, localizedHref } from "@/data/navigation";
import { getTranslations } from "@/lib/content";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { resolveLocale } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);
  const t = getTranslations(locale);
  return buildPageMetadata({
    locale,
    path: "/about",
    title: t.nav.about,
    description: t.footer.description,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);
  const t = getTranslations(locale);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: t.common.breadcrumbHome, url: localizedHref(locale, "") },
    { name: t.nav.about, url: localizedHref(locale, "/about") },
  ]);

  const isEn = locale === "en";

  return (
    <div className="py-10 sm:py-14 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <MainContainer className="max-w-5xl">
        <Breadcrumb
          items={[
            { label: t.common.breadcrumbHome, href: localizedHref(locale, "") },
            { label: t.nav.about },
          ]}
        />

        <header className="max-w-3xl space-y-3 mb-10">
          <p className="font-en-heading text-xs sm:text-sm uppercase tracking-[0.2em] text-[#8F6D30] font-medium">
            {t.site.tagline}
          </p>
          <h1 className="heading-section-ml font-bold text-[#382719]">
            {t.nav.about}
          </h1>
          <OrnamentalDivider className="justify-start py-1" />
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <div className="rounded-2xl p-2 bg-[#FFFDF7] border border-[#DCCDB5] shadow-md">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                <Image
                  src="/images/intro-heritage.jpg"
                  alt={t.intro.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <section className="rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-bold text-[#382719]">
                {isEn
                  ? "A Digital Cultural Home for Ramayanam"
                  : "രാമായണം — സാംസ്കാരികവും വിദ്യാഭ്യാസപരവുമായ ഒരു ഡിജിറ്റൽ ഇടം"}
              </h2>
              <p className="text-base text-[#5D4B3B] leading-relaxed">
                {t.footer.description}
              </p>
              <p className="text-base text-[#5D4B3B] leading-relaxed">
                {isEn
                  ? "Our editorial approach honors both classical Sanskrit texts (Valmiki Ramayana) and cherished Malayalam & regional traditions such as Thunchathu Ezhuthachan's Adhyathmaramayanam Kilippattu, clearly distinguishing primary narratives from regional retellings and reflective commentary."
                  : "വാല്മീകി രാമായണം പോലുള്ള മൂലകൃതികളെയും എഴുത്തച്ഛന്റെ അധ്യാത്മരാമായണം കിളിപ്പാട്ട് ഉൾപ്പെടെയുള്ള പ്രാദേശിക പാരമ്പര്യങ്ങളെയും ആദരവോടെ സമീപിക്കുന്നതോടൊപ്പം, പാരമ്പര്യകഥകളും വ്യാഖ്യാനങ്ങളും തമ്മിൽ വ്യക്തമായ വേർതിരിവ് പുലർത്തുന്നതാണ് ഞങ്ങളുടെ എഡിറ്റോറിയൽ സമീപനം."}
              </p>
            </section>

            <section className="rounded-2xl bg-[#E9DDC8]/60 border border-[#DCCDB5] p-6 space-y-3">
              <h2 className="text-lg font-bold text-[#382719]">
                {t.footer.contact}
              </h2>
              <p className="text-sm text-[#5D4B3B]">
                {isEn
                  ? "For editorial feedback, scholarly suggestions, or cultural collaborations:"
                  : "എഡിറ്റോറിയൽ അഭിപ്രായങ്ങൾക്കും പഠനപരമായ നിർദ്ദേശങ്ങൾക്കുമായി ബന്ധപ്പെടുക:"}
              </p>
              <p className="text-sm font-medium text-[#702E32]">
                {SITE_CONFIG.contactEmail}
              </p>
            </section>

            <div className="flex flex-wrap gap-3">
              <Link
                href={localizedHref(locale, "/kandas")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#702E32] hover:bg-[#5A2327] text-sm font-medium text-[#FFFDF7] transition-colors"
              >
                <span>{t.kandas.viewAllCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href={localizedHref(locale, "/articles")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FFFDF7] border border-[#B18A45] hover:bg-[#E9DDC8]/60 text-sm font-medium text-[#382719] transition-colors"
              >
                <span>{t.articles.viewAllCta}</span>
              </Link>
            </div>
          </div>
        </div>
      </MainContainer>
    </div>
  );
}
