import type { BenefitsContent } from "./types";

export const benefitsEn: BenefitsContent = {
  breadcrumb: "Benefits",
  hero: {
    eyebrow: "Guide to the Moroccan hammam",
    h1: "Moroccan Hammam Products: Benefits, Uses & Traditional Ritual",
    intro:
      "In Morocco, the hammam is a weekly habit, not a luxury. It relies on a handful of products used in a fixed order: black soap, the kessa glove, ghassoul clay, then rose water and argan oil. This guide explains what each product is, what it does for the skin, and why they work best together.",
    shortAnswerLabel: "In short",
    shortAnswer:
      "Moroccan hammam products are used in sequence. Steam and black soap soften the skin, the kessa glove removes loosened dead skin, ghassoul clay cleanses without foam, and rose water and argan oil finish and condition the skin. Each step prepares the next one.",
    ctaProducts: "Explore our products",
    ctaWholesale: "Wholesale solutions",
    imageAlt: "Moroccan hammam ritual set: black soap, kessa glove, ghassoul clay, argan oil and rose water",
  },
  ritual: {
    eyebrow: "The ritual",
    title: "How the traditional Moroccan hammam ritual works",
    intro:
      "A traditional hammam session follows the same six stages whether it takes place in a neighbourhood bathhouse or a hotel spa. The products are not interchangeable: each one is chosen for what the skin needs at that moment.",
    whyTitle: "Why the order matters",
    why: "Exfoliating dry, cold skin is uncomfortable and less effective. Heat and black soap soften the outer layer first, so the kessa removes dead skin with little pressure. Clay then cleanses the freshly exfoliated skin gently, and oil is applied last, when the skin most needs conditioning.",
    steps: [
      { title: "Steam and warmth", text: "About ten minutes of warm steam and water soften the skin and relax the body before any product is applied." },
      { title: "Moroccan black soap", text: "A thin layer of beldi soap is spread over damp skin and left for 5 to 10 minutes, then rinsed." },
      { title: "Kessa exfoliation", text: "The kessa glove is passed over the body in long strokes, section by section, to lift softened dead skin." },
      { title: "Ghassoul clay", text: "Ghassoul mixed with water (or rose water) is applied to body, face or hair, then rinsed before it dries completely." },
      { title: "Rinse and cool down", text: "A thorough rinse with warm, then cooler water closes the cleansing stage and leaves the skin clean." },
      { title: "Rose water and argan oil", text: "Rose water refreshes the face; argan oil is massaged into the body to condition the skin." },
    ],
  },
  products: {
    eyebrow: "Product by product",
    title: "Benefits of each Moroccan hammam product",
    intro:
      "Each section below separates traditional Moroccan use from what is documented about the product's cosmetic properties. Where research is limited, we say so.",
    labels: {
      traditional: "Traditional use",
      properties: "Cosmetic properties",
      howTo: "How to use it",
      role: "Role in the hammam",
      whoFor: "Who it suits",
      precautions: "Precautions",
      evidence: "What the evidence says",
      viewProduct: "View product",
      quote: "Wholesale inquiry",
    },
    items: [
      {
        id: "black-soap",
        name: "Moroccan black soap",
        aka: "Beldi soap, savon noir, sabun beldi",
        definition:
          "Moroccan black soap is a soft, gel-like soap made by saponifying olive oil and olive paste with potash, which gives it its dark colour and paste texture.",
        traditional:
          "It is the first product of every Moroccan hammam. Families buy it by weight in the souk and spread it over the body after the steam, before using the kessa.",
        properties: [
          "Cleanses the skin like any true soap; it is alkaline by nature.",
          "Its paste texture spreads easily over damp skin and does not need to foam.",
          "Left on for a few minutes, it softens the outer layer of skin so exfoliation is easier.",
        ],
        howTo:
          "Apply a thin layer to damp, warm skin. Leave for 5 to 10 minutes without rubbing, rinse, then use the kessa glove.",
        role: "Preparation: it softens the skin before exfoliation.",
        whoFor: "Most skin types as part of a hammam. Dry skin benefits from a shorter contact time and an oil afterwards.",
        precautions:
          "Keep away from the eyes. As an alkaline soap it can feel drying; rinse well and follow with a moisturiser or oil. Do not use on broken or irritated skin.",
        evidence:
          "Black soap is a traditional cosmetic with little dedicated clinical research. Its softening role in the hammam is based on long practical use rather than trials.",
        refs: [6],
      },
      {
        id: "kessa",
        name: "Kessa exfoliating glove",
        aka: "Kessa, kassa, kese glove",
        definition:
          "The kessa is a woven exfoliating mitt with a rough, crepe-like surface used to remove dead skin after the skin has been softened by steam and black soap.",
        traditional:
          "In traditional bathhouses an attendant (the kessala) exfoliates clients with the kessa; at home it is part of every family hammam bag.",
        properties: [
          "Mechanical exfoliation with no grains or active ingredients.",
          "Removes the softened outer layer, leaving skin smoother to the touch.",
          "Prepares the skin to receive clay and oil.",
        ],
        howTo:
          "Use only on warm, wet skin that has been softened with black soap. Work in long strokes, one area at a time, with light to medium pressure. Rinse and dry the glove after each use.",
        role: "Exfoliation: the central step of the ritual.",
        whoFor: "Most adults. Softer fabric grades suit first-time users and sensitive skin.",
        precautions:
          "Do not use on broken, sunburned or irritated skin, on the face with a firm glove, or right after shaving or waxing. One session every week or two is the traditional rhythm; more often can irritate the skin.",
      },
      {
        id: "ghassoul",
        name: "Moroccan ghassoul clay",
        aka: "Rhassoul clay, Moroccan lava clay",
        definition:
          "Ghassoul is a natural clay mined only in the Moulouya basin of Morocco, made mainly of stevensite, a magnesium-rich clay mineral.",
        traditional:
          "Used for centuries to wash the body and hair; its name comes from the Arabic verb meaning “to wash”. It is often mixed with rose water or herbs before use.",
        properties: [
          "High absorption and exchange capacity, which lets it take up oil and impurities from the skin surface.",
          "Cleanses without foam or surfactants.",
          "Leaves skin and hair feeling clean and soft; can be used on body, face and hair.",
        ],
        howTo:
          "Mix the powder with water or rose water into a smooth paste. Apply to skin or hair, leave a few minutes, and rinse before it dries completely.",
        role: "Cleansing and conditioning after exfoliation.",
        whoFor: "Normal to oily skin and hair especially; dry skin should keep contact time short.",
        precautions: "Avoid the eye area. Rinse before the clay dries fully to avoid a tight feeling.",
        evidence:
          "Studies of the Jbel Ghassoul deposit confirm it is a magnesium-rich stevensite with a high specific surface area and cation exchange capacity. Under Moroccan regulation, the trade name “Ghassoul” is reserved for products containing more than 90% of this clay mineral. Clinical studies on skin are limited.",
        refs: [1, 2],
      },
      {
        id: "argan-oil",
        name: "Moroccan argan oil",
        aka: "Cosmetic argan oil, Argania spinosa kernel oil",
        definition:
          "Argan oil is pressed from the kernels of the argan tree, which grows in south-western Morocco; cosmetic argan oil is pressed from unroasted kernels.",
        traditional:
          "Used by Amazigh women for skin, hair and nails for generations, and as the final massage oil after the hammam.",
        properties: [
          "Made up mostly of unsaturated fatty acids, mainly oleic and linoleic acid.",
          "Its minor fraction contains tocopherols (vitamin E), sterols, squalene and polyphenols.",
          "Works as an emollient that softens the skin and helps limit water loss.",
        ],
        howTo:
          "Warm a few drops between the palms and massage into slightly damp skin after the hammam. A drop can be used on hair ends and cuticles.",
        role: "Final conditioning step.",
        whoFor: "Dry and normal skin and hair; most skin types tolerate it well.",
        precautions: "Patch test if you have nut allergies or reactive skin. Culinary (roasted) argan oil is not intended for cosmetic use.",
        evidence:
          "A small study in postmenopausal women found improved skin hydration with daily argan oil use. Reviews describe a favourable composition but note that clinical data remain limited.",
        refs: [3, 4],
      },
      {
        id: "rose-water",
        name: "Moroccan rose water",
        aka: "Rose hydrosol, ma ward, Rosa damascena flower water",
        definition:
          "Rose water is the aromatic water obtained when Damask rose petals are distilled with steam; in cosmetics it is listed as Rosa Damascena Flower Water.",
        traditional:
          "In Morocco, rose water is used to refresh the face, to mix ghassoul paste and to welcome guests. The Dades valley around Kelaat M'Gouna is known for its rose harvest.",
        properties: [
          "A light, water-based toner that refreshes the skin after cleansing.",
          "Carries the natural scent of the Damask rose.",
          "Can replace water when preparing a ghassoul mask.",
        ],
        howTo: "Mist or pat onto the face after rinsing, or use it to mix ghassoul powder.",
        role: "Refreshing and finishing.",
        whoFor: "Most skin types as a gentle toner.",
        precautions:
          "Natural rose water contains small amounts of fragrance compounds such as citronellol and geraniol, which can bother very sensitive skin. Pure, unpreserved rose water spoils faster once opened.",
        evidence:
          "Laboratory studies show antioxidant activity in rose extracts; clinical evidence for specific skin effects of rose water is limited. Quality depends on true distillation rather than flavoured water.",
        refs: [5],
      },
      {
        id: "nila",
        name: "Nila powder",
        aka: "Moroccan blue nila, Saharan indigo",
        definition:
          "Nila is a traditional blue powder from southern Morocco, sold as an indigo-based powder and used in beauty masks.",
        traditional:
          "Saharan and southern Moroccan women have long mixed nila into masks and into black soap, valued for a fresh, radiant-looking complexion.",
        properties: [
          "Gives masks a distinctive blue colour and is used for its traditional reputation for radiance.",
          "Mixes easily with black soap, ghassoul or rose water.",
        ],
        howTo: "Mix a small amount with water, rose water or ghassoul, apply as a short mask, and rinse well.",
        role: "Optional mask step, often combined with black soap or clay.",
        whoFor: "Clients looking for a traditional Moroccan mask experience.",
        precautions:
          "Nila stains skin, nails and towels; rinse thoroughly. Composition varies between suppliers, so ask for the ingredient list and patch test before use.",
        evidence:
          "Claims that nila lightens or evens skin tone come from tradition, not from published clinical studies. We describe it as a traditional mask ingredient only.",
      },
      {
        id: "aker-fassi",
        name: "Aker fassi",
        aka: "Akar fassi, Fez lip and cheek tint",
        definition:
          "Aker fassi is a traditional natural tint from Fez, prepared from plant materials and used to colour the lips and cheeks.",
        traditional:
          "Traditionally sold in small clay dishes or as a powder, it is applied with a damp finger to give a soft red tint, especially for celebrations.",
        properties: [
          "Gives a natural-looking red tint to lips and cheeks.",
          "Used as a powder, a paste or pressed into a dish.",
        ],
        howTo: "Moisten a fingertip, touch the product and dab onto lips or cheeks; build up the colour gradually.",
        role: "Beauty finishing after the hammam rather than a cleansing step.",
        whoFor: "Retailers and spas offering traditional Moroccan beauty products.",
        precautions:
          "Products applied to the lips must use colorants permitted for that use in the market where they are sold. Ask for the ingredient list and patch test before use.",
        evidence:
          "Aker fassi is a traditional cosmetic. Its composition depends on the maker, which is why documentation matters more than tradition when selling it abroad.",
      },
    ],
  },
  together: {
    eyebrow: "The full sequence",
    title: "How Moroccan hammam products work together",
    intro:
      "Each product has a single job. Used in order, they take the skin from softened to exfoliated, cleansed and conditioned.",
    headers: ["Product", "Main role", "When it is used"],
    rows: [
      { product: "Moroccan black soap", role: "Softening and cleansing preparation", when: "After steam, before exfoliation" },
      { product: "Kessa glove", role: "Physical exfoliation", when: "After the soap is rinsed" },
      { product: "Ghassoul clay", role: "Mineral clay cleansing and conditioning", when: "After exfoliation" },
      { product: "Rose water", role: "Refreshing toner and finishing", when: "After the final rinse" },
      { product: "Argan oil", role: "Emollient skin conditioning", when: "Final step" },
      { product: "Nila / aker fassi", role: "Traditional mask and tint", when: "Optional, after cleansing" },
    ],
    note: "Spas often adapt the order slightly (for example a ghassoul face mask during the soap stage), but softening always comes before exfoliation, and oil always comes last.",
  },
  business: {
    eyebrow: "For professionals",
    title: "Benefits for hammams, spas, hotels and retailers",
    intro:
      "An authentic hammam is one of the few treatments clients recognise by name. Offering it with the real products helps a business stand out and sell beyond the treatment room.",
    audiences: ["Hammam owners", "Spa operators", "Hotels and resorts", "Beauty salons", "Moroccan beauty retailers", "Distributors"],
    points: [
      { title: "An authentic experience", text: "Using the products Moroccans actually use gives clients a ritual that feels genuine, not a generic scrub." },
      { title: "A clear treatment menu", text: "The six-step sequence makes it easy to build signature treatments, from a short express hammam to a full ritual with clay and massage." },
      { title: "Consistent staff training", text: "One fixed routine is easy to teach, so every therapist delivers the same treatment." },
      { title: "Retail add-ons", text: "Clients who enjoyed the treatment often want to repeat it at home; black soap, a kessa and ghassoul make a natural take-home set." },
      { title: "Bundles and kits", text: "Hammam kits combine several products in one gift-ready set for boutiques, hotels and online shops." },
      { title: "Direct sourcing from Morocco", text: "Ordering the full ritual from one Moroccan supplier means one shipment and products designed to be used together." },
    ],
    ctaPrivateLabel: "Private label solutions",
    ctaCatalog: "Browse the catalog",
    ctaQuote: "Request a wholesale quote",
    imageAlt: "Moroccan hammam products prepared in bulk for professional supply",
  },
  choose: {
    eyebrow: "Buying guide",
    title: "How to choose the right products for your business",
    intro: "Start from the experience you want to offer, then pick formats. These are typical starting points, not fixed packages.",
    profiles: [
      { title: "Traditional hammams", text: "The essentials in bulk sizes for daily use, with firm kessa gloves for experienced attendants.", products: ["black-soap", "kessa", "ghassoul"] },
      { title: "Luxury spas", text: "The full ritual, including rose water and argan oil for the finishing massage, and optional nila or ghassoul masks.", products: ["black-soap", "kessa", "ghassoul", "rose-water", "argan-oil", "nila"] },
      { title: "Hotels and riads", text: "A signature hammam for the spa plus small retail sets or amenities that guests can take home.", products: ["black-soap", "kessa", "argan-oil", "rose-water"] },
      { title: "Beauty retailers", text: "Retail-ready jars and bottles, with clear labels and ingredient lists for your market.", products: ["black-soap", "ghassoul", "argan-oil", "rose-water", "aker-fassi"] },
      { title: "Home hammam kits", text: "A three-piece kit (black soap, kessa, ghassoul) explains itself and works as a gift.", products: ["black-soap", "kessa", "ghassoul"] },
    ],
    note: "Formats, quantities and documents are confirmed for each product in your quote.",
  },
  storage: {
    eyebrow: "Storage and care",
    title: "How to store Moroccan hammam products",
    intro: "Natural products keep their quality longer when stored correctly. Always follow the label and the product specification sheet for shelf life.",
    items: [
      { name: "Moroccan black soap", text: "Keep the jar tightly closed, away from heat and direct sun, and use a clean, dry spatula rather than wet hands." },
      { name: "Ghassoul clay", text: "Store the powder in a dry, closed container. Prepare only the amount of paste you need for each session." },
      { name: "Argan oil", text: "Keep in a closed, preferably dark bottle in a cool place away from light; vegetable oils oxidise faster with heat, light and air." },
      { name: "Rose water", text: "Keep closed, away from light and heat. Once opened, use within the period indicated on the label, especially for unpreserved rose water." },
      { name: "Nila, aker fassi and botanical powders", text: "Keep dry and sealed, away from humidity, and use a dry spoon to avoid clumping." },
      { name: "Kessa glove", text: "Rinse, wring and dry flat after each use. Replace it when the fabric loses its grip." },
    ],
    note: "Shelf life depends on the product, batch and packaging and is stated on each label and specification sheet.",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently asked questions about Moroccan hammam products",
    items: [
      { question: "What are the benefits of Moroccan black soap?", answer: "Moroccan black soap cleanses the skin and, when left on for a few minutes, softens the outer layer so the kessa glove can remove dead skin more easily. It is the preparation step of the hammam rather than a treatment on its own." },
      { question: "What does a kessa glove do?", answer: "A kessa glove exfoliates mechanically. Used on warm skin softened by black soap, it removes loosened dead skin cells and leaves the skin smoother, without grains or chemical exfoliants." },
      { question: "What is Moroccan ghassoul clay used for?", answer: "Ghassoul is used to wash and condition the skin and hair without foam. It is applied as a paste after exfoliation, as a face mask, or as a gentle hair wash." },
      { question: "How does the traditional Moroccan hammam ritual work?", answer: "Steam softens the skin, black soap is applied and rinsed, the kessa exfoliates, ghassoul cleanses, and the session ends with a rinse, rose water and argan oil. Each step prepares the skin for the next." },
      { question: "What is the difference between ghassoul clay and other clays?", answer: "Ghassoul is a magnesium-rich clay (stevensite) found only in Morocco's Moulouya basin, while clays such as kaolin or bentonite come from many regions and have different mineral structures. Ghassoul is traditionally used as a washing clay, not only as a mask." },
      { question: "Is there a difference between ghassoul and rhassoul?", answer: "No. Ghassoul and rhassoul are two transliterations of the same Arabic name for the same Moroccan clay." },
      { question: "What are the cosmetic uses of Moroccan argan oil?", answer: "Cosmetic argan oil is used as a body and face oil, on hair ends and on nails and cuticles. Its fatty acids and vitamin E make it a useful emollient after the hammam." },
      { question: "How often can someone do a hammam exfoliation?", answer: "Traditionally once a week to once every two weeks. Exfoliating more often can irritate the skin, and people with sensitive skin may prefer longer intervals." },
      { question: "Are Moroccan hammam products suitable for sensitive skin?", answer: "Often yes, with adjustments: a softer kessa, lighter pressure, shorter soap and clay times, and a patch test for rose water and powders. People with a skin condition, broken skin or sunburn should ask a doctor first." },
      { question: "Can black soap be used on the face?", answer: "Briefly and rinsed well, yes. Many people prefer ghassoul for the face because it is gentler and does not need to be left on as long." },
      { question: "Can Moroccan hammam products be purchased wholesale?", answer: "Yes. We supply black soap, ghassoul, kessa gloves, argan oil, rose water and traditional powders in bulk and retail formats to professional buyers. Request a quote with your product list and destination." },
      { question: "Can businesses source Moroccan hammam kits in bulk?", answer: "Yes. Hammam kits combining black soap, a kessa and ghassoul are available for spas, hotels and retailers, and can be prepared under your own brand through our private label service." },
    ],
  },
  articles: { eyebrow: "Learn more", title: "Related guides", readMore: "Read the guide" },
  cta: {
    title: "Bring the authentic Moroccan hammam experience to your business",
    text: "Tell us which products you need and where they are going. We will reply with formats, documents and a wholesale quote.",
    products: "Explore our products",
    quote: "Request a wholesale quote",
    privateLabel: "Private label solutions",
  },
  references: {
    title: "References",
    intro: "Sources used for the composition and evidence statements on this page.",
  },
  detail: {
    h1: "{name}: Benefits, Uses & How to Use It",
    readBenefits: "Benefits & how to use",
    backToAll: "All hammam product benefits",
    storage: "Storage",
    ritualStep: "Step {n} of the hammam ritual",
    optionalStep: "Optional step of the ritual",
    otherProducts: "Other Moroccan hammam products",
    quickFacts: "At a glance",
    ctaTitle: "Need this product for your business?",
    ctaText: "We supply it in bulk and retail formats. Send us your quantities and destination for a wholesale quote.",
  },
};
