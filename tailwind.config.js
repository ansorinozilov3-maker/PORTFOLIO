/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono: [
          '"JetBrains Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'monospace',
        ],
      },
      colors: {
        ink: {
          950: '#0a0e12',
          900: '#0d1218',
          850: '#111823',
          800: '#151e2b',
          700: '#1e2a3a',
          600: '#2a3949',
        },
        paper: {
          DEFAULT: '#c9d4dd',
          dim: '#8a9aac',
          faint: '#5a6a7d',
        },
        term: {
          green: '#4ade80',
          amber: '#fbbf24',
          red: '#f87171',
          cyan: '#38d3e0',
        },
      },
      animation: {
        'blink': 'blink 1.1s step-end infinite',
        'fade-up': 'fade-up 0.7s ease both',
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
