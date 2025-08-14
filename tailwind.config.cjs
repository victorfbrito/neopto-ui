/** @type {import('tailwindcss').Config} */
const v = n => `rgb(var(--${n}) / <alpha-value>)`;

module.exports = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  safelist: [
    "neo-display-lg", "neo-display-md", "neo-display-sm",
    "neo-headline-lg", "neo-headline-md", "neo-headline-sm",
    "neo-title-lg", "neo-title-md", "neo-title-sm",
    "neo-label-lg", "neo-label-md", "neo-label-sm",
    "neo-body-lg", "neo-body-md", "neo-body-sm",
    "font-normal", "font-medium", "font-semibold", "font-bold"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
      },
      fontSize: {
        "display-lg": ["57px", { lineHeight: "64px", letterSpacing: "-0.25px" }],
        "display-md": ["45px", { lineHeight: "52px" }],
        "display-sm": ["36px", { lineHeight: "44px" }],
        "headline-lg": ["32px", { lineHeight: "40px" }],
        "headline-md": ["28px", { lineHeight: "36px" }],
        "headline-sm": ["24px", { lineHeight: "32px" }],
        "title-lg": ["22px", { lineHeight: "28px" }],
        "title-md": ["16px", { lineHeight: "24px", letterSpacing: "0.15px" }],
        "title-sm": ["14px", { lineHeight: "20px", letterSpacing: "0.10px" }],
        "label-lg": ["14px", { lineHeight: "20px", letterSpacing: "0.10px" }],
        "label-md": ["12px", { lineHeight: "16px", letterSpacing: "0.50px" }],
        "label-sm": ["11px", { lineHeight: "16px", letterSpacing: "0.50px" }],
        "body-lg":  ["16px", { lineHeight: "24px", letterSpacing: "0.50px" }],
        "body-md":  ["14px", { lineHeight: "20px", letterSpacing: "0.25px" }],
        "body-sm":  ["12px", { lineHeight: "16px", letterSpacing: "0.40px" }]
      },
      colors: {
        primary: {
          white: v("primary-white"),
          grey: v("primary-grey"),
          black: v("primary-black"),
          blue: v("primary-blue"),
        },

        neutral: {
          50: v("neutral-50"),
          100: v("neutral-100"),
          200: v("neutral-200"),
          300: v("neutral-300"),
          400: v("neutral-400"),
          500: v("neutral-500"),
          600: v("neutral-600"),
          700: v("neutral-700"),
          900: v("neutral-900"),
        },

        teal: { 500: v("teal-500"), 700: v("teal-700") },
        cyan: { 400: v("cyan-400") },
        blue: { 500: v("blue-500"), 600: v("blue-600") },
        navy: { 800: v("navy-800") },
        amber:{ 500: v("amber-500"), 600: v("amber-600") },
        red:  { 500: v("red-500"),   600: v("red-600") },
      },
    },
  },
};
