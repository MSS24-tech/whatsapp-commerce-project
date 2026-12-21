/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: { colors: { ink: '#17211d', moss: '#315b45', cream: '#f7f6f1' }, boxShadow: { soft: '0 18px 50px rgba(23,33,29,.08)' } } },
  plugins: []
}