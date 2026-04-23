import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#f6f7fb',
        ink: '#141826',
        line: '#e6e9f2',
        brand: '#ff8a3d',
        accent: '#5470ff',
      },
      fontFamily: {
        sans: ['Pretendard', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px rgba(20, 24, 38, 0.05)',
      },
    },
  },
  plugins: [],
} satisfies Config;
