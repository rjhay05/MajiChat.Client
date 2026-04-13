
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        maji: {
          darkest: '#0a0a12',
          dark: '#12121f',
          medium: '#1a1a2e',
          light: '#252540',
          border: 'rgba(255, 255, 255, 0.05)',
        },
      },
      fontFamily: {
        heading: ['Quicksand', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(236, 72, 153, 0.15)' },
          '50%': { boxShadow: '0 0 30px rgba(236, 72, 153, 0.3)' },
        },
      },
    },
  },
  plugins: [],
}
