import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BenefitDetailPage } from "@/components/pages/BenefitDetailPage";
import {
  homePath,
  isLocale,
  localeOpenGraph,
  localePagePath,
  locales,
  type Locale,
} from "@/lib/i18n/config";
import { getNavLabels } from "@/lib/i18n/messages";
import { BENEFIT_SLUGS, benefitDetailPath, getBenefitProductBySlug } from "@/lib/benefits";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { absoluteUrl, SITE_ORIGIN } from "@/lib/site-url";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return (locales as readonly Locale[]).flatMap((locale) => BENEFIT_SLUGS.map((slug) => ({ locale, slug })));
}

function trimDescription(text: string, max = 158): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) return {};
  const locale = raw as Locale;
  const found = getBenefitProductBySlug(locale, slug);
  if (!found) return {};
  const title = found.content.detail.h1.replace("{name}", found.item.name);
  const description = trimDescription(found.item.definition);
  const canonical = absoluteUrl(benefitDetailPath(locale, slug));
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical,
      languages: {
        en: absoluteUrl(benefitDetailPath("en", slug)),
        fr: absoluteUrl(benefitDetailPath("fr", slug)),
        ar: absoluteUrl(benefitDetailPath("ar", slug)),
        "x-default": absoluteUrl(benefitDetailPath("en", slug)),
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      locale: localeOpenGraph(locale),
      images: [{ url: absoluteUrl(found.meta.image), alt: found.item.name }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const dynamicParams = false;

export default async function Page({ params }: Props) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const found = getBenefitProductBySlug(locale, slug);
  if (!found) notFound();
  const { id, item, content, meta } = found;
  const nav = getNavLabels(locale);
  const path = benefitDetailPath(locale, slug);
  const title = content.detail.h1.replace("{name}", item.name);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${absoluteUrl(path)}#webpage`,
            url: absoluteUrl(path),
            name: title,
            description: item.definition,
            inLanguage: locale,
            primaryImageOfPage: absoluteUrl(meta.image),
            isPartOf: { "@type": "WebSite", name: "Moroccan Hammam Products", url: `${SITE_ORIGIN}/` },
            about: { "@type": "Thing", name: item.name, alternateName: item.aka, description: item.definition },
          },
          breadcrumbSchema([
            { name: nav.home, path: homePath(locale) },
            { name: content.breadcrumb, path: localePagePath(locale, "benefits") },
            { name: item.name, path },
          ]),
        ]}
      />
      <BenefitDetailPage locale={locale} id={id} item={item} content={content} />
    </>
  );
}
