import { FaqItem } from "./parse";
import { SiteConfig } from "./site-config";
import { BlogFrontmatter } from "./content";
import { absoluteUrl, SITE_ORIGIN } from "./site-url";

export function organizationSchema(config: SiteConfig) {
  const sameAs = [
    config.social.instagram,
    config.social.facebook,
    config.social.linkedin,
  ].filter((u): u is string => typeof u === "string" && /^https?:\/\//.test(u));
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: config.brand_name,
    url: `${SITE_ORIGIN}/`,
    logo: absoluteUrl("/logo.webp"),
    address: {
      "@type": "PostalAddress",
      streetAddress: config.office_address,
      addressLocality: config.address_locality ?? "Marrakech",
      postalCode: config.postal_code ?? "40000",
      addressCountry: "MA",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: config.phone,
      contactType: "sales",
      availableLanguage: ["English", "French", "Arabic"],
    },
    // Only real URLs: placeholder strings such as "[Instagram URL]" are dropped.
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Moroccan Hammam Products",
    url: `${SITE_ORIGIN}/`,
  };
}

export function breadcrumbSchema(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: FaqItem[]) {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

export function howToSchema(name: string, steps: string[]) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    step: steps.map((text, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      text,
    })),
  };
}

export function articleSchema(
  fm: BlogFrontmatter,
  headline: string,
  image: string,
  locale: string = "en",
) {
  // Authors are currently a team byline, so describe them as an Organization
  // rather than inventing a Person.
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline,
    description: fm.meta_description,
    inLanguage: locale,
    author: {
      "@type": "Organization",
      name: fm.author,
      url: `${SITE_ORIGIN}/`,
    },
    publisher: {
      "@type": "Organization",
      name: "Moroccan Hammam Products",
      logo: { "@type": "ImageObject", url: absoluteUrl("/logo.webp") },
    },
    datePublished: fm.date,
    dateModified: fm.updated ?? fm.date,
    image: absoluteUrl(image),
    mainEntityOfPage: absoluteUrl(`/${locale}/blog/${fm.slug}`),
  };
}

export function serviceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Private label hammam products",
    provider: {
      "@type": "Organization",
      name: "Moroccan Hammam Products",
    },
    areaServed: "Worldwide",
    serviceType: "Cosmetic manufacturing and private label",
  };
}

export function productSchema(
  product: {
    h1: string;
    meta_description: string;
    images: { src: string }[];
    slug: string;
    photoPending?: boolean;
  },
  url: string,
  categoryName?: string,
) {
  // No Offer / AggregateOffer: the site publishes no prices, stock levels or
  // offer counts, and structured data must match visible content.
  // Placeholder images are not real product photos, so they are left out.
  const images = product.photoPending
    ? []
    : product.images.map((img) => absoluteUrl(img.src));
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.h1,
    description: product.meta_description,
    url: absoluteUrl(url),
    ...(images.length ? { image: images } : {}),
    brand: {
      "@type": "Brand",
      name: "Moroccan Hammam Products",
    },
    ...(categoryName ? { category: categoryName } : {}),
  };
}

export function aboutPageSchema(headline: string) {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: headline,
    url: absoluteUrl("/en/about"),
  };
}

export function contactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: absoluteUrl("/en/contact"),
  };
}

export function localBusinessSchema(config: SiteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: config.brand_name,
    telephone: config.phone,
    email: config.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: config.office_address,
      addressLocality: config.address_locality ?? "Marrakech",
      addressCountry: "MA",
    },
    openingHours: config.hours,
  };
}

export function JsonLd({ data }: { data: object | object[] | null }) {
  if (!data) return null;
  const payload = Array.isArray(data) ? data : [data];
  return (
    <>
      {payload.map((item, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </>
  );
}
