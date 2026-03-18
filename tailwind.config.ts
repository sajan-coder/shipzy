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
        primary: {
          DEFAULT: "#7C3AED", // Purple
          light: "#A78BFA",
          dark: "#5B21B6",
        },
        success: {
          DEFAULT: "#10B981", // Green
        },
        warning: {
          DEFAULT: "#F59E0B", // Orange
        },
        error: {
          DEFAULT: "#EF4444", // Red
        },
        background: {
          DEFAULT: "#F9FAFB", // Light Gray
          darker: "#F3F4F6",
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
