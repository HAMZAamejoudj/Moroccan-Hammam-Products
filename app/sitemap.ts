import type { MetadataRoute } from "next";
import { locales, type Locale } from "@/lib/i18n/config";
import { getAllBlogPosts } from "@/lib/content";
import { getAllProductSlugs } from "@/lib/products";
import { absoluteUrl } from "@/lib/site-url";
import { BENEFIT_SLUGS } from "@/lib/benefits";

/**
 * XML sitemap with hreflang alternates for every localized URL.
 * Only URLs that actually exist in a locale are listed, so no empty
 * translations or English fallbacks are advertised to search engines.
 */

const STATIC_SEGMENTS = ["", "about", "benefits", "private-label", "products", "blog", "contact"];

function localizedUrl(locale: Locale, segment: string): string {
  return absoluteUrl(segment ? `/${locale}/${segment}` : `/${locale}`);
}

function alternates(available: Locale[], segment: string) {
  const languages: Record<string, string> = {};
  for (const l of available) languages[l] = localizedUrl(l, segment);
  if (available.includes("en")) languages["x-default"] = localizedUrl("en", segment);
  return { languages };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const all = [...locales] as Locale[];

  for (const segment of STATIC_SEGMENTS) {
    for (const locale of all) {
      entries.push({
        url: localizedUrl(locale, segment),
        alternates: alternates(all, segment),
      });
    }
  }

  for (const slug of getAllProductSlugs()) {
    const segment = `products/${slug}`;
    for (const locale of all) {
      entries.push({ url: localizedUrl(locale, segment), alternates: alternates(all, segment) });
    }
  }

  for (const slug of BENEFIT_SLUGS) {
    const segment = `benefits/${slug}`;
    for (const locale of all) {
      entries.push({ url: localizedUrl(locale, segment), alternates: alternates(all, segment) });
    }
  }

  // Blog: list a post only in the locales where its file exists.
  const postsByLocale = new Map<Locale, Map<string, string>>();
  for (const locale of all) {
    const map = new Map<string, string>();
    for (const post of getAllBlogPosts(locale)) {
      map.set(post.frontmatter.slug, post.frontmatter.updated ?? post.frontmatter.date);
    }
    postsByLocale.set(locale, map);
  }
  const slugs = new Set<string>();
  postsByLocale.forEach((m) => m.forEach((_, slug) => slugs.add(slug)));
  for (const slug of slugs) {
    const available = all.filter((l) => postsByLocale.get(l)?.has(slug));
    const segment = `blog/${slug}`;
    for (const locale of available) {
      const date = postsByLocale.get(locale)?.get(slug);
      entries.push({
        url: localizedUrl(locale, segment),
        lastModified: date ? new Date(date) : undefined,
        alternates: alternates(available, segment),
      });
    }
  }

  return entries;
}
