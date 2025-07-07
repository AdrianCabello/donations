/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      animation: {
        'fadeInDown': 'fadeInDown 1s ease-out',
        'fadeInUp': 'fadeInUp 0.8s ease forwards 0.3s',
        'fadeIn': 'fadeIn 1.2s ease-out 0.3s forwards',
        'borderWave': 'borderWave 2s linear infinite',
        'textWave': 'textWave 3s ease-in-out infinite',
        'shine': 'shine 3s linear infinite',
        'bounce': 'bounce 2s infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeInDown: {
          'from': {
            opacity: '0',
            transform: 'translateY(-20px)'
          },
          'to': {
            opacity: '1',
            transform: 'translateY(0)'
          }
        },
        fadeInUp: {
          'from': {
            opacity: '0',
            transform: 'translateY(20px)'
          },
          'to': {
            opacity: '1',
            transform: 'translateY(0)'
          }
        },
        fadeIn: {
          'from': {
            opacity: '0',
            transform: 'translateY(30px)'
          },
          'to': {
            opacity: '1',
            transform: 'translateY(0)'
          }
        },
        borderWave: {
          '0%': {
            backgroundPosition: '0% center'
          },
          '50%': {
            backgroundPosition: '100% center'
          },
          '100%': {
            backgroundPosition: '200% center'
          }
        },
        textWave: {
          '0%': {
            backgroundPosition: '0% center'
          },
          '50%': {
            backgroundPosition: '100% center'
          },
          '100%': {
            backgroundPosition: '200% center'
          }
        },
        shine: {
          'to': {
            backgroundPosition: '200% center'
          }
        },
        bounce: {
          '0%, 20%, 50%, 80%, 100%': {
            transform: 'translateY(0) translateX(-50%)',
            opacity: '0.6'
          },
          '40%': {
            transform: 'translateY(-15px) translateX(-50%)',
            opacity: '1'
          },
          '60%': {
            transform: 'translateY(-7px) translateX(-50%)',
            opacity: '0.8'
          }
        },
        float: {
          '0%, 100%': {
            transform: 'translateY(0px)'
          },
          '50%': {
            transform: 'translateY(-20px)'
          }
        }
      }
    },
  },
  plugins: [],
} 