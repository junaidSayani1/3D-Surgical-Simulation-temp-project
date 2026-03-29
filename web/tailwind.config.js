/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        clinical: {
          950: "#0a0f14",
          900: "#0f1620",
          850: "#121a26",
          800: "#1a2433",
          700: "#243044",
          600: "#3d4f66",
          500: "#5a6e85",
          400: "#8a9bb0",
          300: "#b8c4d4",
          200: "#dce4ee",
          100: "#eef3f8",
        },
        accent: {
          cyan: "#22d3ee",
          teal: "#2dd4bf",
          rose: "#fb7185",
          amber: "#fbbf24",
        },
      },
      fontFamily: {
        sans: ["DM Sans", "system-ui", "sans-serif"],
        display: ["Instrument Serif", "Georgia", "serif"],
      },
      backgroundImage: {
        "grid-clinical":
          "linear-gradient(to right, rgba(34,211,238,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.03) 1px, transparent 1px)",
        "radial-glow":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(45,212,191,0.15), transparent), radial-gradient(ellipse 60% 40% at 100% 50%, rgba(34,211,238,0.08), transparent)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};
