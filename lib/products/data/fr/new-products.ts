import type { ProductDetail } from "../../types";

/**
 * Huit nouveaux produits (décembre 2026). Toute donnée non confirmée par le
 * propriétaire est indiquée « Sur demande » ou « À confirmer ».
 * Voir docs/seo/04-verification-checklist.md.
 */

const PENDING = "/images/products/photo-pending.webp";
const ON_REQUEST = "Sur demande";

export const pricklyPearScrubFr: ProductDetail = {
  slug: "prickly-pear-scrub",
  h1: "Gommage corps à la figue de Barbarie",
  subtitle: "Un gommage exfoliant pour les soins hammam et spa",
  badge: "Gommages corps",
  seo_title: "Gommage figue de Barbarie en gros | Gommage spa du Maroc",
  meta_description:
    "Gommage corps à la figue de Barbarie pour spas, hôtels et revendeurs, fourni depuis le Maroc en pots professionnels ou retail. Liste INCI et échantillons sur demande.",
  main_keyword: "gommage figue de barbarie grossiste",
  short_description:
    "Un gommage à la figue de Barbarie, utilisé après le savon noir et le gant kessa ou en soin corps à part entière. Formats et liste d'ingrédients sur demande.",
  full_description: [
    "Sur une carte de spa marocain, le gommage offre aux praticiens une deuxième option d'exfoliation à côté du gant kessa : plus doux pour les clients qui trouvent le gant trop ferme, et plus facile à vendre en produit à emporter.",
    "Le figuier de Barbarie (Opuntia ficus-indica) pousse partout au Maroc, et son huile de pépins est l'un des ingrédients cosmétiques les plus connus du pays. La forme exacte sous laquelle la figue de Barbarie entre dans ce gommage (huile de pépins, extrait ou parfum) et la base exfoliante sont précisées sur la fiche de spécification, envoyée avec la liste INCI complète avant votre commande.",
    "Nous ne publions pas une formule que nous n'avons pas documentée. Si vous cherchez un gommage pour une allégation précise, demandez-nous : nous vous dirons franchement ce que la formule actuelle permet d'affirmer.",
  ],
  images: [{ src: PENDING, alt: "Photo du gommage à la figue de Barbarie à venir" }],
  photoPending: true,
  origin: "Maroc",
  specs: [
    { label: "Type de produit", value: "Gommage corps à rincer" },
    { label: "Ingrédient figue de Barbarie", value: "À confirmer sur la fiche de spécification" },
    { label: "Base exfoliante", value: ON_REQUEST },
    { label: "Liste d'ingrédients (INCI)", value: ON_REQUEST },
    { label: "Formats professionnels", value: ON_REQUEST },
    { label: "Formats retail", value: ON_REQUEST },
    { label: "Durée de conservation", value: ON_REQUEST },
    { label: "Documents", value: "Fiche de spécification et données de sécurité sur demande" },
  ],
  variants: [],
  benefits: [
    "Élimine les cellules mortes par exfoliation mécanique ; la peau paraît plus lisse.",
    "Ajoute une option gommage à côté du gant kessa traditionnel.",
    "Facile à revendre après le soin, dans la même famille olfactive que le produit cabine.",
  ],
  ritualSteps: [
    { title: "Chauffer la peau", text: "Utiliser après le hammam ou une douche chaude, sur peau souple et humide." },
    { title: "Appliquer", text: "Masser une petite quantité sur le corps en mouvements circulaires, sans toucher le visage." },
    { title: "Insister doucement", text: "Plus de temps sur les coudes, genoux et talons ; pression légère sur les peaux fines." },
    { title: "Rincer", text: "Rincer à l'eau tiède, puis appliquer une huile ou une crème corps." },
  ],
  precautions: [
    "Usage externe uniquement. Ne pas utiliser sur le visage ni sur une peau lésée, irritée ou brûlée par le soleil.",
    "Éviter le contact avec les yeux. En cas de contact, rincer abondamment à l'eau.",
    "Pas plus d'une à deux fois par semaine sur la même zone.",
    "Les sols et baignoires peuvent devenir glissants au rinçage.",
  ],
  wholesaleHighlights: [
    "Échantillons disponibles avant une première commande.",
    "Pots vrac pour cabine ou pots retail, selon les formats confirmés dans votre devis.",
    "Marque blanche possible ; l'étiquette doit respecter les règles du pays de vente.",
    "Fiche de spécification et liste d'ingrédients transmises avant commande.",
  ],
  faqs: [
    {
      question: "Le gommage contient-il de l'huile de pépins de figue de Barbarie ?",
      answer:
        "L'ingrédient exact est indiqué sur la fiche de spécification envoyée avec votre devis. Nous ne parlerons pas d'huile de pépins tant que ce n'est pas confirmé par écrit.",
    },
    {
      question: "Peut-il remplacer le gant kessa au hammam ?",
      answer:
        "Il peut être proposé comme alternative plus douce, mais le hammam marocain traditionnel repose sur le savon noir et le kessa. Beaucoup de spas proposent les deux.",
    },
    {
      question: "Quelle est la quantité minimum ?",
      answer: "Elle dépend du format et est confirmée dans votre devis.",
    },
  ],
  relatedSlugs: ["coffee-body-scrub", "argan-and-prickly-pear-oil", "moroccan-black-soap"],
  relatedArticles: ["moroccan-hammam-treatment-steps-spa", "moroccan-cosmetic-supplier-documents"],
};

