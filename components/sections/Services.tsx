"use client";

import { FiArrowUpRight } from "react-icons/fi";
import { services } from "@/data/portfolio";
import SectionHeading from "../SectionHeading";
import TiltCard from "../TiltCard";
import Icon from "../iconMap";
import Reveal from "../Reveal";

export default function Services() {
  return (
    <section id="services" className="section-pad">
      <SectionHeading
        eyebrow="What I Do"
        title="Services built to"
        highlight="grow your business"
        subtitle="From a single landing page to full-scale AI products — end-to-end, done right."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={(i % 3) * 0.08}>
            <TiltCard max={8} className="group h-full">
              <div className="glass animated-border relative h-full overflow-hidden rounded-2xl p-7 transition-transform duration-300 group-hover:-translate-y-1">
                <div className="mb-5 grid h-14 w-14 animate-float place-items-center rounded-2xl bg-grad-primary text-2xl text-white shadow-glow">
                  <Icon name={s.icon} />
                </div>
                <h3 className="mb-2 font-sans text-xl font-semibold">{s.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{s.desc}</p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent transition group-hover:gap-2"
                >
                  Learn More <FiArrowUpRight />
                </a>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
