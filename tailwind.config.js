/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#21b34c',   // Example primary color (green)
        secondary: '#F59E0B', // Example secondary color (orange)
      },
      backgroundColor: {
        primary: '#21b34c',   // Example primary background color (green)
      },
    },
  },
  plugins: [],
}
