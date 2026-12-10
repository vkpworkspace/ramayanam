import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { OrnamentalDivider } from "@/components/common/OrnamentalDivider";
import { MainContainer } from "@/components/layout/MainContainer";
import { localizedHref } from "@/data/navigation";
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
    path: "/terms",
    title: t.footer.terms,
  });
}

export default async function TermsPage({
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
    { name: t.footer.terms, url: localizedHref(locale, "/terms") },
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
            { label: t.footer.terms },
          ]}
        />

        <header className="space-y-3 mb-8">
          <h1 className="heading-section-ml font-bold text-[#382719]">
            {t.footer.terms}
          </h1>
          <OrnamentalDivider className="justify-start py-1" />
        </header>

        <div className="rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] p-6 sm:p-8 space-y-6 text-base text-[#5D4B3B] leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#382719]">
              {isEn ? "1. Educational & Cultural Purpose" : "1. സാംസ്കാരികവും വിദ്യാഭ്യാസപരവുമായ ഉപയോഗം"}
            </h2>
            <p>
              {isEn
                ? "All stories, essays, and summaries published on Ramayanam are provided for cultural literacy, reflection, and educational reading."
                : "രാമായണം വെബ്സൈറ്റിൽ പ്രസിദ്ധീകരിക്കുന്ന കഥകളും ലേഖനങ്ങളും ജീവിതപാഠങ്ങളും സാംസ്കാരിക അറിവിനും പഠനത്തിനുമായാണ് നൽകിയിട്ടുള്ളത്."}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#382719]">
              {isEn ? "2. Textual & Regional Variations" : "2. പാരമ്പര്യങ്ങളും പാഠഭേദങ്ങളും"}
            </h2>
            <p>
              {isEn
                ? "Because the Ramayana spans multiple classical and regional traditions, articles clearly identify whether an episode originates in Valmiki Ramayana, Adhyatma Ramayana, Kamba Ramayanam, or regional retellings."
                : "രാമായണത്തിന് വിവിധ ഭാഷകളിലും കാലഘട്ടങ്ങളിലും പല ആഖ്യാനങ്ങളുള്ളതിനാൽ, ഓരോ കഥയും ലേഖനവും ഏത് പാരമ്പര്യത്തെ അടിസ്ഥാനമാക്കിയുള്ളതാണെന്ന് വ്യക്തമാക്കിയിട്ടുണ്ട്."}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#382719]">
              {isEn ? "3. Respectful Use" : "3. ആദരപൂർണ്ണമായ വിനിയോഗം"}
            </h2>
            <p>
              {isEn
                ? "Original essays, translations, and visual assets curated for this platform may be referenced for non-commercial study with attribution."
                : "ഈ പ്ലാറ്റ്‌ഫോമിലെ എഡിറ്റോറിയൽ രചനകൾ വാണിജ്യേതര പഠന ആവശ്യങ്ങൾക്കായി സ്രോതസ്സ് രേഖപ്പെടുത്തി ഉപയോഗിക്കാവുന്നതാണ്."}
            </p>
          </section>
        </div>
      </MainContainer>
    </div>
  );
}
