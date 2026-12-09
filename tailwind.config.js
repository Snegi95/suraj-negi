/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef7ff',
          100: '#d9edff',
          200: '#bce0ff',
          300: '#8ecdff',
          400: '#59b0ff',
          500: '#338ffb',
          600: '#1d6ff0',
          700: '#1658dc',
          800: '#1848af',
          900: '#194089',
        },
      },
    },
  },
  plugins: [],
};
