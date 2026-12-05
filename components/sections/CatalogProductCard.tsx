import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { MoroccanPattern } from "@/components/layout/MoroccanPattern";

/** Serializable card data, shared by the homepage and the client-side catalog. */
export type CatalogCardData = {
  slug: string;
  name: string;
  category: string;
  categoryLabel: string;
  description: string;
  image: { src: string; alt: string } | null;
  facts: { label: string; value: string }[];
  href: string;
  quoteHref: string;
  /** Lower-cased text used by the catalog search. */
  searchText: string;
};

/**
 * One card design for every product listing on the site:
 * fixed 4:3 image on the same ivory background, clamped text,
 * and CTAs pinned to the bottom so rows line up.
 */
export function CatalogProductCard({
  item,
  viewLabel,
  quoteLabel,
  photoSoonLabel,
  size = "md",
  priority = false,
}: {
  item: CatalogCardData;
  viewLabel: string;
  quoteLabel: string;
  photoSoonLabel: string;
  size?: "md" | "lg";
  priority?: boolean;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e8dfcf] bg-white shadow-[0_1px_2px_rgba(31,29,23,0.04)] transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_18px_40px_-18px_rgba(62,74,46,0.35)]">
      <Link
        href={item.href}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-[#f4ede1]"
        aria-label={item.name}
      >
        {item.image ? (
          <Image
            src={item.image.src}
            alt={item.image.alt}
            fill
            priority={priority}
            sizes={
              size === "lg"
                ? "(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                : "(max-width:480px) 100vw, (max-width:1024px) 50vw, (max-width:1536px) 33vw, 25vw"
            }
            className="object-cover object-center transition duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-gold">
            <MoroccanPattern className="h-24 w-24 opacity-60" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/50">
              {photoSoonLabel}
            </span>
          </div>
        )}
        <span className="absolute start-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary shadow-sm ring-1 ring-ink/5">
          {item.categoryLabel}
        </span>
      </Link>

      <div className={cn("flex flex-1 flex-col", size === "lg" ? "p-6 sm:p-7" : "p-5 sm:p-6")}>
        <h3
          className={cn(
            "font-display font-semibold leading-snug text-ink transition-colors group-hover:text-primary",
            size === "lg" ? "text-xl sm:text-2xl" : "text-lg sm:text-xl",
          )}
        >
          <Link href={item.href}>{item.name}</Link>
        </h3>
        <p
          className={cn(
            "mt-2.5 leading-relaxed text-ink/75 line-clamp-3",
            size === "lg" ? "text-[15px] sm:text-base" : "text-sm sm:text-[15px]",
          )}
        >
          {item.description}
        </p>

        {item.facts.length > 0 ? (
          <dl className="mt-4 space-y-1.5 border-t border-[#efe7d9] pt-4 text-[13px]">
            {item.facts.map((f) => (
              <div key={f.label} className="flex gap-2">
                <dt className="shrink-0 font-semibold text-ink/85">{f.label}:</dt>
                <dd className="truncate text-ink/65">{f.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        <div className="mt-auto grid grid-cols-2 gap-2.5 pt-5">
          <Link
            href={item.href}
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#d9cdb6] bg-white px-3 text-center text-[13px] font-bold text-ink transition hover:border-primary hover:text-primary"
          >
            {viewLabel}
          </Link>
          <Link
            href={item.quoteHref}
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-3 text-center text-[13px] font-bold text-cream transition hover:bg-[#2f3a22]"
          >
            {quoteLabel}
          </Link>
        </div>
      </div>
    </article>
  );
}
