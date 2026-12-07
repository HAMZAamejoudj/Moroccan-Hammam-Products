"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { siteLogo } from "@/lib/images";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { LocaleSwitcher } from "@/components/i18n/LocaleSwitcher";
import { homePath, localeDirection } from "@/lib/i18n/config";
import { useActiveLocale } from "@/components/i18n/useActiveLocale";
import { getHomeUi, getNavItems, getNavLabels } from "@/lib/i18n/messages";
import { Menu, X } from "lucide-react";

export function Header({ brandName }: { brandName: string }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const activeLocale = useActiveLocale();
  const ui = getHomeUi(activeLocale);
  const nav = getNavItems(activeLocale);
  const navAria = getNavLabels(activeLocale).mainNav;

  return (
    <header
      suppressHydrationWarning
      dir={localeDirection(activeLocale)}
      lang={activeLocale}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        solid
          ? "border-white/70 bg-white/85 shadow-md backdrop-blur-xl"
          : "border-white/50 bg-white/65 shadow-sm backdrop-blur-xl",
      )}
    >
      <div
        suppressHydrationWarning
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 md:gap-6 md:py-2"
      >
        <div className="flex flex-1 items-center justify-start">
          <Link
            href={homePath(activeLocale)}
            className="flex shrink-0 items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Image
              src={siteLogo.src}
              alt={`${brandName} — ${siteLogo.alt}`}
              width={siteLogo.width}
              height={siteLogo.height}
              className={cn(
                "w-auto object-contain object-left transition-all duration-300 rtl:object-right",
                solid ? "h-14 md:h-[4.5rem]" : "h-16 md:h-[5.5rem]",
              )}
              priority
            />
          </Link>
        </div>

        <nav
          className="hidden items-center justify-center gap-6 md:flex lg:gap-8"
          aria-label={navAria}
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-bold tracking-wide text-ink transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div suppressHydrationWarning className="flex flex-1 items-center justify-end gap-3">
          <LocaleSwitcher className="hidden sm:flex" />
          <div className="hidden md:block">
            <Button
              href="/contact"
              variant="primary"
              className="font-bold"
            >
              {ui.headerRequestQuote}
            </Button>
          </div>
          <button
            type="button"
            className="inline-flex rounded-md border border-gold/40 bg-cream p-2 text-ink md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{ui.menu}</span>
            <span aria-hidden className="flex items-center justify-center">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </span>
          </button>
        </div>
      </div>
      <div
        id="mobile-nav"
        hidden={!open}
        suppressHydrationWarning
        className="border-t border-gold/20 bg-cream px-4 pb-4 md:hidden"
      >
        <ul className="flex flex-col gap-2 pt-2">
          <li className="pb-2 sm:hidden">
            <LocaleSwitcher className="w-full justify-center" />
          </li>
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block py-2 text-sm font-bold text-ink"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <Button href="/contact" className="w-full">
              {ui.requestQuote}
            </Button>
          </li>
        </ul>
      </div>
    </header>
  );
}