export const coffeeBodyScrubFr: ProductDetail = {
  slug: "coffee-body-scrub",
  h1: "Gommage corps au café",
  subtitle: "Un gommage exfoliant au café pour les soins corps en spa et la revente",
  badge: "Gommages corps",
  seo_title: "Gommage au café en gros | Gommage spa en vrac du Maroc",
  meta_description:
    "Gommage corps au café pour spas, hôtels et boutiques beauté, fourni depuis le Maroc en vrac ou en pots retail. Liste INCI, formats et échantillons sur demande.",
  main_keyword: "gommage café grossiste",
  short_description:
    "Du café moulu dans une base de gommage à rincer. Un best-seller en boutique et une option tonique sur une carte de spa.",
  full_description: [
    "Le gommage au café est l'un des produits corps les plus demandés par les spas et les boutiques cadeaux. Le café moulu donne une texture granuleuse que le client sent agir, et une odeur chaude qui se vend bien.",
    "Le café n'est pas cultivé au Maroc : il est importé, puis mélangé et conditionné pour nos clients. La base exfoliante, les huiles et le parfum éventuels figurent sur la fiche de spécification envoyée avec votre devis.",
    "Les promesses « anti-cellulite » sont fréquentes pour ce type de produit. Elles ne sont pas étayées pour un gommage à rincer et nous ne les faisons pas. Ce que fait un gommage au café, c'est exfolier et laisser la peau plus douce.",
  ],
  images: [{ src: PENDING, alt: "Photo du gommage au café à venir" }],
  photoPending: true,
  origin: "Mélangé et conditionné au Maroc ; origine du café sur demande",
  specs: [
    { label: "Type de produit", value: "Gommage corps à rincer" },
    { label: "Exfoliant principal", value: "Café moulu" },
    { label: "Liste d'ingrédients (INCI)", value: ON_REQUEST },
    { label: "Formats professionnels", value: ON_REQUEST },
    { label: "Formats retail", value: ON_REQUEST },
    { label: "Durée de conservation", value: ON_REQUEST },
    { label: "Documents", value: "Fiche de spécification et données de sécurité sur demande" },
  ],
  variants: [],
  benefits: [
    "Exfoliation mécanique : la peau est plus lisse et plus douce.",
    "Une texture et une odeur reconnaissables, qui fidélisent.",
    "Fonctionne en cabine comme en produit à emporter.",
  ],
  ritualSteps: [
    { title: "Préparer", text: "Appliquer sur peau humide après la douche, le sauna ou le hammam." },
    { title: "Masser", text: "Masser fermement en cercles sur les bras, les jambes et le dos. Éviter le visage." },
    { title: "Laisser poser", text: "Une à deux minutes si le client apprécie le parfum." },
    { title: "Bien rincer", text: "Rincer soigneusement ; le marc peut tacher les joints et les serviettes." },
  ],
  precautions: [
    "Usage externe uniquement. Ne pas utiliser sur le visage ni sur une peau lésée ou irritée.",
    "Éviter le contact avec les yeux.",
    "Rincer douches et baignoires après usage : le café peut tacher les joints et le linge clair.",
    "Éviter d'évacuer de grandes quantités dans des canalisations sujettes aux bouchons.",
  ],
  wholesaleHighlights: [
    "Échantillons disponibles avant une première commande.",
    "Formats vrac et retail confirmés dans votre devis.",
    "Marque blanche sur demande.",
    "Fiche de spécification et liste d'ingrédients transmises avant commande.",
  ],
  faqs: [
    {
      question: "Un gommage au café réduit-il la cellulite ?",
      answer:
        "Nous ne faisons pas cette allégation. Un gommage à rincer exfolie la surface de la peau ; les preuves d'un effet sur la cellulite manquent, et ce type d'allégation peut enfreindre les règles publicitaires en UE, au Royaume-Uni et aux États-Unis.",
    },
    {
      question: "Le café est-il cultivé au Maroc ?",
      answer: "Non. Le café est importé. Le produit est mélangé et conditionné pour nos clients ; l'origine du café est donnée sur demande.",
    },
    {
      question: "Puis-je le vendre sous ma marque ?",
      answer: "Oui, la marque blanche est possible. Formats et quantités confirmés dans votre devis.",
    },
  ],
  relatedSlugs: ["prickly-pear-scrub", "argan-and-prickly-pear-oil", "hammam-kits"],
  relatedArticles: ["moroccan-cosmetic-supplier-documents", "private-label-hammam-kit"],
};

