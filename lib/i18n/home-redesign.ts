import type { Locale } from "@/lib/i18n/config";

/**
 * Copy for the redesigned homepage sections that have no equivalent in
 * content/pages/<locale>/home.md. Hero H1, intro, trust bar, "why", FAQ and
 * final CTA still come from home.md so the owner can keep editing them there.
 *
 * Only claims that already appear in the owner's own content are used here.
 */

export type HomeCategoryKey =
  | "black-soap"
  | "ghassoul"
  | "kessa"
  | "oils"
  | "rose-water"
  | "kits"
  | "scrubs"
  | "traditional";

export type HomeRedesignCopy = {
  heroEyebrow: string;
  exploreProducts: string;
  requestQuote: string;
  requestSamples: string;
  categoriesEyebrow: string;
  categoriesTitle: string;
  categoriesSubtitle: string;
  categories: Record<HomeCategoryKey, { title: string; text: string }>;
  shopCategory: string;
  featuredEyebrow: string;
  featuredTitle: string;
  featuredSubtitle: string;
  viewProduct: string;
  quote: string;
  viewCatalog: string;
  whyEyebrow: string;
  whySubtitle: string;
  supplyEyebrow: string;
  supplyTitle: string;
  wholesale: { title: string; text: string; points: string[]; cta: string };
  privateLabel: { title: string; text: string; points: string[]; cta: string };
  applicationsEyebrow: string;
  applicationsTitle: string;
  applicationsSubtitle: string;
  applications: { title: string; text: string }[];
  faqEyebrow: string;
  faqSubtitle: string;
  ctaWhatsApp: string;
  photoSoon: string;
  /** Hero slides 2-4 (slide 1 uses the H1 and intro from home.md). */
  slides: { eyebrow: string; title: string; text: string; cta: string }[];
  sliderLabels: { prev: string; next: string; goTo: string; pause: string; play: string };
};

