"use client";

import { techMarquee } from "@/data/portfolio";

export default function Marquee() {
  const items = [...techMarquee, ...techMarquee];
  return (
    <div className="relative flex overflow-hidden border-y border-white/5 py-6">
      <div className="flex min-w-full shrink-0 animate-marquee items-center gap-10 pr-10">
        {items.map((t, i) => (
          <span
            key={i}
            className="whitespace-nowrap font-sans text-lg font-medium text-muted transition hover:text-[var(--text)]"
          >
            {t}
            <span className="ml-10 text-primary">/</span>
          </span>
        ))}
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[var(--bg)] to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[var(--bg)] to-transparent"
      />
    </div>
  );
}
