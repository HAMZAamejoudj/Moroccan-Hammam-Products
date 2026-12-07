"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

export type HeroSlide = {
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  text: string;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
};

type Labels = { prev: string; next: string; goTo: string; pause: string; play: string };

const INTERVAL_MS = 5000;

/**
 * Split-layout hero slideshow: text and CTAs on one side, crisp product photo
 * on the other side, auto-advance every 5 s, centered bottom controls.
 */
export function HeroSlider({ slides, labels, rtl }: { slides: HeroSlide[]; labels: Labels; rtl: boolean }) {
  const [index, setIndex] = useState(0);
  const count = slides.length;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    if (count < 2) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [count, index]);

  const Prev = rtl ? ChevronRight : ChevronLeft;
  const Next = rtl ? ChevronLeft : ChevronRight;

  return (
    <div className="mx-auto max-w-7xl px-4 pt-28 pb-8 sm:px-6 sm:pt-32 lg:px-8">
      <section
        aria-roledescription="carousel"
        aria-label={slides[0]?.title}
        className="relative flex min-h-[calc(100svh-9.5rem)] flex-col justify-center overflow-hidden rounded-[2rem] border border-white/80 bg-white/55 p-6 shadow-[0_24px_60px_-20px_rgba(31,29,23,0.12)] backdrop-blur-2xl sm:p-10 lg:p-12"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(rtl ? index + 1 : index - 1);
          if (e.key === "ArrowRight") go(rtl ? index - 1 : index + 1);
        }}
      >
        <div className="relative">
          {slides.map((s, i) => {
            const active = i === index;
            const TitleTag = i === 0 ? "h1" : "h2";
            return (
              <div
                key={s.image}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} / ${count}`}
                aria-hidden={!active}
                inert={!active}
                className={cn(
                  "grid items-center gap-10 transition-opacity duration-700 ease-out lg:grid-cols-12 lg:gap-12",
                  active
                    ? "relative z-10 opacity-100"
                    : "pointer-events-none absolute inset-0 z-0 opacity-0",
                )}
              >
                {/* Text side */}
                <div className="lg:col-span-6">
                  <p className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/70 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-primary shadow-sm backdrop-blur-md rtl:text-sm rtl:tracking-normal">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
                    {s.eyebrow}
                  </p>
                  <TitleTag className="mt-5 font-display text-4xl leading-[1.1] text-ink [text-wrap:balance] sm:text-5xl lg:text-[3.35rem]">
                    {s.title}
                  </TitleTag>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/80 sm:text-xl">
                    {s.text}
                  </p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Link
                      href={s.primary.href}
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-base font-bold text-cream shadow-sm transition hover:bg-[#2f3a22]"
                    >
                      {s.primary.label}
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
                    </Link>
                    {s.secondary ? (
                      <Link
                        href={s.secondary.href}
                        className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#cdbf9f] bg-white px-7 py-3.5 text-base font-bold text-ink transition hover:border-primary hover:text-primary"
                      >
                        {s.secondary.label}
                      </Link>
                    ) : null}
                  </div>
                </div>

                {/* Image side */}
                <div className="lg:col-span-6">
                  <div className="relative mx-auto aspect-square w-full max-w-[540px] overflow-hidden rounded-3xl border border-white/80 bg-white/60 shadow-[0_24px_50px_-24px_rgba(31,29,23,0.22)]">
                    <Image
                      src={s.image}
                      alt={s.alt}
                      fill
                      quality={90}
                      priority={i === 0}
                      loading={i === 0 ? undefined : "eager"}
                      sizes="(max-width: 1024px) 100vw, 540px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Centered controls: prev/next buttons + 3 dots */}
        {count > 1 ? (
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label={labels.prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#cdbf9f] bg-white text-ink transition hover:border-primary hover:text-primary"
            >
              <Prev className="h-5 w-5" aria-hidden />
            </button>
            <div className="flex items-center gap-2" role="tablist">
              {slides.map((s, i) => (
                <button
                  key={s.image}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`${labels.goTo} ${i + 1}`}
                  onClick={() => go(i)}
                  className="group flex h-8 items-center"
                >
                  <span
                    className={cn(
                      "block h-2 rounded-full transition-all duration-500",
                      i === index ? "w-10 bg-primary" : "w-2.5 bg-primary/25 group-hover:bg-primary/50",
                    )}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label={labels.next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#cdbf9f] bg-white text-ink transition hover:border-primary hover:text-primary"
            >
              <Next className="h-5 w-5" aria-hidden />
            </button>
          </div>
        ) : null}
      </section>
    </div>
  );
}
