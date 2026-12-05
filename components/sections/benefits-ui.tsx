import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

/** Small shared pieces for the Benefits hub and the per-product benefit pages. */

export function Arrow({ className }: { className?: string }) {
  return <ArrowRight className={cn("h-4 w-4 rtl:rotate-180", className)} aria-hidden />;
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent rtl:text-sm rtl:tracking-normal">{children}</p>
  );
}

export function SectionTitle({
  id,
  children,
  className,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2 id={id} className={cn("mt-2 font-display text-3xl leading-tight text-ink sm:text-4xl", className)}>
      {children}
    </h2>
  );
}

export function RefLinks({ refs }: { refs?: number[] }) {
  if (!refs?.length) return null;
  return (
    <>
      {" "}
      {refs.map((n) => (
        <a key={n} href={`#ref-${n}`} className="align-super text-[11px] font-bold text-accent hover:underline">
          [{n}]
        </a>
      ))}
    </>
  );
}

export const btnPrimary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-cream transition hover:bg-[#2f3a22]";
export const btnSecondary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-[#cdbf9f] bg-white px-6 text-sm font-bold text-ink transition hover:border-primary hover:text-primary";
