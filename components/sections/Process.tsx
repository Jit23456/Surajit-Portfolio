"use client";

import { processSteps } from "@/data/portfolio";
import SectionHeading from "../SectionHeading";
import Icon from "../iconMap";
import Reveal from "../Reveal";

export default function Process() {
  return (
    <section id="process" className="section-pad">
      <SectionHeading
        eyebrow="How I Work"
        title="My"
        highlight="process"
        subtitle="A clear, proven path from idea to launch."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {processSteps.map((s, i) => (
          <Reveal key={s.step} delay={(i % 3) * 0.08}>
            <div className="glass animated-border group relative h-full overflow-hidden rounded-2xl p-7">
              <span className="absolute -right-2 -top-4 font-sans text-7xl font-bold text-white/5 transition group-hover:text-primary/10">
                {s.step}
              </span>
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-grad-primary text-xl text-white shadow-glow">
                <Icon name={s.icon} />
              </div>
              <h3 className="font-sans text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
