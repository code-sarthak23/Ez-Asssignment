/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
 
  theme: {
    extend: {
      fontFamily: {
        island: ['"Island Moments"', 'cursive'],
        roboto: ['Roboto', 'system-ui', 'sans-serif'],
        instrument: ['"Instrument Sans"', 'sans-serif'],
        halant: ['Halant', 'serif'],
        // add more mapped families here as needed
      },
    },
  },
  plugins: [],
}