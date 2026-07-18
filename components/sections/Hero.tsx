"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiArrowDown, FiDownload } from "react-icons/fi";
import { FaReact, FaPython } from "react-icons/fa";
import { SiNextdotjs, SiFlask, SiSupabase, SiTypescript } from "react-icons/si";
import { profile } from "@/data/portfolio";
import ParticleField from "../ParticleField";
import Aurora from "../Aurora";

function Typewriter({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [sub, setSub] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          setSub(current.slice(0, sub.length + 1));
          if (sub.length + 1 === current.length) {
            setTimeout(() => setDeleting(true), 1300);
          }
        } else {
          setSub(current.slice(0, sub.length - 1));
          if (sub.length === 0) {
            setDeleting(false);
            setIndex((i) => i + 1);
          }
        }
      },
      deleting ? 45 : 90
    );
    return () => clearTimeout(timeout);
  }, [sub, deleting, index, words]);

  return (
    <span className="gradient-text">
      {sub}
      <span className="ml-0.5 inline-block w-0.5 animate-pulse bg-accent align-middle" style={{ height: "1em" }} />
    </span>
  );
}

const floatIcons = [
  { Icon: FaReact, cls: "top-6 left-2 text-cyan-300", d: "0s" },
  { Icon: SiNextdotjs, cls: "top-2 right-8 text-white", d: "1s" },
  { Icon: FaPython, cls: "bottom-10 left-0 text-yellow-300", d: "2s" },
  { Icon: SiFlask, cls: "bottom-2 right-2 text-white", d: "1.5s" },
  { Icon: SiSupabase, cls: "top-1/2 -left-6 text-emerald-400", d: "0.5s" },
  { Icon: SiTypescript, cls: "top-1/3 -right-8 text-blue-400", d: "2.5s" },
];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-28">
      <Aurora />
      <ParticleField />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(79,70,229,0.15),transparent_60%)]" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2">
        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="chip mb-6">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              {profile.availability}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-sans text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            Hi, I&apos;m {profile.name.split(" ")[0]}
            <br />
            <span className="text-2xl sm:text-3xl lg:text-4xl">
              <Typewriter words={profile.roles} />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a href="#contact" className="btn-primary">
              Hire Me
            </a>
            <a href="#projects" className="btn-ghost">
              View Work
            </a>
            <a href={profile.resumeFile} download className="btn-ghost">
              <FiDownload /> Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-8 flex items-center gap-4"
          >
            {[
              { href: profile.socials.github, Icon: FiGithub, label: "GitHub" },
              { href: profile.socials.linkedin, Icon: FiLinkedin, label: "LinkedIn" },
              { href: profile.socials.email, Icon: FiMail, label: "Email" },
            ].map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="glass grid h-11 w-11 place-items-center rounded-full text-muted transition hover:scale-110 hover:text-[var(--text)] hover:shadow-glow"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right — profile ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96"
        >
          <div className="absolute inset-0 animate-spinSlow rounded-full bg-[conic-gradient(from_0deg,#4F46E5,#7C3AED,#06B6D4,#4F46E5)] blur-[2px]" />
          <div className="absolute inset-2 rounded-full bg-[var(--bg)]" />
          <div className="absolute inset-6 rounded-full bg-grad-primary opacity-20 blur-2xl" />
          <div className="glass relative grid h-[78%] w-[78%] place-items-center rounded-full">
            <span className="font-sans text-7xl font-bold gradient-text sm:text-8xl">
              {profile.initials}
            </span>
          </div>

          {floatIcons.map(({ Icon, cls, d }, i) => (
            <div
              key={i}
              className={`absolute ${cls} glass grid h-12 w-12 animate-float place-items-center rounded-2xl text-2xl shadow-glow`}
              style={{ animationDelay: d }}
            >
              <Icon />
            </div>
          ))}
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-muted"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <span className="grid h-9 w-6 place-items-start justify-center rounded-full border border-white/20 p-1">
          <span className="h-2 w-1 animate-bounce rounded-full bg-accent" />
        </span>
        <FiArrowDown className="animate-bounce" />
      </a>
    </section>
  );
}