const en: HomeRedesignCopy = {
  heroEyebrow: "Wholesale supplier from Morocco",
  exploreProducts: "Explore our products",
  requestQuote: "Request a quote",
  requestSamples: "Ask for samples",
  categoriesEyebrow: "Product categories",
  categoriesTitle: "The complete Moroccan hammam range",
  categoriesSubtitle:
    "From black soap to the final oil: every product a professional hammam ritual needs, plus traditional Moroccan beauty essentials.",
  categories: {
    "black-soap": { title: "Moroccan black soap", text: "Olive-based beldi soap, plain or scented." },
    ghassoul: { title: "Ghassoul clay", text: "Mineral clay powder for wraps and masks." },
    kessa: { title: "Kessa gloves", text: "Exfoliating gloves in two fabric grades." },
    oils: { title: "Botanical oils", text: "Argan, prickly pear seed and more." },
    "rose-water": { title: "Rose water", text: "Floral waters, nila and aker fassi." },
    kits: { title: "Hammam kits", text: "Ready-to-sell ritual sets and gift boxes." },
    scrubs: { title: "Body scrubs", text: "Prickly pear and coffee body scrubs." },
    traditional: { title: "Traditional beauty", text: "Henna, khol and traditional powders." },
  },
  shopCategory: "Browse",
  featuredEyebrow: "Featured products",
  featuredTitle: "Our core hammam products",
  featuredSubtitle:
    "The six products spas and retailers order most. Each one is available in bulk and, for most, ready for your own label.",
  viewProduct: "View product",
  quote: "Request a quote",
  viewCatalog: "View the full catalog",
  whyEyebrow: "Why choose us",
  whySubtitle:
    "Direct manufacturing from Morocco, flexible mixed-SKU orders, export documentation and direct WhatsApp support for spas, retailers and beauty brands. Whether you are stocking treatment rooms with 5 kg bulk tubs or launching a custom private label line, we prepare your products fresh in Marrakech and ship worldwide with full COA, MSDS and INCI paperwork.",
  supplyEyebrow: "How we supply",
  supplyTitle: "Wholesale supply or your own brand",
  wholesale: {
    title: "Wholesale supply",
    text: "Bulk sizes for treatment rooms and retail-ready packs for shops. Combine soap, clay, gloves and oils in one mixed order and one shipment.",
    points: ["Bulk tubs, sacks and containers", "Retail jars, pouches and gift boxes", "Samples before your first order"],
    cta: "Request wholesale prices",
  },
  privateLabel: {
    title: "Private label solutions",
    text: "Launch your own line without building a factory. Pick products from our range, choose packaging, send your logo, and we fill, label and ship.",
    points: ["Choose products and packaging", "Your logo and label design", "Many brands start with a three-piece hammam kit"],
    cta: "Explore private label",
  },
  applicationsEyebrow: "Professional applications",
  applicationsTitle: "Built for professional buyers",
  applicationsSubtitle: "The same authentic products, prepared in the formats each type of business needs.",
  applications: [
    { title: "Hammams", text: "Bulk 5 kg and 25 kg tubs of olive black soap, kessa gloves and ghassoul for daily steam room rituals." },
    { title: "Spas and wellness centres", text: "Professional-grade kessa gloves, scrubs and botanical oils in cabin formats for spa therapists." },
    { title: "Hotels and riads", text: "Ready-made Moroccan hammam kits, floral waters and welcome amenities tailored for guest rooms and suites." },
    { title: "Beauty retailers", text: "Retail-ready jars, spray bottles and gift sets with barcoding and multi-language labels for your shelves." },
    { title: "Importers and distributors", text: "Full pallet and container shipments from Morocco with COA, MSDS, INCI and certificates of origin." },
    { title: "Skincare brands", text: "Custom formulations, bulk botanical bases and private label packaging tailored for emerging and established skincare lines." },
  ],
  faqEyebrow: "FAQ",
  faqSubtitle:
    "Clear answers on minimum order quantities, sample packs, international air and sea shipping, private label branding, and production lead times. Still have questions about a custom order? Message our Marrakech team directly.",
  ctaWhatsApp: "Chat on WhatsApp",
  photoSoon: "Photos coming soon",
  slides: [
    { eyebrow: "The complete ritual", title: "Everything for an authentic Moroccan hammam", text: "Black soap, kessa gloves, ghassoul clay, rose water and argan oil: the products Moroccans really use, in the order they are used.", cta: "Discover the benefits" },
    { eyebrow: "Wholesale supply", title: "Bulk and retail formats in one mixed order", text: "Professional tubs for treatment rooms and retail-ready packs for shops, shipped together from Morocco.", cta: "Browse the catalog" },
    { eyebrow: "Private label", title: "Your own Moroccan hammam brand", text: "Choose products and packaging, send your logo, and we fill, label and ship your range.", cta: "Explore private label" },
  ],
  sliderLabels: { prev: "Previous slide", next: "Next slide", goTo: "Go to slide", pause: "Pause slideshow", play: "Play slideshow" },
};

