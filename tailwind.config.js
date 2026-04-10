/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Sora"', 'ui-sans-serif', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

