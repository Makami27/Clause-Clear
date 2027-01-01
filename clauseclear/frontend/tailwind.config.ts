import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        mark: "#FFBE3D",
        ink: {
          950: "#000000",
          900: "#000000",
          800: "#0E0D17",
          700: "#26233B",
          600: "#454064",
        },
        paper: {
          100: "#F5F4FF",
          200: "#DCDAF0",
          400: "#A5A1C2",
        },
        highlight: {
          DEFAULT: "#9B8CFF",
          dim: "#4B3FA8",
        },
        redline: {
          DEFAULT: "#E85D4C",
          dim: "#7A362D",
        },
        clear: {
          DEFAULT: "#5FBF8F",
          dim: "#356B4F",
        },
      },
      fontFamily: {
        display: ["Unbounded", "system-ui"],
        body: ['"Instrument Sans"', "system-ui"],
      },
    },
  },
  plugins: [],
};
export default config;
