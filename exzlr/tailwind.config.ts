import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/app/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      container: {
        center: true,
        padding: "1rem",
        screens: {
          "2xl": "1280px",
        },
      },
      colors: {
        brand: {
          purple: "#8B5CF6",
          pink: "#EC4899",
          blue: "#3B82F6",
          indigo: "#6366F1",
          cyan: "#06B6D4",
        },
      },
      boxShadow: {
        orb: "0 40px 80px -20px rgba(99,102,241,0.45)",
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(135deg, rgba(99,102,241,0.25), rgba(236,72,153,0.18) 40%, rgba(59,130,246,0.18))",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2.2s linear infinite",
        spinSlow: "spin 12s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-700px 0" },
          "100%": { backgroundPosition: "700px 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
