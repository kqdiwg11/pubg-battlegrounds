/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#f2a900',
          dark: '#0b0e11',
          panel: '#14181d',
          line: '#2a2e33',
        },
      },
    },
  },
  plugins: [],
};
