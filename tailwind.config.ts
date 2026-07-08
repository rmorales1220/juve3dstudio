import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Elegant dark base with warm wood/terracotta accents
        ink: {
          DEFAULT: "#0e0d0b",
          soft: "#15130f",
          card: "#1b1814",
          line: "#2b2620",
        },
        bone: {
          DEFAULT: "#f2ede4",
          soft: "#cfc7ba",
          muted: "#8f887c",
        },
        terracotta: {
          DEFAULT: "#c06e4f",
          soft: "#d98d6f",
          deep: "#9c543a",
        },
        wood: {
          DEFAULT: "#a97b53",
          soft: "#c39a72",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.35em",
      },
      maxWidth: {
        editorial: "76rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.9s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
