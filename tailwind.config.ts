import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0A1B33",
          deep: "#061018",
          soft: "#163050",
        },
        signal: {
          DEFAULT: "#C41E3A",
          deep: "#9E1830",
          tint: "#FCE8EC",
        },
        paper: {
          DEFAULT: "#F7F8FA",
          warm: "#FFFFFF",
        },
        ink: {
          DEFAULT: "#0A1B33",
          muted: "#5A6B7D",
          soft: "#8A9AAB",
          line: "#D8DEE6",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "sans-serif"],
        body: ["var(--font-body)", "ui-sans-serif", "sans-serif"],
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out both",
        "fade-in": "fade-in 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
