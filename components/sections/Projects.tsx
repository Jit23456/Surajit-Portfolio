"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { projects, projectFilters } from "@/data/portfolio";
import SectionHeading from "../SectionHeading";

const gradients: Record<string, string> = {
  indigo: "from-indigo-500 to-blue-600",
  violet: "from-violet-500 to-fuchsia-600",
  cyan: "from-cyan-500 to-sky-600",
  emerald: "from-emerald-500 to-teal-600",
  amber: "from-amber-500 to-orange-600",
  rose: "from-rose-500 to-pink-600",
};

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <section id="projects" className="section-pad">
      <SectionHeading
        eyebrow="Portfolio"
        title="Selected"
        highlight="projects"
        subtitle="Real builds and AI experiments. Filter by stack to explore."
      />

      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {projectFilters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              filter === f
                ? "bg-grad-primary text-white shadow-glow"
                : "glass text-muted hover:text-[var(--text)]"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <motion.article
              key={p.title}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="group glass animated-border overflow-hidden rounded-2xl"
            >
              {/* Preview */}
              <div className="relative h-44 overflow-hidden">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${
                    gradients[p.image] ?? gradients.indigo
                  } transition-transform duration-500 group-hover:scale-110`}
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_50%)] opacity-60" />
                <div className="absolute inset-0 grid place-items-center">
                  <span className="px-6 text-center font-sans text-xl font-bold text-white drop-shadow">
                    {p.title}
                  </span>
                </div>
                {p.featured && (
                  <span className="absolute left-3 top-3 rounded-full bg-black/40 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                    ★ Featured
                  </span>
                )}
              </div>

              {/* Body */}
              <div className="p-6">
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <p className="mb-5 text-sm leading-relaxed text-muted">{p.description}</p>
                <div className="flex gap-3">
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-ghost !px-4 !py-2 text-sm"
                    >
                      <FiGithub /> Code
                    </a>
                  )}
                  {p.demo && (
                    <a href={p.demo} className="btn-primary !px-4 !py-2 text-sm">
                      <FiExternalLink /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
