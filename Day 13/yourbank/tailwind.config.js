/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#1a1a1a',
        card: '#1f1f1f',
        line: '#2a2a2a',
        lime: { DEFAULT: '#c6ff33', dark: '#a8e01a' },
      },
      fontFamily: { sans: ['Lexend', 'system-ui', 'sans-serif'] },
      maxWidth: { page: '1280px' },
    },
  },
  plugins: [],
}
