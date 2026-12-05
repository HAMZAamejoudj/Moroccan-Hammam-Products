# Website audit and changes — December 2026

Branch: `seo-geo-expansion` (not merged, not deployed).
Audit date: 2026-12-05. Live site: https://www.moroccanhammamproducts.com (Next.js 16, App Router, static generation, deployed on Vercel per README).

## 1. Architecture found

- **Stack:** Next.js 16.4 (App Router, `cacheComponents`), React 19, Tailwind 4, markdown content via gray-matter/remark, Resend for the quote form.
- **i18n:** path prefixes `/en`, `/fr`, `/ar`; `app/[locale]` routes; `<html lang dir>` set per locale (Arabic RTL works). Legacy unprefixed routes 301 to `/en/...`.
- **Content sources:** pages in `content/pages/{en,fr,ar}/*.md`; blog in `content/blog/` (EN) and `content/blog/{fr,ar}/`; products as typed TS in `lib/products/data/{en,fr,ar}/`.
- **Metadata:** per-page canonical + reciprocal hreflang + x-default already implemented (`lib/i18n/*-metadata.ts`). Good.
- **Structured data:** Organization (sitewide), BreadcrumbList, Product, FAQPage, Article, HowTo, Service, AboutPage, ContactPage, LocalBusiness.

## 2. Problems found

### Technical
| Severity | Problem | Status |
|---|---|---|
| High | **No XML sitemap** (`/sitemap.xml` returned 4xx on the live site). | Fixed: `app/sitemap.ts` with hreflang alternates (93 URLs). |
| High | `robots.txt` had no `Sitemap:` line. | Fixed. |
| High | Product JSON-LD declared an `AggregateOffer` (`offerCount: "100+"`, `InStock`, `priceValidUntil`) with no price and nothing visible on the page. Against Google structured-data policy. | Fixed: removed. Product schema now carries name, description, url, real images only, brand, category. Note: without `offers`/reviews, Product markup is valid but not eligible for merchant rich results — that is the honest state until prices are published. |
| Medium | Organization `sameAs` contained placeholder strings ("[Instagram URL]"). | Fixed: only real URLs are emitted. |
| Medium | Article schema hard-coded `/en/` URL for FR/AR posts, `dateModified` = `datePublished`, no `inLanguage`, author typed as Person for a team byline. | Fixed: BlogPosting with localized URL, `inLanguage`, optional `updated` frontmatter, Organization author + publisher. |
| Medium | `/sitemap` and `/sitemap.html` redirected to `/en/sitemap`, which does not exist (404 chain). | Fixed: redirect to `/sitemap.xml`. |
| Medium | Blog markdown links to `/products/...` were not locale-prefixed (would 301 FR/AR readers to English). | Fixed in `lib/markdown.ts`. |
| Medium | Product pages had no links to blog content; blog posts had no product links → products only reachable via nav/catalog. | Fixed: `relatedArticles` section on product pages; new articles link to products. Existing six articles still need product links (see recommendations). |
| Low | Blog "related posts" = most recent 3, regardless of topic. | Fixed: same category first. |
| Low | Lint: 2 pre-existing errors (`setState` in effect: `FadeIn.tsx`, `useActiveLocale.ts`) and unused imports. | Not changed (pre-existing, unrelated). |
| Low | Root-level legacy redirect pages (`app/about/page.tsx` etc.) duplicate `next.config.ts` redirects. | Harmless; left. |

### Content and trust
See `04-owner-verification-checklist.md`. Main issues: contradictory MOQ and country counts, Agadir vs Marrakech workshop, unverified "organic / vegan / certified" claims, third-party brand names visible in product photos, ~130 open placeholders (`PLACEHOLDERS.md`), no author/team information, no testimonials.

### Not measurable from here
No Search Console, GA4, Bing or PageSpeed access was available in this session, so there is **no traffic, ranking or Core Web Vitals baseline** in this report. See `03-keyword-map-and-editorial-plan.md` §5 for the measurement plan.

## 3. What was built

