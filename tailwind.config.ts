import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
          800: "#075985",
          900: "#0c4a6e"
        },
        accent: {
          mint: "#b8ffe0",
          coral: "#ffb19a",
          sand: "#f5ecdb",
          ink: "#0f172a"
        }
      },
      boxShadow: {
        card: "0 20px 60px rgba(15, 23, 42, 0.08)"
      },
      backgroundImage: {
        "clinical-grid":
          "radial-gradient(circle at top, rgba(14,165,233,0.16), transparent 35%), linear-gradient(rgba(15,23,42,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.06) 1px, transparent 1px)"
      },
      backgroundSize: {
        "clinical-grid": "auto, 28px 28px, 28px 28px"
      }
    }
  },
  plugins: []
};

export default config;
