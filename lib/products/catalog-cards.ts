import type { Locale } from "@/lib/i18n/config";
import { localePagePath, productPath } from "@/lib/i18n/config";
import { getAllProducts } from "@/lib/products";
import { getCategoryCopy, getProductCategory } from "@/lib/products/categories";
import type { CatalogCardData } from "@/components/sections/CatalogProductCard";

/** Build serializable card data for every product in a locale. */
export function getCatalogCards(locale: Locale): CatalogCardData[] {
  return getAllProducts(locale).map((p) => {
    const category = getProductCategory(p.slug) ?? "hammam-essentials";
    const categoryLabel = getCategoryCopy(locale, category).title;
    const image = p.photoPending ? null : (p.images[0] ?? null);
    const facts = p.specs.slice(0, 2).map((s) => ({
      label: s.label,
      value: s.value.split(/[,;(]/)[0].trim(),
    }));
    return {
      slug: p.slug,
      name: p.h1,
      category,
      categoryLabel,
      description: p.short_description,
      image,
      facts,
      href: productPath(locale, p.slug),
      quoteHref: `${localePagePath(locale, "contact")}?product=${p.slug}`,
      searchText: [p.h1, p.subtitle, p.short_description, p.main_keyword, categoryLabel, p.badge]
        .join(" ")
        .toLowerCase(),
    };
  });
}
