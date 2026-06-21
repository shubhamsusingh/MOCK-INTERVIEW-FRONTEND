/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  // Disable Tailwind's base reset so it doesn't fight Ant Design's own
  // CSS reset. Utility classes still work everywhere.
  corePlugins: {
    preflight: false,
  },
  theme: {
    screens: {
      xs: "375px", // Mobile
      sm: "640px",
      md: "768px", // Tablet
      lg: "1024px",
      xl: "1440px", // Desktop
      "2xl": "1536px",
    },
    extend: {
      colors: {
        midnight: {
          DEFAULT: "#14213D",
          50: "#EEF1F8",
          100: "#D6DCEC",
          200: "#AEB9DA",
          300: "#8696C7",
          400: "#5E73B5",
          500: "#3A4F94",
          600: "#243B72",
          700: "#1A2C57",
          800: "#14213D",
          900: "#0B1326",
          950: "#070D19",
        },
        ink: "#0B1120",
        paper: "#FAF9F6",
        spark: {
          DEFAULT: "#FFB703",
          50: "#FFF8E6",
          100: "#FFEDB8",
          200: "#FFE08A",
          300: "#FFD35C",
          400: "#FFC42E",
          500: "#FFB703",
          600: "#E0A000",
          700: "#B37F00",
          800: "#865F00",
          900: "#594000",
        },
        mint: {
          DEFAULT: "#2EC4B6",
          50: "#E7FAF8",
          100: "#C4F1EC",
          400: "#4FD7C9",
          500: "#2EC4B6",
          600: "#229E92",
          700: "#1A786F",
        },
        coral: {
          DEFAULT: "#E76F51",
          50: "#FDEEEA",
          100: "#FAD2C6",
          400: "#EC8B70",
          500: "#E76F51",
          600: "#CC5337",
          700: "#A4402A",
        },
      },
      fontFamily: {
        display: ["'Sora'", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["'Inter'", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        soft: "0 2px 10px -2px rgba(20, 33, 61, 0.08)",
        card: "0 8px 30px -8px rgba(20, 33, 61, 0.18)",
        glow: "0 0 0 1px rgba(255, 183, 3, 0.4), 0 8px 24px -4px rgba(255, 183, 3, 0.35)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: 0, transform: "translateY(12px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: 0.6 },
          "100%": { transform: "scale(1.5)", opacity: 0 },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
        "pulse-ring": "pulse-ring 1.6s cubic-bezier(0.2,0.6,0.4,1) infinite",
      },
    },
  },
  plugins: [],
};
