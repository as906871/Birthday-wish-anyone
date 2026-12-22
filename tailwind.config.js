/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        script: ['"Great Vibes"', "cursive"],
        display: ['"Playfair Display"', "serif"],
        body: ['"Poppins"', "sans-serif"],
      },
      keyframes: {
        floatUp: {
          "0%": { transform: "translateY(0) rotate(0deg)", opacity: "0" },
          "10%": { opacity: "1" },
          "100%": { transform: "translateY(-115vh) rotate(360deg)", opacity: "0" },
        },
        shake: {
          "0%,100%": { transform: "rotate(0deg)" },
          "20%": { transform: "rotate(-8deg)" },
          "40%": { transform: "rotate(8deg)" },
          "60%": { transform: "rotate(-5deg)" },
          "80%": { transform: "rotate(5deg)" },
        },
        flicker: {
          "0%,100%": { transform: "scaleY(1) translateX(0)", opacity: "1" },
          "25%": { transform: "scaleY(1.15) translateX(-1px)", opacity: ".9" },
          "50%": { transform: "scaleY(.9) translateX(1px)", opacity: "1" },
          "75%": { transform: "scaleY(1.1) translateX(0)", opacity: ".85" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        heartbeat: {
          "0%,100%": { transform: "scale(1)" },
          "15%": { transform: "scale(1.18)" },
          "30%": { transform: "scale(1)" },
          "45%": { transform: "scale(1.12)" },
        },
        twinkle: {
          "0%,100%": { opacity: ".2", transform: "scale(.8)" },
          "50%": { opacity: "1", transform: "scale(1.2)" },
        },
      },
      animation: {
        floatUp: "floatUp linear infinite",
        shake: "shake 1s ease-in-out infinite",
        flicker: "flicker .3s ease-in-out infinite",
        shimmer: "shimmer 4s linear infinite",
        heartbeat: "heartbeat 1.4s ease-in-out infinite",
        twinkle: "twinkle ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
