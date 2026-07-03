import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: {
            50: "#eef4ff",
            100: "#d9e6ff",
            300: "#93b4ff",
            500: "#3b6cff",
            600: "#2952e0",
            700: "#1f3fb0",
            900: "#152a75",
          },
          purple: {
            50: "#f5f0ff",
            100: "#e6d9ff",
            300: "#b794ff",
            500: "#8b3bff",
            600: "#7429e0",
            700: "#5a1fb0",
            900: "#3a1575",
          },
        },
        surface: {
          light: "#ffffff",
          dark: "#0b0b12",
          "dark-alt": "#131320",
        },
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #3b6cff 0%, #8b3bff 100%)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.4s ease-in-out",
        "slide-up": "slideUp 0.4s ease-out",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
