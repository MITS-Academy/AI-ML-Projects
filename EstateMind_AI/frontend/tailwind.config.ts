import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: 'var(--brand-primary)',
          accent: 'var(--brand-accent)',
          highlight: 'var(--brand-highlight)',
        },
        valuation: {
          high: 'var(--valuation-high)',
          med: 'var(--valuation-med)',
          low: 'var(--valuation-low)',
        },
      },
    },
  },
  plugins: [],
};
export default config;
