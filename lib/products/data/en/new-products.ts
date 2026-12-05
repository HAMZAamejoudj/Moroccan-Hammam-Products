import type { ProductDetail } from "../../types";

/**
 * Eight catalog additions (December 2026).
 * Every fact that the owner has not yet confirmed is written as "Available on request"
 * or "To be confirmed". See docs/seo/04-verification-checklist.md before changing a spec.
 */

const PENDING = "/images/products/photo-pending.webp";
const ON_REQUEST = "Available on request";

export const pricklyPearScrubEn: ProductDetail = {
  slug: "prickly-pear-scrub",
  h1: "Prickly Pear Body Scrub",
  subtitle: "An exfoliating body scrub for hammam and spa treatments",
  badge: "Body Scrubs",
  seo_title: "Prickly Pear Body Scrub Wholesale | Moroccan Spa Scrub",
  meta_description:
    "Prickly pear body scrub for spas, hotels and retailers, supplied from Morocco in professional tubs or retail jars. Full ingredient list and samples on request.",
  main_keyword: "prickly pear body scrub wholesale",
  short_description:
    "A body scrub with a prickly pear profile, used after black soap and the kessa glove or as a standalone body treatment. Formats and ingredient list on request.",
  full_description: [
    "In a Moroccan spa menu, a scrub gives therapists a second exfoliation option next to the kessa glove: gentler on clients who find the glove too firm, and easier to sell as a take-home product.",
    "Prickly pear (Opuntia ficus-indica) grows widely in Morocco, and its seed oil is one of the country's best-known cosmetic ingredients. The exact form in which prickly pear appears in this scrub (seed oil, extract or fragrance) and the exfoliating base are confirmed on the product specification sheet. We send that sheet, with the full ingredient list, before you order.",
    "We do not publish a formula we have not documented. If you need a scrub built around a specific claim, ask us and we will tell you plainly what the current formula supports.",
  ],
  images: [
    { src: PENDING, alt: "Product photo of the prickly pear body scrub coming soon" },
  ],
  photoPending: true,
  specs: [
    { label: "Product type", value: "Rinse-off exfoliating body scrub" },
    { label: "Prickly pear ingredient", value: "To be confirmed on the specification sheet" },
    { label: "Exfoliating base", value: ON_REQUEST },
    { label: "Full ingredient list (INCI)", value: ON_REQUEST },
    { label: "Professional formats", value: ON_REQUEST },
    { label: "Retail formats", value: ON_REQUEST },
    { label: "Shelf life", value: ON_REQUEST },
    { label: "Documents", value: "Specification sheet and safety data on request" },
  ],
  variants: [],
  benefits: [
    "Removes dead surface skin cells by physical exfoliation, leaving skin feeling smoother.",
    "Gives spa menus a scrub option alongside the traditional kessa glove.",
    "Easy to retail after a treatment, in the same scent family as the cabin product.",
  ],
  ritualSteps: [
    { title: "Warm the skin", text: "Use after steam or a warm shower so the skin is soft and damp." },
    { title: "Apply", text: "Take a small amount and massage over the body in circular movements, avoiding the face." },
    { title: "Work gently", text: "Spend more time on elbows, knees and heels; press lightly on thin skin." },
    { title: "Rinse", text: "Rinse with warm water, then follow with an oil or body cream." },
  ],
  precautions: [
    "For external use only. Do not use on the face, broken, sunburned or irritated skin.",
    "Avoid contact with eyes. If contact occurs, rinse thoroughly with water.",
    "Do not use more than once or twice a week on the same area.",
    "Floors and tubs may become slippery when oil-based scrubs are rinsed.",
  ],
  wholesaleHighlights: [
    "Samples available before a first order.",
    "Bulk tubs for spa cabins or retail jars, depending on the formats confirmed in your quote.",
    "Private label possible on request; the label must follow the rules of your destination market.",
    "Specification sheet and ingredient list shared before ordering.",
  ],
  faqs: [
    {
      question: "Does the scrub contain prickly pear seed oil?",
      answer:
        "The exact prickly pear ingredient is stated on the specification sheet we send with your quote. We will not describe it as seed oil until that is confirmed in writing.",
    },
    {
      question: "Can it replace the kessa glove in a hammam?",
      answer:
        "It can be offered as a gentler alternative, but the traditional Moroccan hammam uses black soap and the kessa. Many spas offer both and let the therapist choose.",
    },
    {
      question: "What is the minimum order?",
      answer: "Minimum quantities depend on the format and are confirmed in your quote.",
    },
  ],
  relatedSlugs: ["coffee-body-scrub", "argan-and-prickly-pear-oil", "moroccan-black-soap"],
  relatedArticles: ["moroccan-hammam-treatment-steps-spa", "moroccan-cosmetic-supplier-documents"],
};

