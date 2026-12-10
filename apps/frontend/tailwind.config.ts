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
        sp: {
          blue: "#0098ff",
          "blue-light": "#e7f5ff",
          "dark-nav": "#17171c",
          "dark-hero": "#333333",
          "dark-card": "#393939",
          "gray-bg": "#f2f2f2",
          black: "#000000",
          white: "#ffffff",
        },
        brand: {
          blue: "#0098ff",
          lightBlue: "#e7f5ff",
          cardBlue: "#f4f9ff",
          dark: "#17171c",
          hero: "#333333",
          footerForm: "#393939",
        },
      },
      fontFamily: {
        sans: ["'Noto Sans Georgian'", "'Noto Sans'", "Arial", "sans-serif"],
      },
      borderRadius: {
        sp20: "20px",
        sp15: "15px",
        sp10: "10px",
      },
      boxShadow: {
        "sp-screen": "0px 10px 30px -10px rgba(0, 0, 0, 1)",
        "sp-card": "0px 10px 30px -12px rgba(0, 0, 0, 0.12)",
      },
      maxWidth: {
        sp: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
