# Benefits page redesign: report (December 2026)

Pages: `/en/benefits`, `/fr/benefits`, `/ar/benefits`. Branch `seo-geo-expansion`, not deployed.

## 1. Design changes
- New editorial layout in the site's ivory/cream system; deep green only for the ritual explanation, buttons and the final CTA.
- 10 sections: hero with breadcrumb and "In short" answer box, six-step ritual timeline, seven product stories, combined-use flow and table, B2B section, buying guide by business type, storage table, FAQ accordion, related guides, final CTA, and a numbered reference list.
- Product stories alternate image left and right, with a sticky photo on desktop, a pull-quote definition, labelled blocks, amber precautions and an "evidence" note with reference links. They are deliberately not identical cards.
- Authentic existing photography only (`/images/benefits/*`, blog and product photos).
- The sitewide CTA band is hidden on this page because it now has its own final CTA.

## 2. Content
- Structured content per locale in `lib/benefits/{en,fr,ar}.ts` (types in `types.ts`). The Markdown files now hold only SEO title and description.
- Seven products: black soap, kessa, ghassoul, argan oil, rose water, nila, aker fassi. Each has a definition, traditional use, cosmetic properties, how to use it, its role in the ritual, who it suits, precautions, evidence and product and quote links.
- Traditional use is kept separate from documented properties. Where evidence is weak (black soap, nila, aker fassi, rose water) the page says so.
- Removed from the old page as unverifiable: "€40 to €90" treatment prices, "1 kit for every 4 to 6 treatments", "40 to 60 g per treatment", and the bracketed shelf-life placeholders.
- 12 FAQs, mirrored exactly in the FAQPage structured data.

## 3. Target keywords (intent mapping)
No keyword tool or Search Console access was available, so there is **no volume or difficulty data**. The mapping is based on intent and existing site architecture. Validate in Search Console after launch.

| Keyword (EN) | FR | AR | Intent | Where it belongs |
|---|---|---|---|---|
| moroccan hammam products (benefits) | produits hammam marocain bienfaits | منتجات الحمام المغربي فوائد | Informational | **This page** (H1, title) |
| moroccan hammam ritual / how it works | rituel hammam marocain | طقس الحمام المغربي | Informational | **This page** (ritual section); protocol details in the treatment-steps blog post |
| moroccan black soap benefits / how to use | bienfaits savon noir | فوائد الصابون البلدي | Informational | **This page** (#black-soap); quality buying in the black soap guide |
| beldi soap benefits | savon beldi | الصابون البلدي | Informational | This page (aka line, H3) |
| kessa glove benefits / what does it do | gant kessa utilisation | فائدة الكيس | Informational | **This page**; fabrics and grades in the kessa guide |
| ghassoul / rhassoul clay benefits, uses | ghassoul bienfaits / rhassoul | فوائد الغاسول | Informational | **This page**; wholesale grades in the ghassoul guide |
| ghassoul vs other clays | ghassoul différence argile | الفرق بين الغاسول والطين | Informational | This page (FAQ) |
| moroccan argan oil benefits (skin) | huile d'argan bienfaits | فوائد زيت الأركان | Informational | This page (#argan-oil) |
| moroccan rose water uses | eau de rose utilisation | ماء الورد استعمال | Informational | This page (#rose-water) |
| nila powder / aker fassi | nila / aker fassi | النيلة / العكر الفاسي | Informational | This page |
| traditional moroccan body scrub | gommage marocain traditionnel | تقشير مغربي تقليدي | Informational | This page (ritual and kessa); scrub products in the catalog |
| moroccan hammam products wholesale | produits hammam en gros | منتجات الحمام بالجملة | Commercial | **Homepage / Products page**: this page only links to them |

## 4. Technical SEO
- One H1 per locale; H2 per section, H3 per product, step, card and FAQ question.
- Unique localized title and meta description (`content/pages/<locale>/benefits.md`).
- Canonical and reciprocal hreflang (en/fr/ar plus x-default) confirmed in rendered HTML. Already listed in `sitemap.xml`.
- Structured data: WebPage (with `about` entities and `inLanguage`), BreadcrumbList and FAQPage (12 questions, identical to the visible ones). The sitewide Organization schema is unchanged. Old HowTo markup was removed: Google no longer shows HowTo rich results, and the steps are visible content anyway. FAQ rich results are not promised.
- All content is server-rendered (FAQ answers sit in `<details>` in the HTML).
- Images use `next/image` with sizes; only the hero is `priority`.
- Verified: production build passes; 3 locales return 200; 26 to 27 internal links per locale, 0 broken; 0 broken images; 0 console errors; no horizontal overflow at 390 px; RTL correct.

## 5. Internal links added
Each product links to its product page and to a pre-filled quote (`/contact?product=…`). The page also links to the Products catalog, Private Label and Contact, and to four blog guides (treatment steps, black soap, kessa, ghassoul). The "Wholesale solutions" hero button scrolls to the B2B section: **there is no dedicated Wholesale page on the site.**

## 6. Needs business verification
- [ ] **Nila composition.** Is it plant indigo (*Indigofera*) or a mineral or synthetic blue? The product page currently says "mineral indigo" and "skin brightening": both need correcting or evidence.
- [ ] **Aker fassi composition.** What exactly is in it (poppy petals? pomegranate? clay dish?) and are the colorants permitted for lips in target markets?
- [ ] **Rose water.** Is it truly steam-distilled *Rosa damascena* from the Kelaat M'Gouna / Dades area? Preserved or unpreserved?
- [ ] **Ghassoul.** Confirm it is genuine Jbel Ghassoul clay meeting the Moroccan >90% stevensite rule, and supply a spec sheet.
- [ ] **Argan oil.** Confirm cosmetic (unroasted) grade, and supply a COA.
- [ ] Shelf life of each product, for labels and spec sheets (the page intentionally gives none).
- [ ] Does the business want a dedicated **Wholesale** page? Several briefs refer to one, but it does not exist.
- [ ] Optional: a real author or reviewer (name and role) to show on educational pages.
