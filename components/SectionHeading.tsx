"use client";

import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  center?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  center = true,
}: Props) {
  return (
    <div className={`mb-14 ${center ? "text-center mx-auto max-w-2xl" : ""}`}>
      <Reveal>
        <span className="chip mb-4">
          <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-glow-accent" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
          {title} {highlight && <span className="gradient-text">{highlight}</span>}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.1}>
          <p className="mt-4 text-muted text-base sm:text-lg leading-relaxed">{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}
