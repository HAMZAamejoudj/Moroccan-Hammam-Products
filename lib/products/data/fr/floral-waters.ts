import type { ProductDetail } from "../../types";

const PENDING = "/images/products/photo-pending.webp";

export const roseWaterFr: ProductDetail = {
  slug: "rose-water",
  h1: "Eau de Rose Marocaine",
  subtitle: "Hydrolat pur distillé à la vapeur de Rosa Damascena de Kalaat M'Gouna",
  badge: "Vente en Gros et Marque Blanche",
  seo_title: "Eau de Rose Marocaine en Gros | Hydrolat Pur Kalaat M'Gouna",
  meta_description:
    "Eau de rose pure de Kalaat M'Gouna (Rosa Damascena), sans alcool. Fournie en vrac (5L-200L) ou flacons spray marque blanche avec certificat COA.",
  main_keyword: "eau de rose marocaine en gros",
  short_description:
    "Hydrolat pur de Rosa Damascena de Kalaat M'Gouna pour tonifier, apaiser les rougeurs et rafraîchir la peau après la vapeur.",
  full_description: [
    "Notre Eau de Rose est hydro-distillée artisanalement dans des alambics en cuivre à partir de pétales frais de Rosa Damascena récoltés dans la Vallée des Roses (Kalaat M'Gouna).",
    "Sans alcool, elle tonifie le derme, rééquilibre le pH et resserre les pores après le bain de vapeur ou le masque au ghassoul.",
  ],
  images: [
    {
      src: "/images/products/rose-water.webp",
      alt: "Eau de rose de Damas dans un flacon entouré de pétales frais de roses de Kalaat M'Gouna",
    },
  ],
  specs: [
    { label: "Nom Botanique", value: "Rosa Damascena Flower Water" },
    { label: "Origine", value: "Kalaat M'Gouna (Vallée des Roses), Maroc" },
    { label: "Composition", value: "Sans alcool, sans parfum synthétique, conservateurs doux sur demande" },
    { label: "Formats Vrac", value: "Bidons et fûts de 5 L, 25 L, 200 L" },
    { label: "Formats Retail", value: "Flacons spray brumisateur 100 ml, 200 ml" },
    { label: "MOQ", value: "10 L en vrac / 500 unités retail" },
    { label: "Documents Qualité", value: "Certificats d'analyse (COA), FDS/MSDS, Certificat d'Origine" },
  ],
  variants: [
    { name: "Eau de Rose Pure de Kalaat M'Gouna", description: "Distillation noble à forte teneur en molécules aromatiques de rose de Damas." },
    { name: "Eau de Rose Stabilisée Retail", description: "Stabilisée avec des conservateurs doux agréés COSMOS/ECOCERT pour la revente." },
  ],
  benefits: [
    "Rééquilibre le pH physiologique de la peau et resserre les pores après la vapeur.",
    "100 % pur hydrolat sans parfum de synthèse ni alcool.",
    "Produit d'appel idéal pour les boutiques de spa et coffrets hammam.",
  ],
  ritualSteps: [
    {
      title: "1. Tonification après le Ghassoul",
      text: "Brumiser l'eau de rose sur le visage et le cou dès le rinçage du masque d'argile.",
    },
    {
      title: "2. Préparation aux Huiles",
      text: "Appliquer l'huile d'argan ou de figue de Barbarie sur peau encore légèrement humide.",
    },
  ],
  wholesaleHighlights: [
    "Distillation issue des récoltes printanières de Kalaat M'Gouna.",
    "Flacons spray en verre ambré ou transparent et étiquetage marque blanche sur mesure.",
  ],
  faqs: [
    {
      question: "Votre eau de rose contient-elle du parfum ajouté ou de l'alcool ?",
      answer: "Non. Notre eau de rose est un pur hydrolat obtenu par distillation à la vapeur de pétales frais de Rosa Damascena, sans alcool ni parfum synthétique.",
    },
    {
      question: "Les eaux florales sont-elles disponibles avec conservateur certifié ?",
      answer: "Oui, nous proposons l'hydrolat pur non conservé (stockage au frais) ou stabilisé avec des conservateurs agréés COSMOS/ECOCERT.",
    },
  ],
  relatedSlugs: ["orange-blossom-water", "ghassoul-clay", "argan-oil", "hammam-kits"],
};