export const cyperusRotundusOilFr: ProductDetail = {
  slug: "cyperus-rotundus-oil",
  h1: "Huile de Cyperus rotundus (souad)",
  subtitle: "Huile de souchet rond, ingrédient traditionnel des soins du corps au Maghreb",
  badge: "Huiles botaniques",
  seo_title: "Huile de Cyperus rotundus (souad) en gros | Identité et preuves",
  meta_description:
    "Huile de Cyperus rotundus (souad) pour marques et revendeurs : identité botanique, usages, ce que disent vraiment les études sur la repousse des poils, formats en gros.",
  main_keyword: "huile de souad grossiste",
  short_description:
    "Une huile à base de Cyperus rotundus (souchet rond, « souad » au Maroc), appréciée en soin du corps. Identité botanique, composition et documents confirmés avant livraison.",
  full_description: [
    "Cyperus rotundus, ou souchet rond, est une plante dont les tubercules sont utilisés depuis longtemps dans plusieurs médecines traditionnelles. Au Maroc et dans le Golfe, on la vend pour le soin du corps, souvent avec la promesse de ralentir la repousse des poils après l'épilation.",
    "Les produits vendus sous le nom d'« huile de souad » ne sont pas tous identiques : certains sont une huile essentielle distillée des tubercules, d'autres une huile végétale dans laquelle les tubercules ont macéré. Le nom botanique, la partie de la plante, la méthode d'extraction et l'huile support éventuelle figurent sur notre fiche de spécification, et c'est ce que nous livrons.",
    "Sur la repousse des poils, les preuves sont faibles. L'essentiel des données cliniques vient d'un petit nombre d'études menées par la même équipe, et des scientifiques cosmétiques indépendants les ont mises en doute. Nous n'affirmons pas que cette huile épile ou réduit durablement la pilosité, et nous conseillons aux marques de ne pas le faire non plus.",
  ],
  images: [{ src: PENDING, alt: "Photo de l'huile de Cyperus rotundus à venir" }],
  photoPending: true,
  origin: "À confirmer sur la fiche de spécification",
  documents: "Fiche de spécification sur demande",
  specs: [
    { label: "Nom botanique", value: "Cyperus rotundus L. (souchet rond)" },
    { label: "Partie de la plante", value: "Rhizome / tubercule (à confirmer)" },
    { label: "Type d'huile", value: "Huile essentielle ou macérât : précisé sur la fiche de spécification" },
    { label: "Nom INCI", value: ON_REQUEST },
    { label: "Origine de la plante", value: "À confirmer" },
    { label: "Formats", value: ON_REQUEST },
    { label: "Durée de conservation", value: ON_REQUEST },
    { label: "Documents", value: "COA, FDS et déclaration d'allergènes sur demande" },
  ],
  variants: [],
  benefits: [
    "Un ingrédient traditionnel que la clientèle maghrébine et du Golfe connaît et demande.",
    "Utilisable comme huile corps ou comme ingrédient d'une formule finie.",
    "Une documentation claire sur la nature de l'huile, pour un étiquetage exact.",
  ],
  ritualSteps: [
    { title: "Test cutané", text: "Appliquer un peu à l'intérieur de l'avant-bras et attendre 48 heures." },
    { title: "Appliquer avec parcimonie", text: "Masser quelques gouttes sur une peau propre et sèche." },
    { title: "Éviter les zones sensibles", text: "Pas sur le visage, les muqueuses ni une peau irritée." },
    { title: "Bien conserver", text: "Flacon fermé, à l'abri de la chaleur et de la lumière." },
  ],
  precautions: [
    "Sous forme d'huile essentielle, elle doit être diluée avant application. Suivre la dilution indiquée sur la fiche.",
    "Ne pas utiliser sur le visage, près des yeux, ni sur une peau lésée ou irritée, y compris juste après l'épilation ou le rasage.",
    "Ne pas utiliser pendant la grossesse, l'allaitement ou chez l'enfant sans avis médical.",
    "Arrêter en cas de rougeur, de démangeaison ou de brûlure.",
    "Ce produit n'est ni un traitement d'épilation ni un médicament.",
  ],
  wholesaleHighlights: [
    "Identité botanique et méthode d'extraction indiquées par écrit avant livraison.",
    "Vrac ou flacons retail, confirmés dans votre devis.",
    "Marque blanche possible ; nous relisons avec vous les allégations avant impression.",
    "Échantillons disponibles.",
  ],
  faqs: [
    {
      question: "L'huile de souad stoppe-t-elle définitivement la repousse des poils ?",
      answer:
        "Aucun produit ne peut honnêtement le promettre, et nous ne le faisons pas. Les preuves cliniques sont limitées et contestées. Vendez-la comme huile corps traditionnelle, pas comme méthode d'épilation.",
    },
    {
      question: "Huile essentielle ou huile végétale ?",
      answer:
        "Les deux sont vendues sous le même nom. La nôtre est décrite sur la fiche de spécification : partie de la plante, méthode d'extraction et huile support éventuelle.",
    },
    {
      question: "Comment l'appelle-t-on au Maroc ?",
      answer: "On la trouve généralement sous le nom de souad (سعد) ou zit souad.",
    },
  ],
  relatedSlugs: ["argan-and-prickly-pear-oil", "moroccan-henna-powder", "moroccan-black-soap"],
  relatedArticles: ["cyperus-rotundus-oil-evidence", "moroccan-cosmetic-supplier-documents"],
};

