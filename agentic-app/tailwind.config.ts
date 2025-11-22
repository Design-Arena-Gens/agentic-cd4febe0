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
        primary: {
          50: "#f0f7ff",
          100: "#cfe4ff",
          200: "#9fccff",
          300: "#6fb3ff",
          400: "#3f9aff",
          500: "#0f81ff",
          600: "#0067e6",
          700: "#004fb4",
          800: "#003782",
          900: "#002050",
        },
      },
    },
  },
  plugins: [],
};

export default config;
