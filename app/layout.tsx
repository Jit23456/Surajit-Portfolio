import type { Metadata } from "next";
import "./globals.css";

const site = "https://surajit-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: "Surajit Chakraborty — Full Stack & AI Developer",
  description:
    "Freelance Full Stack, AI & Web Developer specializing in React, Next.js, Python, Flask, FastAPI, LLM/RAG, Generative AI, Supabase and cloud. Available for freelance projects.",
  keywords: [
    "Surajit Chakraborty",
    "Full Stack Developer",
    "AI Developer",
    "Freelance Developer",
    "Next.js",
    "React",
    "Python",
    "Flask",
    "FastAPI",
    "RAG",
    "LLM",
    "Generative AI",
    "Supabase",
  ],
  authors: [{ name: "Surajit Chakraborty" }],
  openGraph: {
    title: "Surajit Chakraborty — Full Stack & AI Developer",
    description:
      "Freelance Full Stack, AI & Web Developer. React, Next.js, Python, LLM/RAG, Generative AI.",
    url: site,
    siteName: "Surajit Chakraborty Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Surajit Chakraborty — Full Stack & AI Developer",
    description: "Freelance Full Stack, AI & Web Developer.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme');if(t==='light'){document.documentElement.classList.remove('dark');document.documentElement.classList.add('light');}}catch(e){}`,
          }}
        />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
