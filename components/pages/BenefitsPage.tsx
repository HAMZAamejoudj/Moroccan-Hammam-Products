import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Boxes,
  ChevronDown,
  Gift,
  GraduationCap,
  Info,
  Sparkles,
  TriangleAlert,
  Truck,
  ListChecks,
} from "lucide-react";
import {
  blogPostPath,
  homePath,
  localeDirection,
  localePagePath,
  productPath,
  productsPath,
  type Locale,
} from "@/lib/i18n/config";
import { getNavLabels } from "@/lib/i18n/messages";
import { getAllBlogPosts } from "@/lib/content";
import { blogPostImage } from "@/lib/images";
import {
  BENEFITS_REFERENCES,
  BENEFITS_RELATED_ARTICLES,
  BENEFIT_PRODUCT_META,
  getBenefitsContent,
  type BenefitProduct,
} from "@/lib/benefits";
import { MoroccanPattern } from "@/components/layout/MoroccanPattern";
import { cn } from "@/lib/cn";

const BUSINESS_ICONS = [Sparkles, ListChecks, GraduationCap, Gift, Boxes, Truck];

function Arrow({ className }: { className?: string }) {
  return <ArrowRight className={cn("h-4 w-4 rtl:rotate-180", className)} aria-hidden />;
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent rtl:text-sm rtl:tracking-normal">
      {children}
    </p>
  );
}

function SectionTitle({ id, children, className }: { id?: string; children: React.ReactNode; className?: string }) {
  return (
    <h2
      id={id}
      className={cn(
        "mt-3 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl lg:text-[2.6rem]",
        className,
      )}
    >
      {children}
    </h2>
  );
}

function RefLinks({ refs }: { refs?: number[] }) {
  if (!refs?.length) return null;
  return (
    <>
      {" "}
      {refs.map((n) => (
        <a key={n} href={`#ref-${n}`} className="align-super text-[11px] font-bold text-accent hover:underline">
          [{n}]
        </a>
      ))}
    </>
  );
}

