/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        coal: {
          DEFAULT: '#0D0B09',
          light: '#171310',
          lighter: '#221C17',
        },
        bone: {
          DEFAULT: '#EDE5DA',
          dim: '#A89E90',
        },
        ember: {
          DEFAULT: '#C41E3A',
          light: '#E63946',
          glow: '#FF6B2B',
          gold: '#F2A65A',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'serif'],
        body: ['"Instrument Sans"', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.3em',
      },
    },
  },
  plugins: [],
};
