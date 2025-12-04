/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          700: '#5e4d3c',
        },
        accent: {
          gold: '#c9a55f',
          rose: '#f3e8e5',
          sage: '#a8b8a0',
        },
      },
    },
  },
  plugins: [],
}
