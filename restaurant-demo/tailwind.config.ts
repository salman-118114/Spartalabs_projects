import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#110c09",
        umber: "#1c1410",
        cream: "#f4ecdf",
        parchment: "#e9dcc6",
        saffron: "#e3a33b",
        oxblood: "#6e1f1a",
        clay: "#b85c38",
      },
      fontFamily: {
        serif: ["'Fraunces Variable'", "Georgia", "serif"],
        sans: ["'Manrope Variable'", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
