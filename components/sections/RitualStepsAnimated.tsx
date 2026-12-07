"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

type Step = { title: string; text: string };

/**
 * Animated 6-step ritual timeline:
 * - Cycles through steps continuously with a subtle highlight.
 * - Connects steps with an animated dashed line (no solid line crossing numbers).
 */
export function RitualStepsAnimated({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (steps.length < 2) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % steps.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [steps.length]);

  return (
    <ol className="relative mt-10 grid gap-6 sm:grid-cols-3 lg:grid-cols-6">
      {steps.map((step, i) => {
        const isCurrent = i === active;
        const isLast = i === steps.length - 1;
        return (
          <li key={step.title} className="relative">
            <div className="relative flex items-center">
              <span
                className={cn(
                  "relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-lg transition-colors duration-500",
                  isCurrent
                    ? "bg-gold text-ink ring-4 ring-gold/30"
                    : "bg-primary text-cream",
                )}
              >
                {i + 1}
              </span>
              {!isLast ? (
                <svg
                  className="pointer-events-none ms-2 hidden h-3 flex-1 lg:block rtl:rotate-180"
                  viewBox="0 0 100 12"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <line
                    x1="0"
                    y1="6"
                    x2="100"
                    y2="6"
                    stroke={isCurrent ? "#b8964e" : "rgba(184, 150, 78, 0.55)"}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className="ritual-dash-line"
                  />
                </svg>
              ) : null}
            </div>
            <h3
              className={cn(
                "mt-3 font-display text-base transition-colors duration-500",
                isCurrent ? "text-primary" : "text-ink",
              )}
            >
              {step.title}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-ink/80">{step.text}</p>
          </li>
        );
      })}
    </ol>
  );
}
