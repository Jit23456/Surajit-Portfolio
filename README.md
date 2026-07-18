# Surajit Chakraborty — Freelance Portfolio

A premium, animated, fully responsive personal portfolio built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion** and **react-icons**. Dark mode by default with a light-mode toggle, glassmorphism UI, particle background, cursor glow, tilt cards, animated counters and more.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
```

Build for production:

```bash
npm run build
npm start
```

## Deploy (free)

- **Vercel** (recommended): push this folder to a GitHub repo, import it at vercel.com — zero config.
- **Netlify / Railway**: also work out of the box with the Next.js preset.

## Where to edit things

**All content lives in one file:** [`data/portfolio.ts`](./data/portfolio.ts).
Update your name, tagline, skills, projects, experience, certifications, pricing, testimonials, stats and FAQ there — no need to touch the components.

Items marked `SAMPLE` in that file (some projects, all testimonials, pricing) are editable placeholders. Replace them with your real data as you collect it.

### Add your profile photo
The hero shows an "SC" monogram inside a glowing ring by default. To use a real photo, open
`components/sections/Hero.tsx` and replace the `<span>{profile.initials}</span>` block inside the
`glass ... rounded-full` circle with:

```tsx
<img src="/profile.jpg" alt="Surajit Chakraborty" className="h-full w-full rounded-full object-cover" />
```

Then drop `profile.jpg` into the `public/` folder.

### Add your resume
Place your PDF at `public/Surajit_Chakraborty_Resume.pdf` so the "Resume" button downloads it.
(A placeholder is included — replace it with your real file.)

## Structure

```
app/            layout, global styles, page (section assembly)
components/     shared effects (particles, cursor glow, tilt, counters, navbar, etc.)
components/sections/  Hero, About, Stats, Skills, Services, Projects, Experience,
                      Certifications, Process, Testimonials, Pricing, FAQ, Contact, Footer
data/portfolio.ts     ← edit everything here
```

## Tech
Next.js · TypeScript · Tailwind CSS · Framer Motion · react-icons · custom canvas particles.

Built for Surajit Chakraborty — Full Stack & AI Developer.
