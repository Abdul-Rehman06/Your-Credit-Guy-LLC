/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  safelist: ["bg-brand-blue", "bg-brand-green", "bg-brand-black"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        brand: {
          blue: "#0A4DFF",
          green: "#14C871",
          black: "#050505",
          gray: "#F4F5F7",
          dark: "#111111",
        }
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "sans-serif"],
        display: ["'Outfit'", "sans-serif"],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'conic-gradient(from 180deg at 50% 50%, rgba(10, 77, 255, 0.15) 0deg, rgba(20, 200, 113, 0.1) 180deg, rgba(10, 77, 255, 0.15) 360deg)',
      },
    },
  },
  plugins: [],
};