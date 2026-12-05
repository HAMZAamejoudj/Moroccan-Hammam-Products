import Link from "next/link";
import Image from "next/image";
import { getAllProducts } from "@/lib/products";
import {
  homePath,
  localeDirection,
  localePagePath,
  productPath,
  type Locale,
} from "@/lib/i18n/config";
import { getNavLabels, getProductUi } from "@/lib/i18n/messages";
import { getSiteConfig } from "@/lib/site-config";
import { whatsappUrl } from "@/lib/whatsapp-url";
import { Button } from "@/components/ui/Button";
import { MoroccanPattern } from "@/components/layout/MoroccanPattern";
import { Check } from "lucide-react";
import {
  PRODUCT_CATEGORY_IDS,
  getCategoryCopy,
  getProductCategory,
} from "@/lib/products/categories";

export function ProductsIndexPage({ locale }: { locale: Locale }) {
  const ui = getProductUi(locale);
  const nav = getNavLabels(locale);
  const products = getAllProducts(locale);
  const config = getSiteConfig();
  const dir = localeDirection(locale);
  const wa = whatsappUrl(config.whatsapp);

  // Group products by catalog category (lib/products/categories.ts)
  const groups = PRODUCT_CATEGORY_IDS.map((id) => ({
    id,
    copy: getCategoryCopy(locale, id),
    products: products.filter((p) => getProductCategory(p.slug) === id),
  })).filter((g) => g.products.length > 0);

  return (
    <div className="bg-[#fbf9f5] pb-0" dir={dir} lang={locale}>
      {/* 1. Header Hero Banner (Dark forest green matching inspiration) */}
      <section className="relative overflow-hidden bg-primary pt-28 pb-16 text-cream sm:pt-32 sm:pb-20 md:pt-36 md:pb-24">
        <MoroccanPattern className="pointer-events-none absolute right-4 top-4 h-48 w-48 text-gold opacity-15 sm:h-64 sm:w-64" />
        <div className="relative mx-auto max-w-6xl px-4 text-center">
          {/* Breadcrumb */}
          <div className="mb-4 flex items-center justify-center gap-2 text-xs font-semibold text-cream/70 sm:text-sm">
            <Link href={homePath(locale)} className="transition hover:text-white">
              {nav.home}
            </Link>
            <span>/</span>
            <span className="text-gold">{ui.heroBreadcrumb}</span>
          </div>

          {/* Page Title */}
          <h1 className="font-serif text-3xl font-bold tracking-tight text-cream sm:text-4xl md:text-5xl lg:text-[3.25rem]">
            {ui.heroTitle}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-cream/85 md:text-lg">
            {ui.catalogSubtitle}
          </p>
        </div>
      </section>

      {/* 2. Floating Trust Badges Bar (Directly inspired by reference image) */}
      <div className="-mt-8 relative z-20 mx-auto max-w-5xl px-4 sm:-mt-10">
        <div className="flex flex-wrap items-center justify-center gap-4 rounded-2xl bg-white px-5 py-4 shadow-xl ring-1 ring-ink/10 sm:gap-8 sm:rounded-full sm:px-8 sm:py-4">
          <div className="flex items-center gap-2 text-xs font-bold text-ink sm:text-sm">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
              <Check className="h-3 w-3" strokeWidth={2.5} />
            </span>
            <span>{ui.trustOrganic}</span>
          </div>
          <span className="hidden h-4 w-px bg-stone-300 sm:block" aria-hidden />
          <div className="flex items-center gap-2 text-xs font-bold text-ink sm:text-sm">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
              <Check className="h-3 w-3" strokeWidth={2.5} />
            </span>
            <span>{ui.trustCrueltyFree}</span>
          </div>
          <span className="hidden h-4 w-px bg-stone-300 sm:block" aria-hidden />
          <div className="flex items-center gap-2 text-xs font-bold text-ink sm:text-sm">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
              <Check className="h-3 w-3" strokeWidth={2.5} />
            </span>
            <span>{ui.trustShipping}</span>
          </div>
          <span className="hidden h-4 w-px bg-stone-300 sm:block" aria-hidden />
          <div className="flex items-center gap-2 text-xs font-bold text-ink sm:text-sm">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
              <Check className="h-3 w-3" strokeWidth={2.5} />
            </span>
            <span>{ui.trustMoq}</span>
          </div>
        </div>
      </div>

      {/* 3. Product Catalog Section */}
      <section className="mx-auto max-w-7xl px-4 pt-16 pb-20 sm:pt-20 sm:pb-24">
        {/* Section Header */}
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent">
            {ui.catalogEyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl md:text-[2.65rem]">
            {ui.catalogTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-ink/75 md:text-lg">
            {ui.catalogSubtitle}
          </p>
        </div>

        {/* Category navigation (anchor links, crawlable) */}
        <nav aria-label={ui.categoryNavLabel} className="mt-10 flex flex-wrap justify-center gap-2">
          {groups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-ink shadow-sm transition hover:border-primary hover:text-primary"
            >
              {g.copy.title} <span className="text-ink/50">({g.products.length})</span>
            </a>
          ))}
        </nav>

        {groups.map((group) => (
        <div key={group.id} id={group.id} className="scroll-mt-28 pt-14">
          <h3 className="font-serif text-2xl font-bold text-ink sm:text-3xl">{group.copy.title}</h3>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink/75 md:text-base">{group.copy.description}</p>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {group.products.map((product) => {
            const primaryImage = product.images[0];
            const detailHref = productPath(locale, product.slug);
            const quoteHref = `${localePagePath(locale, "contact")}?product=${product.slug}`;

            return (
              <article
                key={product.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-2xl"
              >
                <div>
                  {/* Product Photo with Badge */}
                  {primaryImage ? (
                    <Link
                      href={detailHref}
                      className="relative block aspect-[4/3] w-full overflow-hidden bg-stone-100"
                    >
                      <Image
                        src={primaryImage.src}
                        alt={primaryImage.alt}
                        fill
                        sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3 z-10">
                        <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-accent shadow-sm backdrop-blur-sm ring-1 ring-ink/5">
                          {product.badge}
                        </span>
                      </div>
                      {!product.origin ? (
                        <div className="absolute top-3 right-3 z-10">
                          <span className="rounded-full bg-primary/90 px-2.5 py-1 text-[10px] font-semibold text-white shadow-sm">
                            {ui.madeInMoroccoBadge}
                          </span>
                        </div>
                      ) : null}
                    </Link>
                  ) : null}

                  {/* Body Info */}
                  <div className="p-6 pb-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-gold-dark">
                      {product.badge}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-bold text-ink transition-colors group-hover:text-primary md:text-[1.35rem]">
                      <Link href={detailHref}>{product.h1}</Link>
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-ink/65">
                      {product.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink/80 line-clamp-3">
                      {product.short_description}
                    </p>

                    {/* Specs / Tags Chips */}
                    <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-medium text-ink/75">
                      {product.specs.slice(0, 2).map((s) => (
                        <span
                          key={s.label}
                          className="rounded-md border border-stone-200 bg-stone-50 px-2 py-1"
                        >
                          <strong className="font-semibold text-ink">{s.label}:</strong> {s.value.split(",")[0]}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Card Actions: 2 side-by-side buttons exactly matching inspiration */}
                <div className="p-6 pt-4">
                  <div className="flex items-center gap-3 border-t border-stone-100 pt-4">
                    <Link
                      href={detailHref}
                      className="flex-1 rounded-xl border border-stone-300 bg-white py-2.5 px-3 text-center text-xs font-bold text-ink shadow-sm transition hover:bg-stone-50 hover:border-ink/40"
                    >
                      {ui.viewDetails}
                    </Link>
                    <Link
                      href={quoteHref}
                      className="flex-1 rounded-xl bg-primary py-2.5 px-3 text-center text-xs font-bold text-white shadow-md transition hover:bg-primary-dark hover:shadow-lg"
                    >
                      {ui.getQuoteBtn}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        </div>
        ))}
      </section>

      {/* 5. "Looking for a Reliable Wholesale Supplier?" CTA Banner */}
      <section className="relative overflow-hidden bg-gradient-to-r from-primary to-[#182e1f] py-20 text-cream">
        <MoroccanPattern className="pointer-events-none absolute left-4 bottom-4 h-48 w-48 text-gold opacity-10" />
        <MoroccanPattern className="pointer-events-none absolute right-4 top-4 h-48 w-48 text-gold opacity-10" />
        <div className="relative mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-cream sm:text-4xl md:text-5xl">
            {ui.reliableSupplierTitle}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-cream/90 md:text-lg">
            {ui.reliableSupplierBody}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button
              href={localePagePath(locale, "contact")}
              variant="secondary"
              className="!border-cream !bg-cream !text-primary hover:!bg-white font-bold shadow-xl"
            >
              {ui.requestQuote}
            </Button>
            <Button
              href={localePagePath(locale, "private-label")}
              variant="secondary"
              className="!border-gold/40 !bg-gold/20 !text-cream hover:!bg-gold/30 font-bold backdrop-blur-sm"
            >
              {ui.privateLabelBtn}
            </Button>
            <Button
              href={wa}
              external
              variant="primary"
              className="!border-accent !bg-accent !text-cream hover:!bg-accent/90 font-bold"
            >
              {ui.chatWhatsApp}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
