"use client";

import { stats } from "@/data/portfolio";
import Counter from "../Counter";
import Reveal from "../Reveal";

export default function Stats() {
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="glass animated-border rounded-3xl p-8 sm:p-10">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className="text-center">
                <p className="font-sans text-3xl font-bold gradient-text sm:text-4xl">
                  {s.display ? s.display : <Counter value={s.value} suffix={s.suffix} />}
                </p>
                <p className="mt-1 text-xs text-muted sm:text-sm">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
