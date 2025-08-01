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
          50: '#fefcf3',
          100: '#fdf8e6',
          200: '#fbf0cc',
          300: '#f8e5a8',
          400: '#f4d67d',
          500: '#EEC695', // Main beige color
          600: '#e6b876',
          700: '#d49f5a',
          800: '#c28a47',
          900: '#a6743c',
        },
        beige: {
          50: '#fefcf3',
          100: '#fdf8e6',
          200: '#fbf0cc',
          300: '#f8e5a8',
          400: '#f4d67d',
          500: '#EEC695',
          600: '#e6b876',
          700: '#d49f5a',
          800: '#c28a47',
          900: '#a6743c',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Nunito', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
