import type { Metadata } from "next";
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
    path: "/privacy-policy",
    title: t.footer.privacy,
  });
}

export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);
  const t = getTranslations(locale);
  const isEn = locale === "en";

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: t.common.breadcrumbHome, url: localizedHref(locale, "") },
    { name: t.footer.privacy, url: localizedHref(locale, "/privacy-policy") },
  ]);

  return (
    <div className="py-10 sm:py-14 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <MainContainer className="max-w-4xl">
        <Breadcrumb
          items={[
            { label: t.common.breadcrumbHome, href: localizedHref(locale, "") },
            { label: t.footer.privacy },
          ]}
        />

        <header className="space-y-3 mb-8">
          <h1 className="heading-section-ml font-bold text-[#382719]">
            {t.footer.privacy}
          </h1>
          <OrnamentalDivider className="justify-start py-1" />
        </header>

        <div className="rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] p-6 sm:p-8 space-y-6 text-base text-[#5D4B3B] leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#382719]">
              {isEn ? "1. Informational Platform" : "1. വിവരശേഖരണം"}
            </h2>
            <p>
              {isEn
                ? "Ramayanam is an educational and cultural reading platform. We do not require user accounts, collect personal payment details, or sell visitor information."
                : "രാമായണം ഒരു സാംസ്കാരികവും വിദ്യാഭ്യാസപരവുമായ വായനാപ്ലാറ്റ്‌ഫോമാണ്. ഈ വെബ്സൈറ്റ് സന്ദർശിക്കുന്നവരിൽ നിന്ന് സ്വകാര്യ വിവരങ്ങളോ അക്കൗണ്ട് ലോഗിൻ വിവരങ്ങളോ നിർബന്ധിതമായി ശേഖരിക്കുന്നില്ല."}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#382719]">
              {isEn ? "2. Local Language & Search Experience" : "2. ഭാഷയും തിരച്ചിൽ സൗകര്യവും"}
            </h2>
            <p>
              {isEn
                ? "Language selection is handled cleanly via URL routes (/ml and /en), and search operates against curated content metadata without tracking profiles."
                : "ഭാഷാ തിരഞ്ഞെടുക്കൽ (/ml, /en) യു.ആർ.എൽ വഴിയാണ് പ്രവർത്തിക്കുന്നത്. തിരച്ചിൽ സൗകര്യം ഉപയോക്താക്കളെ ട്രാക്ക് ചെയ്യാതെ പ്രാദേശിക ഉള്ളടക്കത്തിൽ മാത്രമാണ് പ്രവർത്തിക്കുന്നത്."}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#382719]">
              {isEn ? "3. Contact" : "3. ബന്ധപ്പെടാൻ"}
            </h2>
            <p>
              {isEn
                ? `For privacy inquiries, contact us at ${SITE_CONFIG.contactEmail}.`
                : `സ്വകാര്യതാ നയവുമായി ബന്ധപ്പെട്ട സംശയങ്ങൾക്ക് ${SITE_CONFIG.contactEmail} എന്ന വിലാസത്തിൽ ബന്ധപ്പെടാവുന്നതാണ്.`}
            </p>
          </section>
        </div>
      </MainContainer>
    </div>
  );
}
