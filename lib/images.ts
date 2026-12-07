/**
 * Central image map — swap paths here to update photos site-wide.
 * Product photos live in /public/images/products/
 */
export const siteLogo = {
  src: "/logo-hammam.webp",
  alt: "Moroccan Hammam Products logo: traditional hammam arch with a bowl and argan oil drop",
  width: 842,
  height: 320,
} as const;

export const siteImages = {
  heroHome: {
    src: "/images/products/product-09.webp",
    alt: "Authentic Moroccan hammam products: argan oil, black soap, ghassoul powder, nila and tbrima",
    priority: true,
  },
  hero: {
    src: "/images/products/product-01.webp",
    alt: "Moroccan black soap in a bulk production tub, olive-dark beldi paste",
  },
  blackSoapVariants: {
    src: "/images/products/product-02.webp",
    alt: "Three jars of Moroccan black soap with nila, aker fassi and traditional beldi",
  },
  trioRetail: {
    src: "/images/products/product-03.webp",
    alt: "Ghassoul powder, argan oil and black soap in retail jars on a spa counter",
  },
  productPyramid: {
    src: "/images/products/product-04.webp",
    alt: "Beldi soap, ghassoul mask, tebrima and nila masks arranged as a product display",
  },
  fullRange: {
    src: "/images/products/product-05.webp",
    alt: "Full range of Moroccan hammam products including soaps, clays, oils and masks",
  },
  bulkOils: {
    src: "/images/products/product-06.webp",
    alt: "Wholesale prickly pear, cypress and argan oils and rose water from Morocco",
  },
  fourJars: {
    src: "/images/products/product-08.webp",
    alt: "Nila mask, argan cream, black soap with rose and ghassoul powder in jars",
  },
  bulkPowders: {
    src: "/images/products/product-10.webp",
    alt: "Five kilogram blocks of nila powder and aker fassi powder for wholesale",
  },
  arganPress: {
    src: "/images/products/product-09.webp",
    alt: "Hammam ritual display with black soap, ghassoul clay, argan oil and tbrima",
  },
  productionLine: {
    src: "/images/products/product-04.webp",
    alt: "Beldi soap, ghassoul mask, tebrima and nila masks arranged as a product display",
  },
  harvestLine: {
    src: "/images/products/product-11.webp",
    alt: "Moroccan hammam gift set with beldi soap, ghassoul mask, tebrima and nila mask",
  },
  bulkSupply: {
    src: "/images/products/product-12.webp",
    alt: "Wholesale ghassoul powder, black soap, argan oil and rose water spray bottles",
  },
  kessaRetail: {
    src: "/images/products/product-07.webp",
    alt: "SAHARA GLOW authentic kessa exfoliating glove in retail packaging",
  },
  arganBottles: {
    src: "/images/products/product-20.webp",
    alt: "Moroccan pure cold-pressed argan oil in 250 ml wholesale bottles",
  },
  argamaraLine: {
    src: "/images/products/product-15.webp",
    alt: "ARGAMARA rose water, rhassoul clay, black soap and argan oil collection",
  },
  privateLabelRun: {
    src: "/images/products/product-16.webp",
    alt: "Private label production run of pink and blue clay jars with gold lids",
  },
  nilaBulk: {
    src: "/images/products/product-17.webp",
    alt: "Four wholesale buckets of traditional Moroccan nila indigo powder",
  },
  workshopA: {
    src: "/images/products/product-18.webp",
    alt: "Moroccan hammam products staged for export on a stainless steel work surface",
  },
  workshopB: {
    src: "/images/products/product-19.webp",
    alt: "Assorted Moroccan beauty products ready for spa and retail supply",
  },
  workshopC: {
    src: "/images/products/product-20.webp",
    alt: "Wholesale Moroccan skincare jars and dropper bottles on a production table",
  },
  workshopD: {
    src: "/images/products/product-21.webp",
    alt: "Moroccan black soap and clay products in bulk and retail packaging",
  },
  workshopE: {
    src: "/images/products/product-22.webp",
    alt: "Moroccan hammam wholesale products including oils, soaps and floral waters",
  },
} as const;

/** Lifestyle images for Benefits page product cards */
export type BenefitImage =
  | { src: string; alt: string }
  | { src: string; alt: string }[];

export const benefitProductImagesById: Record<string, BenefitImage> = {
  "black-soap": {
    src: "/images/products/moroccan-black-soap.webp",
    alt: "Moroccan black soap olive beldi paste",
  },
  kessa: {
    src: "/images/products/kessa-gloves-v2.webp",
    alt: "Authentic Moroccan kessa exfoliating gloves",
  },
  ghassoul: {
    src: "/images/products/ghassoul-clay-v2.webp",
    alt: "Moroccan ghassoul mineral clay powder",
  },
  "argan-oil": {
    src: "/images/products/argan-oil-bulk.webp",
    alt: "Moroccan cold-pressed argan oil in bulk 1L and 5L containers",
  },
  "rose-water": {
    src: "/images/products/rose-water.webp",
    alt: "Moroccan rose water spray bottle with dried Damask rose buds",
  },
  "nila-aker": [
    {
      src: "/images/products/nila-powder.webp",
      alt: "Authentic Moroccan blue nila powder",
    },
    {
      src: "/images/products/aker-fassi.webp",
      alt: "Authentic Moroccan aker fassi red poppy powder",
    },
  ],
};

