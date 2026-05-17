import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        concrete: '#c8c8c4',
        earth: '#a8886a',
        water: '#3a8fb7',
      },
    },
  },
  plugins: [],
} satisfies Config;