export const moroccanHennaPowderFr: ProductDetail = {
  slug: "moroccan-henna-powder",
  h1: "Poudre de henné du Maroc",
  subtitle: "Feuilles de henné (Lawsonia inermis) en poudre pour les cheveux et l'usage traditionnel",
  badge: "Beauté traditionnelle",
  seo_title: "Henné marocain en poudre en gros | Lawsonia inermis pur",
  meta_description:
    "Poudre de henné naturel du Maroc (Lawsonia inermis) pour revendeurs et salons : pureté, usage prévu, règles par marché et formats en vrac.",
  main_keyword: "henné marocain grossiste",
  short_description:
    "Feuilles de henné moulues pour la coloration des cheveux et les usages traditionnels marocains. En vrac ou en sachets retail, pureté confirmée sur la fiche de spécification.",
  full_description: [
    "Le henné fait partie de la vie marocaine depuis des siècles : sur les mains de la mariée, sur les cheveux des grands-mères, à chaque fête. La plante est Lawsonia inermis ; ses feuilles séchées et finement moulues donnent une couleur rouge à cuivrée sur les cheveux et la peau.",
    "Le henné pur est une poudre vert kaki à l'odeur de foin, sans colorant ajouté. Le « henné noir » est autre chose : il contient souvent de la paraphénylènediamine (PPD), responsable de réactions cutanées graves. Nous ne vendons pas de henné noir.",
    "Les règles varient selon le marché. Aux États-Unis, le henné n'est autorisé que comme coloration capillaire, pas en application sur la peau. Dans l'UE, il est encadré comme ingrédient de coloration capillaire. Indiquez-nous votre marché et l'usage prévu : nous confirmerons ce que nous pouvons fournir et comment l'étiqueter.",
  ],
  images: [{ src: PENDING, alt: "Photo de la poudre de henné du Maroc à venir" }],
  photoPending: true,
  origin: "Maroc (à confirmer par lot)",
  specs: [
    { label: "Nom botanique", value: "Lawsonia inermis (poudre de feuilles)" },
    { label: "Additifs", value: "Aucun prévu ; pureté confirmée sur la fiche de spécification" },
    { label: "PPD (henné noir)", value: "Non utilisé" },
    { label: "Usage prévu", value: "Coloration capillaire ; autres usages selon les règles du marché" },
    { label: "Origine de la plante", value: ON_REQUEST },
    { label: "Finesse de mouture", value: ON_REQUEST },
    { label: "Formats", value: ON_REQUEST },
    { label: "Documents", value: "COA et analyses métaux lourds sur demande, si disponibles" },
  ],
  variants: [],
  benefits: [
    "Coloration capillaire végétale aux reflets rouges à cuivrés.",
    "Gaine la fibre ; beaucoup d'utilisatrices trouvent leurs cheveux plus épais et brillants.",
    "Un produit traditionnel familier pour la clientèle marocaine, orientale et sud-asiatique.",
  ],
  ritualSteps: [
    { title: "Test mèche et peau", text: "Tester sur une mèche cachée et faire un test d'allergie cutanée 48 heures avant." },
    { title: "Préparer", text: "Mélanger la poudre à de l'eau tiède en pâte lisse et laisser reposer selon les instructions." },
    { title: "Appliquer", text: "Appliquer avec des gants sur cheveux propres, couvrir, respecter le temps de pose indiqué." },
    { title: "Rincer", text: "Rincer abondamment. La couleur continue de se développer pendant 24 à 48 heures." },
  ],
  precautions: [
    "Faire un test d'allergie cutanée 48 heures avant chaque utilisation.",
    "Porter des gants : le henné tache la peau et les ongles.",
    "Ne pas utiliser sur les sourcils ni les cils.",
    "Le henné peut réagir de façon imprévisible sur des cheveux colorés ou permanentés ; faire un test sur mèche.",
    "Aux États-Unis, le henné n'est autorisé que comme coloration capillaire, pas sur la peau.",
    "Tenir hors de portée des enfants. Ne pas utiliser chez le nourrisson, en particulier en cas de déficit en G6PD.",
  ],
  wholesaleHighlights: [
    "Sacs vrac ou sachets retail, confirmés dans votre devis.",
    "Ni henné noir ni PPD dans notre gamme.",
    "Aide à l'étiquetage pour votre marché sur demande.",
    "Échantillons disponibles.",
  ],
  faqs: [
    {
      question: "Votre henné est-il du « henné noir » ?",
      answer: "Non. Le henné naturel donne des tons rouges à cuivrés. Nous ne vendons ni henné noir ni produit contenant de la PPD.",
    },
    {
      question: "Peut-on le vendre pour le tatouage au henné ?",
      answer: "Cela dépend du pays. Aux États-Unis, le henné n'est pas autorisé sur la peau. Indiquez-nous votre marché avant de commander.",
    },
    {
      question: "Le henné fait-il pousser les cheveux ?",
      answer: "Aucune preuve fiable ne le montre, et nous ne l'affirmons pas.",
    },
  ],
  relatedSlugs: ["rose-water-nila-aker-fassi", "moroccan-khol", "argan-and-prickly-pear-oil"],
  relatedArticles: ["moroccan-henna-powder-guide", "moroccan-cosmetic-supplier-documents"],
};

