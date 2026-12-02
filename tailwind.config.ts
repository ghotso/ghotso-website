import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./components/**/*.{ts,tsx}', './app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'ghotso-primary': '#C8FF3D',
        'ghotso-accent': '#3EDCFF',
        'ghotso-bg': '#030712',
        'ghotso-bg-secondary': '#0B1120',
        'ghotso-panel': '#111827',
        'ghotso-text': '#E5E7EB',
        'ghotso-text-muted': '#9CA3AF',
        success: '#4ADE80',
        warning: '#FACC15',
        danger: '#F87171',
      },
      boxShadow: {
        'glow-primary': '0 0 8px rgba(200,255,61,0.5), 0 0 24px rgba(200,255,61,0.15)',
        'glow-accent': '0 0 8px rgba(62,220,255,0.5), 0 0 24px rgba(62,220,255,0.15)',
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        aurora: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(8%, -6%) scale(1.1)' },
          '66%': { transform: 'translate(-6%, 6%) scale(0.95)' },
        },
        'progress-fill': {
          '0%': { width: '0%' },
          '70%, 100%': { width: '100%' },
        },
        'border-spin': {
          to: { '--angle': '360deg' },
        },
      },
      animation: {
        aurora: 'aurora 18s ease-in-out infinite',
        'aurora-slow': 'aurora 26s ease-in-out infinite reverse',
        'progress-fill': 'progress-fill 4s ease-out infinite',
        'border-spin': 'border-spin 6s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
