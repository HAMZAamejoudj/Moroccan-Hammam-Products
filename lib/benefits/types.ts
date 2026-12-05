/**
 * Benefits page content model. One file per locale (en.ts, fr.ts, ar.ts).
 * Rules for editors:
 * - Separate traditional use from documented cosmetic properties.
 * - No medical claims, no invented figures, shelf lives or certifications.
 * - Reference numbers in `refs` point to `references` (same order in every locale).
 */

export type BenefitProductId =
  | "black-soap"
  | "kessa"
  | "ghassoul"
  | "argan-oil"
  | "rose-water"
  | "nila"
  | "aker-fassi";

export type BenefitProduct = {
  id: BenefitProductId;
  name: string;
  /** Other names buyers search for (beldi soap, rhassoul…). */
  aka: string;
  /** One-sentence definition, written to stand alone (GEO). */
  definition: string;
  traditional: string;
  properties: string[];
  howTo: string;
  role: string;
  whoFor: string;
  precautions?: string;
  /** What the evidence does and does not show, with reference numbers. */
  evidence?: string;
  refs?: number[];
};

export type BenefitsContent = {
  breadcrumb: string;
  hero: {
    eyebrow: string;
    h1: string;
    intro: string;
    shortAnswerLabel: string;
    shortAnswer: string;
    ctaProducts: string;
    ctaWholesale: string;
    imageAlt: string;
  };
  ritual: {
    eyebrow: string;
    title: string;
    intro: string;
    whyTitle: string;
    why: string;
    steps: { title: string; text: string }[];
  };
  products: {
    eyebrow: string;
    title: string;
    intro: string;
    labels: {
      traditional: string;
      properties: string;
      howTo: string;
      role: string;
      whoFor: string;
      precautions: string;
      evidence: string;
      viewProduct: string;
      quote: string;
    };
    items: BenefitProduct[];
  };
  together: {
    eyebrow: string;
    title: string;
    intro: string;
    headers: [string, string, string];
    rows: { product: string; role: string; when: string }[];
    note: string;
  };
  business: {
    eyebrow: string;
    title: string;
    intro: string;
    audiences: string[];
    points: { title: string; text: string }[];
    ctaPrivateLabel: string;
    ctaCatalog: string;
    ctaQuote: string;
    imageAlt: string;
  };
  choose: {
    eyebrow: string;
    title: string;
    intro: string;
    profiles: { title: string; text: string; products: BenefitProductId[] }[];
    note: string;
  };
  storage: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { name: string; text: string }[];
    note: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: { question: string; answer: string }[];
  };
  articles: { eyebrow: string; title: string; readMore: string };
  cta: {
    title: string;
    text: string;
    products: string;
    quote: string;
    privateLabel: string;
  };
  references: { title: string; intro: string };
  /** Labels for the cards on /benefits and the per-product pages /benefits/[slug]. */
  detail: {
    /** Use {name}. */
    h1: string;
    readBenefits: string;
    backToAll: string;
    storage: string;
    /** Use {n}. */
    ritualStep: string;
    optionalStep: string;
    otherProducts: string;
    quickFacts: string;
    ctaTitle: string;
    ctaText: string;
  };
};

/** Same references in every locale (titles kept in their original language). */
export const BENEFITS_REFERENCES: { label: string; url: string }[] = [
  {
    label:
      "Benhammou A. et al. (2009). Mineralogical and physicochemical investigation of Mg-smectite from Jbel Ghassoul, Morocco. Clays and Clay Minerals 57(2).",
    url: "https://link.springer.com/article/10.1346/CCMN.2009.0570212",
  },
  {
    label:
      "Interfacial electrochemical properties of natural Moroccan Ghassoul (stevensite) clay in aqueous suspension (2020). Heliyon 6(3): e03634.",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7109421",
  },
  {
    label:
      "Therapeutic potential of argan oil: a review (2010). J Pharm Pharmacol 62(12): 1669–1675.",
    url: "https://pubmed.ncbi.nlm.nih.gov/21054392/",
  },
  {
    label:
      "Boucetta K.Q. et al. (2014). Skin hydration in postmenopausal women: argan oil benefit with oral and/or topical use. Menopause Review 13(5): 280–288.",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4520377",
  },
  {
    label: "Mahboubi M. & Lu S.H. Rose water, quality control, and its application. Journal of Medicinal Plants (review).",
    url: "https://jmp.ir/article-1-3697-en.pdf",
  },
  {
    label: "Moroccan black soap (beldi soap): composition and use. Wikipedia overview.",
    url: "https://en.wikipedia.org/wiki/Moroccan_black_soap",
  },
];