export const moroccanKholFr: ProductDetail = {
  slug: "moroccan-khol",
  h1: "Khôl marocain (kohl)",
  subtitle: "Un cosmétique traditionnel pour les yeux, fourni uniquement sur documents",
  badge: "Beauté traditionnelle",
  seo_title: "Khôl marocain : composition, sécurité et vente en gros",
  meta_description:
    "Khôl marocain traditionnel pour acheteurs professionnels : composition, importance des analyses de plomb, règles UE et États-Unis, et ce que nous fournissons.",
  main_keyword: "khôl marocain grossiste",
  short_description:
    "Khôl marocain traditionnel pour le contour des yeux. Parce que les produits pour les yeux présentent des risques réels, nous ne le fournissons qu'avec la liste INCI complète et les analyses de laboratoire.",
  full_description: [
    "Le khôl (kohl, kehl ou al-kahal) est l'un des plus anciens cosmétiques pour les yeux. Au Maroc, il se vend encore en petits pots ou en flacons traditionnels, et beaucoup de clientes le demandent par son nom.",
    "Le khôl traditionnel pose une vraie question de sécurité. De nombreux khôls vendus dans le monde contiennent des taux élevés de plomb, particulièrement dangereux pour les enfants et les femmes enceintes. La FDA américaine n'autorise pas le kohl traditionnel comme colorant, et dans l'UE chaque colorant utilisé près des yeux doit figurer sur la liste autorisée du règlement cosmétique.",
    "C'est pourquoi nous ne présentons pas notre khôl comme « sans plomb » ou « sans danger pour les yeux » sur cette page. Avant toute commande, nous transmettons la liste INCI complète et les analyses de métaux lourds du lot. Si ces documents ne respectent pas les règles de votre marché, nous vous le disons, et nous n'expédions pas.",
  ],
  images: [{ src: PENDING, alt: "Photo du khôl marocain à venir" }],
  photoPending: true,
  documents: "Liste INCI et analyses exigées avant livraison",
  specs: [
    { label: "Type de produit", value: "Cosmétique pour les yeux (khôl traditionnel)" },
    { label: "Liste d'ingrédients (INCI)", value: "Transmise avant toute commande" },
    { label: "Analyses métaux lourds (plomb, antimoine, arsenic, cadmium, mercure)", value: "Résultats du lot transmis avant toute commande" },
    { label: "Origine du produit", value: ON_REQUEST },
    { label: "Forme", value: ON_REQUEST },
    { label: "Formats", value: ON_REQUEST },
    { label: "Disponibilité par marché", value: "Confirmée après revue des documents" },
  ],
  variants: [],
  benefits: [
    "Un produit traditionnel reconnu, à la demande régulière dans la beauté marocaine et orientale.",
    "Fourni uniquement avec composition écrite et analyses de laboratoire : vous savez ce que vous vendez.",
  ],
  ritualSteps: [
    { title: "Vérifier les documents", text: "Lire la liste INCI et les analyses du lot avant de stocker ou d'utiliser." },
    { title: "Applicateur personnel", text: "Ne jamais partager le khôl ni l'applicateur." },
    { title: "Ligne extérieure des cils", text: "Tenir le produit à l'écart de la muqueuse et de l'œil." },
    { title: "Démaquiller le soir", text: "Retirer complètement avec un démaquillant doux avant de dormir." },
  ],
  precautions: [
    "Ne jamais utiliser le khôl chez le bébé ou l'enfant.",
    "Ne pas utiliser pendant la grossesse ou l'allaitement sans avis médical.",
    "Ne pas appliquer dans l'œil ni sur la muqueuse de la paupière.",
    "Ne pas partager les applicateurs. Arrêter et consulter en cas d'irritation ou d'infection.",
    "Le kohl traditionnel n'est pas autorisé comme colorant aux États-Unis.",
  ],
  wholesaleHighlights: [
    "Livraison uniquement après revue des documents pour votre marché.",
    "Analyses de métaux lourds par lot transmises avant expédition.",
    "Nous refusons les commandes si les documents ne respectent pas les règles du marché.",
  ],
  faqs: [
    {
      question: "Votre khôl est-il sans plomb ?",
      answer:
        "Nous ne l'affirmons que lorsque les analyses du lot le confirment, et nous vous envoyons ces analyses. Demandez-les avant de commander.",
    },
    {
      question: "Peut-on vendre du khôl aux États-Unis ?",
      answer:
        "Le kohl traditionnel n'y est pas autorisé comme colorant. Un produit vendu aux États-Unis doit utiliser uniquement des colorants autorisés pour le contour des yeux.",
    },
    {
      question: "Peut-on vendre du khôl dans l'UE ?",
      answer:
        "Seulement si chaque colorant est autorisé près des yeux, si les métaux lourds respectent les limites et si le produit dispose d'une évaluation de sécurité et d'une personne responsable dans l'UE.",
    },
  ],
  relatedSlugs: ["moroccan-henna-powder", "rose-water-nila-aker-fassi", "moroccan-lip-balm"],
  relatedArticles: ["moroccan-khol-safety-guide", "moroccan-cosmetic-supplier-documents"],
};

