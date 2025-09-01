/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '475px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
      colors: {
        primary: {
          50: 'hsl(220 80% 95%)',
          100: 'hsl(220 80% 90%)',
          500: 'hsl(220 80% 50%)',
          600: 'hsl(220 80% 45%)',
          700: 'hsl(220 80% 40%)',
        },
        accent: {
          50: 'hsl(160 60% 95%)',
          100: 'hsl(160 60% 90%)',
          500: 'hsl(160 60% 45%)',
          600: 'hsl(160 60% 40%)',
        },
        bg: 'hsl(225 10% 98%)',
        surface: 'hsl(0 0% 100%)',
        text: {
          primary: 'hsl(220 15% 20%)',
          secondary: 'hsl(220 15% 40%)',
        }
      },
      borderRadius: {
        'sm': '6px',
        'md': '12px',
        'lg': '18px',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
      },
      boxShadow: {
        'card': '0 6px 18px hsla(220, 15%, 30%, 0.1)',
      },
      fontFamily: {
        'display': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.2s cubic-bezier(0.25, 0.1, 0.25, 1)',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.25, 0.1, 0.25, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      }
    },
  },
  plugins: [],
}