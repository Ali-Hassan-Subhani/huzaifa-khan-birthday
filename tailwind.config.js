/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        noir: {
          DEFAULT: '#09070B',
          soft: '#120D14',
          card: '#18101A',
        },
        burgundy: {
          deep: '#350814',
          DEFAULT: '#4A0E1C',
          rich: '#611325',
        },
        wine: {
          DEFAULT: '#7A1C32',
          light: '#96233E',
        },
        plum: {
          DEFAULT: '#23102E',
          light: '#351845',
        },
        champagne: {
          DEFAULT: '#D4AF37',
          light: '#E8C97B',
          pale: '#F3E5AB',
          dark: '#A88424',
        },
        ivory: {
          DEFAULT: '#F5EFE6',
          muted: '#CBBFB2',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Poppins"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 30px rgba(212, 175, 55, 0.28)',
        'wine-glow': '0 0 40px rgba(122, 28, 50, 0.45)',
        'luxury-card': '0 25px 60px -15px rgba(0, 0, 0, 0.85), 0 0 35px rgba(74, 14, 28, 0.35)',
      },
    },
  },
  plugins: [],
};
