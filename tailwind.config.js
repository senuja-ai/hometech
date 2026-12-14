/** @type {import('tailwindcss').Config} */
// Colours follow the Future-Proof Digital Ecosystem design: deep green ink,
// navy-green dark sections, soft paper background and mint accents.
// (The old blue "steel" name is kept so existing components restyle automatically.)
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        steel: {
          50:  '#f5f8f5', // paper
          100: '#e7efea',
          200: '#d5e2db', // lines
          300: '#a9c4b8',
          400: '#7d9990',
          500: '#3f7a68',
          600: '#216653', // brand green
          700: '#1b5546',
          800: '#173b35', // ink
          900: '#102e2a', // navy
          950: '#0b211e',
        },
        mint: {
          300: '#b9efcf', // light accent (on dark backgrounds)
          500: '#216653', // primary buttons
          600: '#154c3d', // primary hover
        },
        gold: { 400: '#e5b969' },
      },
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
      fontWeight: {
        // Lighter, more modern headlines (was 800)
        extrabold: '650',
      },
      borderRadius: {
        '2xl': '18px',
        '3xl': '22px',
      },
    },
  },
  plugins: [],
};
