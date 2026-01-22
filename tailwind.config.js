/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        biosil: {
          bg: '#f4f3ee',       // Cream terang (Background utama)
          dark: '#675c5c',     // Abu tua (Teks utama)
          primary: '#985629',  // Coklat bata (Tombol/Highlight) - WARNA UTAMA
          secondary: '#70654f',// Hijau zaitun (Aksen elemen)
          accent: '#a49683',   // Taupe (Warna pendukung)
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Pastikan import font ini di index.css nanti
      }
    },
  },
  plugins: [],
}