const fr: HomeRedesignCopy = {
  heroEyebrow: "Fournisseur en gros depuis le Maroc",
  exploreProducts: "Découvrir nos produits",
  requestQuote: "Demander un devis",
  requestSamples: "Demander des échantillons",
  categoriesEyebrow: "Catégories",
  categoriesTitle: "Toute la gamme du hammam marocain",
  categoriesSubtitle:
    "Du savon noir à l'huile finale : tous les produits d'un rituel hammam professionnel, et les essentiels de la beauté marocaine traditionnelle.",
  categories: {
    "black-soap": { title: "Savon noir marocain", text: "Savon beldi à l'huile d'olive, nature ou parfumé." },
    ghassoul: { title: "Argile ghassoul", text: "Argile minérale en poudre pour masques et enveloppements." },
    kessa: { title: "Gants kessa", text: "Gants exfoliants en deux grades de tissu." },
    oils: { title: "Huiles botaniques", text: "Argan, pépins de figue de Barbarie et plus." },
    "rose-water": { title: "Eau de rose", text: "Eaux florales, nila et aker fassi." },
    kits: { title: "Coffrets hammam", text: "Rituels prêts à vendre et coffrets cadeaux." },
    scrubs: { title: "Gommages corps", text: "Gommages à la figue de Barbarie et au café." },
    traditional: { title: "Beauté traditionnelle", text: "Henné, khôl et poudres traditionnelles." },
  },
  shopCategory: "Voir",
  featuredEyebrow: "Produits phares",
  featuredTitle: "Nos produits hammam essentiels",
  featuredSubtitle:
    "Les six produits les plus commandés par les spas et revendeurs. Tous disponibles en vrac et, pour la plupart, prêts pour votre marque.",
  viewProduct: "Voir le produit",
  quote: "Demander un devis",
  viewCatalog: "Voir tout le catalogue",
  whyEyebrow: "Pourquoi nous choisir",
  whySubtitle:
    "Fabrication directe au Maroc, commandes mixtes flexibles, documents d'export et accompagnement direct sur WhatsApp pour spas, distributeurs et marques beauté. Que vous équipiez vos cabines en seaux de 5 kg ou lanciez votre propre marque, nous préparons vos commandes à Marrakech et expédions dans le monde entier avec COA, FDS et liste INCI.",
  supplyEyebrow: "Nos offres",
  supplyTitle: "Vente en gros ou votre propre marque",
  wholesale: {
    title: "Vente en gros",
    text: "Grands formats pour les cabines et conditionnements retail pour les boutiques. Savon, argile, gants et huiles dans une seule commande et un seul envoi.",
    points: ["Pots, sacs et contenants vrac", "Pots, sachets et coffrets retail", "Échantillons avant la première commande"],
    cta: "Demander les prix de gros",
  },
  privateLabel: {
    title: "Marque blanche",
    text: "Lancez votre gamme sans usine. Choisissez vos produits et emballages, envoyez votre logo : nous remplissons, étiquetons et expédions.",
    points: ["Choix des produits et emballages", "Votre logo et votre étiquette", "Beaucoup commencent par un coffret hammam trois pièces"],
    cta: "Découvrir la marque blanche",
  },
  applicationsEyebrow: "Usages professionnels",
  applicationsTitle: "Pensé pour les acheteurs professionnels",
  applicationsSubtitle: "Les mêmes produits authentiques, dans les formats dont chaque métier a besoin.",
  applications: [
    { title: "Hammams", text: "Seaux de 5 kg et 25 kg de savon noir à l'olive, gants kessa et ghassoul pour les soins quotidiens." },
    { title: "Spas et centres de bien-être", text: "Gants kessa professionnels, gommages et huiles botaniques en formats cabine pour vos praticiens." },
    { title: "Hôtels et riads", text: "Kits hammam prêts à l'emploi, eaux florales et produits d'accueil pour vos clients." },
    { title: "Revendeurs beauté", text: "Pots, sprays et coffrets prêts à vendre avec codes-barres et étiquetage multilingue." },
    { title: "Importateurs et distributeurs", text: "Expéditions en palettes et conteneurs depuis le Maroc avec COA, FDS, INCI et origine." },
    { title: "Marques de soin", text: "Formulations sur mesure, bases botaniques en vrac et conditionnement marque blanche pour les marques de soin." },
  ],
  faqEyebrow: "Questions fréquentes",
  faqSubtitle:
    "Réponses claires sur les quantités minimales (MOQ), les échantillons, l'expédition internationale par avion ou bateau, la marque blanche et les délais de production. Une question spécifique ? Écrivez directement à notre équipe à Marrakech.",
  ctaWhatsApp: "Discuter sur WhatsApp",
  photoSoon: "Photos bientôt disponibles",
  slides: [
    { eyebrow: "Le rituel complet", title: "Tout pour un hammam marocain authentique", text: "Savon noir, gant kessa, argile ghassoul, eau de rose et huile d'argan : les produits réellement utilisés au Maroc, dans le bon ordre.", cta: "Découvrir les bienfaits" },
    { eyebrow: "Vente en gros", title: "Vrac et formats retail dans une seule commande", text: "Grands pots pour les cabines et produits prêts à vendre pour les boutiques, expédiés ensemble depuis le Maroc.", cta: "Voir le catalogue" },
    { eyebrow: "Marque blanche", title: "Votre propre marque de produits hammam", text: "Choisissez vos produits et emballages, envoyez votre logo : nous remplissons, étiquetons et expédions votre gamme.", cta: "Découvrir la marque blanche" },
  ],
  sliderLabels: { prev: "Diapositive précédente", next: "Diapositive suivante", goTo: "Aller à la diapositive", pause: "Mettre en pause", play: "Lancer le diaporama" },
};

