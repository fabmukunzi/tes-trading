import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Palette is red and white only. Everything else is a neutral grey.
        ink: {
          950: "#111112",
          900: "#1B1B1D",
          800: "#2B2B2E",
          700: "#3F3F43",
          600: "#59595E",
          500: "#76767C",
          400: "#9D9DA3",
          300: "#C5C5CA",
          200: "#E3E3E6",
          100: "#F1F1F3",
        },
        // Light section backgrounds
        sand: {
          50: "#FAFAFA",
          100: "#F5F5F6",
          200: "#EAEAEC",
          300: "#DADADD",
        },
        // Legacy name from the green version. Dark steps are now charcoal (photo overlays, footer),
        // lighter steps are red tints (chips, focus rings).
        forest: {
          950: "#0C0C0D",
          900: "#161617",
          800: "#232325",
          700: "#8C1B18",
          600: "#B02420",
          500: "#D0312D",
          100: "#FBE9E8",
        },
        // Primary accent: red
        brand: {
          300: "#F08A80",
          400: "#E2574B",
          500: "#D0312D",
          600: "#B02420",
          700: "#8C1B18",
        },
        // Legacy name from the yellow accent. Now light red tints (badges, secondary bars).
        gold: {
          300: "#F9CFCB",
          400: "#F08A80",
          500: "#E2574B",
          600: "#B02420",
          700: "#8C1B18",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "PingFang SC",
          "Hiragino Sans GB",
          "Microsoft YaHei",
          "Noto Sans SC",
          "system-ui",
          "sans-serif",
        ],
        display: [
          "var(--font-sans)",
          "PingFang SC",
          "Hiragino Sans GB",
          "Microsoft YaHei",
          "Noto Sans SC",
          "system-ui",
          "sans-serif",
        ],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(17,20,19,0.04)",
        lift: "0 18px 40px -18px rgba(17,17,18,0.28)",
      },
      maxWidth: {
        page: "76rem",
      },
    },
  },
  plugins: [],
};

export default config;
