/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f4f7f4',
          100: '#e4ece4',
          200: '#c9d9c9',
          300: '#a3bfa3',
          400: '#7a9f7a',
          500: '#5a855a',
          600: '#466946',
          700: '#395439',
          800: '#2f442f',
          900: '#283928',
        },
        cream: {
          50: '#fdfcf9',
          100: '#faf7f0',
          200: '#f3ede0',
          300: '#e8dfc8',
        },
        charcoal: {
          DEFAULT: '#2d3436',
          light: '#4a5568',
          muted: '#636e72',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 24px -4px rgba(45, 52, 54, 0.08)',
        card: '0 8px 32px -8px rgba(45, 52, 54, 0.1)',
      },
    },
  },
  plugins: [],
}
