/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#F7F6F2',
        'bg-secondary': '#F1EFE9',
        surface: '#FFFFFF',
        'text-primary': '#202735',
        'text-secondary': '#555B64',
        accent: '#3B4A63',
        'border-subtle': '#E8E5DE',
      },
      fontFamily: {
        sans: ['"Inter"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        editorial: ['"Instrument Serif"', 'Georgia', 'serif'],
        arabic: ['"IBM Plex Sans Arabic"', '"Segoe UI"', 'Tahoma', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