export const coffeeBodyScrubEn: ProductDetail = {
  slug: "coffee-body-scrub",
  h1: "Coffee Body Scrub",
  subtitle: "A coffee-based exfoliating scrub for spa body treatments and retail",
  badge: "Body Scrubs",
  seo_title: "Coffee Body Scrub Wholesale | Bulk Spa Scrub from Morocco",
  meta_description:
    "Coffee body scrub for spas, hotels and beauty retailers, supplied from Morocco in bulk or retail jars. Ingredient list, formats and samples on request.",
  main_keyword: "coffee body scrub wholesale",
  short_description:
    "Ground coffee in a rinse-off scrub base for body treatments. A popular retail product and an energising option on a spa menu.",
  full_description: [
    "Coffee scrubs are one of the most requested body products in spas and gift shops. Ground coffee gives a clear, grainy texture that clients feel working, and a warm scent that sells well in retail.",
    "Coffee is not a Moroccan crop: the coffee in this scrub is imported, then blended and packed for our clients. The exfoliating base, any oils and fragrance are listed on the specification sheet that we send with your quote.",
    "Claims about cellulite or fat reduction are common for coffee scrubs. They are not supported for a rinse-off scrub, and we do not make them. What a coffee scrub does reliably is exfoliate and leave the skin feeling smoother.",
  ],
  images: [{ src: PENDING, alt: "Product photo of the coffee body scrub coming soon" }],
  photoPending: true,
  origin: "Blended and packed in Morocco; coffee origin on request",
  specs: [
    { label: "Product type", value: "Rinse-off exfoliating body scrub" },
    { label: "Main exfoliant", value: "Ground coffee" },
    { label: "Full ingredient list (INCI)", value: ON_REQUEST },
    { label: "Professional formats", value: ON_REQUEST },
    { label: "Retail formats", value: ON_REQUEST },
    { label: "Shelf life", value: ON_REQUEST },
    { label: "Documents", value: "Specification sheet and safety data on request" },
  ],
  variants: [],
  benefits: [
    "Physical exfoliation that leaves skin feeling smoother and softer.",
    "A distinct texture and scent that clients recognise and buy again.",
    "Works as a cabin product and as a take-home retail product.",
  ],
  ritualSteps: [
    { title: "Prepare", text: "Apply on damp skin after a shower, steam or hammam session." },
    { title: "Massage", text: "Massage in firm circular movements over arms, legs and back. Avoid the face." },
    { title: "Leave briefly", text: "Leave for one to two minutes if the client enjoys the scent." },
    { title: "Rinse well", text: "Rinse thoroughly; coffee grounds can mark grout and towels." },
  ],
  precautions: [
    "For external use only. Do not use on the face, broken or irritated skin.",
    "Avoid contact with eyes.",
    "Rinse showers and tubs after use: coffee grounds can stain grout and light towels.",
    "Do not flush large quantities into drains that are prone to blocking.",
  ],
  wholesaleHighlights: [
    "Samples available before a first order.",
    "Bulk and retail formats confirmed in your quote.",
    "Private label on request.",
    "Specification sheet and ingredient list shared before ordering.",
  ],
  faqs: [
    {
      question: "Does a coffee scrub reduce cellulite?",
      answer:
        "We do not make that claim. A rinse-off scrub exfoliates the skin surface; reliable evidence that it reduces cellulite is lacking, and such claims can break advertising rules in the EU, UK and US.",
    },
    {
      question: "Is the coffee grown in Morocco?",
      answer:
        "No. Coffee is imported. The product is blended and packed for our clients; the coffee origin is given on request.",
    },
    {
      question: "Can I sell it under my own brand?",
      answer: "Yes, private label is possible. Formats and quantities are confirmed in your quote.",
    },
  ],
  relatedSlugs: ["prickly-pear-scrub", "argan-and-prickly-pear-oil", "hammam-kits"],
  relatedArticles: ["moroccan-cosmetic-supplier-documents", "private-label-hammam-kit"],
};

