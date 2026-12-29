import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const root = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/", destination: "/en", permanent: true },
      { source: "/about", destination: "/en/about", permanent: true },
      { source: "/benefits", destination: "/en/benefits", permanent: true },
      { source: "/private-label", destination: "/en/private-label", permanent: true },
      { source: "/products", destination: "/en/products", permanent: true },
      { source: "/products/argan-and-prickly-pear-oil", destination: "/en/products/argan-oil", permanent: true },
      { source: "/products/rose-water-nila-aker-fassi", destination: "/en/products/rose-water", permanent: true },
      { source: "/:locale(en|fr|ar)/products/argan-and-prickly-pear-oil", destination: "/:locale/products/argan-oil", permanent: true },
      { source: "/:locale(en|fr|ar)/products/rose-water-nila-aker-fassi", destination: "/:locale/products/rose-water", permanent: true },
      { source: "/products/:slug", destination: "/en/products/:slug", permanent: true },
      { source: "/index.html", destination: "/en", permanent: true },
      { source: "/about.html", destination: "/en/about", permanent: true },
      { source: "/case-study.html", destination: "/en", permanent: true },
      { source: "/case-study-details.html", destination: "/en", permanent: true },
      { source: "/blog.html", destination: "/en/blog", permanent: true },
      { source: "/blog-details.html", destination: "/en/blog", permanent: true },
      { source: "/blog", destination: "/en/blog", permanent: true },
      { source: "/blog/:slug", destination: "/en/blog/:slug", permanent: true },
      { source: "/contact.html", destination: "/en/contact", permanent: true },
      { source: "/contact", destination: "/en/contact", permanent: true },
      { source: "/sitemap.html", destination: "/sitemap.xml", permanent: true },
      { source: "/sitemap", destination: "/sitemap.xml", permanent: true },
      { source: "/attorney.html", destination: "/en/contact", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=2592000",
          },
        ],
      },
      {
        source: "/:logo(logo.*\\.webp)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=2592000",
          },
        ],
      },
    ];
  },
  turbopack: {
    root,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
