/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        // Primary: Health-focused teal palette
        primary: {
          50: "#f0fdfa",
          100: "#ccfbf1",
          200: "#99f6e4",
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#14b8a6",
          600: "#0d9488",
          700: "#0f766e",
          800: "#115e59",
          900: "#134e4a",
        },
        // Secondary: Sky palette
        secondary: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
          800: "#075985",
          900: "#0c4a6e",
        },
        // Support teal palette
        teal: {
          50: "#f0fdfa",
          100: "#ccfbf1",
          200: "#99f6e4",
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#14b8a6",
          600: "#0d9488",
          700: "#0f766e",
          800: "#115e59",
          900: "#134e4a",
        },
        // Accent: Amber/Orange
        accent: {
          50: "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
          700: "#b45309",
        },
        // Danger: Red
        danger: {
          50: "#fef2f2",
          100: "#fee2e2",
          200: "#fecaca",
          300: "#fca5a5",
          400: "#f87171",
          500: "#ef4444",
          600: "#dc2626",
          700: "#b91c1c",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "Noto Sans",
          "Noto Sans Devanagari",
          "Noto Sans Bengali",
          "system-ui",
          "sans-serif",
        ],
      },
      fontSize: {
        accessibility: ["1.25rem", "1.75rem"],
        "heading-lg": ["2rem", "2.5rem"],
      },
      spacing: {
        touch: "3rem",
        "touch-lg": "4rem",
      },
      minHeight: {
        touch: "3rem",
        "touch-lg": "4rem",
      },
      minWidth: {
        touch: "3rem",
        "touch-lg": "4rem",
      },
      borderRadius: {
        card: "1rem",
        button: "0.75rem",
      },
      animation: {
        "gradient-x": "gradient-x 15s ease infinite",
        "gradient-y": "gradient-y 15s ease infinite",
        "gradient-xy": "gradient-xy 15s ease infinite",
        blob: "blob 7s infinite",
        shimmer: "shimmer 2s linear infinite",
        glow: "glow 2s ease-in-out infinite alternate",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "border-flow": "border-flow 3s linear infinite",
        "shine": "shine 2s linear infinite",
      },
      keyframes: {
        "gradient-x": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "gradient-y": {
          "0%, 100%": { backgroundPosition: "50% 0%" },
          "50%": { backgroundPosition: "50% 100%" },
        },
        "gradient-xy": {
          "0%, 100%": { backgroundPosition: "0% 0%" },
          "50%": { backgroundPosition: "100% 100%" },
        },
        blob: {
          "0%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(30px, -50px) scale(1.1)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.9)" },
          "100%": { transform: "translate(0px, 0px) scale(1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        glow: {
          from: { boxShadow: "0 0 20px -10px rgba(20, 184, 166, 0.45)" },
          to: { boxShadow: "0 0 30px -5px rgba(56, 189, 248, 0.5)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(20, 184, 166, 0.35)" },
          "50%": { boxShadow: "0 0 30px 15px rgba(56, 189, 248, 0.18)" },
        },
        "border-flow": {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "300% 50%" },
        },
        shine: {
          "0%": { left: "-100%" },
          "100%": { left: "200%" },
        },
      },
      boxShadow: {
        "glow-sm": "0 0 15px -3px rgba(20, 184, 166, 0.3)",
        "glow-md": "0 0 25px -5px rgba(20, 184, 166, 0.38)",
        "glow-lg": "0 0 40px -10px rgba(20, 184, 166, 0.48)",
        "glow-purple": "0 0 40px -10px rgba(20, 184, 166, 0.48)",
        "glow-blue": "0 0 40px -10px rgba(56, 189, 248, 0.48)",
        "glow-teal": "0 0 40px -10px rgba(20, 184, 166, 0.5)",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
