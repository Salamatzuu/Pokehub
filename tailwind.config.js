/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        crimson: "#DC143C",
        cobalt: "#0047AB",
        gold: "#FFD700",
        bg: "#FAFAFA",
        headline: "#222222",
        subtle: "#E0E0E0",
        white: "#ffffff",
      },
      fontFamily: {
        poppins: ["Poppins", "Segoe UI", "Arial", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
      },
      boxShadow: {
        glow: "0 0 22px #DC143C", // crimson
        soft: "0 2px 12px #0047AB", // cobalt, or pick as needed
      },
      transitionTimingFunction: {
        bounce: "cubic-bezier(.68,-0.55,.27,1.55)",
      },
    },
  },
  plugins: [],
};