export const moroccanFootCreamFr: ProductDetail = {
  slug: "moroccan-foot-cream",
  h1: "Crème marocaine pour les pieds",
  subtitle: "Une crème de finition pour la pédicure, le hammam et la revente",
  badge: "Soin des pieds",
  seo_title: "Crème pieds marocaine en gros | Soin des pieds spa et retail",
  meta_description:
    "Crème pour les pieds pour spas, hôtels et revendeurs, fournie depuis le Maroc en format professionnel ou retail. Liste INCI, formats et échantillons sur demande.",
  main_keyword: "crème pieds grossiste maroc",
  short_description:
    "Une crème pour finir une pédicure ou un soin hammam, et à vendre en produit à emporter. Détails de formule et formats sur demande.",
  full_description: [
    "Talons et plantes de pieds sont l'endroit où les clients du hammam sentent le plus la différence après l'exfoliation. Une crème pieds conclut le soin et c'est l'un des produits les plus faciles à vendre à l'accueil.",
    "La liste d'ingrédients complète, y compris les éventuels ingrédients marocains comme l'huile d'argan, est confirmée sur la fiche de spécification envoyée avec votre devis. Nous ne listons pas d'ingrédients ici tant qu'ils ne sont pas confirmés par écrit.",
    "Nous présentons ce produit comme un cosmétique hydratant. Il n'est pas destiné à traiter les crevasses d'origine médicale, les mycoses ni les problèmes de pied diabétique.",
  ],
  images: [{ src: PENDING, alt: "Photo de la crème marocaine pour les pieds à venir" }],
  photoPending: true,
  origin: "Maroc",
  specs: [
    { label: "Type de produit", value: "Crème pieds sans rinçage" },
    { label: "Ingrédients clés", value: ON_REQUEST },
    { label: "Liste d'ingrédients (INCI)", value: ON_REQUEST },
    { label: "Formats professionnels", value: ON_REQUEST },
    { label: "Formats retail", value: ON_REQUEST },
    { label: "Conservation et PAO", value: ON_REQUEST },
    { label: "Documents", value: "Fiche de spécification et données de sécurité sur demande" },
  ],
  variants: [],
  benefits: [
    "Hydrate et adoucit la peau sèche des talons et de la plante des pieds.",
    "Une dernière étape naturelle après le gant kessa ou la pédicure.",
    "Une vente additionnelle simple à l'accueil du spa ou en boutique d'hôtel.",
  ],
  ritualSteps: [
    { title: "Pieds propres et secs", text: "Appliquer sur pieds propres et secs, idéalement après exfoliation." },
    { title: "Masser", text: "Masser sur les talons, la plante et les côtés du pied." },
    { title: "Laisser pénétrer", text: "Attendre quelques minutes avant de marcher sur un sol lisse." },
    { title: "Répéter", text: "Utiliser chaque jour sur les pieds très secs." },
  ],
  precautions: [
    "Usage externe uniquement. Ne pas appliquer sur des crevasses ouvertes, plaies ou peau infectée.",
    "Les personnes diabétiques ou ayant des troubles circulatoires doivent suivre les conseils de leur médecin.",
    "Le sol peut être glissant juste après l'application.",
  ],
  wholesaleHighlights: [
    "Échantillons disponibles.",
    "Formats et quantités confirmés dans votre devis.",
    "Marque blanche possible sur demande.",
  ],
  faqs: [
    {
      question: "Quels sont les ingrédients ?",
      answer: "Nous envoyons la liste INCI complète avec la fiche de spécification avant commande.",
    },
    {
      question: "Traite-t-elle les crevasses ?",
      answer:
        "Elle hydrate la peau sèche, ce qui rend les talons plus doux. Les crevasses profondes ou douloureuses relèvent d'un avis médical ; nous ne faisons pas d'allégation de traitement.",
    },
  ],
  relatedSlugs: ["kessa-exfoliating-gloves", "argan-and-prickly-pear-oil", "moroccan-lip-balm"],
  relatedArticles: ["moroccan-hammam-treatment-steps-spa", "moroccan-cosmetic-supplier-documents"],
};

