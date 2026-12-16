/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        porcelain: {
          bg: '#E8EEF6',
          canvas: '#FAFBFD',
          surface: '#FFFFFF',
          cobalt: '#0284C7',
          terracotta: '#EA580C',
          jade: '#059669',
          rose: '#E11D48',
          amethyst: '#7C3AED',
          indigo: '#4F46E5',
          amber: '#D97706',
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
