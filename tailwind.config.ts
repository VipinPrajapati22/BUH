import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./sections/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./actions/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        industrial: "#0B0B0B",
        navy: "#071120",
        gold: "#D4A24C",
        cream: "#F7F1E8",
        soft: "#FAFAFA",
        muted: "#8C8C8C"
      },
      fontFamily: {
        display: ["var(--font-oswald)", "Arial Narrow", "sans-serif"],
        editorial: ["var(--font-cormorant)", "Georgia", "serif"],
        body: ["var(--font-inter)", "Arial", "sans-serif"]
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.16, 1, 0.3, 1)"
      },
      boxShadow: {
        glow: "0 0 60px rgba(212, 162, 76, 0.22)",
        glass: "0 24px 80px rgba(0, 0, 0, 0.35)"
      }
    }
  },
  plugins: []
};

export default config;
