/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#0A1F33',
          900: '#0F2942',
          800: '#163A5C',
          700: '#1B4965',
        },
        gold: {
          400: '#E0B968',
          500: '#D4A24E',
          600: '#B8853A',
        },
        sand: '#F7F5F1',
        ink: '#1A2433',
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,41,66,0.06), 0 4px 16px rgba(15,41,66,0.06)',
      },
    },
  },
  plugins: [],
};
