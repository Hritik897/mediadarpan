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
        kp: {
          red: "#D42620",
          "red-hover": "#B51E19",
          nav: "#141414",
          "nav-alt": "#191919",
          orange: "#FF9933",
          blue: "#326CAC",
          "blue-soft": "rgba(50, 108, 172, 0.27)",
          "bg-ad": "#F6F6F6",
          "bg-footer": "#F7F7F7",
          "bg-sponsored": "#F2F2F2",
          border: "#E9E9E9",
          "border-dark": "#C9C9C9",
          "border-rule": "#E2E2E2",
          ink: "#000000",
          heading: "#111111",
          body: "#333333",
          muted: "#666666",
          caption: "#767676",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "Times New Roman", "serif"],
        sans: ["var(--font-sans)", "Arial", "Helvetica Neue", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "Times New Roman", "serif"],
      },
      maxWidth: {
        kp: "1248px",
      },
    },
  },
  plugins: [],
};

export default config;
