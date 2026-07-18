import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#4F46E5",
        secondary: "#7C3AED",
        accent: "#06B6D4",
        success: "#22C55E",
        base: "#0B1120",
      },
      fontFamily: {
        sans: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "grad-primary": "linear-gradient(135deg,#4F46E5 0%,#7C3AED 50%,#06B6D4 100%)",
        "grad-text": "linear-gradient(120deg,#818cf8 0%,#c084fc 45%,#22d3ee 100%)",
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(124,58,237,0.55)",
        "glow-accent": "0 0 40px -8px rgba(6,182,212,0.55)",
        neu: "8px 8px 24px rgba(0,0,0,0.45), -6px -6px 20px rgba(255,255,255,0.04)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        spinSlow: { to: { transform: "rotate(360deg)" } },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        aurora: {
          "0%,100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(30px,-20px) scale(1.1)" },
          "66%": { transform: "translate(-20px,20px) scale(0.95)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        spinSlow: "spinSlow 18s linear infinite",
        marquee: "marquee 28s linear infinite",
        aurora: "aurora 16s ease-in-out infinite",
        shimmer: "shimmer 2.2s infinite",
      },
    },
  },
  plugins: [],
};

export default config;
