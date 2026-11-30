import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0a",
        coal: "#141414",
        ash: "#1e1e1e",
        bone: "#f2f0ea",
        volt: "#d4ff3a",
        smoke: "#8a8a85",
      },
      fontFamily: {
        display: ["Anton", "Impact", "sans-serif"],
        sans: ["'Space Grotesk Variable'", "system-ui", "sans-serif"],
      },
      letterSpacing: { tightest: "-0.04em" },
    },
  },
  plugins: [],
};
export default config;
