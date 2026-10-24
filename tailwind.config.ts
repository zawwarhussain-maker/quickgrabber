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
        brand: {
          bg: "#080F20",
          secondary: "#0D1729",
          card: "#111C31",
          primary: "#2563EB",
          accent: "#3B82F6",
          cyan: "#60A5FA",
          text: "#F8FAFC",
          muted: "#A8B5C9",
          dim: "#718096",
          border: "#25334A",
          light: {
            bg: "#F5F8FC",
            card: "#FFFFFF",
            text: "#0F172A",
            muted: "#475569",
            border: "#E2E8F0",
          },
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 25px -5px rgba(37, 99, 235, 0.35)",
        "glow-cyan": "0 0 30px -5px rgba(96, 165, 250, 0.3)",
        card: "0 10px 30px -10px rgba(8, 15, 32, 0.5)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;
