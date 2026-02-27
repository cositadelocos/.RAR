import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: 'class',
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        museo1: {
          light: '#bfdbfe', // blue-200
          DEFAULT: '#3b82f6', // blue-500
          dark: '#1e40af', // blue-800
        },
        museo2: {
          light: '#fde68a', // amber-200
          DEFAULT: '#f59e0b', // amber-500
          dark: '#b45309', // amber-700
        }
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
