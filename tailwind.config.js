/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        night: "#070706",
        carbon: "#12100e",
        graphite: "#1b1713",
        champagne: "#f5ead2",
        cream: "#fff8e8",
        gold: "#d8b46a",
        copper: "#b86f3f",
        wine: "#632c3a",
        teal: "#68d5c8",
      },
      fontFamily: {
        display: ["Cormorant Garamond", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        tech: ["Space Grotesk", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 45px rgba(216, 180, 106, 0.22)",
        copper: "0 24px 90px rgba(184, 111, 63, 0.2)",
      },
      backgroundImage: {
        "lux-grid":
          "linear-gradient(rgba(245, 234, 210, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(245, 234, 210, 0.08) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
