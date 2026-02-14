/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        fairway: {
          50: '#f0faf0',
          100: '#d4f0d4',
          200: '#a8e0a8',
          300: '#6dc96d',
          400: '#3aab3a',
          500: '#228B22',
          600: '#1c721c',
          700: '#165916',
          800: '#114111',
          900: '#0c2e0c',
        },
        bunker: {
          50: '#faf5ef',
          100: '#f0e0cc',
          200: '#dfc099',
          300: '#c9973f',
          400: '#a67728',
          500: '#8B4513',
          600: '#723910',
          700: '#592d0d',
          800: '#40200a',
          900: '#2b1607',
        },
        accent: {
          50: '#f5fff5',
          100: '#e0ffe0',
          200: '#c0ffc0',
          300: '#90EE90',
          400: '#60d860',
          500: '#40c040',
          600: '#30a030',
          700: '#208020',
          800: '#106010',
          900: '#084008',
        },
        sand: {
          50: '#fdfbf7',
          100: '#f8f2e8',
          200: '#f0e5d0',
          300: '#e5d3b0',
          400: '#d4bc8a',
          500: '#c4a56a',
        },
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        body: ['Open Sans', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, rgba(34,139,34,0.85) 0%, rgba(12,46,12,0.9) 100%)',
      },
    },
  },
  plugins: [],
};
