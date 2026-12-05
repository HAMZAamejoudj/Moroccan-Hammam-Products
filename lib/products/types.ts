export type ProductSpec = {
  label: string;
  value: string;
};

export type ProductVariant = {
  name: string;
  description: string;
};

export type ProductFaq = {
  question: string;
  answer: string;
};

export type ProductDetail = {
  slug: string;
  h1: string;
  subtitle: string;
  badge: string;
  seo_title: string;
  meta_description: string;
  main_keyword: string;
  short_description: string;
  full_description: string[];
  images: { src: string; alt: string }[];
  specs: ProductSpec[];
  variants: ProductVariant[];
  benefits: string[];
  ritualSteps: { title: string; text: string }[];
  wholesaleHighlights: string[];
  faqs: ProductFaq[];
  relatedSlugs: string[];
  /** Localized origin shown in the product chips. Defaults to Morocco when omitted. */
  origin?: string;
  /** Localized documents line for the product chips. Defaults to "COA / MSDS / INCI". */
  documents?: string;
  /** Safety precautions and usage limits, shown in their own section. */
  precautions?: string[];
  /** Related blog article slugs (same slug in every locale). */
  relatedArticles?: string[];
  /**
   * True while the owner has not supplied real product photography.
   * The page shows a neutral placeholder and the image is left out of structured data.
   */
  photoPending?: boolean;
};

export const PRODUCT_SLUGS = [
  "moroccan-black-soap",
  "ghassoul-clay",
  "kessa-exfoliating-gloves",
  "argan-oil",
  "prickly-pear-seed-oil",
  "rose-water",
  "orange-blossom-water",
  "nila-powder",
  "aker-fassi",
  "hammam-kits",
  "prickly-pear-scrub",
  "coffee-body-scrub",
  "cyperus-rotundus-oil",
  "moroccan-henna-powder",
  "moroccan-khol",
  "moroccan-foot-cream",
  "moroccan-lip-balm",
  "hjar-loban",
] as const;

export type ProductSlug = (typeof PRODUCT_SLUGS)[number];

