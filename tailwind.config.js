/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        'webild-purple': '#8B7CF6',
        'webild-blue': '#6366F1',
        'webild-gray': '#6B7280',
        'webild-light-gray': '#F3F4F6',
        'webild-dark': '#1F2937'
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif']
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))'
      },
      backdropBlur: {
        'xs': '2px'
      }
    },
  },
  plugins: [],
}