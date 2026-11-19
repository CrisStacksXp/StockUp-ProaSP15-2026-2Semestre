/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // Ativa o dark mode via classe <html class="dark">
  content: ["./src/**/*.{html,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Tema Claro
        mist: {
          100: '#f1f3f3',
          200: '#e2e6e6',
          300: '#c5cdcd',
        },
        // Tema Escuro (Tons profundos com leve subtom frio para combinar com o mist)
        obsidian: {
          100: '#26292e', // Superfície de controles/botões
          200: '#1c1e22', // Cards estruturais
          300: '#131518', // Fundo principal (BG-MAIN)
        },
      },
    },
  },
  plugins: [],
}