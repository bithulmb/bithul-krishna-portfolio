/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './data/**/*.{js,jsx}'],
  theme: { extend: { colors: { ink: '#101419', canvas: '#0b0e12', panel: '#12171e', line: '#29333e', accent: '#a7f3d0', muted: '#a5b2c1' }, fontFamily: { sans: ['system-ui', 'sans-serif'], mono: ['ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'] } } },
  plugins: [],
};
