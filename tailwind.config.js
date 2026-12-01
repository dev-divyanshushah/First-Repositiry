/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Outfit"', '"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        // Brand Steel-Teal (matches the "E" in the Ei8 logo)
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
        // Ei8 Logo Triad: Steel-Teal ("E"), Seafoam Mint ("i"), Emerald Jade ("8")
        brand: {
          steel: '#22586d',
          mint: '#72d6b8',
          emerald: '#0e9f77',
          accent: '#72d6b8',
          'accent-2': '#0e9f77',
          paper: '#f6f6f0',
          dark: '#0b222d',
        },
      },
    },
  },
  plugins: [],
};
