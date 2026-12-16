/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          bg: '#03060C',
          canvas: '#060913',
          surface: '#0B1224',
          ember: '#FB923C',
          cyan: '#38BDF8',
          emerald: '#34D399',
          crimson: '#FB7185',
          violet: '#A78BFA',
          amber: '#FBBF24',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
        sans: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
