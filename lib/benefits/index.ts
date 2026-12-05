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

/** Authentic product photography and the catalog page for each product. */
export const BENEFIT_PRODUCT_META: Record<BenefitProductId, { image: string; slug: string }> = {
  "black-soap": { image: "/images/benefits/black-soap.webp", slug: "moroccan-black-soap" },
  kessa: { image: "/images/benefits/kessa.webp", slug: "kessa-exfoliating-gloves" },
  ghassoul: { image: "/images/benefits/ghassoul.webp", slug: "ghassoul-clay" },
  "argan-oil": { image: "/images/benefits/argan-oil.webp", slug: "argan-and-prickly-pear-oil" },
  "rose-water": { image: "/images/benefits/rose-water.webp", slug: "rose-water-nila-aker-fassi" },
  nila: { image: "/images/benefits/nila.webp", slug: "rose-water-nila-aker-fassi" },
  "aker-fassi": { image: "/images/benefits/aker-fassi.webp", slug: "rose-water-nila-aker-fassi" },
};

/** Blog guides shown in "Related guides" (must exist in every locale). */
export const BENEFITS_RELATED_ARTICLES = [
  "moroccan-hammam-treatment-steps-spa",
  "moroccan-black-soap-quality-guide",
  "kessa-glove-guide",
  "ghassoul-clay-guide",
];
