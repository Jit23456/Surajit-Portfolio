"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronDown, FiBriefcase } from "react-icons/fi";
import { experiences } from "@/data/portfolio";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";

export default function Experience() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="experience" className="section-pad">
      <SectionHeading
        eyebrow="Career"
        title="Experience"
        highlight="timeline"
        subtitle="Where I've been building, testing and shipping software."
      />

      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-primary via-secondary to-accent sm:left-1/2" />

        <div className="space-y-8">
          {experiences.map((exp, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={exp.company} delay={i * 0.1}>
                <div
                  className={`relative flex ${
                    i % 2 === 0 ? "sm:justify-start" : "sm:justify-end"
                  }`}
                >
                  <span className="absolute left-4 top-6 z-10 grid h-3 w-3 -translate-x-1/2 place-items-center rounded-full bg-accent shadow-glow-accent sm:left-1/2" />

                  <div className="ml-10 w-full sm:ml-0 sm:w-[46%]">
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="glass animated-border w-full rounded-2xl p-6 text-left transition hover:-translate-y-0.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-grad-primary text-white">
                            <FiBriefcase />
                          </div>
                          <div>
                            <h3 className="font-sans font-semibold leading-tight">{exp.role}</h3>
                            <p className="text-sm text-accent">{exp.company}</p>
                          </div>
                        </div>
                        <FiChevronDown
                          className={`mt-1 shrink-0 text-muted transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </div>
                      <div className="mt-3 flex items-center justify-between text-xs text-muted">
                        <span>{exp.duration}</span>
                        <span>{exp.location}</span>
                      </div>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="mt-4 space-y-2 overflow-hidden"
                          >
                            {exp.points.map((pt, idx) => (
                              <li key={idx} className="flex gap-2 text-sm text-muted">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                                {pt}
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
