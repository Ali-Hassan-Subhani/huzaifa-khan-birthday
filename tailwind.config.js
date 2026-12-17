/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#FFFDF8',
          soft: '#FBF6EE',
          cream: '#F5EBDC',
        },
        blush: {
          pale: '#FDF1F3',
          DEFAULT: '#F7D7DF',
          warm: '#EBB9C6',
        },
        rose: {
          soft: '#D99BA7',
          DEFAULT: '#B76E79',
          deep: '#964E5B',
        },
        champagne: {
          pale: '#F6E7C1',
          light: '#E3C376',
          DEFAULT: '#C89D3C',
          dark: '#9E7620',
        },
        espresso: {
          DEFAULT: '#3B262B',
          muted: '#6A4D54',
          soft: '#8D6E76',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Poppins"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 10px 35px rgba(200, 157, 60, 0.22)',
        'rose-glow': '0 14px 40px rgba(183, 110, 121, 0.26)',
        'luxury-card': '0 24px 60px -18px rgba(110, 68, 78, 0.22), 0 4px 20px rgba(200, 157, 60, 0.12)',
      },
    },
  },
  plugins: [],
};