export const cyperusRotundusOilEn: ProductDetail = {
  slug: "cyperus-rotundus-oil",
  h1: "Cyperus Rotundus Oil",
  subtitle: "Nut grass (souad) oil, a traditional ingredient in North African body care",
  badge: "Botanical Oils",
  seo_title: "Cyperus Rotundus Oil Wholesale | Botanical Identity and Evidence",
  meta_description:
    "Cyperus rotundus oil for cosmetic brands and retailers: botanical identity, how it is used, what the evidence on hair growth does and does not show, and wholesale formats.",
  main_keyword: "cyperus rotundus oil wholesale",
  short_description:
    "An oil based on Cyperus rotundus (nut grass, known in Morocco as souad). Popular in body care. Botanical identity, composition and documents confirmed before supply.",
  full_description: [
    "Cyperus rotundus, also called nut grass or purple nutsedge, is a sedge whose roots (tubers) have a long history in traditional medicine systems. In Morocco and the Gulf it is sold for body care, often with the promise of slowing hair regrowth after hair removal.",
    "Products sold as \"cyperus oil\" are not all the same. Some are an essential oil distilled from the tubers, others are a vegetable oil in which the tubers have been macerated. The botanical name, the plant part, the extraction method and the carrier oil (if any) are stated on our specification sheet, and that is what we supply.",
    "On hair growth, the evidence is weak. Most of the clinical data comes from a small number of studies by the same research group, and independent cosmetic scientists have raised concerns about them. We do not claim that this oil removes hair or permanently reduces hair growth, and we advise brands not to make that claim on their labels either.",
  ],
  images: [{ src: PENDING, alt: "Product photo of Cyperus rotundus oil coming soon" }],
  photoPending: true,
  origin: "To be confirmed on the specification sheet",
  documents: "Specification sheet on request",
  specs: [
    { label: "Botanical name", value: "Cyperus rotundus L. (nut grass)" },
    { label: "Plant part", value: "Rhizome / tuber (to be confirmed)" },
    { label: "Oil type", value: "Essential oil or macerated oil: confirmed on the specification sheet" },
    { label: "INCI name", value: ON_REQUEST },
    { label: "Plant origin", value: "To be confirmed" },
    { label: "Formats", value: ON_REQUEST },
    { label: "Shelf life", value: ON_REQUEST },
    { label: "Documents", value: "COA, SDS and allergen declaration on request" },
  ],
  variants: [],
  benefits: [
    "A traditional ingredient that North African and Gulf customers already know and ask for.",
    "Can be used as a body oil or as an ingredient in a finished formula.",
    "Clear documentation on what the oil is, so your labels are accurate.",
  ],
  ritualSteps: [
    { title: "Patch test", text: "Apply a small amount to the inner forearm and wait 48 hours before wider use." },
    { title: "Apply sparingly", text: "Massage a few drops into clean, dry skin." },
    { title: "Avoid sensitive areas", text: "Do not use on the face, mucous membranes or freshly irritated skin." },
    { title: "Store well", text: "Keep closed, away from heat and light." },
  ],
  precautions: [
    "If supplied as an essential oil, it must be diluted before use on skin. Follow the dilution on the specification sheet.",
    "Not for use on the face, near the eyes, or on broken or irritated skin, including skin just after waxing or shaving.",
    "Do not use during pregnancy or breastfeeding, or on children, without medical advice.",
    "Stop use if redness, itching or burning occurs.",
    "This product is not a hair-removal treatment and is not a medicine.",
  ],
  wholesaleHighlights: [
    "Botanical identity and extraction method stated in writing before supply.",
    "Bulk containers or retail bottles, confirmed in your quote.",
    "Private label possible; we review claim wording with you before printing.",
    "Samples available.",
  ],
  faqs: [
    {
      question: "Does Cyperus rotundus oil stop hair growth permanently?",
      answer:
        "No product can honestly promise that, and we do not. The clinical evidence for reduced hair growth is limited and has been questioned. Sell it as a traditional body oil, not as a hair-removal method.",
    },
    {
      question: "Is it an essential oil or a vegetable oil?",
      answer:
        "Both kinds are sold under the same name. Ours is described on the specification sheet: plant part, extraction method and any carrier oil.",
    },
    {
      question: "What is it called in Morocco?",
      answer: "It is commonly sold as souad (سعد) or zit souad.",
    },
  ],
  relatedSlugs: ["argan-and-prickly-pear-oil", "moroccan-henna-powder", "moroccan-black-soap"],
  relatedArticles: ["cyperus-rotundus-oil-evidence", "moroccan-cosmetic-supplier-documents"],
};

