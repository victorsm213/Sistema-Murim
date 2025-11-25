/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        cultivation: {
          mortal: '#8B7355',
          qi: '#4A90E2',
          foundation: '#9B59B6',
          core: '#E67E22',
          nascent: '#E74C3C',
          immortal: '#F1C40F',
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'cultivation-bg': "url('/cultivation-bg.jpg')",
      }
    },
  },
  plugins: [],
}
