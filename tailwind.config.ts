import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ink: "#070b1a", panel: "#0d1430", neon: "#22d3ee", volt: "#facc15", rose2: "#fb7185", mint: "#34d399" },
    animation: { float: "float 6s ease-in-out infinite", rise: "rise .8s ease both", marquee: "marquee 28s linear infinite" },
    keyframes: {
      float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-14px)" } },
      rise: { from: { opacity: "0", transform: "translateY(24px)" }, to: { opacity: "1", transform: "none" } },
      marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
    },
  } },
  plugins: [],
};
export default config;
