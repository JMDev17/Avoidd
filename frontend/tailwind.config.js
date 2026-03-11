/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#09090B', // zinc-950
        surface: '#18181B', // zinc-900
        surfaceHover: '#27272A', // zinc-800
        border: '#27272A', // zinc-800
        accent: '#FACC15', // yellow-400
        accentHover: '#EAB308', // yellow-500
        textMain: '#FAFAFA', // zinc-50
        textMuted: '#A1A1AA', // zinc-400
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
