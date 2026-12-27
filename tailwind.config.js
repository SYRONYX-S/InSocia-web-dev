/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx,mdx}",
    "./src/components/**/*.{js,jsx,ts,tsx,mdx}",
    "./src/data/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#FFFFFF',
          warm: '#F7F6F3',
          border: '#E5E5E5',
        },
        ink: {
          DEFAULT: '#171717',
          soft: '#404040',
          muted: '#737373',
        },
        primary: {
          50: '#FEF5F2',
          100: '#FDE8E1',
          200: '#FBD0C3',
          300: '#F7AE97',
          400: '#F27F5C',
          500: '#ED572B',
          600: '#D6451B',
          700: '#B33614',
          800: '#8F2B12',
          900: '#742513',
        },
        secondary: {
          50: '#FEF9EC',
          100: '#FDF0CE',
          400: '#F9C85C',
          500: '#F7B732',
          600: '#E8A728',
        },
      },
      fontFamily: {
        heading: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
};
