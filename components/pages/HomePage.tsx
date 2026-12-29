import Image from "next/image";
import Link from "next/link";
import { getPageCached } from "@/lib/content";
import {
  blogPostPath,
  localePagePath,
  productPath,
  productsPath,
  type Locale,
} from "@/lib/i18n/config";
import { getHomeUi } from "@/lib/i18n/messages";
import { getHomeRedesignCopy, type HomeCategoryKey } from "@/lib/i18n/home-redesign";
import {
  getSectionById,
  parseFaq,
  parseNumberedSteps,
  parseSectionIndex,
  parseSubsections,
} from "@/lib/parse";
import { getCatalogCards } from "@/lib/products/catalog-cards";
import { CatalogProductCard } from "@/components/sections/CatalogProductCard";
import { HeroSlider } from "@/components/sections/HeroSlider";
import { MoroccanPattern } from "@/components/layout/MoroccanPattern";
import { getSiteConfig } from "@/lib/site-config";
import { whatsappUrl } from "@/lib/whatsapp-url";
import { cn } from "@/lib/cn";
import {
  ArrowRight,
  Award,
  Boxes,
  Check,
  ChevronDown,
  FileCheck2,
  MessageCircle,
  Tag,
  Truck,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Content helpers (owner copy stays in content/pages/<locale>/home.md) */
/* ------------------------------------------------------------------ */

function stripMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .trim();
}

/** First paragraph after the H1, before the "Buttons:" line. */
function heroIntro(body: string): string {
  const afterH1 = body.replace(/^#\s+.+\n/, "");
  const head = afterH1.split(/\n## /)[0];
  const para = head
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .find((p) => p && !/^(Buttons?|Trust bar):/i.test(p));
  return stripMarkdown(para ?? "");
}

function trustItems(body: string): string[] {
  const m = body.match(/^Trust bar:\s*(.+)$/m);
  return m ? m[1].split("·").map((s) => s.trim()).filter(Boolean) : [];
}

/** "- **Title:** description" bullet lists. */
function parseBoldBullets(text: string): { title: string; text: string }[] {
  return text
    .split("\n")
    .map((l) => l.match(/^-\s+\*\*(.+?):?\*\*:?\s*(.+)$/))
    .filter((m): m is RegExpMatchArray => Boolean(m))
    .map((m) => ({ title: m[1].replace(/:$/, ""), text: stripMarkdown(m[2]) }));
}

function firstParagraph(text: string): string {
  const para = text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .find((p) => p && !/^(Buttons?):/i.test(p) && !p.startsWith("-") && !/^\d+\./.test(p));
  return stripMarkdown(para ?? "");
}

/* ------------------------------------------------------------------ */

const CATEGORY_TILES: {
  key: HomeCategoryKey;
  image: string | null;
  target: { slug: string } | { category: string };
}[] = [
  { key: "black-soap", image: "/images/products/moroccan-black-soap.webp", target: { slug: "moroccan-black-soap" } },
  { key: "ghassoul", image: "/images/products/ghassoul-clay-v2.webp", target: { slug: "ghassoul-clay" } },
  { key: "kessa", image: "/images/products/kessa-gloves-v2.webp", target: { slug: "kessa-exfoliating-gloves" } },
  { key: "oils", image: "/images/products/argan-oil-bulk.webp", target: { category: "botanical-oils" } },
  { key: "rose-water", image: "/images/products/rose-water.webp", target: { slug: "rose-water" } },
  { key: "kits", image: "/images/products/hammam-kits.webp", target: { slug: "hammam-kits" } },
  { key: "scrubs", image: "/images/products/coffee-body-scrub-v2.webp", target: { category: "body-scrubs" } },
  { key: "traditional", image: "/images/products/nila-powder.webp", target: { category: "traditional-beauty" } },
];

const FEATURED_SLUGS = [
  "moroccan-black-soap",
  "ghassoul-clay",
  "kessa-exfoliating-gloves",
  "argan-oil",
  "rose-water",
  "hammam-kits",
];

const APPLICATION_IMAGES = [
  "/images/products/moroccan-black-soap.webp",
  "/images/products/kessa-gloves-v2.webp",
  "/images/products/hammam-kits.webp",
  "/images/products/product-12.webp",
  "/images/private-label/pallet-export.webp",
  "/images/products/product-22.webp",
];

function Arrow({ className }: { className?: string }) {
  return <ArrowRight className={cn("h-4 w-4 rtl:rotate-180", className)} aria-hidden />;
}

const WHY_ICONS = [Award, Boxes, FileCheck2, MessageCircle];

function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  id,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "start";
  id?: string;
}) {
  return (
    <div className={cn(align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl")}>
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent rtl:tracking-normal rtl:text-sm">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-3 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl lg:text-[2.75rem]"
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-base leading-relaxed text-ink/80 sm:text-lg">{subtitle}</p>
      ) : null}
    </div>
  );
}

