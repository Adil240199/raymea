import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        blush: "#F9E8E6",
        rose: "#F3D3D8",
        palerose: "#FBEFEF",
        warmwhite: "#FFF9F7",
        cream: "#FBF3EC",
        ink: "#5C2E3A",
        inksoft: "#7A4A57",
        muted: "#9A7A82",
        accent: "#C97B8A",
        deepaccent: "#B85C70",
        gold: "#D9A441",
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
