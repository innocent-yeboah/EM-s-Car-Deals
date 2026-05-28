import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        /**
         * `paper` — bright surfaces, top to deep cream.
         * Used for the page background and surface cards.
         */
        paper: {
          0: '#FFFFFF',
          50: '#FBFBFD',
          100: '#F6F7F9',
          200: '#EEEFF3',
          300: '#E2E4EA',
          400: '#CDD0D8',
        },
        /**
         * `cream` — warm beige used for editorial sections.
         */
        cream: {
          50: '#FCFAF5',
          100: '#F8F4EA',
          200: '#F0E9D6',
          300: '#E3D7B7',
        },
        /**
         * `ink` — dark text on light backgrounds.
         * Higher numbers = more emphasized / darker.
         */
        ink: {
          100: '#F4F4F5',
          200: '#E5E7EB',
          300: '#D1D5DB',
          400: '#9CA1AB',
          500: '#71717A',
          600: '#52525B',
          700: '#3F3F46',
          800: '#1F1F25',
          900: '#0A0A0F',
        },
        /**
         * `onyx` — deep blacks, used for the footer + the inset hero image
         * frame so the EM's logo (which lives on black) stays grounded.
         */
        onyx: {
          950: '#050507',
          900: '#0A0A0F',
          800: '#101015',
          700: '#16161D',
        },
        /** Primary brand red — taken from the EM's wordmark. */
        brand: {
          50: '#FFE9E9',
          100: '#FFC7C7',
          200: '#FF8F8F',
          300: '#FF5252',
          400: '#F22929',
          500: '#DC1414',
          600: '#B30B0B',
          700: '#7A0606',
          800: '#4D0303',
        },
        /** Chrome / brushed silver — matches "CAR DEALS". */
        chrome: {
          50: '#FBFBFC',
          100: '#F3F4F6',
          200: '#D9DCE0',
          300: '#A4A8B0',
          400: '#6C7079',
          500: '#3F424B',
        },
        whatsapp: '#25D366',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'red-gradient':
          'linear-gradient(135deg, #FF3B3B 0%, #DC1414 50%, #7A0606 100%)',
        'red-shine':
          'linear-gradient(135deg, #FF6B6B 0%, #F22929 35%, #B30B0B 100%)',
        'chrome-gradient':
          'linear-gradient(135deg, #F3F4F6 0%, #BFC4CC 50%, #6C7079 100%)',
        'paper-fade':
          'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.85) 60%, #FFFFFF 100%)',
      },
      boxShadow: {
        brand: '0 14px 40px -12px rgba(220, 20, 20, 0.45)',
        'brand-sm': '0 4px 16px -6px rgba(220, 20, 20, 0.4)',
        card: '0 24px 50px -24px rgba(15, 15, 25, 0.18), 0 6px 14px -6px rgba(15, 15, 25, 0.08)',
        'card-hover':
          '0 32px 60px -22px rgba(15, 15, 25, 0.25), 0 10px 22px -8px rgba(220, 20, 20, 0.18)',
        nav: '0 1px 0 rgba(15, 15, 25, 0.06), 0 8px 28px -12px rgba(15, 15, 25, 0.12)',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out both',
        'fade-in': 'fadeIn 0.5s ease-out both',
        'pulse-ring': 'pulseRing 2.2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        marquee: 'marquee 28s linear infinite',
        kenburns: 'kenburns 14s ease-in-out infinite alternate',
        'kenburns-r': 'kenburnsR 14s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '80%, 100%': { transform: 'scale(1.7)', opacity: '0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        kenburns: {
          '0%': { transform: 'scale(1) translate3d(0,0,0)' },
          '100%': { transform: 'scale(1.08) translate3d(-1.5%, -1%, 0)' },
        },
        kenburnsR: {
          '0%': { transform: 'scale(1) translate3d(0,0,0)' },
          '100%': { transform: 'scale(1.08) translate3d(1.5%, 1%, 0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
