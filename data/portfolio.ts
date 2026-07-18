// =====================================================================
// Central content file — edit everything here to update the portfolio.
// Real details are pulled from Surajit Chakraborty's resume.
// Items marked SAMPLE are editable placeholders you can replace anytime.
// =====================================================================

export const profile = {
  name: "Surajit Chakraborty",
  initials: "SC",
  roles: [
    "Full Stack Developer",
    "AI & GenAI Developer",
    "Web Developer",
    "Freelance Software Engineer",
  ],
  tagline:
    "I build fast, database-driven web apps and AI-powered products — from React/Next.js frontends to Python/Flask backends, LLM & RAG features, and cloud deployment.",
  location: "West Bengal, India",
  email: "surajitchakraborty823@gmail.com",
  phone: "+91-9749705309",
  availability: "Available for freelance work",
  resumeFile: "/Surajit_Chakraborty_Resume.pdf",
  socials: {
    github: "https://github.com/Jit23456",
    linkedin: "https://www.linkedin.com/in/surajit-chakraborty-141491418/",
    email: "mailto:surajitchakraborty823@gmail.com",
  },
};

export const stats = [
  { label: "Projects Completed", value: 15, suffix: "+" },
  { label: "Happy Clients", value: 12, suffix: "+" }, // SAMPLE
  { label: "GitHub Repositories", value: 25, suffix: "+" }, // SAMPLE — update to your real count
  { label: "Experience", value: 0, suffix: "", display: "Fresher" },
  { label: "Technologies", value: 20, suffix: "+" },
  { label: "Freelance Jobs", value: 10, suffix: "+" }, // SAMPLE
];

export type SkillGroup = {
  category: string;
  icon: string; // react-icons name handled in component
  skills: { name: string; level: number }[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    icon: "react",
    skills: [
      { name: "React.js", level: 90 },
      { name: "Next.js", level: 88 },
      { name: "HTML5 / CSS3", level: 92 },
      { name: "Bootstrap", level: 85 },
      { name: "TipTap Editor", level: 80 },
    ],
  },
  {
    category: "Backend & APIs",
    icon: "server",
    skills: [
      { name: "FastAPI", level: 85 },
      { name: "Flask", level: 88 },
      { name: "Node.js", level: 82 },
      { name: "REST API Design", level: 90 },
      { name: "AI API Integration", level: 86 },
    ],
  },
  {
    category: "AI / GenAI",
    icon: "ai",
    skills: [
      { name: "Generative AI", level: 85 },
      { name: "LLM & RAG", level: 82 },
      { name: "Machine Learning", level: 78 },
      { name: "Data Mining", level: 75 },
      { name: "Prompt Engineering", level: 84 },
    ],
  },
  {
    category: "Python",
    icon: "python",
    skills: [
      { name: "Python", level: 90 },
      { name: "Automation Scripts", level: 84 },
      { name: "Data Structures & Algos", level: 85 },
      { name: "Testing (unit/auto)", level: 80 },
    ],
  },
  {
    category: "Databases",
    icon: "database",
    skills: [
      { name: "PostgreSQL", level: 85 },
      { name: "Supabase", level: 86 },
      { name: "MySQL", level: 82 },
      { name: "SQLite", level: 80 },
    ],
  },
  {
    category: "Cloud & DevOps",
    icon: "cloud",
    skills: [
      { name: "Vercel", level: 88 },
      { name: "Railway", level: 80 },
      { name: "Microsoft Azure", level: 78 },
      { name: "Git / GitHub CI/CD", level: 86 },
    ],
  },
  {
    category: "Tools",
    icon: "tools",
    skills: [
      { name: "Postman", level: 88 },
      { name: "VS Code", level: 92 },
      { name: "cPanel", level: 78 },
      { name: "Linux / Windows", level: 84 },
    ],
  },
  {
    category: "CMS & UI/UX",
    icon: "design",
    skills: [
      { name: "WordPress", level: 85 },
      { name: "Responsive Design", level: 90 },
      { name: "UI Prototyping", level: 80 },
    ],
  },
];

export const services = [
  {
    title: "Web Development",
    icon: "web",
    desc: "Fast, responsive, SEO-friendly websites built with modern frameworks and clean code.",
  },
  {
    title: "AI Applications",
    icon: "ai",
    desc: "LLM & RAG powered apps, chatbots and GenAI features integrated into real products.",
  },
  {
    title: "Full Stack Development",
    icon: "stack",
    desc: "End-to-end database-driven apps across the full SDLC — frontend, backend and deploy.",
  },
  {
    title: "Portfolio Websites",
    icon: "portfolio",
    desc: "Premium personal & creative portfolios that convert visitors into clients.",
  },
  {
    title: "Business Websites",
    icon: "business",
    desc: "Professional company sites, landing pages and WordPress builds that drive results.",
  },
  {
    title: "Dashboard Development",
    icon: "dashboard",
    desc: "Data dashboards & admin panels with charts, auth and real-time updates.",
  },
  {
    title: "API Integration",
    icon: "api",
    desc: "REST APIs, payment gateways (Razorpay), and third-party & AI service integrations.",
  },
  {
    title: "Automation",
    icon: "automation",
    desc: "Python automation, data workflows and scripts that remove repetitive manual work.",
  },
  {
    title: "UI/UX Design",
    icon: "design",
    desc: "Clean, modern, accessible interfaces designed for clarity and conversion.",
  },
];

