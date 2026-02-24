import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f5f5ff",
          100: "#e6e6ff",
          200: "#c4c4ff",
          300: "#9b9bff",
          400: "#6f6fff",
          500: "#4a4aff",
          600: "#3030e6",
          700: "#2424b4",
          800: "#1d1d8a",
          900: "#19196e"
        }
      }
    }
  },
  plugins: []
};

export default config;
