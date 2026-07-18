"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/data/portfolio";
import SectionHeading from "../SectionHeading";
import TiltCard from "../TiltCard";
import Icon from "../iconMap";
import Reveal from "../Reveal";

function Bar({ level }: { level: number }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
      <motion.div
        className="h-full rounded-full bg-grad-primary"
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
      />
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-pad">
      <SectionHeading
        eyebrow="Skills & Stack"
        title="Technologies I"
        highlight="work with"
        subtitle="A practical, full-stack toolkit spanning frontend, backend, AI, data and cloud."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, gi) => (
          <Reveal key={group.category} delay={(gi % 4) * 0.08}>
            <TiltCard className="h-full">
              <div className="glass animated-border h-full rounded-2xl p-6">
                <div className="mb-5 flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-grad-primary text-xl text-white shadow-glow">
                    <Icon name={group.icon} />
                  </div>
                  <h3 className="font-sans text-lg font-semibold">{group.category}</h3>
                </div>
                <div className="space-y-4">
                  {group.skills.map((s) => (
                    <div key={s.name}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="text-muted">{s.name}</span>
                        <span className="text-xs text-accent">{s.level}%</span>
                      </div>
                      <Bar level={s.level} />
                    </div>
                  ))}
                </div>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
