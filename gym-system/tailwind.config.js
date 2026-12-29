/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        obsidian: '#0B0F19',
        charcoal: '#111827',
        crimson: '#E11D48',
        ember: '#F97316',
        volt: '#84CC16',
      },
      boxShadow: {
        glow: '0 0 30px -5px rgba(225, 29, 72, 0.45)',
        'glow-orange': '0 0 30px -5px rgba(249, 115, 22, 0.35)',
      },
    },
  },
  plugins: [],
};