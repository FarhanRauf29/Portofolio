/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { accent: '#2c67ed', space: '#050510', ink: '#e6ecff', mute: '#8b98b8' },
      fontFamily: { heading: ['"Space Grotesk"', 'sans-serif'], body: ['Inter', 'sans-serif'] },
      boxShadow: { glow: '0 0 24px rgba(44,103,237,.55)', glowsm: '0 0 14px rgba(44,103,237,.45)' },
    },
  },
  plugins: [],
}
