export const fontFamily = {
  sans: [
    'Inter',
    'system-ui',
    '-apple-system',
    'BlinkMacSystemFont',
    'Segoe UI',
    'Roboto',
    'sans-serif',
  ],
  heading: [
    'Plus Jakarta Sans',
    'Inter',
    'system-ui',
    'sans-serif',
  ],
  mono: [
    'JetBrains Mono',
    'Fira Code',
    'monospace',
  ],
  display: [
    'Cal Sans',
    'Plus Jakarta Sans',
    'sans-serif',
  ],
} as const;

export const fontSize = {
  'display-xl': ['clamp(3.5rem, 8vw, 6rem)', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '800' }],
  'display-lg': ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '1.15', letterSpacing: '-0.015em', fontWeight: '700' }],
  'display-md': ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '700' }],
  'display-sm': ['clamp(1.75rem, 3vw, 2.25rem)', { lineHeight: '1.25', letterSpacing: '-0.005em', fontWeight: '600' }],
  h1: ['clamp(2rem, 3.5vw, 2.5rem)', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '700' }],
  h2: ['clamp(1.75rem, 3vw, 2rem)', { lineHeight: '1.25', letterSpacing: '-0.005em', fontWeight: '600' }],
  h3: ['clamp(1.5rem, 2.5vw, 1.75rem)', { lineHeight: '1.3', fontWeight: '600' }],
  h4: ['clamp(1.25rem, 2vw, 1.5rem)', { lineHeight: '1.35', fontWeight: '600' }],
  h5: ['clamp(1.125rem, 1.5vw, 1.25rem)', { lineHeight: '1.4', fontWeight: '500' }],
  h6: ['clamp(1rem, 1.25vw, 1.125rem)', { lineHeight: '1.4', fontWeight: '500' }],
  xl: ['1.25rem', { lineHeight: '1.6', fontWeight: '400' }],
  lg: ['1.125rem', { lineHeight: '1.6', fontWeight: '400' }],
  base: ['1rem', { lineHeight: '1.6', fontWeight: '400' }],
  sm: ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
  xs: ['0.75rem', { lineHeight: '1.5', fontWeight: '400' }],
  '2xs': ['0.625rem', { lineHeight: '1.4', fontWeight: '400' }],
  'stat-xl': ['clamp(3rem, 6vw, 5rem)', { lineHeight: '1', letterSpacing: '-0.02em', fontWeight: '800', fontFamily: 'JetBrains Mono' }],
  'stat-lg': ['clamp(2.5rem, 5vw, 3.5rem)', { lineHeight: '1.1', letterSpacing: '-0.01em', fontWeight: '700', fontFamily: 'JetBrains Mono' }],
  'stat-md': ['clamp(2rem, 4vw, 2.5rem)', { lineHeight: '1.1', fontWeight: '600', fontFamily: 'JetBrains Mono' }],
} as const;

export const fontWeight = {
  thin: '100',
  extralight: '200',
  light: '300',
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
  black: '900',
} as const;

export const lineHeight = {
  none: '1',
  tight: '1.25',
  snug: '1.375',
  normal: '1.5',
  relaxed: '1.625',
  loose: '2',
} as const;

export const letterSpacing = {
  tighter: '-0.05em',
  tight: '-0.025em',
  normal: '0',
  wide: '0.025em',
  wider: '0.05em',
  widest: '0.1em',
} as const;