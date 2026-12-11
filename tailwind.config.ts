import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Higher-contrast editorial palette — deeper plum/rose, same pink identity.
        blush: "#F6D9DE",
        rose: "#EFC3CB",
        palerose: "#FBE9EC",
        warmwhite: "#FFF9F7",
        cream: "#FBF3EC",
        ink: "#3A1420",
        inksoft: "#5E2A38",
        muted: "#7A5560",
        accent: "#A83A55",
        deepaccent: "#8E2A44",
        vivid: "#D6336C",
        gold: "#C9971C",
        golddeep: "#B8860B",
        line: "#E3A9B5",
      },
      fontFamily: {
        sans: ["Manrope", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        display: ['"Playfair Display"', "Georgia", "serif"],
      },
      maxWidth: { shell: "72rem" },
    },
  },
  plugins: [],
};
export default config;
