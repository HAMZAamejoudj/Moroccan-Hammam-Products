"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/cn";
import type { CatalogUi } from "@/lib/i18n/catalog-ui";
import { CatalogProductCard, type CatalogCardData } from "./CatalogProductCard";

type Category = { id: string; title: string; description: string; count: number };

type Props = {
  items: CatalogCardData[];
  categories: Category[];
  ui: CatalogUi;
};

/** Normalise for accent-insensitive search (é → e, Arabic diacritics removed). */
function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ًͯ-ٟ]/g, "")
    .trim();
}

function CatalogView({
  items,
  categories,
  ui,
  initialCategory,
  initialQuery,
}: Props & { initialCategory: string; initialQuery: string }) {
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState(initialQuery);

  const syncUrl = (nextCategory: string, nextQuery: string) => {
    const params = new URLSearchParams();
    if (nextCategory !== "all") params.set("category", nextCategory);
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    const qs = params.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
  };

  const filtered = useMemo(() => {
    const terms = norm(query).split(/\s+/).filter(Boolean);
    return items.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!terms.length) return true;
      const hay = norm(item.searchText);
      return terms.every((t) => hay.includes(t));
    });
  }, [items, category, query]);

  const activeCategory = categories.find((c) => c.id === category);
  const isFiltered = category !== "all" || query.trim() !== "";

  const selectCategory = (id: string) => {
    setCategory(id);
    syncUrl(id, query);
  };
  const reset = () => {
    setCategory("all");
    setQuery("");
    syncUrl("all", "");
  };

  return (
    <div>
      {/* Search + filters */}
      <div className="rounded-2xl border border-[#e8dfcf] bg-white p-4 shadow-sm sm:p-5">
        <div className="relative">
          <label htmlFor="catalog-search" className="sr-only">
            {ui.searchLabel}
          </label>
          <Search className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/40" aria-hidden />
          <input
            id="catalog-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              syncUrl(category, e.target.value);
            }}
            placeholder={ui.searchPlaceholder}
            className="h-13 w-full rounded-xl border border-[#e3d7c1] bg-[#fbf8f2] ps-12 pe-12 text-base text-ink placeholder:text-ink/40 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                syncUrl(category, "");
              }}
              className="absolute end-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-ink/50 hover:bg-stone-100 hover:text-ink"
              aria-label={ui.clearSearch}
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={ui.categoriesLabel}>
          {[{ id: "all", title: ui.all, count: items.length }, ...categories].map((c) => {
            const active = category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => selectCategory(c.id)}
                aria-pressed={active}
                className={cn(
                  "inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition",
                  active
                    ? "border-primary bg-primary text-cream"
                    : "border-[#e3d7c1] bg-white text-ink/80 hover:border-primary hover:text-primary",
                )}
              >
                {c.title}
                <span className={cn("text-xs", active ? "text-cream/70" : "text-ink/40")}>{c.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Status line */}
      <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          {activeCategory ? (
            <>
              <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">{activeCategory.title}</h2>
              <p className="mt-1 max-w-3xl text-[15px] text-ink/75">{activeCategory.description}</p>
            </>
          ) : (
            <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">{ui.all}</h2>
          )}
        </div>
        <div className="flex items-center gap-4">
          <p className="text-sm font-medium text-ink/75" aria-live="polite">
            {ui.results.replace("{count}", String(filtered.length))}
          </p>
          {isFiltered ? (
            <button type="button" onClick={reset} className="text-sm font-bold text-primary underline-offset-4 hover:underline">
              {ui.reset}
            </button>
          ) : null}
        </div>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-6 min-[520px]:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {filtered.map((item, i) => (
            <CatalogProductCard
              key={item.slug}
              item={item}
              priority={i < 3}
              viewLabel={ui.viewProduct}
              quoteLabel={ui.quote}
              photoSoonLabel={ui.photoSoon}
            />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-[#d9cdb6] bg-white px-6 py-16 text-center">
          <p className="font-display text-xl font-semibold text-ink">{ui.noResultsTitle}</p>
          <p className="mx-auto mt-2 max-w-md text-[15px] text-ink/75">{ui.noResultsText}</p>
          <button
            type="button"
            onClick={reset}
            className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-primary px-6 text-sm font-bold text-cream hover:bg-[#2f3a22]"
          >
            {ui.reset}
          </button>
        </div>
      )}
    </div>
  );
}

/** Reads ?category= and ?q= so homepage category links open a filtered catalog. */
function CatalogWithParams(props: Props) {
  const params = useSearchParams();
  const raw = params.get("category") ?? "all";
  const initialCategory = props.categories.some((c) => c.id === raw) ? raw : "all";
  const initialQuery = params.get("q") ?? "";
  return (
    // No `key`: the URL is kept in sync with history.replaceState while typing,
    // and remounting on every change would drop input focus. Initial values only.
    <CatalogView
      {...props}
      initialCategory={initialCategory}
      initialQuery={initialQuery}
    />
  );
}

export function ProductCatalog(props: Props) {
  return <CatalogWithParams {...props} />;
}

/** Server-safe fallback: the full, unfiltered catalog (what crawlers see). */
export function ProductCatalogStatic(props: Props) {
  return <CatalogView {...props} initialCategory="all" initialQuery="" />;
}
