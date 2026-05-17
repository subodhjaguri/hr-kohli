import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  // Department & utility colors built dynamically in data — safelist so they aren't purged.
  safelist: [
    {
      pattern:
        /(from|to|via|bg|text|ring|border)-(brand|crimson|accent|cyan|pink|rose|sky|emerald|teal|violet|fuchsia|orange|amber|indigo|blue|lime|red|green|slate|zinc|gray|stone|neutral)-(50|100|200|300|400|500|600|700|800|900|950)/,
      variants: ['hover', 'focus', 'group-hover'],
    },
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#ECFEFF',
          100: '#CFFAFE',
          200: '#A5F3FC',
          300: '#67E8F9',
          400: '#22D3EE',
          500: '#06B6D4',
          600: '#0891B2',
          700: '#0E7490',
          800: '#155E75',
          900: '#164E63',
          950: '#083344',
        },
        accent: {
          50: '#F0FDF4',
          100: '#DCFCE7',
          400: '#4ADE80',
          500: '#22C55E',
          600: '#16A34A',
        },
        // Brand red — pulled from the H.R. Kohli logo, used as a strategic accent
        // for emergency, alerts and key CTAs (not as the primary palette).
        crimson: {
          50: '#FDF2F4',
          100: '#FCE4E8',
          200: '#F9CAD2',
          300: '#F29CAD',
          400: '#E55E78',
          500: '#D13753',
          600: '#B71F3E',
          700: '#A1152E',
          800: '#831125',
          900: '#5F0B1A',
        },
        ink: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          400: '#94A3B8',
          500: '#64748B',
          700: '#334155',
          900: '#0F172A',
          950: '#020617',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui'],
        display: ['var(--font-display)', 'ui-serif', 'Georgia'],
      },
      boxShadow: {
        'soft': '0 8px 30px -12px rgba(14, 116, 144, 0.18)',
        'glass': '0 8px 32px 0 rgba(31, 41, 55, 0.08)',
        'lift': '0 20px 50px -20px rgba(8, 51, 68, 0.35)',
      },
      backgroundImage: {
        'grid-soft': "radial-gradient(circle at 1px 1px, rgba(14,116,144,0.08) 1px, transparent 0)",
        'mesh': "radial-gradient(at 0% 0%, rgba(34,211,238,0.15) 0px, transparent 50%), radial-gradient(at 100% 0%, rgba(14,116,144,0.18) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(34,197,94,0.10) 0px, transparent 50%)",
      },
      borderRadius: {
        '4xl': '2rem',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shine': 'shine 2.5s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shine: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
