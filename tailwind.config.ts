import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bench: {
          ink: '#030712',
          night: '#050816',
          panel: 'rgba(10, 17, 32, 0.78)',
          line: 'rgba(148, 163, 184, 0.18)',
          violet: '#8b5cf6',
          electric: '#a855f7',
          blue: '#38bdf8',
          green: '#22c55e',
          amber: '#facc15',
          red: '#ef4444',
          text: '#f8fafc',
          muted: '#94a3b8',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'Geist',
          'IBM Plex Sans',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
      },
      boxShadow: {
        panel: '0 24px 80px rgba(0, 0, 0, 0.36)',
        violet: '0 0 28px rgba(139, 92, 246, 0.32)',
      },
    },
  },
  plugins: [],
} satisfies Config;
