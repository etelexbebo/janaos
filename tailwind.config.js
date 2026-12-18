/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Cairo', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        midnight: {
          950: '#05080f',
          900: '#070b16',
          800: '#0a0f1e',
          700: '#0e1526',
          600: '#141d33',
        },
        frost: {
          200: '#cfe9f5',
          300: '#a8d8ee',
          400: '#7ec6e6',
        },
      },
      boxShadow: {
        window: '0 24px 70px -12px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04)',
        'window-focus':
          '0 24px 70px -12px rgba(0,0,0,0.75), 0 0 0 1px rgba(148,222,255,0.14), 0 0 42px -6px rgba(56,189,248,0.14)',
        dock: '0 -8px 32px -8px rgba(0,0,0,0.6)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out both',
        shimmer: 'shimmer 2.2s linear infinite',
      },
    },
  },
  plugins: [],
};
