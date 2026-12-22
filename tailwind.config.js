const config = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class", // important!
  theme: {
    extend: {
      fontFamily: {
        sans: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: "var(--primary)",
        // lesson-sheet theme: warm ink on paper, green highlighter accent
        slate: { 50: "#f9f2e8", 100: "#f4ebe0", 200: "#ddd3c5", 300: "#c6bbac", 400: "#9a9289", 500: "#6f6961", 600: "#57514a", 700: "#46413b", 800: "#34302b", 900: "#1d1b18", 950: "#121110" },
        zinc: { 50: "#f9f2e8", 100: "#f4ebe0", 200: "#ddd3c5", 300: "#c6bbac", 400: "#9a9289", 500: "#6f6961", 600: "#57514a", 700: "#46413b", 800: "#34302b", 900: "#1d1b18", 950: "#121110" },
        gray: { 50: "#f9f2e8", 100: "#f4ebe0", 200: "#ddd3c5", 300: "#c6bbac", 400: "#9a9289", 500: "#6f6961", 600: "#57514a", 700: "#46413b", 800: "#34302b", 900: "#1d1b18", 950: "#121110" },
        blue: { 50: "#eef5e2", 100: "#dfeccb", 200: "#cfe3b2", 300: "#b2d491", 400: "#8fbf66", 500: "#5f9a3c", 600: "#3f7a2a", 700: "#2f5e20", 800: "#244a19", 900: "#1a3320", 950: "#10210f" },
      },
      animation: {
        blink: "blink 1s step-start infinite",
        typing: "typing 0.8s steps(40, end)",
      },
      keyframes: {
        blink: {
          "50%": { opacity: "0" },
        },
        typing: {
          from: { width: "0" },
          to: { width: "100%" },
        },
        wave: {
          "0%": { transform: "rotate(0.0deg)" },
          "10%": { transform: "rotate(14deg)" },
          "20%": { transform: "rotate(-8deg)" },
          "30%": { transform: "rotate(14deg)" },
          "40%": { transform: "rotate(-4deg)" },
          "50%": { transform: "rotate(10deg)" },
          "60%": { transform: "rotate(0.0deg)" },
          "100%": { transform: "rotate(0.0deg)" },
        },
        pan: {
          "0%": { transform: "translate(0, 0)" },
          "100%": { transform: "translate(-20px, -20px)" },
        },
        star: {
          "0%": { transform: "rotate(-12deg)" },
          "50%": { transform: "rotate(12deg)" },
        },
      },
      animation: {
        blink: "blink 1s step-start infinite",
        typing: "typing 0.8s steps(40, end)",
        slowPan: "pan 4s linear infinite",
        starGlow: "starGlow 2.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
