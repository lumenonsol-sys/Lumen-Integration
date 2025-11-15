/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        lumen: {
          primary: '#00D9FF',
          secondary: '#7B2FF7',
          dark: '#0A0E27',
          'dark-light': '#1A1F3A',
        }
      },
      backgroundImage: {
        'gradient-lumen': 'linear-gradient(135deg, #00D9FF 0%, #7B2FF7 100%)',
        'gradient-lumen-dark': 'linear-gradient(135deg, #0A0E27 0%, #1A1F3A 100%)',
      }
    },
  },
  safelist: [
    'bg-lumen-primary/20',
    'text-lumen-primary',
    'bg-lumen-secondary/20',
    'text-lumen-secondary',
    'bg-green-400/20',
    'text-green-400',
    'bg-yellow-400/20',
    'text-yellow-400',
    'bg-blue-400/20',
    'text-blue-400',
    'bg-purple-400/20',
    'text-purple-400',
  ],
  plugins: [],
}

