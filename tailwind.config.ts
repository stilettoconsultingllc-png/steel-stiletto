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
        // Steel & Stiletto (existing brand)
        navy: "#0a1628",
        brown: "#8B5E3C",
        // Ascendher ("dawn over aubergine")
        ascend: {
          ink: "#140F1B",
          panel: "#1B1426",
          plum: "#2A1F38",
          gold: "#E9C083",
          "gold-deep": "#C99A57",
          rose: "#E79A93",
          blush: "#F3D9D2",
          violet: "#9D86C9",
          cream: "#F6EFE6",
        },
      },
      fontFamily: {
        poppins: ["var(--font-poppins)", "sans-serif"],
        fraunces: ["var(--font-fraunces)", "Georgia", "serif"],
        hanken: ["var(--font-hanken)", "system-ui", "sans-serif"],
      },
      keyframes: {
        "dawn-drift": {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(2%, -3%, 0) scale(1.08)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
      },
      animation: {
        "dawn-drift": "dawn-drift 18s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
