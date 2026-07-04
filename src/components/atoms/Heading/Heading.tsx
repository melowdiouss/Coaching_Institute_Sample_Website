'use client';

import { forwardRef, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  size?: 'display-xl' | 'display-lg' | 'display-md' | 'display-sm' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold';
  color?: 'primary' | 'secondary' | 'neutral' | 'muted' | 'inverse' | 'gradient';
  align?: 'left' | 'center' | 'right';
}

const sizeStyles = {
  'display-xl': 'text-display-xl font-heading font-extrabold tracking-tighter',
  'display-lg': 'text-display-lg font-heading font-bold tracking-tight',
  'display-md': 'text-display-md font-heading font-bold tracking-tight',
  'display-sm': 'text-display-sm font-heading font-semibold tracking-tight',
  h1: 'text-h1 font-heading font-bold tracking-tight',
  h2: 'text-h2 font-heading font-semibold tracking-tight',
  h3: 'text-h3 font-heading font-semibold',
  h4: 'text-h4 font-heading font-semibold',
  h5: 'text-h5 font-heading font-medium',
  h6: 'text-h6 font-heading font-medium',
};

const weightStyles = {
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
  extrabold: 'font-extrabold',
};

const colorStyles = {
  primary: 'text-neutral-900 dark:text-neutral-50',
  secondary: 'text-neutral-700 dark:text-neutral-300',
  neutral: 'text-neutral-600 dark:text-neutral-400',
  muted: 'text-neutral-500 dark:text-neutral-500',
  inverse: 'text-white',
  gradient: 'bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent dark:from-primary-400 dark:to-secondary-400',
};

const alignStyles = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

const levelMap = {
  'display-xl': 1,
  'display-lg': 1,
  'display-md': 1,
  'display-sm': 1,
  h1: 1,
  h2: 2,
  h3: 3,
  h4: 4,
  h5: 5,
  h6: 6,
};

export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ children, as, level, size = 'h1', weight, color = 'primary', align, className: classNameProp, ...props }, ref) => {
    const headingLevel = level || levelMap[size] || 1;
    const tag = as || `h${headingLevel}`;

    const computedClassName = cn(
      sizeStyles[size],
      weight && weightStyles[weight],
      colorStyles[color],
      align && alignStyles[align],
      classNameProp
    );

    if (tag === 'h1') {
      return <h1 ref={ref} className={computedClassName} {...props}>{children}</h1>;
    }
    if (tag === 'h2') {
      return <h2 ref={ref} className={computedClassName} {...props}>{children}</h2>;
    }
    if (tag === 'h3') {
      return <h3 ref={ref} className={computedClassName} {...props}>{children}</h3>;
    }
    if (tag === 'h4') {
      return <h4 ref={ref} className={computedClassName} {...props}>{children}</h4>;
    }
    if (tag === 'h5') {
      return <h5 ref={ref} className={computedClassName} {...props}>{children}</h5>;
    }
    if (tag === 'h6') {
      return <h6 ref={ref} className={computedClassName} {...props}>{children}</h6>;
    }
    // Fallback
    return <h1 ref={ref} className={computedClassName} {...props}>{children}</h1>;
  }
);

Heading.displayName = 'Heading';
