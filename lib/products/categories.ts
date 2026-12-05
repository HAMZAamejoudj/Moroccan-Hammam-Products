import type { Locale } from "@/lib/i18n/config";
import type { ProductSlug } from "./types";

/**
 * Catalog categories. One source of truth for the products index, category
 * anchors (/[locale]/products#<id>) and the sitemap. Keep the list short:
 * a category exists only when it holds real products.
 */
export const PRODUCT_CATEGORY_IDS = [
  "hammam-essentials",
  "body-scrubs",
  "botanical-oils",
  "traditional-beauty",
  "body-care",
  "traditional-ingredients",
] as const;

export type ProductCategoryId = (typeof PRODUCT_CATEGORY_IDS)[number];

export const PRODUCT_CATEGORY_BY_SLUG: Record<ProductSlug, ProductCategoryId> = {
  "moroccan-black-soap": "hammam-essentials",
  "ghassoul-clay": "hammam-essentials",
  "kessa-exfoliating-gloves": "hammam-essentials",
  "hammam-kits": "hammam-essentials",
  "prickly-pear-scrub": "body-scrubs",
  "coffee-body-scrub": "body-scrubs",
  "argan-oil": "botanical-oils",
  "prickly-pear-seed-oil": "botanical-oils",
  "cyperus-rotundus-oil": "botanical-oils",
  "rose-water": "traditional-beauty",
  "orange-blossom-water": "traditional-beauty",
  "nila-powder": "traditional-beauty",
  "aker-fassi": "traditional-beauty",
  "moroccan-henna-powder": "traditional-beauty",
  "moroccan-khol": "traditional-beauty",
  "moroccan-foot-cream": "body-care",
  "moroccan-lip-balm": "body-care",
  "hjar-loban": "traditional-ingredients",
};

type CategoryCopy = { title: string; description: string };

const CATEGORY_COPY: Record<Locale, Record<ProductCategoryId, CategoryCopy>> = {
  en: {
    "hammam-essentials": {
      title: "Hammam essentials",
      description:
        "Black soap, ghassoul clay, kessa gloves and ready-made kits: the core of every Moroccan hammam treatment.",
    },
    "body-scrubs": {
      title: "Body scrubs",
      description:
        "Exfoliating scrubs for spa body treatments and retail, supplied in professional tubs or retail jars.",
    },
    "botanical-oils": {
      title: "Botanical oils",
      description:
        "Argan, prickly pear seed and other botanical oils for the final massage, in bulk or dropper bottles.",
    },
    "traditional-beauty": {
      title: "Traditional Moroccan beauty",
      description:
        "Rose water, nila, aker fassi, henna and khol: traditional Moroccan beauty products, with clear usage limits.",
    },
    "body-care": {
      title: "Foot and lip care",
      description:
        "Finishing care for spa treatments and retail shelves: foot cream and lip balm.",
    },
    "traditional-ingredients": {
      title: "Traditional ingredients",
      description:
        "Raw traditional materials such as frankincense resin, sold for their traditional, non-cosmetic uses.",
    },
  },
  fr: {
    "hammam-essentials": {
      title: "Essentiels du hammam",
      description:
        "Savon noir, argile ghassoul, gants kessa et coffrets prêts à vendre : la base de tout soin hammam marocain.",
    },
    "body-scrubs": {
      title: "Gommages corps",
      description:
        "Gommages exfoliants pour les soins corps en spa et la revente, en pots professionnels ou en pots retail.",
    },
    "botanical-oils": {
      title: "Huiles botaniques",
      description:
        "Huiles d'argan, de pépins de figue de Barbarie et autres huiles végétales pour le massage final, en vrac ou en flacons compte-gouttes.",
    },
    "traditional-beauty": {
      title: "Beauté marocaine traditionnelle",
      description:
        "Eau de rose, nila, aker fassi, henné et khôl : produits de beauté marocains traditionnels, avec leurs limites d'usage.",
    },
    "body-care": {
      title: "Soins des pieds et des lèvres",
      description:
        "Soins de finition pour les cabines de spa et la revente : crème pour les pieds et baume à lèvres.",
    },
    "traditional-ingredients": {
      title: "Ingrédients traditionnels",
      description:
        "Matières traditionnelles brutes comme la résine d'encens, vendues pour leurs usages traditionnels non cosmétiques.",
    },
  },
  ar: {
    "hammam-essentials": {
      title: "أساسيات الحمّام",
      description:
        "الصابون البلدي وطين الغاسول وكيس التقشير والأطقم الجاهزة: أساس كل حمّام مغربي.",
    },
    "body-scrubs": {
      title: "مقشّرات الجسم",
      description:
        "مقشّرات لعلاجات الجسم في المنتجعات وللبيع بالتجزئة، في عبوات مهنية كبيرة أو علب جاهزة للبيع.",
    },
    "botanical-oils": {
      title: "الزيوت النباتية",
      description:
        "زيت الأركان وزيت بذور التين الشوكي وزيوت نباتية أخرى للتدليك الختامي، بالجملة أو في قنينات بقطّارة.",
    },
    "traditional-beauty": {
      title: "الجمال المغربي التقليدي",
      description:
        "ماء الورد والنيلة والعكر الفاسي والحنّاء والكحل: منتجات تجميل مغربية تقليدية مع توضيح حدود استعمالها.",
    },
    "body-care": {
      title: "العناية بالقدمين والشفاه",
      description:
        "منتجات العناية الختامية للمنتجعات وللبيع: كريم القدمين ومرطّب الشفاه.",
    },
    "traditional-ingredients": {
      title: "مواد تقليدية",
      description:
        "مواد تقليدية خام مثل راتنج اللبان (البخور)، تُباع لاستعمالاتها التقليدية غير التجميلية.",
    },
  },
};

export function getCategoryCopy(locale: Locale, id: ProductCategoryId): CategoryCopy {
  return CATEGORY_COPY[locale][id];
}

export function getProductCategory(slug: string): ProductCategoryId | undefined {
  return PRODUCT_CATEGORY_BY_SLUG[slug as ProductSlug];
}
