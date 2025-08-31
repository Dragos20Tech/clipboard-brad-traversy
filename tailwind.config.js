/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html'],
  theme: {
    screens: {
      'sm': '480px',
      'md': '768px',
      'lg': '976px',
      'xl': '1440px',
    },
    extend: {
      colors: {
        strongCyan: '#00bcd4',
        lightBlue: '#add8e6',
        darkGrayishBlue: '#607d8b',
        grayishBlue: '#78909c',
      },
      fontFamily: {
        sans: ['Bai Jamjuree', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
        mono: ['Menlo', 'monospace'],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
    },
  },
  plugins: [],
}

