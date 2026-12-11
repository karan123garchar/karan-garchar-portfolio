/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0B0B0B',
        charcoal: '#141414',
        card: '#1C1C1C',
        gold: {
          DEFAULT: '#C9A227',
          light: '#E3C35A',
          dark: '#9A7814',
          muted: 'rgba(201, 162, 39, 0.14)',
        },
        ivory: '#F8F6F1',
        muted: '#A1A1AA',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"DM Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      backgroundImage: {
        'gold-gradient':
          'linear-gradient(135deg, #C9A227 0%, #E7CA6B 50%, #9A7814 100%)',
        'gold-radial':
          'radial-gradient(circle at center, rgba(201, 162, 39, 0.15) 0%, rgba(11, 11, 11, 0) 70%)',
      },
      boxShadow: {
        gold: '0 0 40px -10px rgba(201, 162, 39, 0.25)',
        'gold-sm': '0 0 20px -5px rgba(201, 162, 39, 0.18)',
        card: '0 20px 50px -15px rgba(0, 0, 0, 0.7)',
      },
    },
  },
  plugins: [],
};
