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
        ink: "#1F1F1F",
        cream: "#F5F1EA",
        orange: "#E8602C",
        "orange-dark": "#B8431B",
        "stone-100": "#EDEAE3",
        "stone-600": "#6B6B6B",
        "stone-800": "#2A2A2A",
      },
      fontFamily: {
        display: ["var(--font-poppins)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
letterSpacing: {
        tight: "-0.02em",
        tighter: "-0.04em",
      },
      lineHeight: {
        reading: "1.65",
      },
      borderRadius: {
        pill: "999px",
      },
      transitionDuration: {
        "150": "150ms",
        "200": "200ms",
        "250": "250ms",
        "400": "400ms",
      },
    },
  },
  plugins: [],
};
export default config;
