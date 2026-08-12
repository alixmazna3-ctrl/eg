/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'egos-dark': '#050510',
        'egos-navy': '#0a0d1f',
        'egos-cyan': '#00d4ff',
        'egos-blue': '#0066ff',
        'egos-purple': '#7b2fff',
      },
      fontFamily: {
        cairo: ['Cairo', 'sans-serif'],
        grotesk: ['Space Grotesk', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
