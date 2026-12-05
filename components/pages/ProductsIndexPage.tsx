import Link from "next/link";
import { Suspense } from "react";
import { Check, MessageCircle } from "lucide-react";
import {
  homePath,
  localeDirection,
  localePagePath,
  type Locale,
} from "@/lib/i18n/config";
import { getNavLabels, getProductUi } from "@/lib/i18n/messages";
import { getCatalogUi } from "@/lib/i18n/catalog-ui";
import { getSiteConfig } from "@/lib/site-config";
import { whatsappUrl } from "@/lib/whatsapp-url";
import { MoroccanPattern } from "@/components/layout/MoroccanPattern";
import { getCatalogCards } from "@/lib/products/catalog-cards";
import { PRODUCT_CATEGORY_IDS, getCategoryCopy } from "@/lib/products/categories";
import { ProductCatalog, ProductCatalogStatic } from "@/components/sections/ProductCatalog";

export function ProductsIndexPage({ locale }: { locale: Locale }) {
  const ui = getProductUi(locale);
  const c = getCatalogUi(locale);
  const nav = getNavLabels(locale);
  const config = getSiteConfig();
  const wa = whatsappUrl(config.whatsapp);
  const dir = localeDirection(locale);
  const contact = localePagePath(locale, "contact");

  const items = getCatalogCards(locale);
  const categories = PRODUCT_CATEGORY_IDS.map((id) => ({
    id,
    ...getCategoryCopy(locale, id),
    count: items.filter((i) => i.category === id).length,
  })).filter((cat) => cat.count > 0);

  const catalogProps = { items, categories, ui: c };
  const trust = [ui.trustOrganic, ui.trustCrueltyFree, ui.trustShipping, ui.trustMoq];

  return (
    <div className="bg-[#fbf8f2] text-ink" dir={dir} lang={locale}>
      {/* A. Page header */}
      <section className="relative overflow-hidden border-b border-[#ece3d2] pt-28 pb-12 sm:pt-32 sm:pb-14">
        <MoroccanPattern className="pointer-events-none absolute -end-16 -top-8 h-80 w-80 text-gold opacity-[0.07]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-ink/70">
            <ol className="flex items-center gap-2">
              <li>
                <Link href={homePath(locale)} className="hover:text-primary">
                  {nav.home}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="font-semibold text-primary">
                {ui.productsBreadcrumb}
              </li>
            </ol>
          </nav>

          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl lg:text-[3.25rem]">
                {c.title}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/80">{c.intro}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
              <Link
                href={contact}
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-bold text-cream transition hover:bg-[#2f3a22]"
              >
                {c.requestQuote}
              </Link>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#cdbf9f] bg-white px-6 py-3 text-sm font-bold text-ink transition hover:border-primary hover:text-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                {ui.chatWhatsApp}
              </a>
            </div>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {trust.map((tItem) => (
              <li key={tItem} className="flex items-center gap-2 text-sm font-medium text-ink/80">
                <Check className="h-4 w-4 text-primary" strokeWidth={3} aria-hidden />
                {tItem}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* B–D. Categories, search, grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 2xl:max-w-[88rem]">
        <Suspense fallback={<ProductCatalogStatic {...catalogProps} />}>
          <ProductCatalog {...catalogProps} />
        </Suspense>
      </section>

      {/* Closing CTA (existing copy) */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-primary px-6 py-14 text-center text-cream sm:px-12">
          <MoroccanPattern className="pointer-events-none absolute -end-10 -top-10 h-56 w-56 text-gold opacity-15" />
          <h2 className="relative font-display text-3xl font-semibold text-cream sm:text-4xl">{ui.reliableSupplierTitle}</h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-base text-cream/85 sm:text-lg">{ui.reliableSupplierBody}</p>
          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href={contact}
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-cream px-7 text-sm font-bold text-primary hover:bg-white"
            >
              {ui.requestQuote}
            </Link>
            <Link
              href={localePagePath(locale, "private-label")}
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-cream/40 px-7 text-sm font-bold text-cream hover:bg-cream/10"
            >
              {ui.privateLabelBtn}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