export const moroccanLipBalmFr: ProductDetail = {
  slug: "moroccan-lip-balm",
  h1: "Baume à lèvres marocain",
  subtitle: "Un baume à lèvres pour l'hôtellerie, la revente en spa et les coffrets",
  badge: "Soin des lèvres",
  seo_title: "Baume à lèvres marocain en gros | Hôtel, spa et marque blanche",
  meta_description:
    "Baume à lèvres du Maroc pour hôtels, spas et fabricants de coffrets : variantes, conditionnements, liste INCI et règles d'étiquetage. Échantillons sur demande.",
  main_keyword: "baume à lèvres grossiste maroc",
  short_description:
    "Un petit produit facile à vendre pour les produits d'accueil, les comptoirs de spa et les coffrets hammam. Variantes, conditionnement et ingrédients confirmés sur demande.",
  full_description: [
    "Le baume à lèvres est un petit produit au grand rôle en B2B : il complète les coffrets, sert de produit d'accueil à l'hôtel et se vend en caisse. C'est aussi un produit appliqué plusieurs fois par jour : la liste d'ingrédients compte.",
    "La formule, les variantes disponibles (argan ou teinté, par exemple) et le conditionnement (tube, stick ou boîte) sont confirmés sur la fiche de spécification envoyée avec votre devis. Certains ingrédients comme la cire d'abeille font que tous les baumes ne sont pas véganes ; nous le précisons pour chaque variante.",
    "Les produits teintés à l'aker fassi traditionnel forment une catégorie à part, avec leurs propres règles sur les colorants. Interrogez-nous si vous cherchez un produit teinté.",
  ],
  images: [{ src: PENDING, alt: "Photo du baume à lèvres marocain à venir" }],
  photoPending: true,
  origin: "Maroc",
  specs: [
    { label: "Type de produit", value: "Baume à lèvres" },
    { label: "Variantes", value: ON_REQUEST },
    { label: "Liste d'ingrédients (INCI)", value: ON_REQUEST },
    { label: "Statut végane", value: "Précisé par variante sur demande" },
    { label: "Conditionnement", value: ON_REQUEST },
    { label: "Conservation et PAO", value: ON_REQUEST },
    { label: "Documents", value: "Fiche de spécification et données de sécurité sur demande" },
  ],
  variants: [],
  benefits: [
    "Aide à protéger et adoucir les lèvres sèches.",
    "Petit format, faible coût unitaire : idéal pour les produits d'accueil et les coffrets.",
    "Peut porter votre marque sur le tube ou la boîte.",
  ],
  ritualSteps: [
    { title: "Appliquer", text: "Sur lèvres propres et sèches, aussi souvent que nécessaire." },
    { title: "Après le hammam", text: "À proposer en fin de hammam, quand la chaleur assèche les lèvres." },
    { title: "Conserver", text: "À l'abri de la chaleur directe ; le baume ramollit dans les pièces chaudes." },
    { title: "Hygiène", text: "Un baume par personne ; ne pas partager." },
  ],
  precautions: [
    "Ne pas utiliser sur des lèvres lésées ou infectées.",
    "Vérifier la liste d'ingrédients pour les allergènes, comme le parfum ou la lanoline, s'ils sont présents.",
    "Tenir à l'écart des fortes chaleurs.",
  ],
  wholesaleHighlights: [
    "Adapté aux produits d'accueil, à la revente en spa et aux coffrets.",
    "Marque blanche sur tube, stick ou boîte selon le conditionnement confirmé.",
    "Échantillons disponibles.",
  ],
  faqs: [
    {
      question: "Le baume est-il végane ?",
      answer: "Pas toutes les variantes. Une variante contenant de la cire d'abeille n'est pas végane ; nous le précisons pour chacune.",
    },
    {
      question: "Pouvez-vous imprimer notre logo ?",
      answer: "Oui, la marque blanche est possible. Conditionnement et minimums confirmés dans votre devis.",
    },
  ],
  relatedSlugs: ["hammam-kits", "rose-water-nila-aker-fassi", "moroccan-foot-cream"],
  relatedArticles: ["private-label-hammam-kit", "moroccan-cosmetic-supplier-documents"],
};

