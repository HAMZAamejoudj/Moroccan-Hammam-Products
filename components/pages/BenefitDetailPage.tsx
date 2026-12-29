import Image from "next/image";
import Link from "next/link";
import { Archive, BookOpenCheck, CircleCheck, FlaskConical, Hand, Info, Leaf, ListOrdered, TriangleAlert } from "lucide-react";
import {
  homePath,
  localeDirection,
  localePagePath,
  productPath,
  type Locale,
} from "@/lib/i18n/config";
import { getNavLabels } from "@/lib/i18n/messages";
import {
  BENEFITS_REFERENCES,
  BENEFIT_PRODUCT_META,
  benefitDetailPath,
  type BenefitProduct,
  type BenefitProductId,
  type BenefitsContent,
} from "@/lib/benefits";
import { MoroccanPattern } from "@/components/layout/MoroccanPattern";
import { Arrow, Eyebrow, RefLinks, btnPrimary, btnSecondary } from "@/components/sections/benefits-ui";

function Block({
  icon: Icon,
  title,
  children,
  tone = "default",
}: {
  icon: typeof Leaf;
  title: string;
  children: React.ReactNode;
  tone?: "default" | "warning";
}) {
  const warning = tone === "warning";
  return (
    <section
      className={
        warning
          ? "rounded-2xl border-2 border-amber-200 bg-amber-50/70 p-6"
          : "rounded-2xl border-2 border-[#ece3d2] bg-white p-6"
      }
    >
      <h2 className="flex items-center gap-3 font-display text-xl text-ink">
        <span
          className={
            warning
              ? "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800"
              : "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-cream"
          }
        >
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        {title}
      </h2>
      <div className="mt-4 text-base leading-relaxed text-ink/85">{children}</div>
    </section>
  );
}

