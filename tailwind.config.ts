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
        paper: "#f5f4ef",
        "paper-dark": "#ecebe4",
        ink: "#20221e",
        muted: "#75776f",
        line: "#deded5",
        acid: "#d5f36a",
        orange: "#ff6545",
        dark: "#20231f",
        "dark-soft": "#2a2e29",
      },
      fontFamily: {
        sans: ["Segoe UI", "Arial", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};
export default config;