export const hjarLobanFr: ProductDetail = {
  slug: "hjar-loban",
  h1: "Hjar loban (résine d'encens oliban)",
  subtitle: "Larmes de résine d'oliban pour la fumigation et l'encens traditionnels",
  badge: "Ingrédients traditionnels",
  seo_title: "Hjar loban, résine d'oliban en gros | Usage traditionnel marocain",
  meta_description:
    "Hjar loban (larmes de résine d'oliban) pour revendeurs et hammams : définition, mode de combustion traditionnel, origine et sécurité. Pas un produit de soin.",
  main_keyword: "hjar loban encens",
  short_description:
    "Résine d'oliban en petites « pierres » (larmes), brûlée sur charbon dans les maisons, les hammams et les fêtes au Maroc. Vendue comme encens, pas comme cosmétique.",
  full_description: [
    "Au Maroc, loban (اللبان) désigne des résines aromatiques, et hjar loban, littéralement « pierres de loban », désigne le plus souvent l'oliban : les larmes de résine séchée des arbres Boswellia. On la brûle sur du charbon pour parfumer les pièces, les vêtements et les hammams, et elle accompagne de nombreuses fêtes familiales.",
    "Les arbres à encens ne poussent pas au Maroc. La résine est importée, principalement de la Corne de l'Afrique et de la péninsule arabique, puis triée et conditionnée. L'espèce botanique et le pays d'origine de chaque lot sont confirmés sur demande.",
    "Comme le mot « loban » désigne parfois d'autres résines selon les régions, nous confirmons l'identité exacte du produit à chaque devis. Ce produit est vendu pour la fumigation et l'encens. Ce n'est pas un produit de soin, et nous ne le vendons pas pour être mangé, mâché ou appliqué sur la peau.",
  ],
  images: [{ src: PENDING, alt: "Photo du hjar loban, résine d'oliban, à venir" }],
  photoPending: true,
  origin: "Résine importée ; origine par lot sur demande",
  documents: "Origine et espèce par lot sur demande",
  specs: [
    { label: "Produit", value: "Larmes de résine d'oliban (à confirmer par lot)" },
    { label: "Source botanique", value: "Espèce de Boswellia, confirmée par lot" },
    { label: "Pays d'origine", value: ON_REQUEST },
    { label: "Forme", value: "Morceaux de résine naturelle (« pierres »)" },
    { label: "Calibre", value: ON_REQUEST },
    { label: "Usage prévu", value: "Encens et fumigation uniquement" },
    { label: "Formats", value: ON_REQUEST },
  ],
  variants: [],
  benefits: [
    "Un parfum traditionnel pour les hammams, les riads et les maisons marocaines.",
    "Une résine naturelle sans parfum ajouté.",
    "Un produit familier pour les épiceries fines marocaines et orientales.",
  ],
  ritualSteps: [
    { title: "Allumer le charbon", text: "Allumer un petit charbon à encens dans un brûleur résistant à la chaleur jusqu'à ce qu'il grisonne." },
    { title: "Ajouter la résine", text: "Poser un ou deux petits morceaux de résine sur le charbon." },
    { title: "Aérer", text: "Laisser la fumée parfumer la pièce en gardant une fenêtre ou une porte ouverte." },
    { title: "Éteindre en sécurité", text: "Laisser le charbon se consumer entièrement dans le brûleur avant de le jeter." },
  ],
  precautions: [
    "Brûler uniquement dans un récipient résistant à la chaleur, sur une surface stable, loin des tissus et rideaux.",
    "Aérer la pièce. Ne pas brûler d'encens près des bébés ni des personnes asthmatiques ou souffrant de troubles respiratoires.",
    "Ne jamais laisser un charbon allumé sans surveillance. Tenir hors de portée des enfants et des animaux.",
    "Ne pas appliquer sur la peau, ne pas manger ni mâcher.",
  ],
  wholesaleHighlights: [
    "Espèce et origine confirmées par lot.",
    "Vrac ou sachets retail confirmés dans votre devis.",
    "Vendu pour l'encens uniquement.",
  ],
  faqs: [
    {
      question: "Le hjar loban est-il de l'oliban ?",
      answer:
        "Dans la plupart des boutiques marocaines, oui : c'est de la résine d'oliban. Comme le mot est employé de façon large, nous confirmons l'espèce pour chaque lot.",
    },
    {
      question: "Est-il produit au Maroc ?",
      answer: "Non. Les arbres à encens poussent dans la Corne de l'Afrique et en Arabie. La résine est importée.",
    },
    {
      question: "Peut-on l'utiliser en cosmétique ?",
      answer:
        "Nous le vendons uniquement pour être brûlé. L'oliban utilisé en cosmétique est fourni sous forme d'extrait ou d'huile essentielle de qualité cosmétique, avec ses propres documents.",
    },
  ],
  relatedSlugs: ["moroccan-black-soap", "rose-water-nila-aker-fassi", "hammam-kits"],
  relatedArticles: ["moroccan-hammam-treatment-steps-spa"],
};
