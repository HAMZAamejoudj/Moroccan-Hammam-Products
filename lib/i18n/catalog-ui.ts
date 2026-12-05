import type { Locale } from "@/lib/i18n/config";

export type CatalogUi = {
  title: string;
  intro: string;
  requestQuote: string;
  searchLabel: string;
  searchPlaceholder: string;
  categoriesLabel: string;
  all: string;
  /** Use {count} as placeholder. */
  results: string;
  noResultsTitle: string;
  noResultsText: string;
  reset: string;
  clearSearch: string;
  viewProduct: string;
  quote: string;
  photoSoon: string;
};

const UI: Record<Locale, CatalogUi> = {
  en: {
    title: "Moroccan Hammam Products Wholesale",
    intro:
      "Explore our collection of authentic Moroccan hammam and beauty products for professional buyers, spas, hotels, distributors, and retailers.",
    requestQuote: "Request a quote",
    searchLabel: "Search products",
    searchPlaceholder: "Search: black soap, ghassoul, oil…",
    categoriesLabel: "Filter by category",
    all: "All products",
    results: "{count} products",
    noResultsTitle: "No products match your search",
    noResultsText: "Try another word or category, or ask us directly: we may supply it on request.",
    reset: "Reset filters",
    clearSearch: "Clear search",
    viewProduct: "View product",
    quote: "Request a quote",
    photoSoon: "Photos coming soon",
  },
  fr: {
    title: "Produits hammam marocains en gros",
    intro:
      "Découvrez notre collection de produits authentiques du hammam et de la beauté marocaine pour les acheteurs professionnels, spas, hôtels, distributeurs et revendeurs.",
    requestQuote: "Demander un devis",
    searchLabel: "Rechercher un produit",
    searchPlaceholder: "Rechercher : savon noir, ghassoul, huile…",
    categoriesLabel: "Filtrer par catégorie",
    all: "Tous les produits",
    results: "{count} produits",
    noResultsTitle: "Aucun produit ne correspond à votre recherche",
    noResultsText: "Essayez un autre mot ou une autre catégorie, ou demandez-nous directement : nous pouvons peut-être le fournir.",
    reset: "Réinitialiser les filtres",
    clearSearch: "Effacer la recherche",
    viewProduct: "Voir le produit",
    quote: "Demander un devis",
    photoSoon: "Photos bientôt disponibles",
  },
  ar: {
    title: "منتجات الحمّام المغربي بالجملة",
    intro:
      "اكتشف تشكيلتنا من منتجات الحمّام والتجميل المغربية الأصيلة للمشترين المهنيين والمنتجعات والفنادق والموزّعين والمتاجر.",
    requestQuote: "اطلب عرض سعر",
    searchLabel: "ابحث عن منتج",
    searchPlaceholder: "ابحث: صابون بلدي، غاسول، زيت…",
    categoriesLabel: "التصفية حسب الفئة",
    all: "كل المنتجات",
    results: "{count} منتج",
    noResultsTitle: "لا توجد منتجات مطابقة لبحثك",
    noResultsText: "جرّب كلمة أو فئة أخرى، أو اسألنا مباشرة: قد نوفّره عند الطلب.",
    reset: "إعادة ضبط الفلاتر",
    clearSearch: "مسح البحث",
    viewProduct: "عرض المنتج",
    quote: "اطلب عرض سعر",
    photoSoon: "الصور قريباً",
  },
};

export function getCatalogUi(locale: Locale): CatalogUi {
  return UI[locale];
}
