"use client";

import { usePathname } from "next/navigation";

/**
 * Hides its children on pages that render their own closing CTA
 * (the homepage and the products catalog), to avoid two stacked CTA bands.
 */
export function HideOnRoutes({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "";
  if (/^\/(en|fr|ar)(\/products)?\/?$/.test(pathname)) return null;
  return <>{children}</>;
}