function ProductStory({
  item,
  index,
  locale,
  labels,
}: {
  item: BenefitProduct;
  index: number;
  locale: Locale;
  labels: ReturnType<typeof getBenefitsContent>["products"]["labels"];
}) {
  const meta = BENEFIT_PRODUCT_META[item.id];
  const reversed = index % 2 === 1;
  const quoteHref = `${localePagePath(locale, "contact")}?product=${meta.slug}`;

  return (
    <article
      id={item.id}
      aria-labelledby={`${item.id}-title`}
      className="scroll-mt-28 border-t border-[#e8dfcf] py-14 first:border-t-0 first:pt-4 sm:py-20"
    >
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Image */}
        <div className={cn("lg:col-span-5 lg:sticky lg:top-32", reversed && "lg:order-2")}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#efe5d3] ring-1 ring-gold/20">
            <Image
              src={meta.image}
              alt={`${item.name} (${item.aka})`}
              fill
              sizes="(max-width:1024px) 100vw, 40vw"
              className="object-cover"
            />
            <span className="absolute start-5 top-5 rounded-full bg-white/95 px-3.5 py-1.5 font-display text-sm font-semibold text-primary shadow-sm">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Text */}
        <div className={cn("lg:col-span-7", reversed && "lg:order-1")}>
          <p className="text-sm font-semibold text-ink/55">{item.aka}</p>
          <h3 id={`${item.id}-title`} className="mt-1 font-display text-3xl font-semibold text-ink sm:text-[2.1rem]">
            {item.name}
          </h3>
          {/* Standalone definition: the first thing a reader or an AI answer needs */}
          <p className="mt-5 border-s-4 border-gold ps-5 text-lg leading-relaxed text-ink/85">{item.definition}</p>

          <div className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-primary rtl:text-sm rtl:tracking-normal">{labels.traditional}</h4>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/75">{item.traditional}</p>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-primary rtl:text-sm rtl:tracking-normal">{labels.role}</h4>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/75">{item.role}</p>
            </div>
            <div className="sm:col-span-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-primary rtl:text-sm rtl:tracking-normal">{labels.properties}</h4>
              <ul className="mt-3 space-y-2">
                {item.properties.map((p) => (
                  <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-ink/80">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-primary rtl:text-sm rtl:tracking-normal">{labels.howTo}</h4>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/75">{item.howTo}</p>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-primary rtl:text-sm rtl:tracking-normal">{labels.whoFor}</h4>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/75">{item.whoFor}</p>
            </div>
          </div>

          {item.precautions ? (
            <div className="mt-8 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
              <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden />
              <div>
                <h4 className="text-sm font-bold text-amber-900">{labels.precautions}</h4>
                <p className="mt-1 text-[15px] leading-relaxed text-ink/80">{item.precautions}</p>
              </div>
            </div>
          ) : null}

          {item.evidence ? (
            <div className="mt-4 flex gap-3 rounded-2xl border border-[#e3d7c1] bg-white p-5">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
              <div>
                <h4 className="text-sm font-bold text-ink">{labels.evidence}</h4>
                <p className="mt-1 text-[15px] leading-relaxed text-ink/75">
                  {item.evidence}
                  <RefLinks refs={item.refs} />
                </p>
              </div>
            </div>
          ) : null}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={productPath(locale, meta.slug)}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-cream transition hover:bg-[#2f3a22]"
            >
              {labels.viewProduct}: {item.name}
              <Arrow />
            </Link>
            <Link
              href={quoteHref}
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#cdbf9f] bg-white px-6 text-sm font-bold text-ink transition hover:border-primary hover:text-primary"
            >
              {labels.quote}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export function BenefitsPage({ locale }: { locale: Locale }) {
  const c = getBenefitsContent(locale);
  const nav = getNavLabels(locale);
  const dir = localeDirection(locale);
  const contact = localePagePath(locale, "contact");
  const catalog = productsPath(locale);
  const privateLabel = localePagePath(locale, "private-label");
  const nameById = Object.fromEntries(c.products.items.map((i) => [i.id, i.name]));

  const posts = getAllBlogPosts(locale);
  const related = BENEFITS_RELATED_ARTICLES.map((slug) => posts.find((p) => p.frontmatter.slug === slug)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p),
  );

  return (
    <div className="bg-[#fbf8f2] text-ink" dir={dir} lang={locale}>
      {/* 1. HERO */}
      <header className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pb-20">
        <MoroccanPattern className="pointer-events-none absolute -end-16 -top-6 h-[24rem] w-[24rem] text-gold opacity-[0.06]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-ink/55">
            <ol className="flex items-center gap-2">
              <li>
                <Link href={homePath(locale)} className="hover:text-primary">
                  {nav.home}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="font-semibold text-primary">
                {c.breadcrumb}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Eyebrow>{c.hero.eyebrow}</Eyebrow>
              <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.1] text-ink [text-wrap:balance] sm:text-5xl lg:text-[3.3rem]">
                {c.hero.h1}
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-ink/75">{c.hero.intro}</p>

              <div className="mt-7 rounded-2xl border border-[#e3d7c1] bg-white p-5 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-accent rtl:text-sm rtl:tracking-normal">
                  {c.hero.shortAnswerLabel}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/85 sm:text-base">{c.hero.shortAnswer}</p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={catalog}
                  className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-primary px-7 py-4 text-base font-bold text-cream shadow-lg shadow-primary/20 transition hover:bg-[#2f3a22]"
                >
                  {c.hero.ctaProducts}
                  <Arrow />
                </Link>
                <Link
                  href="#business"
                  className="inline-flex min-h-13 items-center justify-center rounded-xl border border-[#cdbf9f] bg-white px-7 py-4 text-base font-bold text-ink transition hover:border-primary hover:text-primary"
                >
                  {c.hero.ctaWholesale}
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[5/4] overflow-hidden rounded-[28px] bg-[#f1e8d8] shadow-[0_40px_80px_-40px_rgba(62,74,46,0.55)] ring-1 ring-gold/25">
                <Image
                  src="/images/blog/moroccan-hammam-treatment-steps-spa.webp"
                  alt={c.hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width:1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. RITUAL TIMELINE */}
      <section id="ritual" aria-labelledby="ritual-title" className="scroll-mt-28 bg-[#f3ecdf] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Eyebrow>{c.ritual.eyebrow}</Eyebrow>
            <SectionTitle id="ritual-title">{c.ritual.title}</SectionTitle>
            <p className="mt-5 text-lg leading-relaxed text-ink/70">{c.ritual.intro}</p>
          </div>

          <ol className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
            <span className="absolute inset-x-6 top-7 hidden h-px bg-gold/50 lg:block" aria-hidden />
            {c.ritual.steps.map((step, i) => (
              <li key={step.title} className="relative">
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold bg-[#fbf8f2] font-display text-lg font-semibold text-primary">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/70">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-14 grid gap-6 rounded-3xl bg-primary p-7 text-cream sm:p-10 lg:grid-cols-12 lg:items-center">
            <h3 className="font-display text-2xl font-semibold text-cream lg:col-span-4">{c.ritual.whyTitle}</h3>
            <p className="text-base leading-relaxed text-cream/85 lg:col-span-8">{c.ritual.why}</p>
          </div>
        </div>
      </section>

      {/* 3. PRODUCTS (main section) */}
      <section id="products" aria-labelledby="products-title" className="scroll-mt-28 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Eyebrow>{c.products.eyebrow}</Eyebrow>
            <SectionTitle id="products-title">{c.products.title}</SectionTitle>
            <p className="mt-5 text-lg leading-relaxed text-ink/70">{c.products.intro}</p>
          </div>

          {/* Jump links */}
          <nav aria-label={c.products.title} className="mt-8 flex flex-wrap gap-2">
            {c.products.items.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="rounded-full border border-[#e3d7c1] bg-white px-4 py-2 text-sm font-semibold text-ink/80 transition hover:border-primary hover:text-primary"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <div className="mt-6">
            {c.products.items.map((item, i) => (
              <ProductStory key={item.id} item={item} index={i} locale={locale} labels={c.products.labels} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW THEY WORK TOGETHER */}
      <section id="together" aria-labelledby="together-title" className="scroll-mt-28 bg-[#f3ecdf] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Eyebrow>{c.together.eyebrow}</Eyebrow>
            <SectionTitle id="together-title">{c.together.title}</SectionTitle>
            <p className="mt-5 text-lg leading-relaxed text-ink/70">{c.together.intro}</p>
          </div>

          {/* Flow */}
          <ol className="mt-10 flex flex-wrap items-center gap-2 text-sm font-semibold">
            {c.together.rows.slice(0, 5).map((r, i) => (
              <li key={r.product} className="flex items-center gap-2">
                <span className="rounded-full bg-primary px-4 py-2 text-cream">{r.product}</span>
                {i < 4 ? <Arrow className="text-gold" /> : null}
              </li>
            ))}
          </ol>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-[#e3d7c1] bg-white">
            <table className="w-full min-w-[560px] text-start text-[15px]">
              <thead className="bg-[#fbf8f2]">
                <tr>
                  {c.together.headers.map((h) => (
                    <th key={h} scope="col" className="px-5 py-4 text-start text-xs font-bold uppercase tracking-wider text-primary rtl:text-sm rtl:tracking-normal">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#efe7d9]">
                {c.together.rows.map((r) => (
                  <tr key={r.product}>
                    <th scope="row" className="px-5 py-4 text-start font-semibold text-ink">
                      {r.product}
                    </th>
                    <td className="px-5 py-4 text-ink/75">{r.role}</td>
                    <td className="px-5 py-4 text-ink/75">{r.when}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-ink/65">{c.together.note}</p>
        </div>
      </section>

      {/* 5. BUSINESS */}
      <section id="business" aria-labelledby="business-title" className="scroll-mt-28 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-32">
              <Eyebrow>{c.business.eyebrow}</Eyebrow>
              <SectionTitle id="business-title">{c.business.title}</SectionTitle>
              <p className="mt-5 text-lg leading-relaxed text-ink/70">{c.business.intro}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {c.business.audiences.map((a) => (
                  <li key={a} className="rounded-full bg-primary/10 px-3.5 py-1.5 text-sm font-semibold text-primary">
                    {a}
                  </li>
                ))}
              </ul>
              <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-3xl bg-[#efe5d3] ring-1 ring-gold/20">
                <Image
                  src="/images/products/product-12.webp"
                  alt={c.business.imageAlt}
                  fill
                  sizes="(max-width:1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <ul className="grid gap-5 sm:grid-cols-2">
                {c.business.points.map((p, i) => {
                  const Icon = BUSINESS_ICONS[i % BUSINESS_ICONS.length];
                  return (
                    <li key={p.title} className="rounded-2xl border border-[#e8dfcf] bg-white p-6">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-cream">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <h3 className="mt-4 font-display text-lg font-semibold text-ink">{p.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-ink/70">{p.text}</p>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href={contact} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-cream hover:bg-[#2f3a22]">
                  {c.business.ctaQuote}
                  <Arrow />
                </Link>
                <Link href={privateLabel} className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#cdbf9f] bg-white px-6 text-sm font-bold text-ink hover:border-primary hover:text-primary">
                  {c.business.ctaPrivateLabel}
                </Link>
                <Link href={catalog} className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#cdbf9f] bg-white px-6 text-sm font-bold text-ink hover:border-primary hover:text-primary">
                  {c.business.ctaCatalog}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. HOW TO CHOOSE */}
      <section id="choose" aria-labelledby="choose-title" className="scroll-mt-28 bg-[#f3ecdf] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Eyebrow>{c.choose.eyebrow}</Eyebrow>
            <SectionTitle id="choose-title">{c.choose.title}</SectionTitle>
            <p className="mt-5 text-lg leading-relaxed text-ink/70">{c.choose.intro}</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {c.choose.profiles.map((profile) => (
              <div key={profile.title} className="flex flex-col rounded-2xl border border-[#e3d7c1] bg-[#fbf8f2] p-6 sm:p-7">
                <h3 className="font-display text-xl font-semibold text-ink">{profile.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/70">{profile.text}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {profile.products.map((id) => (
                    <li key={id}>
                      <Link
                        href={productPath(locale, BENEFIT_PRODUCT_META[id].slug)}
                        className="inline-block rounded-full border border-[#d9cdb6] bg-white px-3 py-1.5 text-[13px] font-semibold text-primary hover:border-primary"
                      >
                        {nameById[id]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[15px] text-ink/60">{c.choose.note}</p>
        </div>
      </section>

      {/* 7. STORAGE */}
      <section id="storage" aria-labelledby="storage-title" className="scroll-mt-28 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Eyebrow>{c.storage.eyebrow}</Eyebrow>
            <SectionTitle id="storage-title">{c.storage.title}</SectionTitle>
            <p className="mt-5 text-lg leading-relaxed text-ink/70">{c.storage.intro}</p>
          </div>
          <dl className="mt-10 divide-y divide-[#e8dfcf] rounded-2xl border border-[#e8dfcf] bg-white">
            {c.storage.items.map((s) => (
              <div key={s.name} className="grid gap-2 px-6 py-5 sm:grid-cols-3 sm:gap-6">
                <dt className="font-display text-lg font-semibold text-ink">{s.name}</dt>
                <dd className="text-[15px] leading-relaxed text-ink/75 sm:col-span-2">{s.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-[15px] text-ink/60">{c.storage.note}</p>
        </div>
      </section>

      {/* 8. FAQ */}
      <section id="faq" aria-labelledby="faq-title" className="scroll-mt-28 bg-[#f3ecdf] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <Eyebrow>{c.faq.eyebrow}</Eyebrow>
            <SectionTitle id="faq-title">{c.faq.title}</SectionTitle>
          </div>
          <div className="space-y-3 lg:col-span-8">
            {c.faq.items.map((f, i) => (
              <details
                key={f.question}
                open={i < 2}
                className="group rounded-2xl border border-[#e3d7c1] bg-[#fbf8f2] px-6 py-5 open:bg-white open:shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-display text-lg font-semibold text-ink">{f.question}</h3>
                  <ChevronDown className="h-5 w-5 shrink-0 text-gold transition group-open:rotate-180" aria-hidden />
                </summary>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. RELATED ARTICLES */}
      {related.length > 0 ? (
        <section aria-labelledby="articles-title" className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Eyebrow>{c.articles.eyebrow}</Eyebrow>
            <SectionTitle id="articles-title">{c.articles.title}</SectionTitle>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((post) => {
                const img = blogPostImage(post.frontmatter.slug, post.frontmatter.category);
                const href = blogPostPath(locale, post.frontmatter.slug);
                return (
                  <article key={post.frontmatter.slug} className="group flex flex-col overflow-hidden rounded-2xl border border-[#e8dfcf] bg-white transition hover:-translate-y-1 hover:shadow-lg">
                    <Link href={href} className="relative block aspect-[4/3] bg-[#efe5d3]">
                      <Image src={img.src} alt={img.alt} fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw" className="object-cover" />
                    </Link>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-display text-lg font-semibold leading-snug text-ink group-hover:text-primary">
                        <Link href={href}>{post.h1}</Link>
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink/70">{post.frontmatter.meta_description}</p>
                      <Link href={href} className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-bold text-primary">
                        <BookOpen className="h-4 w-4" aria-hidden />
                        {c.articles.readMore}
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* 10. FINAL CTA */}
      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-primary px-6 py-14 text-center sm:px-12 sm:py-20">
          <MoroccanPattern className="pointer-events-none absolute -start-10 -top-10 h-64 w-64 text-gold opacity-15" />
          <MoroccanPattern className="pointer-events-none absolute -bottom-12 -end-12 h-72 w-72 text-gold opacity-15" />
          <h2 className="relative mx-auto max-w-3xl font-display text-3xl font-semibold leading-tight text-cream sm:text-4xl lg:text-5xl">
            {c.cta.title}
          </h2>
          <p className="relative mx-auto mt-5 max-w-2xl text-lg text-cream/85">{c.cta.text}</p>
          <div className="relative mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href={catalog} className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-cream px-7 py-4 text-base font-bold text-primary hover:bg-white">
              {c.cta.products}
              <Arrow />
            </Link>
            <Link href={contact} className="inline-flex min-h-13 items-center justify-center rounded-xl border border-cream/40 px-7 py-4 text-base font-bold text-cream hover:bg-cream/10">
              {c.cta.quote}
            </Link>
            <Link href={privateLabel} className="inline-flex min-h-13 items-center justify-center rounded-xl border border-cream/40 px-7 py-4 text-base font-bold text-cream hover:bg-cream/10">
              {c.cta.privateLabel}
            </Link>
          </div>
        </div>
      </section>

      {/* References */}
      <section aria-labelledby="refs-title" className="pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="refs-title" className="font-display text-xl font-semibold text-ink">
            {c.references.title}
          </h2>
          <p className="mt-1 text-sm text-ink/60">{c.references.intro}</p>
          <ol className="mt-4 space-y-2 text-sm text-ink/70" dir="ltr">
            {BENEFITS_REFERENCES.map((r, i) => (
              <li key={r.url} id={`ref-${i + 1}`} className="scroll-mt-28">
                <span className="font-semibold text-ink">[{i + 1}]</span>{" "}
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="underline decoration-gold/60 underline-offset-2 hover:text-primary">
                  {r.label}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
