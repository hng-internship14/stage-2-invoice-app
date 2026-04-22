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
          DEFAULT: '#7C5DFA',
          light: '#9277FF',
        },
        dark: {
          DEFAULT: '#1E2139',
          darker: '#141625',
          deep: '#0C0E16',
          purple: '#252945',
        },
        gray: {
          lavender: '#DFE3FA',
          blueish: '#7E88C3',
          slate: '#888EB0',
        },
        light: {
          DEFAULT: '#F8F8FB',
        },
        status: {
          paid: '#33D69F',
          pending: '#FF8F00',
          draft: '#373B53',
        }
      },
      fontFamily: {
        spartan: ['League Spartan', 'sans-serif'],
      },
      borderRadius: {
        '20': '20px',
      }
    },
  },
  plugins: [],
}
