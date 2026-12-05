import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BenefitsPage } from "@/components/pages/BenefitsPage";
import { getPage } from "@/lib/content";
import { homePath, isLocale, localePagePath, locales, type Locale } from "@/lib/i18n/config";
import { buildBenefitsMetadata } from "@/lib/i18n/home-metadata";
import { getNavLabels } from "@/lib/i18n/messages";
import { getBenefitsContent } from "@/lib/benefits";
import { JsonLd, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { absoluteUrl, SITE_ORIGIN } from "@/lib/site-url";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return (locales as readonly Locale[]).map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  return buildBenefitsMetadata(raw as Locale);
}

export const instant = false;

export default async function Page({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  const c = getBenefitsContent(locale);
  const nav = getNavLabels(locale);
  const path = localePagePath(locale, "benefits");
  const meta = getPage("benefits", locale).frontmatter;

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name: meta.seo_title,
    headline: c.hero.h1,
    description: meta.meta_description,
    inLanguage: locale,
    isPartOf: { "@type": "WebSite", name: "Moroccan Hammam Products", url: `${SITE_ORIGIN}/` },
    publisher: { "@type": "Organization", name: "Moroccan Hammam Products", url: `${SITE_ORIGIN}/` },
    primaryImageOfPage: absoluteUrl("/images/blog/moroccan-hammam-treatment-steps-spa.webp"),
    about: c.products.items.map((p) => ({ "@type": "Thing", name: p.name, description: p.definition })),
  };

  return (
    <>
      <JsonLd
        data={[
          webPage,
          breadcrumbSchema([
            { name: nav.home, path: homePath(locale) },
            { name: c.breadcrumb, path },
          ]),
          // FAQ structured data mirrors the visible FAQ section exactly.
          faqSchema(c.faq.items),
        ].filter(Boolean) as object[]}
      />
      <BenefitsPage locale={locale} />
    </>
  );
}
