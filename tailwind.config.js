/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Sora", "sans-serif"],
      },
      colors: {
        bg: "#15130F",
        "bg-alt": "#1B1815",
        surface: "#201D18",
        ink: "#F3EEE3",
        "ink-dim": "#A79D8A",
        "ink-faint": "#6E6656",
        gold: "#C9A227",
        "gold-2": "#E8C468",
      },
      transitionTimingFunction: {
        brand: "cubic-bezier(0.16, 0.84, 0.44, 1)",
      },
    },
  },
  plugins: [],
};
