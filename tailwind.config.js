/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './data/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#E8EDEA',
        sheet: '#F3F6F4',
        ink: '#18242B',
        muted: '#4A5A61',
        rule: '#B9C4C0',
        signal: '#2348D0',
      },
      fontFamily: {
        display: ['var(--font-archivo)', 'Arial', 'sans-serif'],
        sans: ['var(--font-public-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'ui-monospace', 'monospace'],
      },
      maxWidth: {measure: '68ch'},
    },
  },
  plugins: [],
};
