# Owner verification checklist

Nothing on this list should be published as fact until the owner confirms it in writing.
When an item is confirmed, update the source file named in the "Where" column and tick it here.

Status as of 2026-12-05.

## A. Contradictions found on the live site and in the code

| # | Issue | Where | What we need |
|---|---|---|---|
| A1 | Countries served: home page says **50+**, About page says **40+**. | `content/pages/en/home.md`, `content/pages/en/about.md` (+ FR/AR) | One verified number, or remove the number. |
| A2 | Black soap bulk MOQ: FAQ says **25 kg**, product card says **from 5 kg**. | `content/pages/*/home.md`, `lib/products/data/*/black-soap.ts` | The real MOQ per format. |
| A3 | Oil MOQ: FAQ says **5 L**, product card says **from 1 L**; argan product page says **5 L bulk / 300 units** while private-label page says **500 units per SKU**. | home, argan-oil, private-label | One MOQ policy. |
| A4 | Product photos show other brand names on labels: **"Moroccan Organica"** (product-20, also a competitor name), **"ARGAMARA"** (product-17, product-21), **"SAHARA GLOW"** (product-07), **"Moroccan Harvest"** (product-13), **"Organica Group"** labels on bulk tubs. | `public/images/products/*`, alt texts in `lib/products/data/*` | Are these your own brands, white-label clients, or third-party goods? If clients' brands, get written permission or replace the photos. |
| A5 | Products index trust bar claimed **"100% Organic"** and **"100% Cruelty-Free and Vegan"**. | `lib/i18n/messages.ts` | **Changed** to neutral, verifiable wording. Restore only with certificates (organic) and per-product evidence (vegan: lip balm may contain beeswax). |
| A6 | Product schema advertised an **AggregateOffer** with `offerCount: "100+"`, `InStock` and `priceValidUntil` but no price. | `lib/schema.tsx` | **Removed** (not visible on page, not supported). Add `Offer` only if you publish real prices. |
| A7 | Organization schema `sameAs` contained placeholder text "[Instagram URL]" etc. | `content/site.md` | Real social URLs. Placeholders are now filtered out of the schema. |
| A9 | **Manufacturing location conflict:** black soap product page says "produced in our **Agadir** workshop" and "export from Agadir" (origin spec: Agadir, Souss-Massa); About page and `site.md` say the workshop is in **Marrakech**. | `lib/products/data/*/black-soap.ts`, `content/pages/*/about.md` | Where is each product made? Which address is the operational one? |
| A10 | Products index hero said "Our **Organic** Moroccan Beauty Products". | `lib/i18n/messages.ts` | **Changed** to "Our Moroccan Hammam and Beauty Products" (FR/AR too). |
| A8 | Detail pages showed **"100% Made in Morocco"** on every product, including imported materials. | `components/pages/ProductDetailPage.tsx` | Now hidden when a product has its own `origin` (coffee, frankincense, cyperus). Confirm origin for every existing product. |

## B. Business facts to confirm

- [ ] Legal company name, registration (RC / ICE) and the one address to publish (site shows "Marrakech, Morocco" only).
- [ ] Is there a production workshop? Where? Who owns it (own facility vs partner)? About page says black soap is "made in our Marrakech workshop".
- [ ] Sourcing regions actually used (argan: Souss-Massa/Taroudant? ghassoul: Missour/Moulouya? rose: Kelaat M'Gouna?).
- [ ] Certificates actually held: ONSSA authorisation, ISO 22716, organic (Ecocert / USDA / EU), Chamber of Commerce. Copies needed for any claim.
- [ ] "Certified" argan and "certified laboratory quality" claims on the home page: which certificate, which lab?
- [ ] Documents you can really supply per product: COA (every batch?), SDS, INCI, EUR.1, certificate of origin.
- [ ] Lead times: in-stock 3–7 days, private label 2–4 weeks — confirm.
- [ ] Quote response time: 24–48 h vs 48 h (both appear).
- [ ] Payment methods offered.
- [ ] Founder / team names, roles and photos for About page and author bylines.
- [ ] Real client testimonials (with permission) — none are published now.
- [ ] Relationship with moroccanbeautywholesale.com (same owner?).
- [ ] Google Search Console, GA4 and Bing Webmaster access for baseline data.

## C. Existing product claims to review

These were already published before this work. They are not changed yet because they need your decision:

- [ ] Argan: "UNESCO-protected biosphere" (true for the Arganeraie region, but is your supply from inside it?), "acidity < 0.8%", "gas chromatography with every batch", "guaranteed cold-chain and nitrogen-flushed packaging", "over 1,000 mg/kg vitamin E… highest of any plant oil", "1,000 kg fruit for 1 L oil" — need lab data or softer wording.
- [ ] Argan benefit "sinks rapidly into the dermis" — cosmetic products act on the epidermis; reword.
- [ ] Nila: "royal Saharan mineral indigo powder for skin brightening and tone correction" — nila is plant indigo, and "brightening / tone correction" are claims that need evidence.
- [ ] Aker fassi: described as "poppy petal and pomegranate powder" — confirm composition; lip/cheek tint means colorant rules apply.
- [ ] Rose water: "steam-distilled Damask rose from Kelaat M'Gouna" — confirm source.
- [ ] Kessa: fabric composition and sizes (blog placeholders `[X × Y cm]`).
- [ ] All open placeholders listed in `PLACEHOLDERS.md` (about, contact, home, private-label, blog).

## D. New products (December 2026) — facts needed

All eight pages are live in the code with "Available on request" / "To be confirmed" where data is missing.

| Product | Needed from owner |
|---|---|
| Prickly pear scrub | Full INCI; is prickly pear present as seed oil, extract or fragrance? exfoliant (sugar, salt, seed powder?); formats; shelf life; photos |
| Coffee body scrub | Full INCI; coffee origin; formats; shelf life; photos |
| Cyperus rotundus oil | Confirm species (supplied as "Cuprus Rotudus"); essential oil or maceration? carrier oil; INCI name; plant origin; COA/SDS; allergen data; photos |
| Henna powder | Purity (100% *Lawsonia inermis*?), origin region, mesh size, any heavy-metal results; intended market and use; photos |
| Moroccan khol | **Blocking:** full INCI and accredited lab heavy-metal results (Pb, Sb, As, Cd, Hg) per batch. Do not market to US. EU only with permitted colorants, safety assessment and Responsible Person. Photos |
| Foot cream | Full INCI, key ingredients, formats, PAO/shelf life; photos |
| Lip balm | Full INCI per variant, vegan status, packaging (tube/stick/tin); photos |
| Hjar loban | Confirm it is frankincense (Boswellia) and which species; country of origin; grade; intended use = incense only; photos |

## E. Photography checklist (new products)

For each of the eight products: 1 clean packshot on white or marble (min. 1600 px wide), 1 texture/close-up, 1 bulk format shot, 1 in-use shot (spa or retail). Name files `prickly-pear-scrub-01.webp` etc. and replace `/images/products/photo-pending.webp` in `lib/products/data/*/new-products.ts`, then remove `photoPending: true`.

Blog hero images are also missing for the four new articles (they fall back to category images): add `public/images/blog/<slug>.webp` and register in `lib/images.ts → blogSlugHero`.
