"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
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
 * Full-width hero slideshow: crossfading background photos, auto-advance every
 * 5 s, keyboard and screen-reader friendly. The first slide's title is the page
 * H1 and every slide's text is in the server HTML.
 */
export function HeroSlider({ slides, labels, rtl }: { slides: HeroSlide[]; labels: Labels; rtl: boolean }) {
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const count = slides.length;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    if (userPaused || count < 2) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [userPaused, count, index]);

  const Prev = rtl ? ChevronRight : ChevronLeft;
  const Next = rtl ? ChevronLeft : ChevronRight;

  return (
    <section
      aria-roledescription="carousel"
      aria-label={slides[0]?.title}
      className="relative isolate overflow-hidden bg-[#1f2a17]"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(rtl ? index + 1 : index - 1);
        if (e.key === "ArrowRight") go(rtl ? index - 1 : index + 1);
      }}
    >
      <div className="relative h-[92vh] min-h-[680px] max-h-[980px]">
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
                "absolute inset-0 transition-opacity duration-1000 ease-out",
                active ? "z-10 opacity-100" : "z-0 opacity-0",
              )}
            >
              <Image
                src={s.image}
                alt={s.alt}
                fill
                priority={i === 0}
                loading={i === 0 ? undefined : "eager"}
                sizes="100vw"
                className={cn(
                  "object-cover transition-transform duration-[6000ms] ease-out",
                  active ? "scale-105" : "scale-100",
                )}
              />
              {/* Legibility overlay for centered text */}
              <div className="absolute inset-0 bg-[#141b0f]/60" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141b0f]/70 via-transparent to-[#141b0f]/40" />

              <div className="relative mx-auto flex h-full max-w-7xl items-center justify-center px-4 pt-20 text-center sm:px-6 lg:px-8">
                <div className="mx-auto max-w-3xl text-cream">
                  <p className="inline-flex items-center gap-2 rounded-full border border-cream/30 bg-cream/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] backdrop-blur-sm rtl:text-sm rtl:tracking-normal">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
                    {s.eyebrow}
                  </p>
                  <TitleTag className="mt-5 font-display text-4xl leading-[1.08] text-cream [text-wrap:balance] sm:text-5xl lg:text-6xl">
                    {s.title}
                  </TitleTag>
                  <p className="mx-auto mt-5 max-w-2xl text-lg font-medium leading-relaxed text-cream/90 sm:text-xl">{s.text}</p>
                  <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <Link
                      href={s.primary.href}
                      className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-cream px-7 py-4 text-base font-bold text-primary shadow-lg transition hover:bg-white"
                    >
                      {s.primary.label}
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
                    </Link>
                    {s.secondary ? (
                      <Link
                        href={s.secondary.href}
                        className="inline-flex min-h-13 items-center justify-center rounded-xl border-2 border-cream/60 px-7 py-4 text-base font-bold text-cream transition hover:bg-cream/10"
                      >
                        {s.secondary.label}
                      </Link>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Controls */}
        {count > 1 ? (
          <div className="absolute inset-x-0 bottom-6 z-20">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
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
                        "block h-1.5 rounded-full transition-all duration-500",
                        i === index ? "w-12 bg-cream" : "w-6 bg-cream/40 group-hover:bg-cream/70",
                      )}
                    />
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setUserPaused((p) => !p)}
                  aria-label={userPaused ? labels.play : labels.pause}
                  className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-cream/40 text-cream transition hover:bg-cream/15"
                >
                  {userPaused ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}
                </button>
                <button
                  type="button"
                  onClick={() => go(index - 1)}
                  aria-label={labels.prev}
                  className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-cream/40 text-cream transition hover:bg-cream/15"
                >
                  <Prev className="h-5 w-5" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => go(index + 1)}
                  aria-label={labels.next}
                  className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-cream/40 text-cream transition hover:bg-cream/15"
                >
                  <Next className="h-5 w-5" aria-hidden />
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
