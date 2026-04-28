/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0A",
        lime: "#d2ff00",
        "dark-green": "#282c20",
      },
      keyframes: {
        "hero-marquee": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "hero-marquee": "hero-marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};
