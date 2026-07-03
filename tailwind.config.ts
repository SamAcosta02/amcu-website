import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F0EEE9",
        steel: {
          DEFAULT: "#3C5663",
          light: "#557082",
          dark: "#2C414C",
        },
        petrol: {
          DEFAULT: "#1D424B",
          dark: "#142F36",
        },
        royal: "#2B4C9B",
        navy: "#1F3A6B",
        leaf: "#7FB23C",
        gold: "#C7C82E",
      },
      fontFamily: {
        display: ["var(--font-archivo)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "72rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
