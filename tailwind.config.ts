import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "var(--void)",
        s0: "var(--surface-0)",
        s1: "var(--surface-1)",
        s2: "var(--surface-2)",
        s3: "var(--surface-3)",
        s4: "var(--surface-4)",
        signal: "var(--signal)",
        "signal-dim": "var(--signal-dim)",
        heat: "var(--heat)",
        freq: "var(--freq)",
        gold: "var(--gold)",
        t0: "var(--text-0)",
        t1: "var(--text-1)",
        t2: "var(--text-2)",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        serif: ["var(--font-serif)", "serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        "display-xl": ["clamp(80px, 11vw, 160px)", { lineHeight: "0.92", letterSpacing: "-0.03em" }],
        "display-l": ["clamp(56px, 8vw, 112px)", { lineHeight: "0.95", letterSpacing: "-0.025em" }],
        "display-m": ["clamp(40px, 6vw, 80px)", { lineHeight: "1.0", letterSpacing: "-0.02em" }],
        h1: ["clamp(32px, 5vw, 64px)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        h2: ["clamp(24px, 3vw, 40px)", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        label: ["11px", { lineHeight: "1.2", letterSpacing: "0.15em" }],
        code: ["13px", { lineHeight: "1.6", letterSpacing: "0.03em" }],
      },
      animation: {
        "pulse-signal": "pulseSignal 2s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        scan: "scan 4s linear infinite",
      },
      keyframes: {
        pulseSignal: {
          "0%, 100%": { opacity: "1", boxShadow: "0 0 0 0 rgba(0,229,160,0.4)" },
          "50%": { opacity: "0.7", boxShadow: "0 0 0 8px rgba(0,229,160,0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        scan: {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "0 100px" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
