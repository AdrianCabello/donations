/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand inspired by the poster: dark + neon green
        brand: {
          bg: '#06070A',        // near-black
          panel: '#0B0F14',     // dark surface
          panel2: '#0F1620',    // slightly lighter surface
          line: '#1C2A1F',      // subtle greenish line
          neon: '#39D353',      // vivid green
          neon2: '#86EFAC',     // soft green highlight
          text: '#F3F4F6',      // off-white
          muted: '#9CA3AF',     // gray
        },
        primary: {
          DEFAULT: '#39D353',
          dark: '#0E7A2E',
        },
      },
      boxShadow: {
        // punchy poster-like shadow (keeps Tailwind defaults)
        poster: '0 18px 60px rgba(0,0,0,0.65)',
        glow: '0 0 0 1px rgba(57,211,83,0.25), 0 0 40px rgba(57,211,83,0.10)',
      },
    },
  },
  plugins: [],
}
