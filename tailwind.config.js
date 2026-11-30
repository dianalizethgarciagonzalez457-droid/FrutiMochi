/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#fffdf7',
          100: '#fef9ec',
          200: '#fdf0d4',
        },
        strawberry: {
          100: '#ffd9d9',
          200: '#ffb3b8',
          300: '#ff8a9a',
          400: '#ff5d7a',
          500: '#f03863',
          600: '#d91e4a',
        },
        mango: {
          100: '#ffeccc',
          200: '#ffd98a',
          300: '#ffc44d',
          400: '#ffa51f',
          500: '#f08c0a',
        },
        peach: {
          100: '#ffe5d1',
          200: '#ffcba8',
          300: '#ffab78',
          400: '#ff8851',
          500: '#f06d3a',
        },
        grape: {
          100: '#d7f0c8',
          200: '#a8d98a',
          300: '#7cc25a',
          400: '#5aa83a',
          500: '#3d8a22',
        },
        sky: {
          100: '#d4ecf7',
          200: '#a8d8ee',
          300: '#7ac2e3',
          400: '#4da8d4',
          500: '#2b8cbf',
        },
      },
      fontFamily: {
        display: ['"Baloo 2"', 'cursive'],
        body: ['"Poppins"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'float-delayed': 'float 4s ease-in-out infinite 1s',
        'float-slow': 'float 6s ease-in-out infinite',
        'wiggle': 'wiggle 1.5s ease-in-out infinite',
        'pop-in': 'popIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-4deg)' },
          '75%': { transform: 'rotate(4deg)' },
        },
        popIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