export const orangeBlossomWaterFr: ProductDetail = {
  slug: "orange-blossom-water",
  h1: "Eau de Fleur d'Oranger",
  subtitle: "Hydrolat pur de Citrus Aurantium Amara (Néroli) distillé à Taroudant",
  badge: "Vente en Gros et Marque Blanche",
  seo_title: "Eau de Fleur d'Oranger Marocaine en Gros | Hydrolat de Néroli",
  meta_description:
    "Eau de fleur d'oranger pure distillée à Taroudant (Citrus Aurantium Amara), sans alcool. Vrac ou flacons spray marque blanche avec COA.",
  main_keyword: "eau de fleur d oranger maroc en gros",
  short_description:
    "Hydrolat pur de Néroli distillé à Taroudant, prisé pour tonifier les peaux délicates et parfumer l'atmosphère du spa.",
  full_description: [
    "Notre Eau de Fleur d'Oranger (hydrolat de Néroli) est distillée à la vapeur à partir de fleurs fraîches d'oranger amer (Citrus Aurantium Amara) récoltées dans les vergers de Taroudant.",
    "Douce et sans alcool, elle adoucit les peaux sensibles et diffuse un parfum floral apaisant très apprécié dans les spas pour favoriser la détente.",
  ],
  images: [
    {
      src: "/images/products/orange-blossom-water.webp",
      alt: "Photo produit de l'eau de fleur d'oranger marocaine bientôt disponible",
    },
  ],
  specs: [
    { label: "Nom Botanique", value: "Citrus Aurantium Amara Flower Water" },
    { label: "Origine", value: "Taroudant, Maroc" },
    { label: "Composition", value: "Sans alcool, sans parfum synthétique, conservateurs doux sur demande" },
    { label: "Formats Vrac", value: "Bidons et fûts de 5 L, 25 L, 200 L" },
    { label: "Formats Retail", value: "Flacons spray brumisateur 100 ml, 200 ml" },
    { label: "MOQ", value: "10 L en vrac / 500 unités retail" },
    { label: "Documents Qualité", value: "COA, FDS/MSDS, Certificat d'Origine" },
  ],
  variants: [
    { name: "Eau de Fleur d'Oranger Pure de Taroudant", description: "Hydrolat traditionnel de Néroli pour le visage et le linge de spa." },
  ],
  benefits: [
    "Apporte une signature olfactive apaisante idéale pour les cabines de massage.",
    "Tonifie et adoucit les peaux délicates sans alcool.",
    "Utilisable en brume sur la peau, les serviettes et le linge de cabine.",
  ],
  ritualSteps: [
    {
      title: "1. Brume de Détente",
      text: "Vaporiser sur le visage après le hammam ou sur les serviettes et oreillers de massage.",
    },
  ],
  wholesaleHighlights: [
    "Distillation de fleurs fraîches de printemps à Taroudant.",
    "Disponible en fûts vrac ou en flacons spray marque blanche.",
  ],
  faqs: [
    {
      question: "Votre eau de fleur d'oranger contient-elle de l'alcool ou des arômes ajoutés ?",
      answer: "Non, il s'agit d'un pur hydrolat de Citrus Aurantium Amara distillé à la vapeur, sans alcool ni parfum ajouté.",
    },
  ],
  relatedSlugs: ["rose-water", "argan-oil", "hammam-kits"],
};

export const nilaPowderFr: ProductDetail = {
  slug: "nila-powder",
  h1: "Poudre de Nila Marocaine",
  subtitle: "Authentique poudre botanique bleu royal du Sahara marocain pour masques éclat",
  badge: "Vente en Gros et Marque Blanche",
  seo_title: "Poudre de Nila Bleue du Sahara en Gros | Indigofera Tinctoria Authentique",
  meta_description:
    "Véritable poudre de Nila bleue du Sahara marocain (Indigofera Tinctoria), testée sans colorants synthétiques. Vrac 1 kg–25 kg ou pots marque blanche.",
  main_keyword: "poudre de nila maroc en gros",
  short_description:
    "Véritable poudre de Nila bleu royal du Sahara utilisée dans les masques éclaircissants et soins unifiants traditionnels.",
  full_description: [
    "La véritable poudre de Nila du Sahara est un pigment botanique traditionnel issu d'Indigofera Tinctoria, utilisé de longue date dans le sud marocain pour les rituels d'éclat.",
    "Testée pour garantir l'absence totale de colorants chimiques de synthèse, notre poudre de Nila se mélange aisément au ghassoul, au yaourt ou au savon noir pour unifier le teint.",
  ],
  images: [
    {
      src: "/images/benefits/nila.webp",
      alt: "Poudre de nila bleue sahraouie traditionnelle dans un bol de hammam en métal ciselé",
    },
    {
      src: "/images/products/product-17.webp",
      alt: "Seaux en gros de poudre de nila indigo marocaine traditionnelle",
    },
    {
      src: "/images/products/product-10.webp",
      alt: "Blocs de 5 kg de poudre de nila pure pour le commerce de gros",
    },
  ],
  specs: [
    { label: "Source Botanique", value: "Indigofera Tinctoria (Nila du Sahara)" },
    { label: "Origine", value: "Sahara Marocain" },
    { label: "Pureté", value: "Testée en laboratoire sans colorants synthétiques" },
    { label: "Formats Vrac", value: "Seaux hermétiques de 1 kg, 5 kg, 25 kg" },
    { label: "Formats Retail", value: "Pots cosmétiques de 50 g, 100 g" },
    { label: "MOQ", value: "2 kg en vrac / 500 unités retail" },
    { label: "Documents Qualité", value: "COA, FDS/MSDS, Certificat d'Origine" },
  ],
  variants: [
    { name: "Poudre de Nila Bleu Royal du Sahara", description: "Poudre fine traditionnelle pour masques éclat visage et corps." },
  ],
  benefits: [
    "Unifie le teint et aide à atténuer l'aspect des zones sombres (coudes, genoux, taches).",
    "Se dilue facilement dans l'argile, le yaourt ou le savon sans tacher durablement.",
    "Produit phare très recherché pour les cartes de soins spa et la revente.",
  ],
  ritualSteps: [
    {
      title: "1. Préparer le Masque",
      text: "Mélanger une demi-cuillère à café de poudre de nila dans 2 cuillères de yaourt ou de pâte de ghassoul.",
    },
    {
      title: "2. Poser et Rincer",
      text: "Laisser poser 10 à 15 minutes puis rincer abondamment à l'eau tiède.",
    },
  ],
  wholesaleHighlights: [
    "Nila authentique garanti sans colorants bleus industriels.",
    "Disponible en seaux vrac ou pots retail personnalisés.",
  ],
  faqs: [
    {
      question: "Comment reconnaître le vrai Nila du Sahara ?",
      answer: "Le véritable Nila se mélange de façon homogène aux argiles et crèmes, ne tache pas durablement la porcelaine et dispose d'analyses garantissant l'absence de colorants synthétiques.",
    },
  ],
  relatedSlugs: ["aker-fassi", "ghassoul-clay", "rose-water", "hammam-kits"],
};

