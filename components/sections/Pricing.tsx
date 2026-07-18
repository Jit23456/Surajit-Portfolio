"use client";

import { FiCheck } from "react-icons/fi";
import { pricing } from "@/data/portfolio";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";

export default function Pricing() {
  return (
    <section id="pricing" className="section-pad">
      <SectionHeading
        eyebrow="Pricing"
        title="Simple, transparent"
        highlight="packages"
        subtitle="Flexible options for every stage. Custom quotes available on request."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {pricing.map((tier, i) => (
          <Reveal key={tier.name} delay={i * 0.1}>
            <div
              className={`glass relative flex h-full flex-col rounded-3xl p-8 transition hover:-translate-y-2 ${
                tier.popular
                  ? "border-primary/40 shadow-glow ring-1 ring-primary/40"
                  : "animated-border"
              }`}
            >
              {tier.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-grad-primary px-4 py-1 text-xs font-semibold text-white shadow-glow">
                  Most Popular
                </span>
              )}
              <h3 className="font-sans text-xl font-semibold">{tier.name}</h3>
              <p className="mt-1 text-sm text-muted">{tier.desc}</p>
              <div className="mt-5 flex items-end gap-1">
                <span className="font-sans text-4xl font-bold gradient-text">{tier.price}</span>
                <span className="mb-1 text-sm text-muted">{tier.period}</span>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-muted">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-success/15 text-success">
                      <FiCheck className="h-3 w-3" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-8 text-center ${tier.popular ? "btn-primary" : "btn-ghost"}`}
              >
                {tier.cta}
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
