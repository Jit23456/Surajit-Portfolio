"use client";

import { FiExternalLink, FiAward } from "react-icons/fi";
import { certifications } from "@/data/portfolio";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";

const ring: Record<string, string> = {
  indigo: "from-indigo-500 to-blue-600",
  cyan: "from-cyan-500 to-sky-600",
  violet: "from-violet-500 to-fuchsia-600",
  emerald: "from-emerald-500 to-teal-600",
  amber: "from-amber-500 to-orange-600",
  rose: "from-rose-500 to-pink-600",
};

export default function Certifications() {
  return (
    <section id="certifications" className="section-pad">
      <SectionHeading
        eyebrow="Credentials"
        title="Certifications &"
        highlight="achievements"
        subtitle="Verified certifications and badges that back up the work."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c, i) => (
          <Reveal key={c.title} delay={(i % 3) * 0.08}>
            <div className="glass animated-border group h-full rounded-2xl p-6 transition hover:-translate-y-1.5">
              <div className="mb-4 flex items-center justify-between">
                <div
                  className={`grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${
                    ring[c.color] ?? ring.indigo
                  } text-white shadow-glow`}
                >
                  <FiAward className="h-6 w-6" />
                </div>
                <span className="text-sm text-muted">{c.date}</span>
              </div>
              <h3 className="font-sans text-lg font-semibold leading-snug">{c.title}</h3>
              <p className="mt-1 text-sm text-accent">{c.issuer}</p>
              {c.verify && (
                <a
                  href={c.verify}
                  className="mt-4 inline-flex items-center gap-1 text-sm text-muted transition group-hover:gap-2 group-hover:text-[var(--text)]"
                >
                  Verify <FiExternalLink />
                </a>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
