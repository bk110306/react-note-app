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
        primary: '#4F46E5',
        background: '#F8FAFC',
        card: '#FFFFFF',
        text: '#1F2937',
        accent: '#6366F1'
      }
    },
  },
  plugins: [],
}
