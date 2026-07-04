import type { Config } from 'tailwindcss';
import { colors } from './src/lib/config/colors';
import { spacing } from './src/lib/config/spacing';
import { fontFamily, fontSize, fontWeight, lineHeight, letterSpacing } from './src/lib/config/typography';
import { shadows } from './src/lib/config/shadows';
import { animations } from './src/lib/config/animations';
import { screens, maxWidth } from './src/lib/config/breakpoints';
import { borderRadius } from './src/lib/config/borderRadius';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: colors.primary,
        secondary: colors.secondary,
        success: colors.success,
        warning: colors.warning,
        error: colors.error,
        neutral: colors.neutral,
      },
      spacing,
      fontFamily,
      fontSize,
      fontWeight,
      lineHeight,
      letterSpacing,
      borderRadius,
      boxShadow: shadows,
      maxWidth,
      screens,
      transitionDuration: animations.duration,
      transitionTimingFunction: animations.easing,
      keyframes: animations.keyframes,
      animation: {
        'fade-in': 'fade-in 200ms ease-out',
        'slide-up': 'slide-up 300ms ease-out',
        'slide-down': 'slide-down 300ms ease-out',
        'slide-left': 'slide-left 300ms ease-out',
        'slide-right': 'slide-right 300ms ease-out',
        'zoom-in': 'zoom-in 200ms ease-out',
        'zoom-out': 'zoom-out 200ms ease-out',
        float: 'float 3s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 2s ease-in-out infinite',
        'spin-slow': 'spin-slow 3s linear infinite',
        shimmer: 'shimmer 2s linear infinite',
        'button-press': 'button-press 100ms ease-out',
        ripple: 'ripple 600ms ease-out',
        shake: 'shake 500ms ease-in-out',
      },
      zIndex: {
        base: '0',
        dropdown: '100',
        sticky: '200',
        fixed: '300',
        'modal-backdrop': '400',
        modal: '500',
        popover: '600',
        tooltip: '700',
        toast: '800',
        loading: '900',
        max: '9999',
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1.5rem',
          sm: '2rem',
          lg: '3rem',
          xl: '4rem',
          '2xl': '5rem',
        },
      },
    },
  },
  plugins: [],
};

export default config;