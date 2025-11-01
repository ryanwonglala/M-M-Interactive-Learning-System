/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'engineering-dark': '#0a0e27',
        'engineering-blue': '#1a2332',
        'engineering-accent': '#3b82f6',
        'axis-x': '#ef4444',
        'axis-y': '#22c55e',
        'axis-z': '#3b82f6',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'mono': ['Roboto Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
