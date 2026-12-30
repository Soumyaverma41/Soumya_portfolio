/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        tealbg: {
          primary: '#1C3334',
          secondary: '#2F4454',
          muted: '#376E6F',
          medium: '#367D8A',
          deep: '#122223',
        },
        maroon: {
          DEFAULT: '#2E151B',
          soft: '#3D1E26',
        },
        rosebrand: {
          DEFAULT: '#DA7B93',
          soft: '#E89EB0',
          deep: '#B85A73',
        },
        obsidian: '#010001',
        lightbg: {
          primary: '#FAF8F9',
          secondary: '#EDF2F4',
          card: '#FFFFFF',
        },
      },
      boxShadow: {
        'glow-rose': '0 0 38px -8px rgba(218, 123, 147, 0.45)',
        'glow-teal': '0 0 38px -8px rgba(54, 125, 138, 0.45)',
        'card-deep': '0 22px 50px -22px rgba(1, 0, 1, 0.65)',
      },
      animation: {
        'gradient-x': 'gradient-x 8s ease infinite',
        'spin-slow': 'spin 30s linear infinite',
        'spin-reverse-slow': 'spin-reverse 24s linear infinite',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
        'spin-reverse': {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
      },
    },
  },
  plugins: [],
};
