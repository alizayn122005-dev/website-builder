/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FCE4B6', // Warm Beige from logo
        primary: '#662D14', // Lahori Brown from logo
        accent: '#D95A2B', // Warm Rust
        textDark: '#2C1206', // Deep Brown
        surface: '#FFFFFF',
        surfaceDark: '#E8CF9F'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        drama: ['"Playfair Display"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        urdu: ['"Noto Nastaliq Urdu"', 'serif']
      }
    },
  },
  plugins: [],
}
