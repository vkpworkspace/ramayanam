import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import { MainContainer } from "@/components/layout/MainContainer";
import { SITE_CONFIG, localizedHref } from "@/data/navigation";
import type { Translations } from "@/data/translations/ml";
import type { Locale } from "@/types";

interface FooterProps {
  locale: Locale;
  t: Translations;
}

export function Footer({ locale, t }: FooterProps) {
  const navLinks = [
    { label: t.nav.home, path: "" },
    { label: t.nav.kandas, path: "/kandas" },
    { label: t.nav.personalities, path: "/personalities" },
    { label: t.nav.episodes, path: "/episodes" },
    { label: t.nav.articles, path: "/articles" },
    { label: t.footer.about, path: "/about" },
  ];

  const discoverLinks = [
    { label: t.nav.stories, path: "/stories" },
    { label: t.nav.lessons, path: "/lessons" },
    { label: t.footer.privacy, path: "/privacy-policy" },
    { label: t.footer.terms, path: "/terms" },
  ];

  return (
    <footer className="bg-[#E9DDC8]/65 border-t border-[#DCCDB5] text-[#382719] mt-16">
      <MainContainer className="py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4 min-w-0">
            <Link
              href={localizedHref(locale, "")}
              className="inline-flex flex-col sm:flex-row sm:items-center gap-3 group"
            >
              <Image
                src="/logos/ramayanam-full.png"
                alt={`${t.site.brandName} | ${t.site.brandEnglish}`}
                width={140}
                height={109}
                className="w-28 sm:w-32 h-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div>
                <p className="text-lg font-bold text-[#382719]">
                  {t.site.brandName} |{" "}
                  <span className="font-en-heading">{t.site.brandEnglish}</span>
                </p>
                <p className="font-en-body text-xs tracking-[0.14em] uppercase text-[#776653]">
                  {t.site.tagline}
                </p>
              </div>
            </Link>

            <p className="text-sm text-[#776653] leading-relaxed max-w-md">
              {t.footer.description}
            </p>

            {/* Configurable Social Links */}
            <div className="pt-2">
              <div className="flex flex-wrap items-center gap-2.5">
                {SITE_CONFIG.socialLinks.map((social) =>
                  social.href ? (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-full border border-[#DCCDB5] bg-[#FFFDF7] text-xs font-medium text-[#382719] hover:border-[#B18A45] hover:text-[#702E32] transition-colors"
                    >
                      {social.name}
                    </a>
                  ) : (
                    <span
                      key={social.name}
                      title={t.footer.socialPlaceholderNote}
                      className="px-3 py-1.5 rounded-full border border-[#DCCDB5]/80 bg-[#FFFDF7]/60 text-xs font-medium text-[#776653]"
                    >
                      {social.name}
                    </span>
                  ),
                )}
              </div>
              {SITE_CONFIG.socialLinks.some((social) => !social.href) && (
                <p className="text-[11px] text-[#776653] mt-2">
                  {t.footer.socialPlaceholderNote}
                </p>
              )}
            </div>
          </div>

          {/* Main Navigation Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-[#382719] uppercase tracking-wider mb-4">
              {t.footer.navigationHeading}
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.path || "home"}>
                  <Link
                    href={localizedHref(locale, link.path)}
                    className="text-sm text-[#776653] hover:text-[#702E32] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Discover & Policies */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-[#382719] uppercase tracking-wider mb-4">
              {t.footer.exploreHeading}
            </h3>
            <ul className="space-y-2.5">
              {discoverLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    href={localizedHref(locale, link.path)}
                    className="text-sm text-[#776653] hover:text-[#702E32] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 min-w-0">
            <h3 className="text-sm font-semibold text-[#382719] uppercase tracking-wider mb-4">
              {t.footer.connectHeading}
            </h3>
            <div className="space-y-2.5 text-sm text-[#776653]">
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="inline-flex items-center gap-2 hover:text-[#702E32] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#B18A45] shrink-0" aria-hidden="true" />
                <span>{t.footer.contact}</span>
              </a>
              <p className="text-xs leading-relaxed break-all">
                {SITE_CONFIG.contactEmail}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 pt-6 border-t border-[#DCCDB5] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#776653]">
          <p>{t.site.copyright}</p>
          <div className="flex items-center gap-4">
            <Link
              href={localizedHref(locale, "/privacy-policy")}
              className="hover:text-[#702E32] transition-colors"
            >
              {t.footer.privacy}
            </Link>
            <Link
              href={localizedHref(locale, "/terms")}
              className="hover:text-[#702E32] transition-colors"
            >
              {t.footer.terms}
            </Link>
          </div>
        </div>
      </MainContainer>
    </footer>
  );
}