export const moroccanHennaPowderEn: ProductDetail = {
  slug: "moroccan-henna-powder",
  h1: "Moroccan Henna Powder",
  subtitle: "Natural henna (Lawsonia inermis) leaf powder for hair and traditional use",
  badge: "Traditional Beauty",
  seo_title: "Moroccan Henna Powder Wholesale | Pure Lawsonia Inermis Leaf",
  meta_description:
    "Natural Moroccan henna powder (Lawsonia inermis) for retailers and salons. Purity, intended use, regulatory limits by market and bulk formats explained.",
  main_keyword: "moroccan henna powder wholesale",
  short_description:
    "Ground henna leaves for hair colouring and traditional Moroccan uses. Supplied in bulk or retail packs, with purity confirmed on the specification sheet.",
  full_description: [
    "Henna has been part of Moroccan life for centuries: on the hands of a bride, on the hair of grandmothers, at every celebration. The plant is Lawsonia inermis, and its dried, finely ground leaves give a red to copper colour on hair and skin.",
    "Pure henna is green to khaki powder that smells of hay. It contains no added dyes. Products sold as \"black henna\" are a different thing: they often contain para-phenylenediamine (PPD), which can cause severe skin reactions. We do not sell black henna.",
    "Rules depend on the market. In the United States, henna is approved as a hair dye only, not for application on skin. In the EU, henna is regulated as a hair-dye ingredient. Tell us your destination market and intended use, and we will confirm what we can supply and how it should be labelled.",
  ],
  images: [{ src: PENDING, alt: "Product photo of Moroccan henna powder coming soon" }],
  photoPending: true,
  origin: "Morocco (confirmed per lot)",
  specs: [
    { label: "Botanical name", value: "Lawsonia inermis (leaf powder)" },
    { label: "Additives", value: "None intended; purity confirmed on the specification sheet" },
    { label: "PPD (black henna)", value: "Not used" },
    { label: "Intended use", value: "Hair colouring; other uses depend on destination market rules" },
    { label: "Plant origin", value: ON_REQUEST },
    { label: "Mesh / fineness", value: ON_REQUEST },
    { label: "Formats", value: ON_REQUEST },
    { label: "Documents", value: "COA and heavy-metal results on request, where available" },
  ],
  variants: [],
  benefits: [
    "Plant-based hair colour with a red to copper result.",
    "Coats the hair shaft, which many users find adds a feeling of thickness and shine.",
    "A familiar traditional product for Moroccan, Middle Eastern and South Asian customers.",
  ],
  ritualSteps: [
    { title: "Strand and skin test", text: "Test on a hidden strand of hair and do a skin allergy test 48 hours before use." },
    { title: "Mix", text: "Mix the powder with warm water into a smooth paste and let it rest according to the pack instructions." },
    { title: "Apply", text: "Apply to clean hair wearing gloves, cover, and leave for the time on the pack." },
    { title: "Rinse", text: "Rinse thoroughly. Colour develops further over the next 24 to 48 hours." },
  ],
  precautions: [
    "Always do a skin allergy test 48 hours before each use.",
    "Wear gloves: henna stains skin and nails.",
    "Do not use on eyebrows or eyelashes.",
    "Henna can react unpredictably with chemically dyed or permed hair; do a strand test first.",
    "In the United States, henna is approved only as a hair dye, not for use on skin.",
    "Keep out of reach of children. Not for use on infants, particularly those with G6PD deficiency.",
  ],
  wholesaleHighlights: [
    "Bulk sacks or retail packs, confirmed in your quote.",
    "No black henna or PPD in our range.",
    "Labelling support for your destination market on request.",
    "Samples available.",
  ],
  faqs: [
    {
      question: "Is your henna \"black henna\"?",
      answer: "No. Natural henna gives red to copper tones. We do not sell black henna or products with PPD.",
    },
    {
      question: "Can henna be sold for body art?",
      answer:
        "It depends on the country. In the US, henna is not approved for skin. Tell us your market before ordering and we will advise.",
    },
    {
      question: "Does henna make hair grow?",
      answer: "There is no reliable evidence for that, and we do not claim it.",
    },
  ],
  relatedSlugs: ["rose-water-nila-aker-fassi", "moroccan-khol", "argan-and-prickly-pear-oil"],
  relatedArticles: ["moroccan-henna-powder-guide", "moroccan-cosmetic-supplier-documents"],
};

