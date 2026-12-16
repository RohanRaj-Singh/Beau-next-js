import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bone: '#F7F1E6',
        cream: '#FBF7EF',
        champagne: '#E9DBC7',
        sand: '#D9C6AC',
        gold: {
          DEFAULT: '#B08A4F',
          deep: '#7A5A28',
          light: '#C9A96E',
        },
        espresso: '#2A2018',
        taupe: '#6F6254',
        sage: '#7C8570',
        blush: '#EAD9CF',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3.2rem, 8vw, 7rem)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.6rem, 5.5vw, 5rem)', { lineHeight: '1.02', letterSpacing: '-0.015em' }],
        'display-md': ['clamp(2rem, 3.6vw, 3.2rem)', { lineHeight: '1.08', letterSpacing: '-0.01em' }],
        'display-sm': ['clamp(1.5rem, 2.4vw, 2rem)', { lineHeight: '1.15' }],
      },
      letterSpacing: {
        luxe: '0.28em',
        wide: '0.12em',
      },
      maxWidth: {
        shell: '78rem',
        prose: '38rem',
      },
      transitionTimingFunction: {
        silk: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        float: 'float 9s ease-in-out infinite',
        'spin-slow': 'spinSlow 28s linear infinite',
        shimmer: 'shimmer 2.8s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
