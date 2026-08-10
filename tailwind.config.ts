import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0a0a0f",
        surface: "#13131f",
        surfaceHighlight: "#1c1c2e",
        accent: "#6366f1",
        accentGlow: "#818cf8",
        success: "#22c55e",
        danger: "#ef4444",
        textPrimary: "#f8fafc",
        textSecondary: "#94a3b8",
        textMuted: "#475569",
      },
      fontFamily: {
        sans: ["-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
      },
      animation: {
        "card-in": "cardIn 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
        shake: "shake 0.35s ease-in-out",
      },
      keyframes: {
        cardIn: {
          "0%": { opacity: "0", transform: "translateY(20px) scale(0.96)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "25%": { transform: "translateX(-10px)" },
          "75%": { transform: "translateX(10px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;