export type Project = {
  title: string;
  description: string;
  image: string; // gradient key
  tags: string[];
  categories: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Eduspark Platform",
    description:
      "Educational portal serving 80+ courses & 560+ lesson tracks for Class 1–10. Razorpay payments with backend signature validation, Supabase/PostgreSQL schemas, real-time exam evaluation and optimized React on Vercel.",
    image: "indigo",
    tags: ["Next.js", "React", "Supabase", "PostgreSQL", "Razorpay"],
    categories: ["Full Stack", "Web", "React"],
    github: "https://github.com/Jit23456",
    demo: "#",
    featured: true,
  },
  {
    title: "Expense Tracker",
    description:
      "Flask web app with secure authentication, session management and CRUD-based expense tracking & reporting over optimized MySQL schemas, with a responsive Bootstrap UI.",
    image: "violet",
    tags: ["Flask", "Python", "MySQL", "Bootstrap"],
    categories: ["Python", "Web", "Flask", "Full Stack"],
    github: "https://github.com/Jit23456",
    demo: "#",
    featured: true,
  },
  {
    title: "RAG Knowledge Assistant",
    description:
      "SAMPLE — Retrieval-Augmented Generation assistant that answers questions over private documents using an LLM, vector search and a FastAPI backend. Replace with your own AI project.",
    image: "cyan",
    tags: ["FastAPI", "LLM", "RAG", "Python"],
    categories: ["AI", "Python"],
    github: "https://github.com/Jit23456",
    demo: "#",
    featured: true,
  },
  {
    title: "GenAI Content Studio",
    description:
      "SAMPLE — Next.js app that generates and edits content with a rich TipTap editor and AI API integration. Swap in one of your real GenAI builds.",
    image: "emerald",
    tags: ["Next.js", "TipTap", "GenAI", "Node.js"],
    categories: ["AI", "Web", "React", "Full Stack"],
    github: "https://github.com/Jit23456",
    demo: "#",
  },
  {
    title: "WordPress Business Site",
    description:
      "SAMPLE — Custom WordPress build with a bespoke theme, on-page SEO and cPanel deployment for a small business. Replace with a client site you've shipped.",
    image: "amber",
    tags: ["WordPress", "PHP", "cPanel", "SEO"],
    categories: ["Web", "WordPress"],
    github: "https://github.com/Jit23456",
    demo: "#",
  },
  {
    title: "Analytics Dashboard",
    description:
      "SAMPLE — Real-time metrics dashboard with auth, charts and a Supabase backend deployed to Vercel. Update with your own dashboard project.",
    image: "rose",
    tags: ["React", "Supabase", "Charts", "Vercel"],
    categories: ["Web", "React", "Full Stack"],
    github: "https://github.com/Jit23456",
    demo: "#",
  },
];

export const projectFilters = [
  "All",
  "AI",
  "Web",
  "Python",
  "Full Stack",
  "React",
  "Flask",
  "WordPress",
];

export type Experience = {
  company: string;
  role: string;
  duration: string;
  location: string;
  points: string[];
};

export const experiences: Experience[] = [
  {
    company: "Data Evangelist Central Inc.",
    role: "Software Engineer Intern",
    duration: "May 2026 – Present",
    location: "Remote",
    points: [
      "Design & develop full-stack, database-driven web apps with Next.js, React, Node.js and JavaScript across the full SDLC.",
      "Build & maintain REST APIs and backend services; integrate third-party APIs and JSON-based data workflows.",
      "Write unit & automated tests, perform peer code reviews, and troubleshoot production issues for stability.",
      "Implement rich-text editing with TipTap and deploy to Microsoft Azure via Git-based CI/CD in an Agile team.",
    ],
  },
  {
    company: "Travarsa Private Limited",
    role: "Python (ML/AI) Web Developer Associate Intern",
    duration: "June 2026 – Present",
    location: "Kolkata, India",
    points: [
      "Apply Python, Flask and REST API development to build practical, database-driven full-stack projects.",
      "Strengthen data structures, algorithms and ML/AI fundamentals; apply them to responsive, standards-driven features with testing & documentation.",
    ],
  },
];

export type Education = {
  school: string;
  degree: string;
  duration: string;
  detail: string;
};

export const education: Education[] = [
  {
    school: "Narula Institute of Technology",
    degree: "B.Tech, Computer Science & Business Systems",
    duration: "2022 – 2026",
    detail: "CGPA: 7.82 / 10",
  },
];

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  color: string;
  verify?: string;
};