export async function HomePage({ locale }: { locale: Locale }) {
  const legacy = getHomeUi(locale);
  const t = getHomeRedesignCopy(locale);
  const page = await getPageCached("home", locale);
  const sections = parseSectionIndex(page.body);

  const intro = heroIntro(page.body);
  const trust = trustItems(page.body);
  const productsSection = getSectionById(sections, "products");
  const productsIntro = firstParagraph(
    parseSubsections(productsSection?.body ?? "").get("__intro__") ??
      (productsSection?.body ?? "").split(/\n### /)[0],
  );
  const why = getSectionById(sections, "why");
  const whyItems = parseBoldBullets(why?.body ?? "");
  const ordering = getSectionById(sections, "ordering");
  const steps = parseNumberedSteps(ordering?.body ?? "");
  const privateLabelSection = getSectionById(sections, "private-label");
  const privateLabelText = firstParagraph(privateLabelSection?.body ?? "") || t.privateLabel.text;
  const faqSection = getSectionById(sections, "faq");
  const faqs = parseFaq(faqSection?.body ?? "");
  const cta = getSectionById(sections, "cta");
  const ctaText = firstParagraph(cta?.body ?? "");

  const cards = getCatalogCards(locale);
  const featured = FEATURED_SLUGS.map((s) => cards.find((c) => c.slug === s)).filter(
    (c): c is NonNullable<typeof c> => Boolean(c),
  );

  const config = getSiteConfig();
  const wa = whatsappUrl(config.whatsapp);
  const isRtl = locale === "ar";
  const contact = localePagePath(locale, "contact");
  const catalog = productsPath(locale);
  return (
    <div className="bg-transparent text-ink" dir={isRtl ? "rtl" : "ltr"} lang={locale}>
      {/* 1. HERO SLIDER (3 slides, real product photos, auto-advance every 5 s) */}
      <HeroSlider
        rtl={isRtl}
        labels={t.sliderLabels}
        slides={[
          {
            image: "/images/products/hammam-kits.webp",
            alt: "Moroccan Hammam Kits and Gift Sets wholesale collection",
            eyebrow: t.heroEyebrow,
            title: page.h1,
            text: intro,
            primary: { href: catalog, label: t.exploreProducts },
            secondary: { href: contact, label: t.requestQuote },
          },
          {
            image: "/images/products/kessa-gloves-v2.webp",
            alt: "Authentic Moroccan kessa exfoliating gloves for private label and wholesale",
            ...t.slides[1],
            primary: { href: catalog, label: t.slides[1].cta },
            secondary: { href: contact, label: t.requestQuote },
          },
          {
            image: "/images/products/coffee-body-scrub-v2.webp",
            alt: "Moroccan coffee body scrub jar for spas and retail brands",
            ...t.slides[2],
            primary: { href: localePagePath(locale, "private-label"), label: t.slides[2].cta },
            secondary: { href: contact, label: t.requestQuote },
          },
        ]}
      />

      {/* 2. CATEGORIES */}
      <section className="py-20 sm:py-24" aria-labelledby="home-categories">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            id="home-categories"
            eyebrow={t.categoriesEyebrow}
            title={t.categoriesTitle}
            subtitle={t.categoriesSubtitle}
          />
          <ul className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORY_TILES.map((tile) => {
              const copy = t.categories[tile.key];
              const href =
                "slug" in tile.target
                  ? productPath(locale, tile.target.slug)
                  : `${catalog}?category=${tile.target.category}`;
              return (
                <li key={tile.key}>
                  <Link prefetch={false}
                    href={href}
                    className="group relative block aspect-square overflow-hidden rounded-2xl bg-[#efe5d3] ring-1 ring-gold/20"
                  >
                    {tile.image ? (
                      <>
                        <Image
                          src={tile.image}
                          alt={copy.title}
                          fill
                          sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                          className="object-cover transition duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1c2414]/85 via-[#1c2414]/20 to-transparent" />
                      </>
                    ) : (
                      <MoroccanPattern className="absolute left-1/2 top-[38%] h-28 w-28 -translate-x-1/2 -translate-y-1/2 text-gold opacity-70" />
                    )}
                    <div
                      className={cn(
                        "absolute inset-x-0 bottom-0 p-4 sm:p-5",
                        tile.image ? "text-cream" : "text-ink",
                      )}
                    >
                      <h3 className={cn("font-display text-lg font-semibold leading-tight sm:text-xl", tile.image ? "text-cream" : "text-ink")}>{copy.title}</h3>
                      <p className={cn("mt-1 hidden text-sm leading-snug sm:block", tile.image ? "text-cream/80" : "text-ink/75")}>
                        {copy.text}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider rtl:tracking-normal">
                        {t.shopCategory}
                        <Arrow className="h-3.5 w-3.5 transition group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS */}
      <section className="border-t border-[#ece3d2] py-20 sm:py-24" aria-labelledby="home-featured">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              id="home-featured"
              align="start"
              eyebrow={t.featuredEyebrow}
              title={productsSection?.title ?? t.featuredTitle}
              subtitle={productsIntro || t.featuredSubtitle}
            />
            <Link prefetch={false}
              href={catalog}
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-[#cdbf9f] bg-white px-5 py-3 text-sm font-bold text-ink transition hover:border-primary hover:text-primary lg:self-auto"
            >
              {t.viewCatalog}
              <Arrow />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {featured.map((item) => (
              <CatalogProductCard
                key={item.slug}
                item={item}
                size="lg"
                viewLabel={t.viewProduct}
                quoteLabel={t.quote}
                photoSoonLabel={t.photoSoon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US (+ ordering steps from home.md) */}
      <section className="bg-transparent py-20 sm:py-24" aria-labelledby="home-why">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-4">
              <div>
                <SectionHeader
                  id="home-why"
                  align="start"
                  eyebrow={t.whyEyebrow}
                  title={why?.title ?? t.whyEyebrow}
                  subtitle={t.whySubtitle}
                />
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link prefetch={false}
                  href={contact}
                  className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-cream transition hover:bg-[#2f3a22]"
                >
                  {t.requestQuote}
                </Link>
                <Link prefetch={false}
                  href={`${contact}?type=samples`}
                  rel="nofollow"
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#cdbf9f] bg-white px-5 py-2.5 text-sm font-bold text-ink transition hover:border-primary hover:text-primary"
                >
                  {t.requestSamples}
                </Link>
              </div>
            </div>
            <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
              {whyItems.map((item, i) => {
                const Icon = WHY_ICONS[i % WHY_ICONS.length];
                return (
                  <li key={item.title} className="rounded-2xl border border-[#e3d7c1] bg-white/65 backdrop-blur-xl p-6 sm:p-7">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-cream">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-semibold text-ink">{item.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink/80">{item.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>

          {steps.length > 0 ? (
            <div className="mt-16 rounded-3xl border border-[#e3d7c1] bg-white/65 backdrop-blur-xl p-6 sm:p-10">
              <h3 className="font-display text-2xl font-semibold text-ink">{ordering?.title}</h3>
              <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
                {steps.map((step, i) => (
                  <li key={step} className="relative">
                    <span className="font-display text-3xl font-semibold text-gold">{String(i + 1).padStart(2, "0")}</span>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink/85">{stripMarkdown(step)}</p>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
        </div>
      </section>

      {/* 5. WHOLESALE & PRIVATE LABEL */}
      <section className="py-20 sm:py-24" aria-labelledby="home-supply">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader id="home-supply" eyebrow={t.supplyEyebrow} title={t.supplyTitle} />
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {[
              {
                block: t.wholesale,
                text: t.wholesale.text,
                image: "/images/private-label/bulk-tubs.webp",
                alt: "5 kg bulk tubs of Moroccan hammam products for wholesale supply",
                href: contact,
                Icon: Truck,
                dark: false,
              },
              {
                block: t.privateLabel,
                text: privateLabelText,
                image: "/images/private-label/labeled-dropper-bottles.webp",
                alt: "Custom labeled dropper bottles for a private label brand",
                href: localePagePath(locale, "private-label"),
                Icon: Tag,
                dark: true,
              },
            ].map(({ block, text, image, alt, href, Icon, dark }) => (
              <article
                key={block.title}
                className={cn(
                  "flex flex-col overflow-hidden rounded-3xl ring-1",
                  dark ? "bg-primary text-cream ring-primary" : "bg-white text-ink ring-[#e3d7c1]",
                )}
              >
                <div className="relative aspect-[16/9] bg-[#efe5d3]">
                  <Image src={image} alt={alt} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-7 sm:p-10">
                  <span
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-xl",
                      dark ? "bg-cream/15 text-cream" : "bg-primary/10 text-primary",
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className={cn("mt-5 font-display text-2xl font-semibold sm:text-3xl", dark ? "text-cream" : "text-ink")}>{block.title}</h3>
                  <p className={cn("mt-3 text-base leading-relaxed", dark ? "text-cream/85" : "text-ink/80")}>{text}</p>
                  <ul className="mt-6 space-y-2.5">
                    {block.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-[15px]">
                        <Check className={cn("mt-0.5 h-4 w-4 shrink-0", dark ? "text-gold" : "text-primary")} strokeWidth={3} aria-hidden />
                        <span className={dark ? "text-cream/90" : "text-ink/80"}>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    <Link prefetch={false}
                      href={href}
                      className={cn(
                        "inline-flex min-h-12 items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition",
                        dark ? "bg-cream text-primary hover:bg-white" : "bg-primary text-cream hover:bg-[#2f3a22]",
                      )}
                    >
                      {block.cta}
                      <Arrow />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROFESSIONAL APPLICATIONS */}
      <section className="border-t border-[#ece3d2] py-20 sm:py-24" aria-labelledby="home-applications">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            id="home-applications"
            eyebrow={t.applicationsEyebrow}
            title={t.applicationsTitle}
            subtitle={t.applicationsSubtitle}
          />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.applications.map((app, i) => (
              <li key={app.title} className="overflow-hidden rounded-2xl border border-[#e8dfcf] bg-white">
                <div className="relative aspect-[3/2] bg-[#efe5d3]">
                  <Image
                    src={APPLICATION_IMAGES[i]}
                    alt={`${app.title}: ${app.text}`}
                    fill
                    sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold text-ink">{app.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink/80">{app.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. FAQ */}
      {faqs.length > 0 ? (
        <section className="bg-transparent py-20 sm:py-24" aria-labelledby="home-faq">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="flex flex-col justify-between lg:col-span-4">
              <div>
                <SectionHeader
                  id="home-faq"
                  align="start"
                  eyebrow={t.faqEyebrow}
                  title={faqSection?.title ?? t.faqEyebrow}
                  subtitle={t.faqSubtitle}
                />
                <div className="mt-6 space-y-3 text-[15px]">
                  <Link prefetch={false} href={blogPostPath(locale, "moroccan-hammam-treatment-steps-spa")} className="flex items-center gap-2 font-semibold text-primary hover:underline">
                    <Arrow /> {legacy.blogLinkSteps}
                  </Link>
                  <Link prefetch={false} href={blogPostPath(locale, "kessa-glove-guide")} className="flex items-center gap-2 font-semibold text-primary hover:underline">
                    <Arrow /> {legacy.blogLinkKessa}
                  </Link>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link prefetch={false}
                  href={contact}
                  className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-cream transition hover:bg-[#2f3a22]"
                >
                  {t.requestQuote}
                </Link>
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#cdbf9f] bg-white px-5 py-2.5 text-sm font-bold text-ink transition hover:border-primary hover:text-primary"
                >
                  <MessageCircle className="h-4 w-4 text-primary" aria-hidden />
                  {t.ctaWhatsApp}
                </a>
              </div>
            </div>
            <div className="space-y-3 lg:col-span-8">
              {faqs.map((f, i) => (
                <details
                  key={f.question}
                  open={i === 0}
                  className="group rounded-2xl border border-[#e3d7c1] bg-white/65 backdrop-blur-xl px-6 py-5 open:bg-white open:shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {f.question}
                    <ChevronDown className="h-5 w-5 shrink-0 text-gold transition group-open:rotate-180" aria-hidden />
                  </summary>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink/85">{stripMarkdown(f.answer)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* 8. FINAL CTA */}
      <section className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-primary px-6 py-14 text-center text-cream sm:px-12 sm:py-20">
          <MoroccanPattern className="pointer-events-none absolute -start-10 -top-10 h-64 w-64 text-gold opacity-15" />
          <MoroccanPattern className="pointer-events-none absolute -bottom-12 -end-12 h-72 w-72 text-gold opacity-15" />
          <h2 className="relative mx-auto max-w-3xl font-display text-3xl font-semibold leading-tight text-cream sm:text-4xl lg:text-5xl">
            {cta?.title}
          </h2>
          {ctaText ? <p className="relative mx-auto mt-5 max-w-2xl text-lg text-cream/85">{ctaText}</p> : null}
          <div className="relative mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link prefetch={false}
              href={contact}
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-cream px-8 py-4 text-base font-bold text-primary transition hover:bg-white"
            >
              {t.requestQuote}
              <Arrow />
            </Link>
            <Link prefetch={false}
              href={`${contact}?type=samples`}
              rel="nofollow"
              className="inline-flex min-h-13 items-center justify-center rounded-xl border border-cream/40 px-8 py-4 text-base font-bold text-cream transition hover:bg-cream/10"
            >
              {t.requestSamples}
            </Link>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-cream/40 px-8 py-4 text-base font-bold text-cream transition hover:bg-cream/10"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              {t.ctaWhatsApp}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
