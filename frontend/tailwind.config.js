/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          black: 'rgb(var(--color-primary-black) / <alpha-value>)',
          dark: 'rgb(var(--color-primary-dark) / <alpha-value>)',
          gold: 'rgb(var(--color-primary-gold) / <alpha-value>)',
          'gold-light': 'rgb(var(--color-primary-gold-light) / <alpha-value>)',
          white: 'rgb(var(--color-primary-white) / <alpha-value>)',
          gray: 'rgb(var(--color-primary-gray) / <alpha-value>)',
          border: 'rgb(var(--color-primary-border) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['Oswald', 'sans-serif'],
        body: ['Montserrat', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
