"use client";

import { FiMapPin, FiMail, FiAward, FiBookOpen } from "react-icons/fi";
import { education, profile, currentlyLearning } from "@/data/portfolio";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";

const highlights = [
  { title: "Fresher", sub: "Building full-stack apps", icon: FiAward },
  { title: "Oracle Certified", sub: "Generative AI Professional", icon: FiAward },
  { title: "B.Tech CSBS", sub: "CGPA 7.82 / 10", icon: FiBookOpen },
];

export default function About() {
  return (
    <section id="about" className="section-pad">
      <SectionHeading
        eyebrow="About Me"
        title="Turning ideas into"
        highlight="shipped products"
        subtitle="Software developer focused on clean, tested, database-driven web and AI applications — from first sketch to production deploy."
      />

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Intro card - spans 3 */}
        <Reveal className="lg:col-span-3">
          <div className="glass animated-border h-full rounded-3xl p-8">
            <p className="text-lg leading-relaxed text-muted">
              I&apos;m <span className="font-semibold text-[var(--text)]">{profile.name}</span>, a
              full-stack &amp; AI developer who applies software-engineering principles across the
              full SDLC — design, development, testing and maintenance. I build with{" "}
              <span className="text-[var(--text)]">React, Next.js, Python, Flask &amp; FastAPI</span>,
              integrate <span className="text-[var(--text)]">LLM, RAG &amp; GenAI</span> features,
              and ship to the cloud with Vercel, Railway and Azure.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              I&apos;m an Oracle-certified Generative AI Professional who works well solo and in Agile
              teams, writing unit &amp; automated tests, doing peer code reviews and contributing to
              CI/CD pipelines. Currently open to freelance projects.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="chip">
                <FiMapPin className="text-accent" /> {profile.location}
              </span>
              <a href={profile.socials.email} className="chip hover:text-[var(--text)]">
                <FiMail className="text-accent" /> {profile.email}
              </a>
            </div>

            <div className="mt-6">
              <p className="mb-3 text-sm uppercase tracking-widest text-muted">Currently learning</p>
              <div className="flex flex-wrap gap-2">
                {currentlyLearning.map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-sm text-accent"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Highlights + education - spans 2 */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          {highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.08}>
              <div className="glass spotlight-card flex items-center gap-4 rounded-2xl p-5 transition hover:-translate-y-1">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-grad-primary text-white shadow-glow">
                  <h.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-sans text-lg font-semibold">{h.title}</p>
                  <p className="text-sm text-muted">{h.sub}</p>
                </div>
              </div>
            </Reveal>
          ))}

          {education.map((e) => (
            <Reveal key={e.school} delay={0.24}>
              <div className="glass rounded-2xl p-5">
                <p className="font-sans font-semibold">{e.school}</p>
                <p className="text-sm text-muted">{e.degree}</p>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span className="text-accent">{e.duration}</span>
                  <span className="text-muted">{e.detail}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