export const akerFassiFr: ProductDetail = {
  slug: "aker-fassi",
  h1: "Aker Fassi Marocain",
  subtitle: "Pigment botanique traditionnel de pétales de coquelicot et d'écorce de grenade",
  badge: "Vente en Gros et Marque Blanche",
  seo_title: "Aker Fassi Marocain en Gros | Poudre de Coquelicot et Grenade",
  meta_description:
    "Authentique Aker Fassi marocain (pétales de coquelicot séchés et écorce de grenade) pour lèvres, joues et masques. Vrac et marque blanche.",
  main_keyword: "aker fassi maroc en gros",
  short_description:
    "Poudre de pétales de coquelicot et d'écorce de grenade utilisée depuis des siècles au Maroc pour colorer naturellement lèvres, joues et masques.",
  full_description: [
    "L'Aker Fassi (traditionnellement appelé Sang de Gazelle) est un pigment végétal emblématique du Maroc préparé à partir de pétales de coquelicot (Papaver Rhoeas) séchés au soleil et d'écorce de grenade.",
    "Utilisé pour rehausser naturellement les lèvres et les pommettes, il s'incorpore également aux masques de ghassoul, au savon noir ou au henné sans aucun colorant synthétique.",
  ],
  images: [
    {
      src: "/images/benefits/aker-fassi.webp",
      alt: "Poudre d'aker fassi de coquelicot rouge avec pétales séchés dans un riad",
    },
    {
      src: "/images/products/product-10.webp",
      alt: "Blocs de 5 kg d'aker fassi pur pour le commerce de gros",
    },
  ],
  specs: [
    { label: "Ingrédients Botaniques", value: "Pétales de Coquelicot (Papaver Rhoeas) et Écorce de Grenade" },
    { label: "Origine", value: "Maroc" },
    { label: "Composition", value: "Poudre végétale 100 % naturelle, sans colorant synthétique" },
    { label: "Formats Vrac", value: "Seaux hermétiques de 1 kg, 5 kg, 25 kg" },
    { label: "Formats Retail", value: "Pots de 50 g, 100 g ou coupelles traditionnelles en terre cuite" },
    { label: "MOQ", value: "2 kg en vrac / 500 unités retail" },
    { label: "Documents Qualité", value: "COA, FDS/MSDS, Certificat d'Origine" },
  ],
  variants: [
    { name: "Poudre Pure d'Aker Fassi", description: "Poudre fine rouge carmin pour teint naturel des lèvres, joues et masques d'argile." },
  ],
  benefits: [
    "Coloration végétale 100 % naturelle sans carmin synthétique.",
    "S'associe parfaitement à l'eau de rose, au ghassoul et au savon noir.",
    "Format compact à forte marge pour boutiques de spas et coffrets.",
  ],
  ritualSteps: [
    {
      title: "1. Touche Bonne Mine Naturelle",
      text: "Humecter un doigt d'eau de rose, prélever une pointe d'aker fassi et tapoter sur les lèvres et les pommettes.",
    },
  ],
  wholesaleHighlights: [
    "Préparation marocaine authentique sans colorants chimiques.",
    "Disponible en vrac, en pots retail ou intégré dans nos savons noirs et baumes.",
  ],
  faqs: [
    {
      question: "Comment utilise-t-on l'Aker Fassi en spa et en revente ?",
      answer: "Mélangé à une goutte d'eau de rose comme teinte naturelle lèvres et joues, ou incorporé en petite quantité dans les masques de ghassoul et le savon noir.",
    },
  ],
  relatedSlugs: ["nila-powder", "rose-water", "moroccan-lip-balm", "hammam-kits"],
};
