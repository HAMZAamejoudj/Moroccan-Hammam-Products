import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductsIndexPage } from "@/components/pages/ProductsIndexPage";
import {
  homePath,
  isLocale,
  locales,
  productsPath,
  type Locale,
} from "@/lib/i18n/config";
import { buildProductsIndexMetadata } from "@/lib/i18n/product-metadata";
import { getNavLabels, getProductUi } from "@/lib/i18n/messages";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { getAllProducts } from "@/lib/products";
import { productPath } from "@/lib/i18n/config";
import { absoluteUrl } from "@/lib/site-url";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return (locales as readonly Locale[]).map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  return buildProductsIndexMetadata(raw as Locale);
}

export const instant = false;

export default async function Page({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  const nav = getNavLabels(locale);
  const ui = getProductUi(locale);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: nav.home, path: homePath(locale) },
            { name: ui.productsBreadcrumb, path: productsPath(locale) },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: ui.catalogTitle,
            itemListElement: getAllProducts(locale).map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: p.h1,
              url: absoluteUrl(productPath(locale, p.slug)),
            })),
          },
        ]}
      />
      <ProductsIndexPage locale={locale} />
    </>
  );
}

