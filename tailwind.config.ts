import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#11273C", // main navy (unchanged from the current site)
          light: "#1B3A57",
          dark: "#0B1B2A",
          accent: "#B19D70", // gold accent
          gold: "#B19D70",
          "gold-light": "#CDBF9C",
          ivory: "#F7F5F0", // warm off-white for alternating sections
        },
      },
      fontFamily: {
        brand: ['"Cinzel"', "serif"], // wordmark only
        display: ['"Cormorant Garamond"', "Georgia", "serif"], // headings
        sans: ['"Inter Variable"', "Inter", "system-ui", "sans-serif"], // body
      },
      letterSpacing: {
        eyebrow: "0.22em",
      },
      maxWidth: {
        site: "76rem",
      },
    },
  },
  plugins: [],
};
export default config;
