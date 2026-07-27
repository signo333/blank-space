/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Sora", "sans-serif"],
      },
      colors: {
        bg: "#0A0A0A",
        "bg-alt": "#111111",
        surface: "#161616",
        ink: "#F5F5F4",
        "ink-dim": "#A3A19C",
        "ink-faint": "#6B6964",
        accent: "#FFFFFF",
        "accent-dim": "#D4D2CC",
      },
      transitionTimingFunction: {
        brand: "cubic-bezier(0.16, 0.84, 0.44, 1)",
      },
    },
  },
  plugins: [],
};