const ar: HomeRedesignCopy = {
  heroEyebrow: "مورّد بالجملة من المغرب",
  exploreProducts: "اكتشف منتجاتنا",
  requestQuote: "اطلب عرض سعر",
  requestSamples: "اطلب عيّنات",
  categoriesEyebrow: "فئات المنتجات",
  categoriesTitle: "تشكيلة الحمّام المغربي الكاملة",
  categoriesSubtitle:
    "من الصابون البلدي إلى الزيت الختامي: كل ما يحتاجه طقس الحمّام المهني، مع أساسيات الجمال المغربي التقليدي.",
  categories: {
    "black-soap": { title: "الصابون البلدي", text: "صابون بلدي بزيت الزيتون، طبيعي أو معطّر." },
    ghassoul: { title: "طين الغاسول", text: "مسحوق طين معدني للأقنعة واللفائف." },
    kessa: { title: "كيس الحمّام", text: "قفازات تقشير بدرجتين من القماش." },
    oils: { title: "الزيوت النباتية", text: "الأركان وبذور التين الشوكي وغيرها." },
    "rose-water": { title: "ماء الورد", text: "مياه الأزهار والنيلة والعكر الفاسي." },
    kits: { title: "أطقم الحمّام", text: "أطقم جاهزة للبيع وعلب هدايا." },
    scrubs: { title: "مقشّرات الجسم", text: "مقشّر التين الشوكي ومقشّر القهوة." },
    traditional: { title: "الجمال التقليدي", text: "الحنّاء والكحل والمساحيق التقليدية." },
  },
  shopCategory: "تصفّح",
  featuredEyebrow: "منتجات مختارة",
  featuredTitle: "منتجات الحمّام الأساسية",
  featuredSubtitle:
    "المنتجات الستة الأكثر طلباً من المنتجعات والمتاجر. كلها متوفرة بالجملة، وأغلبها جاهز لعلامتك الخاصة.",
  viewProduct: "عرض المنتج",
  quote: "اطلب عرض سعر",
  viewCatalog: "عرض الكتالوج الكامل",
  whyEyebrow: "لماذا نحن",
  whySubtitle:
    "تصنيع مباشر من المغرب، طلبات مرنة بمنتجات متنوعة، وثائق التصدير كاملة وتواصل مباشر عبر واتساب للمنتجعات والموزعين والعلامات التجارية. سواء كنتم تجهزون غرف العلاج بعبوات الجملة أو تطلقون علامتكم الخاصة، نحضّر منتجاتكم في مراكش ونشحنها عالمياً مع شهادات COA وMSDS وقائمة INCI.",
  supplyEyebrow: "طرق التوريد",
  supplyTitle: "البيع بالجملة أو علامتك الخاصة",
  wholesale: {
    title: "التوريد بالجملة",
    text: "عبوات كبيرة لغرف العلاج وعبوات جاهزة للبيع في المتاجر. اجمع الصابون والطين والكيس والزيوت في طلب واحد وشحنة واحدة.",
    points: ["أوعية وأكياس كبيرة", "علب وأكياس وأطقم هدايا للبيع", "عيّنات قبل الطلب الأول"],
    cta: "اطلب أسعار الجملة",
  },
  privateLabel: {
    title: "حلول العلامة الخاصة",
    text: "أطلق تشكيلتك دون بناء مصنع. اختر المنتجات والتغليف وأرسل شعارك، ونحن نعبّئ ونضع الملصق ونشحن.",
    points: ["اختيار المنتجات والتغليف", "شعارك وتصميم ملصقك", "كثير من العلامات تبدأ بطقم حمّام من ثلاث قطع"],
    cta: "اكتشف العلامة الخاصة",
  },
  applicationsEyebrow: "الاستعمالات المهنية",
  applicationsTitle: "مصمَّم للمشترين المهنيين",
  applicationsSubtitle: "نفس المنتجات الأصيلة، بالعبوات التي يحتاجها كل نوع من الأعمال.",
  applications: [
    { title: "الحمّامات", text: "أوعية كبيرة 5 كغ و25 كغ من الصابون البلدي وكيسة التقشير والغاسول للاستعمال اليومي." },
    { title: "المنتجعات ومراكز العافية", text: "قفازات كيسة مهنية ومقشرات وزيوت نباتية بعبوات غرف العلاج." },
    { title: "الفنادق والرياضات", text: "أطقم حمّام جاهزة ومياه أزهار ومستلزمات ضيافة مخصصة للنزلاء." },
    { title: "متاجر التجميل", text: "عبوات وبخاخات وأطقم هدايا جاهزة للعرض مع ملصقات متعددة اللغات." },
    { title: "المستوردون والموزّعون", text: "شحنات بالمنصّات والحاويات من المغرب مع شهادات COA وMSDS وINCI والمنشأ." },
    { title: "علامات العناية بالبشرة", text: "تركيبات مخصصة وخامات نباتية بالجملة وتغليف بالعلامة الخاصة لعلامات العناية بالبشرة." },
  ],
  faqEyebrow: "أسئلة شائعة",
  faqSubtitle:
    "إجابات واضحة حول الحد الأدنى للطلب، العيّنات، الشحن الدولي الجوي والبحري، العلامة الخاصة ومواعيد الإنتاج. هل لديك استفسار خاص؟ تواصل مباشرة مع فريقنا في مراكش.",
  ctaWhatsApp: "تواصل عبر واتساب",
  photoSoon: "الصور قريباً",
  slides: [
    { eyebrow: "الطقس الكامل", title: "كل ما يحتاجه حمّام مغربي أصيل", text: "الصابون البلدي والكيس وطين الغاسول وماء الورد وزيت الأركان: المنتجات التي يستعملها المغاربة فعلاً، بالترتيب الصحيح.", cta: "اكتشف الفوائد" },
    { eyebrow: "البيع بالجملة", title: "عبوات كبيرة وجاهزة للبيع في طلب واحد", text: "أوعية مهنية لغرف العلاج ومنتجات جاهزة للمتاجر، تُشحن معاً من المغرب.", cta: "تصفّح الكتالوج" },
    { eyebrow: "العلامة الخاصة", title: "علامتك الخاصة لمنتجات الحمّام المغربي", text: "اختر المنتجات والتغليف وأرسل شعارك، ونحن نعبّئ ونضع الملصق ونشحن تشكيلتك.", cta: "اكتشف العلامة الخاصة" },
  ],
  sliderLabels: { prev: "الشريحة السابقة", next: "الشريحة التالية", goTo: "انتقل إلى الشريحة", pause: "إيقاف العرض", play: "تشغيل العرض" },
};

const COPY: Record<Locale, HomeRedesignCopy> = { en, fr, ar };

export function getHomeRedesignCopy(locale: Locale): HomeRedesignCopy {
  return COPY[locale];
}
