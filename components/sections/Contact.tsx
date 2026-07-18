"use client";

import { useState } from "react";
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiSend } from "react-icons/fi";
import { profile } from "@/data/portfolio";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";

const budgets = ["< $500", "$500 – $1k", "$1k – $3k", "$3k+"];
const types = ["Web App", "AI / GenAI", "Full Stack", "WordPress", "Dashboard", "Other"];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    budget: budgets[1],
    type: types[0],
    message: "",
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project inquiry — ${form.type}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nBudget: ${form.budget}\nProject Type: ${form.type}\n\n${form.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const field =
    "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-accent/60 focus:ring-2 focus:ring-accent/20 placeholder:text-muted";

  return (
    <section id="contact" className="section-pad">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build"
        highlight="something great"
        subtitle="Have a project in mind? Tell me about it — I reply within 24 hours."
      />

      <div className="grid gap-8 lg:grid-cols-5">
        {/* Info */}
        <Reveal className="lg:col-span-2">
          <div className="flex h-full flex-col gap-5">
            <div className="glass animated-border rounded-2xl p-6">
              <span className="chip mb-4">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                </span>
                {profile.availability}
              </span>
              <div className="space-y-4">
                <a href={profile.socials.email} className="flex items-center gap-3 text-sm text-muted transition hover:text-[var(--text)]">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-grad-primary text-white"><FiMail /></span>
                  {profile.email}
                </a>
                <a href={`tel:${profile.phone}`} className="flex items-center gap-3 text-sm text-muted transition hover:text-[var(--text)]">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-grad-primary text-white"><FiPhone /></span>
                  {profile.phone}
                </a>
                <div className="flex items-center gap-3 text-sm text-muted">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-grad-primary text-white"><FiMapPin /></span>
                  {profile.location}
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="glass grid h-11 w-11 place-items-center rounded-full transition hover:scale-110 hover:shadow-glow">
                  <FiGithub />
                </a>
                <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="glass grid h-11 w-11 place-items-center rounded-full transition hover:scale-110 hover:shadow-glow">
                  <FiLinkedin />
                </a>
              </div>
            </div>

            <div className="glass overflow-hidden rounded-2xl">
              <iframe
                title="Location map"
                src="https://www.google.com/maps?q=West+Bengal,+India&output=embed"
                className="h-48 w-full grayscale"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Reveal>

        {/* Form */}
        <Reveal delay={0.1} className="lg:col-span-3">
          <form onSubmit={submit} className="glass animated-border rounded-2xl p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <input required placeholder="Your name" className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input required type="email" placeholder="Email address" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <input placeholder="Phone (optional)" className={field} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              <select className={field} value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })}>
                {budgets.map((b) => (
                  <option key={b} className="bg-base">{b}</option>
                ))}
              </select>
              <select className={`${field} sm:col-span-2`} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                {types.map((t) => (
                  <option key={t} className="bg-base">{t}</option>
                ))}
              </select>
              <textarea required rows={5} placeholder="Tell me about your project..." className={`${field} sm:col-span-2 resize-none`} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </div>
            <button type="submit" className="btn-primary mt-6 w-full">
              <FiSend /> Send Message
            </button>
            <p className="mt-3 text-center text-xs text-muted">
              Opens your email client with the details pre-filled.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