export const certifications: Certification[] = [
  {
    title: "OCI 2025 Certified Generative AI Professional",
    issuer: "Oracle",
    date: "2025",
    color: "indigo",
    verify: "#",
  },
  {
    title: "AI Certification",
    issuer: "IBM SkillsBuild",
    date: "2025",
    color: "cyan",
    verify: "#",
  },
  {
    title: "Machine Learning",
    issuer: "NPTEL",
    date: "2024",
    color: "violet",
    verify: "#",
  },
  {
    title: "Data Mining",
    issuer: "NPTEL",
    date: "2024",
    color: "emerald",
    verify: "#",
  },
  {
    title: "Python",
    issuer: "Kaggle",
    date: "2024",
    color: "amber",
    verify: "#",
  },
  {
    title: "SQL Basic + 5-Star Python Badge",
    issuer: "HackerRank",
    date: "2024",
    color: "rose",
    verify: "#",
  },
];

export type Testimonial = {
  name: string;
  role: string;
  company: string;
  rating: number;
  feedback: string;
  initials: string;
};

// SAMPLE testimonials — replace with real client feedback as you collect it.
export const testimonials: Testimonial[] = [
  {
    name: "Ananya Sharma",
    role: "Startup Founder",
    company: "EdTech Startup",
    rating: 5,
    initials: "AS",
    feedback:
      "Surajit shipped our learning platform end to end — payments, database and a fast UI. Communication was clear and delivery was on time.",
  },
  {
    name: "Rahul Verma",
    role: "Product Manager",
    company: "SaaS Company",
    rating: 5,
    initials: "RV",
    feedback:
      "The RAG assistant he built answers our support questions accurately. Clean code, well tested, and easy to hand over.",
  },
  {
    name: "Priya Nair",
    role: "Marketing Lead",
    company: "Local Business",
    rating: 5,
    initials: "PN",
    feedback:
      "Our new website looks premium and loads instantly. Surajit understood the brief and improved on it. Highly recommended.",
  },
  {
    name: "Daniel Okafor",
    role: "CTO",
    company: "Fintech",
    rating: 5,
    initials: "DO",
    feedback:
      "Reliable full-stack partner. Integrated our APIs cleanly and delivered a dashboard the whole team now depends on.",
  },
];

export type PricingTier = {
  name: string;
  price: string;
  period: string;
  desc: string;
  features: string[];
  popular?: boolean;
  cta: string;
};

// SAMPLE pricing — adjust to your real rates.
export const pricing: PricingTier[] = [
  {
    name: "Hourly Rate",
    price: "$6",
    period: "/ hour",
    desc: "Hourly freelance rate for development and support.",
    cta: "Contact",
    features: [
      "Flexible hourly billing",
      "Fast communication",
      "Project scoping per hour",
    ],
  },
];

export const processSteps = [
  { step: "01", title: "Discovery", desc: "Understand your goals, users and requirements.", icon: "search" },
  { step: "02", title: "Planning", desc: "Scope, architecture, timeline and clear estimates.", icon: "plan" },
  { step: "03", title: "Design", desc: "Wireframes and a polished, modern UI/UX.", icon: "design" },
  { step: "04", title: "Development", desc: "Clean, tested code built across the full stack.", icon: "code" },
  { step: "05", title: "Testing", desc: "Unit, automated & manual QA plus code review.", icon: "test" },
  { step: "06", title: "Delivery", desc: "Deploy, hand over docs and provide support.", icon: "rocket" },
];

export const faqs = [
  {
    q: "What kind of projects do you take on?",
    a: "Full-stack web apps, AI/GenAI features (LLM & RAG), business & portfolio websites, dashboards, WordPress builds and API integrations. If it involves modern web or AI, I can help.",
  },
  {
    q: "What is your tech stack?",
    a: "React, Next.js and TypeScript on the frontend; Python, Flask, FastAPI and Node.js on the backend; PostgreSQL, Supabase and MySQL for data; and Vercel, Railway and Azure for cloud deployment.",
  },
  {
    q: "How do you handle communication and timelines?",
    a: "I work in an Agile way with clear milestones, regular updates and code reviews. You'll always know the status and get honest estimates upfront.",
  },
  {
    q: "Do you provide support after delivery?",
    a: "Yes. Every project includes a support window for fixes, and I offer ongoing maintenance or feature work if you need it.",
  },
  {
    q: "Are you available for freelance / contract work?",
    a: "Currently available for freelance projects. Reach out via the contact form or email and I'll reply within 24 hours.",
  },
];

export const techMarquee = [
  "React", "Next.js", "TypeScript", "Python", "Flask", "FastAPI", "Node.js",
  "PostgreSQL", "Supabase", "MySQL", "Vercel", "Railway", "Azure", "WordPress",
  "LLM", "RAG", "Generative AI", "REST API", "Git", "Tailwind CSS", "TipTap",
];

export const currentlyLearning = ["LangChain", "Vector Databases", "Three.js", "Docker", "AI Agents"];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];
