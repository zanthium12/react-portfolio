/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#050914",
        surface: "#0B1130",
        card: "#10173E",
        accent: {
          blue: "#2E6FF3",
          cyan: "#22D3EE",
        },
        muted: "#8B93BE",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(46,111,243,0.35)",
      },
    },
  },
  plugins: [],
};