### Catalog
- 8 new products × 3 languages = 24 new product pages: prickly pear scrub, coffee body scrub, Cyperus rotundus oil, henna powder, khol, foot cream, lip balm, hjar loban.
- New catalog categories (`lib/products/categories.ts`): Hammam essentials, Body scrubs, Botanical oils, Traditional Moroccan beauty, Foot and lip care, Traditional ingredients. The products index now groups products by category with anchor navigation (`/en/products#body-scrubs`), replacing the old hard-coded category cards (which linked several "categories" to the same product page).
- Product type extended (backward-compatible): `origin`, `documents`, `precautions`, `relatedArticles`, `photoPending`.
- Product pages now show a **Precautions** section, a **Related guides** section, product-specific origin and documents chips (no more blanket "100% Made in Morocco" on imported materials), and a note when photography is pending.
- Neutral placeholder image `public/images/products/photo-pending.webp` (no fake packaging); excluded from structured data.

### Content principles applied to new products
- Every unconfirmed fact = "Available on request" / "To be confirmed".
- No MOQ, price, certification, INCI, shelf life or lab result invented.
- Safety-sensitive items handled explicitly: khol (lead; US not permitted; EU colorant rules; supply only after document review), henna (PPD / black henna; US hair-only), Cyperus rotundus (no hair-removal claim; evidence questioned), hjar loban (incense only; imported resin), coffee scrub (no cellulite claim).

### Blog
4 new articles × 3 languages (12 files), bringing the blog to 10 articles per language:
1. `moroccan-cosmetic-supplier-documents` — What documents to request (Buying guides)
2. `moroccan-khol-safety-guide` — Khol composition, lead risk, rules
3. `moroccan-henna-powder-guide` — Henna uses and precautions
4. `cyperus-rotundus-oil-evidence` — Botanical identity and evidence

### UI copy
- Products trust bar: "100% Organic" → "Products sourced in Morocco"; "100% Cruelty-Free and Vegan" → "Specification sheets on request" (EN/FR/AR).
- Products hero: "Organic" removed.

## 4. Modified and created files

Created
- `app/sitemap.ts`
- `lib/products/categories.ts`
- `lib/products/data/{en,fr,ar}/new-products.ts`
- `public/images/products/photo-pending.webp`
- `content/blog/{,fr/,ar/}moroccan-cosmetic-supplier-documents.md`
- `content/blog/{,fr/,ar/}moroccan-khol-safety-guide.md`
- `content/blog/{,fr/,ar/}moroccan-henna-powder-guide.md`
- `content/blog/{,fr/,ar/}cyperus-rotundus-oil-evidence.md`
- `docs/seo/01-audit-and-changes.md`, `02-market-competitors-research.md`, `03-keyword-map-and-editorial-plan.md`, `04-owner-verification-checklist.md`

Modified
- `app/robots.ts` — sitemap + host
- `app/[locale]/products/[slug]/page.tsx` — category in Product schema
- `app/[locale]/blog/[slug]/page.tsx` — localized BlogPosting, topical related posts
- `components/pages/ProductsIndexPage.tsx` — category grouping and nav; conditional origin badge
- `components/pages/ProductDetailPage.tsx` — origin/documents chips, precautions, related guides, photo note
- `lib/products/types.ts` — new slugs and optional fields
- `lib/products/data/{en,fr,ar}/index.ts` — register new products
- `lib/schema.tsx` — Product (no fake offers), Organization (sameAs filter), BlogPosting
- `lib/content.ts` — optional `updated` frontmatter
- `lib/markdown.ts` — locale-prefix `/products` links
- `lib/i18n/messages.ts` — new UI strings, neutral trust/hero copy
- `next.config.ts` — `/sitemap` redirect

## 5. Validation performed
- `tsc --noEmit`: pass.
- `next build`: pass, 120 static pages (42 product pages, 30 blog pages). Built in a clean copy with Google Fonts stubbed (sandbox has no fonts.googleapis.com access); fonts are unchanged in the repo.
- Served the build and checked: all new URLs return 200 in EN/FR/AR; `robots.txt` and `sitemap.xml` correct; hreflang tags reciprocal on new product pages; Product JSON-LD has no offers and no placeholder image; FR blog links resolve to `/fr/products/...`; Arabic product page renders RTL.
- Not done: Rich Results Test / Schema validator against the live URL, Lighthouse/PageSpeed (no deployment), Search Console checks.
