/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        prison: {
          black: '#0a0a0a',
          dark: '#111111',
          gray: '#1a1a1a',
          steel: '#2a2a2a',
          bar: '#3d3d3d',
          gold: '#c9a84c',
          amber: '#d4842a',
          rust: '#8b3a0f',
          cream: '#e8dcc8',
          fog: '#a0998c',
        }
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'cursive'],
        body: ['"Crimson Text"', 'serif'],
        mono: ['"Courier Prime"', 'monospace'],
      },
      backgroundImage: {
        'bars': 'repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(61,61,61,0.4) 40px, rgba(61,61,61,0.4) 44px)',
        'bars-h': 'repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(61,61,61,0.2) 40px, rgba(61,61,61,0.2) 42px)',
      },
      animation: {
        'flicker': 'flicker 3s infinite',
        'slide-in': 'slideIn 0.5s ease-out',
        'fade-up': 'fadeUp 0.6s ease-out',
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: 1 },
          '92%': { opacity: 1 },
          '93%': { opacity: 0.4 },
          '94%': { opacity: 1 },
          '96%': { opacity: 0.6 },
          '97%': { opacity: 1 },
        },
        slideIn: {
          from: { transform: 'translateX(-30px)', opacity: 0 },
          to: { transform: 'translateX(0)', opacity: 1 },
        },
        fadeUp: {
          from: { transform: 'translateY(20px)', opacity: 0 },
          to: { transform: 'translateY(0)', opacity: 1 },
        }
      }
    },
  },
  plugins: [],
}
