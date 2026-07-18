"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiStar } from "react-icons/fi";
import { testimonials } from "@/data/portfolio";
import SectionHeading from "../SectionHeading";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);

  const go = (d: number) => {
    setDir(d);
    setI((prev) => (prev + d + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const t = setInterval(() => {
      setDir(1);
      setI((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(t);
  }, []);

  const t = testimonials[i];

  return (
    <section id="testimonials" className="section-pad">
      <SectionHeading
        eyebrow="Testimonials"
        title="What clients"
        highlight="say"
        subtitle="Feedback from people I've built for."
      />

      <div className="relative mx-auto max-w-3xl" style={{ perspective: "1200px" }}>
        <div className="relative min-h-[280px]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={i}
              custom={dir}
              initial={{ opacity: 0, rotateY: dir * 35, x: dir * 60 }}
              animate={{ opacity: 1, rotateY: 0, x: 0 }}
              exit={{ opacity: 0, rotateY: dir * -35, x: dir * -60 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="glass animated-border rounded-3xl p-8 sm:p-10"
            >
              <div className="mb-4 flex gap-1 text-accent">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <FiStar key={s} className="fill-accent" />
                ))}
              </div>
              <p className="text-lg leading-relaxed text-[var(--text)]">&ldquo;{t.feedback}&rdquo;</p>
              <div className="mt-6 flex items-center gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-grad-primary font-sans font-semibold text-white">
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-muted">
                    {t.role} · {t.company}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={() => go(-1)}
            aria-label="Previous"
            className="glass grid h-11 w-11 place-items-center rounded-full transition hover:scale-110"
          >
            <FiChevronLeft />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                aria-label={`Testimonial ${idx + 1}`}
                onClick={() => {
                  setDir(idx > i ? 1 : -1);
                  setI(idx);
                }}
                className={`h-2 rounded-full transition-all ${
                  idx === i ? "w-6 bg-accent" : "w-2 bg-white/20"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => go(1)}
            aria-label="Next"
            className="glass grid h-11 w-11 place-items-center rounded-full transition hover:scale-110"
          >
            <FiChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