export const moroccanKholEn: ProductDetail = {
  slug: "moroccan-khol",
  h1: "Moroccan Khol (Kohl)",
  subtitle: "A traditional eye cosmetic, supplied only where documentation allows",
  badge: "Traditional Beauty",
  seo_title: "Moroccan Khol (Kohl): Composition, Safety and Wholesale",
  meta_description:
    "Traditional Moroccan khol for professional buyers: what it is made of, why lead testing matters, the rules in the EU and US, and what we supply.",
  main_keyword: "moroccan khol wholesale",
  short_description:
    "Traditional Moroccan khol for the eye area. Because eye products carry real safety risks, we supply khol only with a full ingredient list and laboratory documents.",
  full_description: [
    "Khol (also kohl, kehl or al-kahal) is one of the oldest eye cosmetics in the world. In Morocco it is still sold in small pots or traditional containers, and many customers ask for it by name.",
    "Traditional khol is a serious safety question. Many khol products sold worldwide have been found to contain high levels of lead, and lead exposure is particularly dangerous for children and pregnant women. The US Food and Drug Administration does not permit traditional kohl as a color additive, and in the EU every colorant used near the eyes must be on the approved list in the Cosmetics Regulation.",
    "For that reason we do not describe our khol as lead-free or eye-safe on this page. Before any order, we share the full ingredient list and the laboratory heavy-metal results for the batch. If those documents do not meet the rules of your market, we will tell you, and we will not ship it.",
  ],
  images: [{ src: PENDING, alt: "Product photo of Moroccan khol coming soon" }],
  photoPending: true,
  documents: "Ingredient list and lab results required before supply",
  specs: [
    { label: "Product type", value: "Eye cosmetic (traditional khol)" },
    { label: "Full ingredient list (INCI)", value: "Shared before any order" },
    { label: "Heavy-metal testing (lead, antimony, arsenic, cadmium, mercury)", value: "Batch laboratory results shared before any order" },
    { label: "Product origin", value: ON_REQUEST },
    { label: "Form", value: ON_REQUEST },
    { label: "Formats", value: ON_REQUEST },
    { label: "Market availability", value: "Confirmed per destination market after document review" },
  ],
  variants: [],
  benefits: [
    "A recognised traditional product with steady demand in Moroccan and Middle Eastern beauty retail.",
    "Supplied only with written composition and laboratory results, so you know what you are selling.",
  ],
  ritualSteps: [
    { title: "Check the documents", text: "Review the ingredient list and lab results for the batch before stocking or using." },
    { title: "Use your own applicator", text: "Never share khol or applicators between people." },
    { title: "Apply to the outer lid line", text: "Keep the product away from the inner rim and the eye itself." },
    { title: "Remove at night", text: "Remove completely with a gentle make-up remover before sleep." },
  ],
  precautions: [
    "Never use khol on babies or children.",
    "Do not use during pregnancy or breastfeeding without medical advice.",
    "Do not apply inside the eye or to the inner rim of the eyelid.",
    "Do not share applicators. Stop use and seek medical advice if irritation or infection occurs.",
    "Traditional khol is not permitted as a color additive in the United States.",
  ],
  wholesaleHighlights: [
    "Supply only after document review for your destination market.",
    "Batch-level heavy-metal results shared before shipping.",
    "We decline orders where the documents do not meet the market's rules.",
  ],
  faqs: [
    {
      question: "Is your khol lead-free?",
      answer:
        "We only make that statement when the laboratory results for the batch support it, and we send you those results. Ask for them before ordering.",
    },
    {
      question: "Can khol be sold in the United States?",
      answer:
        "Traditional kohl is not permitted as a color additive in the US. A product sold there must use only color additives approved for the eye area.",
    },
    {
      question: "Can khol be sold in the EU?",
      answer:
        "Only if every colorant is approved for use near the eyes, heavy metals are within limits, and the product has a safety assessment and an EU Responsible Person.",
    },
  ],
  relatedSlugs: ["moroccan-henna-powder", "rose-water-nila-aker-fassi", "moroccan-lip-balm"],
  relatedArticles: ["moroccan-khol-safety-guide", "moroccan-cosmetic-supplier-documents"],
};

