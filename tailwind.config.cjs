/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./styles/**/*.{css}"
  ],
  theme: {
    extend: {
      colors: {
        didgar: {
          50: '#f3fbff',
          100: '#e6f7ff',
          200: '#bfeeff',
          300: '#99e6ff',
          400: '#4dd8ff',
          500: '#00c9ff',
          600: '#00b3e6',
          700: '#0090b3',
          800: '#006b80',
          900: '#00484d'
        }
      }
    },
  },
  plugins: [],
}
