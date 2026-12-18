/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        clay: {
          50: '#fff7ed',
          100: '#ffedd5',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
        },
        parchment: '#fbfbfe',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'Inter', 'sans-serif'],
      },
      keyframes: {
        wave: {
          '0%, 100%': { transform: 'scaleY(0.35)' },
          '50%': { transform: 'scaleY(1)' },
        },
        'toast-in': {
          '0%': { opacity: 0, transform: 'translate(-50%, 16px)' },
          '100%': { opacity: 1, transform: 'translate(-50%, 0)' },
        },
        'fade-in': { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        'pop-in': {
          '0%': { opacity: 0, transform: 'scale(0.96) translateY(8px)' },
          '100%': { opacity: 1, transform: 'scale(1) translateY(0)' },
        },
      },
      animation: {
        wave: 'wave 1s ease-in-out infinite',
        'toast-in': 'toast-in 0.35s ease-out',
        'fade-in': 'fade-in 0.2s ease-out',
        'pop-in': 'pop-in 0.25s ease-out',
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(30, 41, 59, 0.25)',
      },
    },
  },
  plugins: [],
};
