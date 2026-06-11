import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: "#121212",
        ink: "#0a0a0a",
        amber: {
          DEFAULT: "#FF5722",
          glow: "#ff7a4d",
        },
        patina: "#5c7a6e",
        bone: "#e8e4dc",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": {
            transform: "scale(1)",
            boxShadow: "0 0 0 0 rgba(255, 87, 34, 0.6)",
          },
          "50%": {
            transform: "scale(1.06)",
            boxShadow: "0 0 18px 4px rgba(255, 87, 34, 0.35)",
          },
        },
        "reveal-delayed": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "elastic-pop": {
          "0%": { transform: "scale(0)" },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        "pulse-glow": "pulse-glow 1.6s ease-in-out infinite",
        "reveal-delayed": "reveal-delayed 0.7s ease-out 0.5s both",
        "elastic-pop": "elastic-pop 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) both",
      },
    },
  },
  plugins: [],
};
export default config;