/** @deprecated Use benefitProductImagesById with subsection [id] keys. */
export const benefitProductImages: Record<string, BenefitImage> = {
  "Moroccan black soap": {
    src: "/images/benefits/black-soap.webp",
    alt: "Moroccan black soap in an engraved brass bowl with fresh olives",
  },
  "Kessa glove": {
    src: "/images/benefits/kessa.webp",
    alt: "Black kessa exfoliating glove on marble in a Moroccan hammam setting",
  },
  "Ghassoul clay": {
    src: "/images/benefits/ghassoul.webp",
    alt: "Ghassoul clay powder in a brass bowl with raw clay chunks and olive branches",
  },
  "Argan oil": {
    src: "/images/benefits/argan-oil.webp",
    alt: "Argan oil in a glass bottle with argan nuts and a gold cap",
  },
  "Rose water": {
    src: "/images/benefits/rose-water.webp",
    alt: "Rose water in a glass bottle with fresh pink roses",
  },
  "Nila powder and aker fassi": benefitProductImagesById["nila-aker"],
};

/** Home page product grid — order matches `home.md` ### subsections */
export const homeProductCardImages: { src: string; alt: string }[] = [
  {
    src: "/images/benefits/black-soap.webp",
    alt: "Moroccan black soap in a traditional brass bowl",
  },
  {
    src: "/images/benefits/ghassoul.webp",
    alt: "Moroccan ghassoul clay powder and raw clay chunks",
  },
  {
    src: "/images/benefits/kessa.webp",
    alt: "Kessa exfoliating glove for the Moroccan hammam",
  },
  {
    src: "/images/benefits/argan-oil.webp",
    alt: "Argan oil and prickly pear seed oil in glass bottles",
  },
  {
    src: "/images/benefits/rose-water.webp",
    alt: "Pure Moroccan rose water in a glass bottle with fresh pink rose petals",
  },
  {
    src: "/images/products/product-11.webp",
    alt: "Hammam gift set with kessa glove, oils and floral waters",
  },
];

export type SiteImageKey = keyof typeof siteImages;

/** Hero / card image per blog article — every post has its own unique real image */
export const blogSlugHero: Record<string, { src: string; alt: string }> = {
  "cyperus-rotundus-oil-evidence": {
    src: "/images/products/cyperus-rotundus-oil.webp",
    alt: "Cyperus Rotundus Oil (Natural Saad Oil) dropper bottle",
  },
  "ghassoul-clay-guide": {
    src: "/images/products/ghassoul-clay-v2.webp",
    alt: "Moroccan ghassoul mineral clay powder",
  },
  "kessa-glove-guide": {
    src: "/images/products/kessa-gloves-v2.webp",
    alt: "Authentic Moroccan kessa exfoliating gloves",
  },
  "moroccan-black-soap-quality-guide": {
    src: "/images/products/moroccan-black-soap.webp",
    alt: "Moroccan black soap olive beldi paste",
  },
  "moroccan-cosmetic-supplier-documents": {
    src: "/images/products/product-05.webp",
    alt: "Export-ready Moroccan hammam wholesale bags with batch and lot labels",
  },
  "moroccan-hammam-treatment-steps-spa": {
    src: "/images/products/hammam-kits.webp",
    alt: "Complete Moroccan hammam ritual products: black soap, kessa, ghassoul, argan oil and rose water",
  },
  "moroccan-henna-powder-guide": {
    src: "/images/products/moroccan-henna.webp",
    alt: "Pure Moroccan henna powder in a traditional bowl",
  },
  "moroccan-khol-safety-guide": {
    src: "/images/products/moroccan-khol.webp",
    alt: "Traditional Moroccan khol applicator and powder",
  },
  "private-label-hammam-kit": {
    src: "/images/products/product-22.webp",
    alt: "Private label Moroccan skincare jars and dropper bottles",
  },
  "source-hammam-products-wholesale": {
    src: "/images/products/product-09.webp",
    alt: "Wholesale Moroccan hammam products: soap, clay, oils and masks",
  },
};

/** Blog card fallback images by category */
export const blogCategoryImages: Record<string, SiteImageKey> = {
  "Buying guides": "fullRange",
  "Spa guides": "productPyramid",
  "Product guides": "trioRetail",
  "Private label": "privateLabelRun",
};

export const privateLabelImages = {
  formulations: {
    src: "/images/private-label/formulations.webp",
    alt: "Moroccan hammam formulations: black soap, ghassoul and colored masks in jars",
  },
  bulkTubs: {
    src: "/images/private-label/bulk-tubs.webp",
    alt: "5 kg bulk tubs of ghassoul scrub and nila mask ready for private label",
  },
  palletExport: {
    src: "/images/private-label/pallet-export.webp",
    alt: "Private label order wrapped on a pallet for export shipping",
  },
  labeledSerumLine: {
    src: "/images/private-label/labeled-serum-line.webp",
    alt: "Labeled dropper bottles on a production line",
  },
  labeledDropperBottles: {
    src: "/images/private-label/labeled-dropper-bottles.webp",
    alt: "Custom labeled argan oil dropper bottles in bulk",
  },
  brandedBatch: {
    src: "/images/private-label/branded-batch.webp",
    alt: "Finished private label cosmetic bottles ready for retail",
  },
} as const;

export function blogPostImage(
  slug: string,
  category: string,
): { src: string; alt: string } {
  if (blogSlugHero[slug]) return blogSlugHero[slug];
  const key = blogCategoryImages[category] ?? "fullRange";
  return siteImages[key];
}
