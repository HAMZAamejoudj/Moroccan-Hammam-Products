import type { BenefitsContent } from "./types";

export const benefitsFr: BenefitsContent = {
  breadcrumb: "Bienfaits",
  hero: {
    eyebrow: "Guide du hammam marocain",
    h1: "Produits du hammam marocain : bienfaits, utilisation et rituel traditionnel",
    intro:
      "Au Maroc, le hammam est une habitude hebdomadaire, pas un luxe. Il repose sur quelques produits utilisés dans un ordre précis : savon noir, gant kessa, argile ghassoul, puis eau de rose et huile d'argan. Ce guide explique ce qu'est chaque produit, ce qu'il apporte à la peau et pourquoi ils fonctionnent mieux ensemble.",
    shortAnswerLabel: "En bref",
    shortAnswer:
      "Les produits du hammam marocain s'utilisent dans un ordre précis. La vapeur et le savon noir ramollissent la peau, le gant kessa retire les peaux mortes, le ghassoul nettoie sans mousse, puis l'eau de rose et l'huile d'argan terminent le soin. Chaque étape prépare la suivante.",
    ctaProducts: "Découvrir nos produits",
    ctaWholesale: "Solutions pour professionnels",
    imageAlt: "Rituel hammam marocain : savon noir, gant kessa, argile ghassoul, huile d'argan et eau de rose",
  },
  ritual: {
    eyebrow: "Le rituel",
    title: "Comment se déroule le rituel du hammam marocain",
    intro:
      "Qu'il ait lieu dans un hammam de quartier ou dans le spa d'un hôtel, le hammam traditionnel suit les mêmes six étapes. Les produits ne sont pas interchangeables : chacun répond à ce dont la peau a besoin à ce moment-là.",
    whyTitle: "Pourquoi l'ordre compte",
    why: "Exfolier une peau sèche et froide est désagréable et peu efficace. La chaleur et le savon noir ramollissent d'abord la couche superficielle, pour que le kessa retire les peaux mortes sans forcer. L'argile nettoie ensuite en douceur la peau fraîchement exfoliée, et l'huile vient en dernier, au moment où la peau en a le plus besoin.",
    steps: [
      { title: "Vapeur et chaleur", text: "Une dizaine de minutes de vapeur et d'eau chaude ramollissent la peau avant tout produit." },
      { title: "Savon noir marocain", text: "Une fine couche de savon beldi est étalée sur la peau humide, laissée 5 à 10 minutes, puis rincée." },
      { title: "Gommage au kessa", text: "Le gant kessa est passé en longs mouvements, zone par zone, pour retirer les peaux mortes ramollies." },
      { title: "Argile ghassoul", text: "Le ghassoul mélangé à de l'eau ou de l'eau de rose s'applique sur le corps, le visage ou les cheveux, puis se rince avant de sécher complètement." },
      { title: "Rinçage", text: "Un rinçage à l'eau tiède puis plus fraîche termine l'étape de nettoyage." },
      { title: "Eau de rose et huile d'argan", text: "L'eau de rose rafraîchit le visage ; l'huile d'argan est massée sur le corps pour nourrir la peau." },
    ],
  },
  products: {
    eyebrow: "Produit par produit",
    title: "Les bienfaits de chaque produit du hammam marocain",
    intro:
      "Pour chaque produit, nous distinguons l'usage traditionnel marocain de ce qui est documenté sur ses propriétés cosmétiques. Quand la recherche est limitée, nous le disons.",
    labels: {
      traditional: "Usage traditionnel",
      properties: "Propriétés cosmétiques",
      howTo: "Comment l'utiliser",
      role: "Rôle dans le hammam",
      whoFor: "Pour qui",
      precautions: "Précautions",
      evidence: "Ce que disent les études",
      viewProduct: "Voir le produit",
      quote: "Demande en gros",
    },
    items: [
      {
        id: "black-soap",
        name: "Savon noir marocain",
        aka: "Savon beldi, sabun beldi",
        definition:
          "Le savon noir marocain est un savon mou, à la texture de gel, obtenu par saponification d'huile d'olive et de pâte d'olives avec de la potasse, d'où sa couleur sombre.",
        traditional:
          "C'est le premier produit de tout hammam marocain. On l'achète au poids dans les souks et on l'étale sur le corps après la vapeur, avant le kessa.",
        properties: [
          "Nettoie la peau comme tout vrai savon ; il est naturellement alcalin.",
          "Sa texture de pâte s'étale facilement sur la peau humide, sans besoin de mousser.",
          "Laissé quelques minutes, il ramollit la couche superficielle de la peau et facilite le gommage.",
        ],
        howTo: "Appliquer une fine couche sur peau chaude et humide. Laisser poser 5 à 10 minutes sans frotter, rincer, puis passer le gant kessa.",
        role: "Préparation : il ramollit la peau avant l'exfoliation.",
        whoFor: "La plupart des peaux dans le cadre d'un hammam. Les peaux sèches préféreront un temps de pose court suivi d'une huile.",
        precautions:
          "Éviter le contact avec les yeux. Savon alcalin, il peut dessécher : bien rincer et hydrater ensuite. Ne pas utiliser sur une peau lésée ou irritée.",
        evidence:
          "Le savon noir est un cosmétique traditionnel peu étudié cliniquement. Son rôle de préparation au gommage repose sur un long usage pratique, pas sur des essais.",
        refs: [6],
      },
      {
        id: "kessa",
        name: "Gant kessa",
        aka: "Kessa, kassa, gant de gommage marocain",
        definition:
          "Le kessa est un gant de gommage tissé, à la surface rugueuse façon crêpe, qui retire les peaux mortes une fois la peau ramollie par la vapeur et le savon noir.",
        traditional:
          "Au hammam traditionnel, une préposée (la kessala) gomme les clientes au kessa ; à la maison, il fait partie de chaque sac de hammam.",
        properties: [
          "Exfoliation mécanique, sans grains ni actifs.",
          "Retire la couche superficielle ramollie : la peau est plus douce au toucher.",
          "Prépare la peau à recevoir l'argile et l'huile.",
        ],
        howTo:
          "Uniquement sur peau chaude, mouillée et préparée au savon noir. Travailler en longs mouvements, zone par zone, avec une pression légère à moyenne. Rincer et sécher le gant après usage.",
        role: "Exfoliation : l'étape centrale du rituel.",
        whoFor: "La plupart des adultes. Les grades plus doux conviennent aux débutants et aux peaux sensibles.",
        precautions:
          "Ne pas utiliser sur une peau lésée, brûlée par le soleil ou irritée, ni sur le visage avec un gant ferme, ni juste après rasage ou épilation. Le rythme traditionnel est d'une séance par semaine ou toutes les deux semaines.",
      },
      {
        id: "ghassoul",
        name: "Argile ghassoul (rhassoul)",
        aka: "Rhassoul, terre lavante du Maroc",
        definition:
          "Le ghassoul est une argile naturelle extraite uniquement dans le bassin de la Moulouya, au Maroc, composée principalement de stévensite, un minéral argileux riche en magnésium.",
        traditional:
          "Utilisé depuis des siècles pour laver le corps et les cheveux ; son nom vient du verbe arabe « laver ». On le mélange souvent à l'eau de rose ou à des plantes.",
        properties: [
          "Forte capacité d'absorption et d'échange, qui lui permet de capter le sébum et les impuretés à la surface de la peau.",
          "Nettoie sans mousse ni tensioactifs.",
          "Laisse la peau et les cheveux propres et doux ; s'utilise sur le corps, le visage et les cheveux.",
        ],
        howTo: "Mélanger la poudre à de l'eau ou de l'eau de rose jusqu'à obtenir une pâte lisse. Appliquer, laisser quelques minutes et rincer avant séchage complet.",
        role: "Nettoyage et soin après l'exfoliation.",
        whoFor: "Particulièrement les peaux et cheveux normaux à gras ; les peaux sèches garderont un temps de pose court.",
        precautions: "Éviter le contour des yeux. Rincer avant que l'argile sèche complètement pour éviter les tiraillements.",
        evidence:
          "Les études du gisement du Jbel Ghassoul confirment une stévensite riche en magnésium, avec une grande surface spécifique et une forte capacité d'échange cationique. La réglementation marocaine réserve l'appellation « Ghassoul » aux produits contenant plus de 90 % de ce minéral. Les études cliniques sur la peau restent limitées.",
        refs: [1, 2],
      },
      {
        id: "argan-oil",
        name: "Huile d'argan du Maroc",
        aka: "Huile d'argan cosmétique, Argania spinosa",
        definition:
          "L'huile d'argan est extraite des amandons de l'arganier, arbre du sud-ouest marocain ; l'huile cosmétique est pressée à partir d'amandons non torréfiés.",
        traditional:
          "Utilisée depuis des générations par les femmes amazighes pour la peau, les cheveux et les ongles, et comme huile de massage après le hammam.",
        properties: [
          "Composée majoritairement d'acides gras insaturés, surtout acide oléique et acide linoléique.",
          "Sa fraction mineure contient des tocophérols (vitamine E), des stérols, du squalène et des polyphénols.",
          "Agit comme émollient : elle assouplit la peau et aide à limiter la perte en eau.",
        ],
        howTo: "Chauffer quelques gouttes entre les paumes et masser sur peau légèrement humide après le hammam. Une goutte suffit pour les pointes et les cuticules.",
        role: "Étape finale de soin.",
        whoFor: "Peaux et cheveux secs à normaux ; bien tolérée par la plupart des peaux.",
        precautions: "Faire un test en cas d'allergie aux fruits à coque ou de peau réactive. L'huile d'argan alimentaire (torréfiée) n'est pas destinée à la peau.",
        evidence:
          "Une petite étude chez des femmes ménopausées a montré une meilleure hydratation cutanée avec l'huile d'argan. Les revues décrivent une composition favorable mais soulignent le manque de données cliniques.",
        refs: [3, 4],
      },
      {
        id: "rose-water",
        name: "Eau de rose du Maroc",
        aka: "Hydrolat de rose, ma ward, Rosa damascena",
        definition:
          "L'eau de rose est l'eau aromatique obtenue par distillation à la vapeur des pétales de rose de Damas ; en cosmétique, son nom INCI est Rosa Damascena Flower Water.",
        traditional:
          "Au Maroc, l'eau de rose sert à rafraîchir le visage, à préparer la pâte de ghassoul et à accueillir les invités. La vallée du Dadès, autour de Kelaat M'Gouna, est réputée pour sa récolte de roses.",
        properties: [
          "Tonique léger à base d'eau, qui rafraîchit la peau après le nettoyage.",
          "Porte le parfum naturel de la rose de Damas.",
          "Peut remplacer l'eau pour préparer un masque au ghassoul.",
        ],
        howTo: "Vaporiser ou tapoter sur le visage après rinçage, ou utiliser pour délayer le ghassoul.",
        role: "Rafraîchissement et finition.",
        whoFor: "La plupart des peaux, comme tonique doux.",
        precautions:
          "L'eau de rose naturelle contient de petites quantités de composés parfumants (citronellol, géraniol) qui peuvent gêner les peaux très sensibles. Sans conservateur, elle se conserve moins longtemps après ouverture.",
        evidence:
          "Des études en laboratoire montrent une activité antioxydante des extraits de rose ; les preuves cliniques d'effets précis de l'eau de rose sur la peau restent limitées. La qualité dépend d'une vraie distillation, pas d'une eau aromatisée.",
        refs: [5],
      },
      {
        id: "nila",
        name: "Poudre de nila",
        aka: "Nila bleue, indigo saharien",
        definition: "La nila est une poudre bleue traditionnelle du sud du Maroc, vendue comme poudre à base d'indigo et utilisée dans les masques de beauté.",
        traditional:
          "Les femmes du Sahara et du sud marocain la mélangent depuis longtemps aux masques et au savon noir, pour un teint frais et lumineux.",
        properties: [
          "Donne aux masques leur couleur bleue caractéristique et est utilisée pour sa réputation traditionnelle d'éclat.",
          "Se mélange facilement au savon noir, au ghassoul ou à l'eau de rose.",
        ],
        howTo: "Mélanger une petite quantité à de l'eau, de l'eau de rose ou du ghassoul, appliquer en masque court et bien rincer.",
        role: "Étape masque facultative, souvent associée au savon noir ou à l'argile.",
        whoFor: "Les clients qui recherchent un masque marocain traditionnel.",
        precautions:
          "La nila tache la peau, les ongles et le linge : rincer soigneusement. Sa composition varie selon les fournisseurs : demander la liste des ingrédients et faire un test avant usage.",
        evidence:
          "L'idée que la nila éclaircit ou unifie le teint vient de la tradition, pas d'études cliniques publiées. Nous la présentons uniquement comme ingrédient de masque traditionnel.",
      },
      {
        id: "aker-fassi",
        name: "Aker fassi",
        aka: "Akar fassi, rouge de Fès",
        definition: "L'aker fassi est une teinture naturelle traditionnelle de Fès, préparée à partir de matières végétales et utilisée pour colorer les lèvres et les joues.",
        traditional:
          "Vendu traditionnellement dans de petites coupelles en terre ou en poudre, il s'applique du bout du doigt humide pour une teinte rouge douce, surtout lors des fêtes.",
        properties: ["Donne une teinte rouge naturelle aux lèvres et aux joues.", "S'utilise en poudre, en pâte ou pressé dans une coupelle."],
        howTo: "Humidifier le bout du doigt, toucher le produit et tapoter sur les lèvres ou les joues ; intensifier progressivement.",
        role: "Mise en beauté après le hammam plutôt qu'étape de nettoyage.",
        whoFor: "Revendeurs et spas proposant des produits de beauté marocains traditionnels.",
        precautions:
          "Un produit pour les lèvres doit utiliser des colorants autorisés pour cet usage sur le marché de vente. Demander la liste des ingrédients et faire un test avant usage.",
        evidence:
          "L'aker fassi est un cosmétique traditionnel dont la composition dépend du fabricant ; pour la vente à l'étranger, la documentation compte plus que la tradition.",
      },
    ],
  },
  together: {
    eyebrow: "La séquence complète",
    title: "Comment les produits du hammam marocain se complètent",
    intro: "Chaque produit a un rôle précis. Utilisés dans l'ordre, ils mènent la peau de ramollie à exfoliée, nettoyée puis nourrie.",
    headers: ["Produit", "Rôle principal", "Moment d'utilisation"],
    rows: [
      { product: "Savon noir marocain", role: "Préparation : ramollir et nettoyer", when: "Après la vapeur, avant le gommage" },
      { product: "Gant kessa", role: "Exfoliation mécanique", when: "Après rinçage du savon" },
      { product: "Argile ghassoul", role: "Nettoyage et soin à l'argile", when: "Après le gommage" },
      { product: "Eau de rose", role: "Tonique rafraîchissant, finition", when: "Après le dernier rinçage" },
      { product: "Huile d'argan", role: "Soin émollient de la peau", when: "Dernière étape" },
      { product: "Nila / aker fassi", role: "Masque et teinte traditionnels", when: "Facultatif, après le nettoyage" },
    ],
    note: "Les spas adaptent parfois l'ordre (masque visage au ghassoul pendant la pose du savon, par exemple), mais le ramollissement précède toujours le gommage, et l'huile vient toujours en dernier.",
  },
  business: {
    eyebrow: "Pour les professionnels",
    title: "Les atouts pour les hammams, spas, hôtels et revendeurs",
    intro:
      "Le hammam authentique est l'un des rares soins que les clients reconnaissent par son nom. Le proposer avec les vrais produits aide à se démarquer et à vendre au-delà de la cabine.",
    audiences: ["Propriétaires de hammams", "Spas", "Hôtels et resorts", "Instituts de beauté", "Boutiques de beauté marocaine", "Distributeurs"],
    points: [
      { title: "Une expérience authentique", text: "Utiliser les produits réellement employés au Maroc offre un rituel crédible, pas un simple gommage générique." },
      { title: "Une carte de soins claire", text: "Les six étapes facilitent la création de soins signature, du hammam express au rituel complet avec argile et massage." },
      { title: "Une formation homogène", text: "Une routine fixe se transmet facilement : chaque praticien réalise le même soin." },
      { title: "La vente additionnelle", text: "Les clients qui ont aimé le soin veulent souvent le refaire chez eux ; savon noir, kessa et ghassoul forment un set naturel." },
      { title: "Coffrets et bundles", text: "Les coffrets hammam réunissent plusieurs produits dans un set prêt à offrir pour boutiques, hôtels et e-shops." },
      { title: "Un approvisionnement direct au Maroc", text: "Commander tout le rituel à un seul fournisseur marocain, c'est un seul envoi et des produits pensés pour aller ensemble." },
    ],
    ctaPrivateLabel: "Solutions marque blanche",
    ctaCatalog: "Voir le catalogue",
    ctaQuote: "Demander un devis en gros",
    imageAlt: "Produits du hammam marocain préparés en vrac pour les professionnels",
  },
  choose: {
    eyebrow: "Guide de choix",
    title: "Comment choisir les bons produits pour votre activité",
    intro: "Partez de l'expérience que vous voulez offrir, puis choisissez les formats. Ce sont des points de départ, pas des packs figés.",
    profiles: [
      { title: "Hammams traditionnels", text: "Les essentiels en grands formats pour un usage quotidien, avec des gants kessa fermes pour les préposées expérimentées.", products: ["black-soap", "kessa", "ghassoul"] },
      { title: "Spas haut de gamme", text: "Le rituel complet, avec eau de rose et huile d'argan pour le massage final, et masques à la nila ou au ghassoul en option.", products: ["black-soap", "kessa", "ghassoul", "rose-water", "argan-oil", "nila"] },
      { title: "Hôtels et riads", text: "Un hammam signature au spa et de petits sets ou produits d'accueil que les clients emportent.", products: ["black-soap", "kessa", "argan-oil", "rose-water"] },
      { title: "Revendeurs beauté", text: "Pots et flacons prêts à vendre, avec étiquettes et listes d'ingrédients adaptées à votre marché.", products: ["black-soap", "ghassoul", "argan-oil", "rose-water", "aker-fassi"] },
      { title: "Kits hammam maison", text: "Un kit trois pièces (savon noir, kessa, ghassoul) se comprend tout seul et se vend bien en cadeau.", products: ["black-soap", "kessa", "ghassoul"] },
    ],
    note: "Formats, quantités et documents sont confirmés pour chaque produit dans votre devis.",
  },
  storage: {
    eyebrow: "Conservation",
    title: "Comment conserver les produits du hammam marocain",
    intro: "Les produits naturels gardent leur qualité plus longtemps s'ils sont bien stockés. Suivez toujours l'étiquette et la fiche technique pour la durée de conservation.",
    items: [
      { name: "Savon noir marocain", text: "Garder le pot bien fermé, à l'abri de la chaleur et du soleil, et se servir avec une spatule propre et sèche plutôt qu'avec les mains mouillées." },
      { name: "Argile ghassoul", text: "Conserver la poudre au sec dans un contenant fermé. Ne préparer que la quantité de pâte nécessaire." },
      { name: "Huile d'argan", text: "Flacon fermé, de préférence opaque, dans un endroit frais et à l'abri de la lumière : les huiles s'oxydent plus vite avec la chaleur, la lumière et l'air." },
      { name: "Eau de rose", text: "Garder fermée, à l'abri de la lumière et de la chaleur. Après ouverture, respecter la durée indiquée sur l'étiquette, surtout sans conservateur." },
      { name: "Nila, aker fassi et poudres végétales", text: "Au sec, bien fermées, à l'abri de l'humidité ; utiliser une cuillère sèche pour éviter les grumeaux." },
      { name: "Gant kessa", text: "Rincer, essorer et faire sécher à plat après chaque usage. Le remplacer quand il n'accroche plus." },
    ],
    note: "La durée de conservation dépend du produit, du lot et de l'emballage ; elle figure sur chaque étiquette et fiche technique.",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions fréquentes sur les produits du hammam marocain",
    items: [
      { question: "Quels sont les bienfaits du savon noir marocain ?", answer: "Le savon noir nettoie la peau et, laissé quelques minutes, ramollit la couche superficielle pour que le gant kessa retire plus facilement les peaux mortes. C'est l'étape de préparation du hammam plus qu'un soin à part entière." },
      { question: "À quoi sert le gant kessa ?", answer: "Le kessa exfolie mécaniquement. Utilisé sur une peau chaude ramollie par le savon noir, il retire les cellules mortes et laisse la peau plus lisse, sans grains ni exfoliant chimique." },
      { question: "À quoi sert l'argile ghassoul ?", answer: "Le ghassoul sert à laver et soigner la peau et les cheveux sans mousse. On l'applique en pâte après le gommage, en masque visage ou en shampoing doux." },
      { question: "Comment se déroule le rituel du hammam marocain ?", answer: "La vapeur ramollit la peau, le savon noir est appliqué puis rincé, le kessa exfolie, le ghassoul nettoie, et la séance se termine par un rinçage, de l'eau de rose et de l'huile d'argan. Chaque étape prépare la suivante." },
      { question: "Quelle différence entre le ghassoul et les autres argiles ?", answer: "Le ghassoul est une argile riche en magnésium (stévensite) présente uniquement dans le bassin de la Moulouya au Maroc, alors que le kaolin ou la bentonite proviennent de nombreuses régions et ont d'autres structures minérales. Le ghassoul est traditionnellement une argile lavante, pas seulement un masque." },
      { question: "Ghassoul et rhassoul, est-ce la même chose ?", answer: "Oui. Ce sont deux transcriptions du même nom arabe pour la même argile marocaine." },
      { question: "Quels sont les usages cosmétiques de l'huile d'argan ?", answer: "L'huile d'argan cosmétique s'utilise sur le corps et le visage, sur les pointes des cheveux, les ongles et les cuticules. Ses acides gras et sa vitamine E en font un bon émollient après le hammam." },
      { question: "À quelle fréquence faire un gommage au hammam ?", answer: "Traditionnellement une fois par semaine à une fois toutes les deux semaines. Un gommage plus fréquent peut irriter la peau ; les peaux sensibles espaceront davantage." },
      { question: "Les produits du hammam conviennent-ils aux peaux sensibles ?", answer: "Souvent oui, avec des ajustements : kessa plus doux, pression légère, temps de pose courts, test préalable pour l'eau de rose et les poudres. En cas de maladie de peau, de lésion ou de coup de soleil, demander l'avis d'un médecin." },
      { question: "Peut-on utiliser le savon noir sur le visage ?", answer: "Brièvement et bien rincé, oui. Beaucoup préfèrent le ghassoul pour le visage, plus doux et à poser moins longtemps." },
      { question: "Peut-on acheter des produits du hammam marocain en gros ?", answer: "Oui. Nous fournissons savon noir, ghassoul, gants kessa, huile d'argan, eau de rose et poudres traditionnelles en vrac et en formats retail aux professionnels. Demandez un devis avec votre liste de produits et votre destination." },
      { question: "Les professionnels peuvent-ils acheter des kits hammam en grande quantité ?", answer: "Oui. Les kits hammam (savon noir, kessa, ghassoul) sont disponibles pour spas, hôtels et revendeurs, et peuvent être réalisés à votre marque grâce à notre service de marque blanche." },
    ],
  },
  articles: { eyebrow: "Pour aller plus loin", title: "Guides associés", readMore: "Lire le guide" },
  cta: {
    title: "Offrez l'expérience authentique du hammam marocain à votre clientèle",
    text: "Dites-nous de quels produits vous avez besoin et leur destination. Nous vous répondrons avec formats, documents et devis en gros.",
    products: "Découvrir nos produits",
    quote: "Demander un devis en gros",
    privateLabel: "Solutions marque blanche",
  },
  references: { title: "Références", intro: "Sources utilisées pour les informations de composition et les études citées sur cette page." },
  detail: {
    h1: "{name} : bienfaits, utilisation et conseils",
    readBenefits: "Bienfaits et utilisation",
    backToAll: "Tous les bienfaits des produits hammam",
    storage: "Conservation",
    ritualStep: "Étape {n} du rituel hammam",
    optionalStep: "Étape facultative du rituel",
    otherProducts: "Autres produits du hammam marocain",
    quickFacts: "En un coup d'œil",
    ctaTitle: "Besoin de ce produit pour votre activité ?",
    ctaText: "Nous le fournissons en vrac et en formats retail. Envoyez-nous vos quantités et votre destination pour un devis en gros.",
  },
};