export const moroccanFootCreamEn: ProductDetail = {
  slug: "moroccan-foot-cream",
  h1: "Moroccan Foot Cream",
  subtitle: "A finishing foot cream for pedicures, hammam rituals and retail",
  badge: "Foot Care",
  seo_title: "Moroccan Foot Cream Wholesale | Spa and Retail Foot Care",
  meta_description:
    "Foot cream for spas, hotels and retailers, supplied from Morocco in professional or retail formats. Full ingredient list, formats and samples on request.",
  main_keyword: "moroccan foot cream wholesale",
  short_description:
    "A foot cream to finish a pedicure or hammam treatment, and to sell as a take-home product. Formula details and formats on request.",
  full_description: [
    "Heels and soles are where hammam clients feel the difference most after exfoliation. A foot cream closes the treatment and is one of the easiest products for a spa to sell at the desk.",
    "The full ingredient list, including any Moroccan ingredients such as argan oil, is confirmed on the specification sheet that we send with your quote. We do not list ingredients on this page until they are confirmed in writing.",
    "We describe this product as a moisturising cosmetic. It is not intended to treat cracked heels caused by medical conditions, fungal infections or diabetic foot problems.",
  ],
  images: [{ src: PENDING, alt: "Product photo of the Moroccan foot cream coming soon" }],
  photoPending: true,
  specs: [
    { label: "Product type", value: "Leave-on foot cream" },
    { label: "Key ingredients", value: ON_REQUEST },
    { label: "Full ingredient list (INCI)", value: ON_REQUEST },
    { label: "Professional formats", value: ON_REQUEST },
    { label: "Retail formats", value: ON_REQUEST },
    { label: "Shelf life and period after opening", value: ON_REQUEST },
    { label: "Documents", value: "Specification sheet and safety data on request" },
  ],
  variants: [],
  benefits: [
    "Moisturises and softens dry skin on heels and soles.",
    "A natural last step after the kessa glove or a pedicure.",
    "Simple add-on sale at the spa desk or in a hotel boutique.",
  ],
  ritualSteps: [
    { title: "Clean and dry", text: "Apply to clean, dry feet, ideally after exfoliation." },
    { title: "Massage", text: "Massage into heels, soles and the sides of the feet." },
    { title: "Let it absorb", text: "Allow a few minutes before walking on smooth floors." },
    { title: "Repeat", text: "Use daily on very dry feet." },
  ],
  precautions: [
    "For external use only. Do not use on open cracks, wounds or infected skin.",
    "People with diabetes or circulation problems should follow their doctor's advice for foot care.",
    "Floors may be slippery right after application.",
  ],
  wholesaleHighlights: [
    "Samples available.",
    "Formats and quantities confirmed in your quote.",
    "Private label possible on request.",
  ],
  faqs: [
    {
      question: "What are the ingredients?",
      answer: "We send the full ingredient list with the specification sheet before you order.",
    },
    {
      question: "Does it treat cracked heels?",
      answer:
        "It moisturises dry skin, which helps heels feel softer. Deep or painful cracks need medical advice; we do not make treatment claims.",
    },
  ],
  relatedSlugs: ["kessa-exfoliating-gloves", "argan-and-prickly-pear-oil", "moroccan-lip-balm"],
  relatedArticles: ["moroccan-hammam-treatment-steps-spa", "moroccan-cosmetic-supplier-documents"],
};

