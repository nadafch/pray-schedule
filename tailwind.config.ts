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
        background: "var(--background)",
        foreground: "var(--foreground)",
        lilac: {
          50: '#f9f7ff',
          100: '#f2eeff',
          200: '#e8ddff',
          300: '#d4c1ff',
          400: '#b89aff',
          500: '#9c72ff',
          600: '#8b50ff',
          700: '#7c3aed',
          800: '#6d28d9',
          900: '#5b21b6',
        },
        pink: {
          50: '#fef7f7',
          100: '#feecec',
          200: '#fdd8d8',
          300: '#fbb5b5',
          400: '#f78b8b',
          500: '#f06262',
          600: '#e53e3e',
          700: '#c53030',
          800: '#9b2c2c',
          900: '#742a2a',
        }
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'gradient': 'gradient 8s linear infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
};
export default config;