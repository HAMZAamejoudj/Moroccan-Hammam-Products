import Image from "next/image";
import Link from "next/link";
import { BookOpen, Boxes, ChevronDown, Gift, GraduationCap, ListChecks, Sparkles, Truck } from "lucide-react";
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
  BENEFITS_RELATED_ARTICLES,
  BENEFIT_PRODUCT_META,
  benefitDetailPath,
  getBenefitsContent,
} from "@/lib/benefits";
import { MoroccanPattern } from "@/components/layout/MoroccanPattern";
import { Arrow, Eyebrow, SectionTitle, btnPrimary, btnSecondary } from "@/components/sections/benefits-ui";

const BUSINESS_ICONS = [Sparkles, ListChecks, GraduationCap, Gift, Boxes, Truck];

/**
 * Benefits hub: a compact overview. Full product-by-product explanations
 * live on /[locale]/benefits/[slug] (BenefitDetailPage).
 */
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
      <header className="relative overflow-hidden pt-28 pb-14 sm:pt-32">
        <MoroccanPattern className="pointer-events-none absolute -end-16 -top-6 h-[22rem] w-[22rem] text-gold opacity-[0.06]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-sm font-medium text-ink/70">
            <ol className="flex items-center gap-2">
              <li>
                <Link href={homePath(locale)} className="hover:text-primary">{nav.home}</Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="font-bold text-primary">{c.breadcrumb}</li>
            </ol>
          </nav>
          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Eyebrow>{c.hero.eyebrow}</Eyebrow>
              <h1 className="mt-3 font-display text-4xl leading-[1.1] text-ink [text-wrap:balance] sm:text-5xl">{c.hero.h1}</h1>
              <p className="mt-5 text-lg leading-relaxed text-ink/85">{c.hero.intro}</p>
              <div className="mt-6 rounded-2xl border-2 border-[#e3d7c1] bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-accent rtl:text-sm rtl:tracking-normal">{c.hero.shortAnswerLabel}</p>
                <p className="mt-1.5 text-base font-medium leading-relaxed text-ink">{c.hero.shortAnswer}</p>
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href={catalog} className={btnPrimary}>
                  {c.hero.ctaProducts}
                  <Arrow />
                </Link>
                <Link href="#business" className={btnSecondary}>{c.hero.ctaWholesale}</Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#f1e8d8] shadow-[0_30px_60px_-30px_rgba(62,74,46,0.5)] ring-1 ring-gold/25">
                <Image
                  src="/images/blog/moroccan-hammam-treatment-steps-spa.webp"
                  alt={c.hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width:1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. RITUAL */}
      <section id="ritual" aria-labelledby="ritual-title" className="scroll-mt-28 bg-[#f3ecdf] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow>{c.ritual.eyebrow}</Eyebrow>
              <SectionTitle id="ritual-title">{c.ritual.title}</SectionTitle>
            </div>
            <p className="text-base leading-relaxed text-ink/85 lg:col-span-5">{c.ritual.why}</p>
          </div>
          <ol className="relative mt-10 grid gap-5 sm:grid-cols-3 lg:grid-cols-6">
            <span className="absolute inset-x-6 top-6 hidden h-0.5 bg-gold/50 lg:block" aria-hidden />
            {c.ritual.steps.map((step, i) => (
              <li key={step.title} className="relative">
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-primary font-display text-lg text-cream">
                  {i + 1}
                </span>
                <h3 className="mt-3 font-display text-base text-ink">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink/80">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. PRODUCTS: compact cards, each opening its own detail page */}
      <section id="products" aria-labelledby="products-title" className="scroll-mt-28 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Eyebrow>{c.products.eyebrow}</Eyebrow>
            <SectionTitle id="products-title">{c.products.title}</SectionTitle>
            <p className="mt-4 text-lg leading-relaxed text-ink/85">{c.products.intro}</p>
          </div>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {c.products.items.map((item) => {
              const meta = BENEFIT_PRODUCT_META[item.id];
              const href = benefitDetailPath(locale, meta.benefitSlug);
              return (
                <li key={item.id} id={item.id} className="scroll-mt-28">
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border-2 border-[#ece3d2] bg-white transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_18px_40px_-18px_rgba(62,74,46,0.35)]">
                    <Link href={href} className="relative block aspect-[4/3] overflow-hidden bg-[#efe5d3]">
                      <Image
                        src={meta.image}
                        alt={`${item.name} (${item.aka})`}
                        fill
                        sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, (max-width:1280px) 33vw, 25vw"
                        className="object-cover transition duration-700 group-hover:scale-[1.04]"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-display text-xl text-ink group-hover:text-primary">
                        <Link href={href}>{item.name}</Link>
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold text-ink/70">{item.aka}</p>
                      <p className="mt-3 line-clamp-4 text-[15px] leading-relaxed text-ink/85">{item.definition}</p>
                      <p className="mt-3 rounded-lg bg-[#f3ecdf] px-3 py-2 text-[13px] font-semibold text-primary">{item.role}</p>
                      <div className="mt-auto flex flex-col gap-2 pt-5">
                        <Link href={href} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-cream hover:bg-[#2f3a22]">
                          {c.detail.readBenefits}
                          <Arrow />
                        </Link>
                        <Link href={productPath(locale, meta.slug)} className="text-center text-[13px] font-bold text-primary hover:underline">
                          {c.products.labels.viewProduct}
                        </Link>
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 4. TOGETHER (table) */}
      <section id="together" aria-labelledby="together-title" className="scroll-mt-28 bg-[#f3ecdf] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>{c.together.eyebrow}</Eyebrow>
          <SectionTitle id="together-title">{c.together.title}</SectionTitle>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink/85">{c.together.intro}</p>
          <div className="mt-8 overflow-x-auto rounded-2xl border-2 border-[#e3d7c1] bg-white">
            <table className="w-full min-w-[560px] text-[15px]">
              <thead className="bg-primary text-cream">
                <tr>
                  {c.together.headers.map((h) => (
                    <th key={h} scope="col" className="px-5 py-4 text-start text-sm font-bold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#efe7d9]">
                {c.together.rows.map((r) => (
                  <tr key={r.product}>
                    <th scope="row" className="px-5 py-3.5 text-start font-bold text-ink">{r.product}</th>
                    <td className="px-5 py-3.5 text-ink/85">{r.role}</td>
                    <td className="px-5 py-3.5 text-ink/85">{r.when}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[15px] leading-relaxed text-ink/80">{c.together.note}</p>
        </div>
      </section>

      {/* 5. BUSINESS + HOW TO CHOOSE (merged, compact) */}
      <section id="business" aria-labelledby="business-title" className="scroll-mt-28 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Eyebrow>{c.business.eyebrow}</Eyebrow>
            <SectionTitle id="business-title">{c.business.title}</SectionTitle>
            <p className="mt-4 text-lg leading-relaxed text-ink/85">{c.business.intro}</p>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.business.points.map((p, i) => {
              const Icon = BUSINESS_ICONS[i % BUSINESS_ICONS.length];
              return (
                <li key={p.title} className="flex gap-4 rounded-2xl border-2 border-[#ece3d2] bg-white p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-cream">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-base text-ink">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink/80">{p.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>

          <h3 className="mt-14 font-display text-2xl text-ink">{c.choose.title}</h3>
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {c.choose.profiles.map((profile) => (
              <div key={profile.title} className="rounded-2xl bg-[#f3ecdf] p-5">
                <h4 className="font-display text-base text-ink">{profile.title}</h4>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {profile.products.map((id) => (
                    <li key={id}>
                      <Link
                        href={benefitDetailPath(locale, BENEFIT_PRODUCT_META[id].benefitSlug)}
                        className="inline-block rounded-full bg-white px-2.5 py-1 text-xs font-bold text-primary hover:bg-primary hover:text-cream"
                      >
                        {nameById[id]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href={contact} className={btnPrimary}>
              {c.business.ctaQuote}
              <Arrow />
            </Link>
            <Link href={privateLabel} className={btnSecondary}>{c.business.ctaPrivateLabel}</Link>
            <Link href={catalog} className={btnSecondary}>{c.business.ctaCatalog}</Link>
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <section id="faq" aria-labelledby="faq-title" className="scroll-mt-28 bg-[#f3ecdf] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <Eyebrow>{c.faq.eyebrow}</Eyebrow>
            <SectionTitle id="faq-title">{c.faq.title}</SectionTitle>
          </div>
          <div className="space-y-2.5 lg:col-span-8">
            {c.faq.items.map((f, i) => (
              <details key={f.question} open={i === 0} className="group rounded-2xl border-2 border-[#e3d7c1] bg-[#fbf8f2] px-5 py-4 open:bg-white">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-display text-base text-ink sm:text-lg">{f.question}</h3>
                  <ChevronDown className="h-5 w-5 shrink-0 text-primary transition group-open:rotate-180" aria-hidden />
                </summary>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink/85">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 7. RELATED GUIDES */}
      {related.length > 0 ? (
        <section aria-labelledby="articles-title" className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Eyebrow>{c.articles.eyebrow}</Eyebrow>
            <SectionTitle id="articles-title">{c.articles.title}</SectionTitle>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((post) => {
                const img = blogPostImage(post.frontmatter.slug, post.frontmatter.category);
                const href = blogPostPath(locale, post.frontmatter.slug);
                return (
                  <article key={post.frontmatter.slug} className="group flex flex-col overflow-hidden rounded-2xl border-2 border-[#ece3d2] bg-white transition hover:-translate-y-1 hover:shadow-lg">
                    <Link href={href} className="relative block aspect-[16/10] bg-[#efe5d3]">
                      <Image src={img.src} alt={img.alt} fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw" className="object-cover" />
                    </Link>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-display text-base leading-snug text-ink group-hover:text-primary">
                        <Link href={href}>{post.h1}</Link>
                      </h3>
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

      {/* 8. FINAL CTA */}
      <section className="px-4 pb-12 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-primary px-6 py-12 text-center sm:px-12 sm:py-16">
          <MoroccanPattern className="pointer-events-none absolute -bottom-12 -end-12 h-72 w-72 text-gold opacity-15" />
          <h2 className="relative mx-auto max-w-3xl font-display text-3xl leading-tight text-cream sm:text-4xl">{c.cta.title}</h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-lg text-cream/90">{c.cta.text}</p>
          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href={catalog} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-cream px-6 text-sm font-bold text-primary hover:bg-white">
              {c.cta.products}
              <Arrow />
            </Link>
            <Link href={contact} className="inline-flex min-h-12 items-center justify-center rounded-xl border-2 border-cream/50 px-6 text-sm font-bold text-cream hover:bg-cream/10">{c.cta.quote}</Link>
            <Link href={privateLabel} className="inline-flex min-h-12 items-center justify-center rounded-xl border-2 border-cream/50 px-6 text-sm font-bold text-cream hover:bg-cream/10">{c.cta.privateLabel}</Link>
          </div>
        </div>
      </section>

    </div>
  );
}