export const moroccanLipBalmEn: ProductDetail = {
  slug: "moroccan-lip-balm",
  h1: "Moroccan Lip Balm",
  subtitle: "A lip balm for hotel amenities, spa retail and gift kits",
  badge: "Lip Care",
  seo_title: "Moroccan Lip Balm Wholesale | Hotel, Spa and Private Label",
  meta_description:
    "Lip balm from Morocco for hotels, spas and gift-kit makers. Variants, packaging, ingredient list and labelling requirements explained. Samples on request.",
  main_keyword: "moroccan lip balm wholesale",
  short_description:
    "A small, easy-to-sell lip balm for amenity sets, spa counters and hammam gift kits. Variants, packaging and ingredients confirmed on request.",
  full_description: [
    "Lip balm is a small product with a big role in B2B: it fills gift kits, works as a hotel amenity and sells by the till. It is also a product that customers apply many times a day, so the ingredient list matters.",
    "The formula, available variants (such as argan or tinted versions) and packaging (tubes, sticks or tins) are confirmed on the specification sheet that we send with your quote. Ingredients such as beeswax mean that not every lip balm is vegan; we state this clearly per variant.",
    "Coloured lip products made with traditional aker fassi are a separate category with their own rules on colorants. Ask us if you are looking for a tinted product.",
  ],
  images: [{ src: PENDING, alt: "Product photo of the Moroccan lip balm coming soon" }],
  photoPending: true,
  specs: [
    { label: "Product type", value: "Lip balm" },
    { label: "Variants", value: ON_REQUEST },
    { label: "Full ingredient list (INCI)", value: ON_REQUEST },
    { label: "Vegan status", value: "Stated per variant on request" },
    { label: "Packaging", value: ON_REQUEST },
    { label: "Shelf life and period after opening", value: ON_REQUEST },
    { label: "Documents", value: "Specification sheet and safety data on request" },
  ],
  variants: [],
  benefits: [
    "Helps protect and soften dry lips.",
    "Small size, low unit cost: well suited to amenity sets and gift kits.",
    "Can carry your brand on the tube or tin.",
  ],
  ritualSteps: [
    { title: "Apply", text: "Apply to clean, dry lips as often as needed." },
    { title: "After the hammam", text: "Offer at the end of a hammam, when lips feel dry from heat and steam." },
    { title: "Store", text: "Keep away from direct heat; balms soften in hot rooms." },
    { title: "Hygiene", text: "One balm per person; do not share." },
  ],
  precautions: [
    "Do not use on broken or infected lips.",
    "Check the ingredient list for allergens, such as fragrance or lanolin, if present.",
    "Keep away from high temperatures.",
  ],
  wholesaleHighlights: [
    "Suited to hotel amenities, spa retail and gift kits.",
    "Private label on tubes, sticks or tins, depending on confirmed packaging.",
    "Samples available.",
  ],
  faqs: [
    {
      question: "Is the lip balm vegan?",
      answer: "Not every variant is. If a variant contains beeswax, it is not vegan; we state this per variant.",
    },
    {
      question: "Can you print our logo?",
      answer: "Yes, private label is possible. Packaging and minimum quantities are confirmed in your quote.",
    },
  ],
  relatedSlugs: ["hammam-kits", "rose-water-nila-aker-fassi", "moroccan-foot-cream"],
  relatedArticles: ["private-label-hammam-kit", "moroccan-cosmetic-supplier-documents"],
};

