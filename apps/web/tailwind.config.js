/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './node_modules/flowbite-react/**/*.js',
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Academy Theme (Light/Gaming)
        academy: {
          bg: '#F8FAFC', // Slate-50
          primary: '#0EA5E9', // Sky-500
          secondary: '#6366F1', // Indigo-500
          accent: '#F59E0B', // Amber-500
        },
        // Vault Theme (Dark/Secure)
        vault: {
          bg: '#0F172A', // Slate-900
          card: '#1E293B', // Slate-800
          text: '#E2E8F0', // Slate-200
          primary: '#10B981', // Emerald-500 (Safe)
          alert: '#EF4444', // Red-500 (Danger)
          warning: '#F59E0B', // Amber-500
        },
        'yellow-100': '#ffc657',
        'blue-100': '#5362ac',
        'white-15': 'rgba(255,255,255,0.15)',
        'custom-1': '#FFF9F6',
        site: 'rgb(255,249,246)',
      },
      fontSize: {
        12: '12px',
      },
      keyframes: {
        fade: {
          '0%': { opacity: 0 },
          '50%': { opacity: 0.5 },
          '100%': { opacity: 1 },
        },
      },
      animation: {
        'fade-in': 'fade 3s ease-in-out',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-roboto-mono)', 'monospace'],
      },
    },
  },
  plugins: [require('flowbite/plugin')],
};
