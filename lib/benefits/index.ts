import type { Locale } from "@/lib/i18n/config";
import type { BenefitProductId, BenefitsContent } from "./types";
import { benefitsEn } from "./en";
import { benefitsFr } from "./fr";
import { benefitsAr } from "./ar";

export * from "./types";

const CONTENT: Record<Locale, BenefitsContent> = { en: benefitsEn, fr: benefitsFr, ar: benefitsAr };

export function getBenefitsContent(locale: Locale): BenefitsContent {
  return CONTENT[locale];
}

/**
 * Per product: authentic photo, catalog page slug, informational page slug
 * (/[locale]/benefits/[benefitSlug]), ritual step number and storage row index.
 */
export const BENEFIT_PRODUCT_META: Record<
  BenefitProductId,
  { image: string; slug: string; benefitSlug: string; step?: number; storageIndex: number }
> = {
  "black-soap": { image: "/images/products/moroccan-black-soap.webp", slug: "moroccan-black-soap", benefitSlug: "moroccan-black-soap", step: 2, storageIndex: 0 },
  kessa: { image: "/images/products/kessa-gloves-v2.webp", slug: "kessa-exfoliating-gloves", benefitSlug: "kessa-glove", step: 3, storageIndex: 5 },
  ghassoul: { image: "/images/products/ghassoul-clay-v2.webp", slug: "ghassoul-clay", benefitSlug: "ghassoul-clay", step: 4, storageIndex: 1 },
  "argan-oil": { image: "/images/products/argan-oil-bulk.webp", slug: "argan-oil", benefitSlug: "argan-oil", step: 6, storageIndex: 2 },
  "rose-water": { image: "/images/products/rose-water.webp", slug: "rose-water", benefitSlug: "rose-water", step: 6, storageIndex: 3 },
  nila: { image: "/images/products/nila-powder.webp", slug: "nila-powder", benefitSlug: "nila-powder", storageIndex: 4 },
  "aker-fassi": { image: "/images/products/aker-fassi.webp", slug: "aker-fassi", benefitSlug: "aker-fassi", storageIndex: 4 },
};

export const BENEFIT_SLUGS = Object.values(BENEFIT_PRODUCT_META).map((m) => m.benefitSlug);

export function getBenefitProductBySlug(locale: Locale, benefitSlug: string) {
  const entry = (Object.entries(BENEFIT_PRODUCT_META) as [BenefitProductId, (typeof BENEFIT_PRODUCT_META)[BenefitProductId]][]).find(
    ([, m]) => m.benefitSlug === benefitSlug,
  );
  if (!entry) return undefined;
  const [id, meta] = entry;
  const content = CONTENT[locale];
  const item = content.products.items.find((i) => i.id === id);
  if (!item) return undefined;
  return { id, meta, item, content };
}

export function benefitDetailPath(locale: Locale, benefitSlug: string): string {
  return `/${locale}/benefits/${benefitSlug}`;
}

/** Blog guides shown in "Related guides" (must exist in every locale). */
export const BENEFITS_RELATED_ARTICLES = [
  "moroccan-hammam-treatment-steps-spa",
  "moroccan-black-soap-quality-guide",
  "kessa-glove-guide",
  "ghassoul-clay-guide",
];
