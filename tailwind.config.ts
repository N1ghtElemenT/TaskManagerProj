import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        indigo: {
          50: '#f0f4ff',
          100: '#e6edff',
          200: '#c7d5ff',
          300: '#a8bdff',
          400: '#89a5ff',
          500: '#6a8dff',
          600: '#4b75ff',
          700: '#3d63ff',
          800: '#2e51cc',
          900: '#1f3399',
        },
      },
    },
  },
  plugins: [],
} satisfies Config
