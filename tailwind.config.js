/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.5rem", lg: "3rem" },
    },
    extend: {
      fontFamily: {
        serif: ["Fraunces", "ui-serif", "Georgia", "serif"],
        sans: ["Inter Tight", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      colors: {
        ink: {
          950: "#0a0a0b",
          900: "#101012",
          800: "#16161a",
          700: "#1c1c20",
          600: "#26262d",
          500: "#3a3a44",
          400: "#666673",
          300: "#a3a3b2",
          200: "#d4d4dc",
          100: "#f5f1e8", // 暖白主文字
        },
        accent: {
          gold: "#e8c547",
          easy: "#00b8a3",
          medium: "#ffc01e",
          hard: "#ff375f",
        },
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "blink": {
          "0%, 50%": { opacity: "1" },
          "50.01%, 100%": { opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        "blink": "blink 1.1s steps(1) infinite",
      },
    },
  },
  plugins: [],
};
