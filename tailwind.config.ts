import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // Luxury wedding palette (see app/globals.css for the CSS variables).
        warmwhite: "hsl(var(--warm-white) / <alpha-value>)",
        ivory: "hsl(var(--ivory) / <alpha-value>)",
        champagne: "hsl(var(--champagne) / <alpha-value>)",
        gold: "hsl(var(--gold) / <alpha-value>)",
        rosegold: "hsl(var(--rose-gold) / <alpha-value>)",
        soft: "hsl(var(--soft-black) / <alpha-value>)",
        muted: "hsl(var(--muted-gray) / <alpha-value>)",
        // shadcn-style semantic tokens
        background: "hsl(var(--background) / <alpha-value>)",
        foreground: "hsl(var(--foreground) / <alpha-value>)",
        border: "hsl(var(--border) / <alpha-value>)",
        ring: "hsl(var(--ring) / <alpha-value>)",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "serif"],
        display: ["var(--font-playfair)", "Playfair Display", "serif"],
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        body: ["var(--font-manrope)", "Manrope", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        widerlux: "0.28em",
      },
      maxWidth: {
        prose: "62ch",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "scroll-hint": {
          "0%, 100%": { transform: "translateY(0)", opacity: "0.4" },
          "50%": { transform: "translateY(8px)", opacity: "1" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-in": "fade-in 1.2s cubic-bezier(0.16, 1, 0.3, 1) both",
        "scroll-hint": "scroll-hint 2s ease-in-out infinite",
        shimmer: "shimmer 2s infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