export function BenefitDetailPage({
  locale,
  id,
  item,
  content: c,
}: {
  locale: Locale;
  id: BenefitProductId;
  item: BenefitProduct;
  content: BenefitsContent;
}) {
  const meta = BENEFIT_PRODUCT_META[id];
  const nav = getNavLabels(locale);
  const dir = localeDirection(locale);
  const L = c.products.labels;
  const D = c.detail;
  const h1 = D.h1.replace("{name}", item.name);
  const storage = c.storage.items[meta.storageIndex];
  const stepLabel = meta.step ? D.ritualStep.replace("{n}", String(meta.step)) : D.optionalStep;
  const stepTitle = meta.step ? c.ritual.steps[meta.step - 1]?.title : undefined;
  const quoteHref = `${localePagePath(locale, "contact")}?product=${meta.slug}`;
  const others = c.products.items.filter((p) => p.id !== id);
  const usedRefs = (item.refs ?? []).map((n) => ({ n, ...BENEFITS_REFERENCES[n - 1] })).filter((r) => r.url);

  return (
    <div className="bg-transparent text-ink" dir={dir} lang={locale}>
      {/* Hero */}
      <header className="relative overflow-hidden pt-28 pb-12 sm:pt-32">
        <MoroccanPattern className="pointer-events-none absolute -end-16 -top-6 h-[20rem] w-[20rem] text-gold opacity-[0.06]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-sm font-medium text-ink/70">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link prefetch={false} href={homePath(locale)} className="hover:text-primary">{nav.home}</Link></li>
              <li aria-hidden>/</li>
              <li><Link prefetch={false} href={localePagePath(locale, "benefits")} className="hover:text-primary">{c.breadcrumb}</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="font-bold text-primary">{item.name}</li>
            </ol>
          </nav>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-[#efe5d3] shadow-[0_30px_60px_-30px_rgba(62,74,46,0.5)] ring-1 ring-gold/25">
                <Image src={meta.image} alt={`${item.name} (${item.aka})`} fill priority sizes="(max-width:1024px) 100vw, 40vw" className="object-cover" />
              </div>
            </div>
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-xs font-bold text-cream rtl:text-sm">
                <ListOrdered className="h-4 w-4" aria-hidden />
                {stepLabel}
                {stepTitle ? ` · ${stepTitle}` : ""}
              </span>
              <h1 className="mt-4 font-display text-4xl leading-[1.1] text-ink [text-wrap:balance] sm:text-5xl">{h1}</h1>
              <p className="mt-2 text-sm font-semibold text-ink/70">{item.aka}</p>
              <p className="mt-6 border-s-4 border-gold ps-5 text-xl font-medium leading-relaxed text-ink">{item.definition}</p>

              <dl className="mt-7 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-transparent p-4">
                  <dt className="text-xs font-bold uppercase tracking-wider text-accent rtl:text-sm rtl:tracking-normal">{L.role}</dt>
                  <dd className="mt-1 font-semibold text-ink">{item.role}</dd>
                </div>
                <div className="rounded-xl bg-transparent p-4">
                  <dt className="text-xs font-bold uppercase tracking-wider text-accent rtl:text-sm rtl:tracking-normal">{L.whoFor}</dt>
                  <dd className="mt-1 font-semibold text-ink">{item.whoFor}</dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link prefetch={false} href={productPath(locale, meta.slug)} className={btnPrimary}>
                  {L.viewProduct}
                  <Arrow />
                </Link>
                <Link prefetch={false} href={quoteHref} className={btnSecondary}>{L.quote}</Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Details */}
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-2">
          <Block icon={Leaf} title={L.traditional}>
            <p>{item.traditional}</p>
          </Block>
          <Block icon={FlaskConical} title={L.properties}>
            <ul className="space-y-2.5">
              {item.properties.map((p) => (
                <li key={p} className="flex gap-3">
                  <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </Block>
          <Block icon={Hand} title={L.howTo}>
            <p>{item.howTo}</p>
          </Block>
          {storage ? (
            <Block icon={Archive} title={D.storage}>
              <p>{storage.text}</p>
              <p className="mt-2 text-sm text-ink/75">{c.storage.note}</p>
            </Block>
          ) : null}
          {item.precautions ? (
            <Block icon={TriangleAlert} title={L.precautions} tone="warning">
              <p>{item.precautions}</p>
            </Block>
          ) : null}
          {item.evidence ? (
            <Block icon={Info} title={L.evidence}>
              <p>
                {item.evidence}
                <RefLinks refs={item.refs} />
              </p>
              {usedRefs.length ? (
                <ol className="mt-4 space-y-1.5 border-t-2 border-[#efe7d9] pt-4 text-sm text-ink/80" dir="ltr">
                  {usedRefs.map((r) => (
                    <li key={r.n} id={`ref-${r.n}`}>
                      <span className="font-bold">[{r.n}]</span>{" "}
                      <a href={r.url} target="_blank" rel="noopener noreferrer" className="underline decoration-gold/60 underline-offset-2 hover:text-primary">
                        {r.label}
                      </a>
                    </li>
                  ))}
                </ol>
              ) : null}
            </Block>
          ) : null}
        </div>

        {/* CTA */}
        <section className="relative mt-12 overflow-hidden rounded-[28px] bg-primary px-6 py-10 sm:px-10">
          <MoroccanPattern className="pointer-events-none absolute -bottom-10 -end-10 h-56 w-56 text-gold opacity-15" />
          <div className="relative grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <h2 className="font-display text-2xl text-cream sm:text-3xl">{D.ctaTitle}</h2>
              <p className="mt-2 text-base text-cream/90">{D.ctaText}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
              <Link prefetch={false} href={quoteHref} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-cream px-6 text-sm font-bold text-primary hover:bg-white">
                {c.cta.quote}
                <Arrow />
              </Link>
            </div>
          </div>
        </section>

        {/* Other products */}
        <section aria-labelledby="others-title" className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>{c.products.eyebrow}</Eyebrow>
              <h2 id="others-title" className="mt-2 font-display text-2xl text-ink sm:text-3xl">{D.otherProducts}</h2>
            </div>
            <Link prefetch={false} href={localePagePath(locale, "benefits")} className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline">
              <BookOpenCheck className="h-4 w-4" aria-hidden />
              {D.backToAll}
            </Link>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {others.map((o) => {
              const m = BENEFIT_PRODUCT_META[o.id];
              return (
                <li key={o.id}>
                  <Link prefetch={false} href={benefitDetailPath(locale, m.benefitSlug)} className="group block overflow-hidden rounded-2xl border-2 border-[#ece3d2] bg-white">
                    <div className="relative aspect-square bg-[#efe5d3]">
                      <Image src={m.image} alt={o.name} fill sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 16vw" className="object-cover transition duration-500 group-hover:scale-105" />
                    </div>
                    <p className="flex items-center gap-1.5 p-3 font-display text-sm text-ink group-hover:text-primary">
                      {o.name}
                    </p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
