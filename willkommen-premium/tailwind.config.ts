import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#10131a',
        sand: '#f4efe5',
        gold: '#c9a86a',
        muted: '#70757f'
      },
      boxShadow: {
        soft: '0 12px 45px rgba(16, 19, 26, 0.08)'
      },
      fontFamily: {
        serif: ['Georgia', 'Times New Roman', 'serif'],
        sans: ['Arial', 'Helvetica', 'sans-serif']
      }
    }
  },
  plugins: []
} satisfies Config;
