/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        neutral: {
          '01': '#0A0E12',
          '02': '#FFFFFF',
          '03': '#D9D9D9',
          '04': '#0F151A',
          '05': '#C6C6C6',
        },
        brand: {
          '01': '#0D1F2F',
        },
        accent: {
          '01': '#D7C145',
        },
        gradient: {
          start: '#9DA4AB',
          end: '#D9E5EF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow': '4px 4px 24px rgba(167, 206, 240, 0.8)',
        'glow-lg': '4px 4px 24px rgba(255, 255, 255, 0.8)',
        'subtle': '4px 4px 24px rgba(167, 206, 240, 0.5)',
        'dot': '2px 2px 12px #A7CEF0',
      },
      backgroundImage: {
        'gradient-01': 'linear-gradient(137.31deg, #9DA4AB 14.26%, #D9E5EF 86.12%)',
        'gradient-02': 'linear-gradient(180deg, rgba(233, 233, 233, 0.75) 50%, rgba(233, 233, 233, 0) 93.05%)',
        'gradient-03': 'linear-gradient(180deg, #A7CEF0 0%, rgba(167, 206, 240, 0) 65.08%)',
        'glass-01': 'linear-gradient(135.63deg, #D9D9D9 1.08%, #737373 100%)',
      },
    },
  },
  plugins: [],
};
