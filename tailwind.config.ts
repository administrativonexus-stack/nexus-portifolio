import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        preto:  "#0d0d0d",
        branco: "#f5f2ed",
        accent: "#c8f542",
        accent2:"#42f5c5",
        cinza:  "#1a1a1a",
        cinza2: "#2a2a2a",
        muted:  "#888888",
      },
      fontFamily: {
        syne:      ["var(--font-syne)", "sans-serif"],
        bebas:     ["var(--font-bebas)", "sans-serif"],
        cormorant: ["var(--font-cormorant)", "serif"],
        figtree:   ["var(--font-figtree)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
