/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EEF6FF',
          100: '#DBEAFF',
          500: '#1D4ED8',
          700: '#0A2A66',
          900: '#061B40',
        },
        ink: '#0F172A',
        mist: '#F8FAFC',
      },
      boxShadow: {
        premium: '0 24px 70px rgba(10, 42, 102, 0.12)',
        soft: '0 12px 36px rgba(15, 23, 42, 0.08)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
