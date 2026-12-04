/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Manrope"', '"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '"Outfit"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        blue: {
          50: '#eef5f7',
          100: '#d7e7ec',
          200: '#b3d2dc',
          300: '#81b4c4',
          400: '#4e8fa4',
          500: '#2d6e84',
          600: '#22586d',
          700: '#1a4759',
          800: '#153847',
          900: '#0b222d',
        },
        brand: {
          steel: '#22586d',
          mint: '#72d6b8',
          emerald: '#0e9f77',
          accent: '#72d6b8',
          'accent-2': '#0e9f77',
          paper: '#ffffff',
          dark: '#0b222d',
        },
      },
    },
  },
  plugins: [],
};