export const hjarLobanEn: ProductDetail = {
  slug: "hjar-loban",
  h1: "Hjar Loban (Frankincense Resin)",
  subtitle: "Frankincense resin tears for traditional fumigation and incense",
  badge: "Traditional Ingredients",
  seo_title: "Hjar Loban Frankincense Resin Wholesale | Traditional Moroccan Use",
  meta_description:
    "Hjar loban (frankincense resin tears) for retailers and hammams: what it is, how it is traditionally burned, origin and safety. Not a skincare product.",
  main_keyword: "hjar loban frankincense",
  short_description:
    "Frankincense resin in small \"stones\" (tears), burned on charcoal in Moroccan homes, hammams and celebrations. Sold as incense, not as a cosmetic.",
  full_description: [
    "In Morocco, loban (اللبان) refers to aromatic resins, and hjar loban, literally \"loban stones\", usually means frankincense: the dried resin tears of Boswellia trees. It is burned on charcoal to scent rooms, clothes and hammams, and it is part of many family celebrations.",
    "Frankincense trees do not grow in Morocco. The resin is imported, mostly from the Horn of Africa and the Arabian Peninsula, then sorted and packed. The botanical species and country of origin of each lot are confirmed on request.",
    "Because the name \"loban\" is also used for other resins in some regions, we confirm the exact product identity with every quote. This product is sold for fumigation and incense. It is not a skincare product, and we do not sell it for eating, chewing or applying to skin.",
  ],
  images: [{ src: PENDING, alt: "Product photo of hjar loban frankincense resin coming soon" }],
  photoPending: true,
  origin: "Imported resin; origin per lot on request",
  documents: "Origin and species per lot on request",
  specs: [
    { label: "Product", value: "Frankincense resin tears (to be confirmed per lot)" },
    { label: "Botanical source", value: "Boswellia species, confirmed per lot" },
    { label: "Country of origin", value: ON_REQUEST },
    { label: "Physical form", value: "Natural resin pieces (\"stones\")" },
    { label: "Grade / size", value: ON_REQUEST },
    { label: "Intended use", value: "Incense and fumigation only" },
    { label: "Formats", value: ON_REQUEST },
  ],
  variants: [],
  benefits: [
    "A traditional scent for hammams, riads and Moroccan homes.",
    "A natural resin with no added fragrance.",
    "A familiar product for Moroccan and Middle Eastern specialty retailers.",
  ],
  ritualSteps: [
    { title: "Light the charcoal", text: "Light a small incense charcoal in a heat-proof burner until it glows grey." },
    { title: "Add the resin", text: "Place one or two small pieces of resin on the charcoal." },
    { title: "Ventilate", text: "Let the smoke scent the room, keeping a window or door open." },
    { title: "Extinguish safely", text: "Let the charcoal burn out fully in the burner before disposal." },
  ],
  precautions: [
    "Burn only in a heat-proof container on a stable surface, away from fabrics and curtains.",
    "Ventilate the room. Do not burn incense near babies, or near people with asthma or breathing problems.",
    "Never leave burning charcoal unattended. Keep out of reach of children and pets.",
    "Not for use on skin, and not for eating or chewing.",
  ],
  wholesaleHighlights: [
    "Species and origin confirmed per lot.",
    "Bulk or retail packs confirmed in your quote.",
    "Sold for incense use only.",
  ],
  faqs: [
    {
      question: "Is hjar loban the same as frankincense?",
      answer:
        "In most Moroccan shops, yes: it is frankincense resin. Because the word is used loosely, we confirm the species with each lot.",
    },
    {
      question: "Is it grown in Morocco?",
      answer: "No. Frankincense trees grow in the Horn of Africa and Arabia. The resin is imported.",
    },
    {
      question: "Can it be used in skincare?",
      answer:
        "We sell this product for burning only. Frankincense used in cosmetics is supplied as a cosmetic-grade extract or essential oil with its own documents.",
    },
  ],
  relatedSlugs: ["moroccan-black-soap", "rose-water-nila-aker-fassi", "hammam-kits"],
  relatedArticles: ["moroccan-hammam-treatment-steps-spa"],
};
