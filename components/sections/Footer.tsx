"use client";

import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { navLinks, services, profile } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-10 border-t border-white/10">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-4">
        <div>
          <a href="#home" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-grad-primary font-sans font-bold text-white shadow-glow">
              {profile.initials}
            </span>
            <span className="font-sans font-semibold">Surajit.dev</span>
          </a>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Freelance full-stack &amp; AI developer building fast, modern web products.
          </p>
          <div className="mt-5 flex gap-3">
            <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="glass grid h-10 w-10 place-items-center rounded-full transition hover:scale-110 hover:shadow-glow"><FiGithub /></a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="glass grid h-10 w-10 place-items-center rounded-full transition hover:scale-110 hover:shadow-glow"><FiLinkedin /></a>
            <a href={profile.socials.email} aria-label="Email" className="glass grid h-10 w-10 place-items-center rounded-full transition hover:scale-110 hover:shadow-glow"><FiMail /></a>
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-sans font-semibold">Quick Links</h4>
          <ul className="space-y-2 text-sm text-muted">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition hover:text-[var(--text)]">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-sans font-semibold">Services</h4>
          <ul className="space-y-2 text-sm text-muted">
            {services.slice(0, 6).map((s) => (
              <li key={s.title}>
                <a href="#services" className="transition hover:text-[var(--text)]">{s.title}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-sans font-semibold">Get in touch</h4>
          <p className="text-sm text-muted">{profile.email}</p>
          <p className="mt-2 text-sm text-muted">{profile.location}</p>
          <a href="#contact" className="btn-primary mt-5 !py-2 !px-5 text-sm">Start a project</a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-6 text-sm text-muted sm:flex-row sm:px-8">
          <p>© {year} {profile.name}. All rights reserved.</p>
          <p>Built with Next.js, Tailwind &amp; Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
