/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        dark: {
          DEFAULT: '#0f172a',
          card: '#1e293b',
          border: '#334155'
        },
        blue: {
          DEFAULT: '#3b82f6',
          hover: '#2563eb',
          light: '#60a5fa'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
