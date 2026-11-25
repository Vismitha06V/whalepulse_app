import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        whale: {
          dark: "#06060a",
          card: "#0d0d14",
          border: "#1a1a2e",
          accent: "#00d4ff",
          green: "#00ff88",
          red: "#ff3366",
          purple: "#8b5cf6",
          orange: "#ff8800",
          dim: "#4a4a6a",
          text: "#e0e0e0",
          muted: "#8888aa",
        },
      },
    },
  },
  plugins: [],
};

export default config;
