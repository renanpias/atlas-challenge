import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      colors: {
        atlas: {
          50: '#f0f7f6',
          100: '#d9ece9',
          200: '#b3d9d3',
          300: '#7fbdb4',
          400: '#4d9d92',
          500: '#358278',
          600: '#2a6861',
          700: '#245450',
          800: '#204442',
          900: '#1d3a38',
          950: '#0d211f',
        },
        sand: {
          50: '#faf8f5',
          100: '#f3efe8',
          200: '#e6ddd0',
        },
      },
      boxShadow: {
        card: '0 1px 3px rgba(13, 33, 31, 0.06), 0 8px 24px rgba(13, 33, 31, 0.06)',
        'card-hover': '0 4px 12px rgba(13, 33, 31, 0.08), 0 16px 40px rgba(13, 33, 31, 0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'slide-up': 'slideUp 0.45s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config
