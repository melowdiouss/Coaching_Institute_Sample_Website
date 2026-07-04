'use client';

import { forwardRef, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface SectionWrapperProps extends HTMLAttributes<HTMLElement> {
  variant?: 'default' | 'alternate' | 'gradient' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const SectionWrapper = forwardRef<HTMLElement, SectionWrapperProps>(
  ({ children, variant = 'default', size = 'md', className, style, ...props }, ref) => {
    const variantStyles = {
      default: 'bg-white dark:bg-neutral-950',
      alternate: 'bg-neutral-50 dark:bg-neutral-900',
      gradient: '', // handled via inline style below
      dark: 'bg-neutral-900 dark:bg-neutral-950 text-white',
    };

    const sizeStyles = {
      sm: 'py-10 sm:py-12 lg:py-16 xl:py-20',
      md: 'py-16 sm:py-20 lg:py-28 xl:py-32',
      lg: 'py-20 sm:py-24 lg:py-32 xl:py-40',
      xl: 'py-24 sm:py-28 lg:py-40 xl:py-48',
    };

    // Gradient must be applied as background-image via inline style since
    // Tailwind's bg-[] utility targets background-color, not background-image.
    const gradientStyle: React.CSSProperties =
      variant === 'gradient'
        ? {
            backgroundImage:
              'linear-gradient(135deg, var(--color-primary-600) 0%, var(--color-primary-700) 40%, var(--color-primary-800) 100%)',
          }
        : {};

    return (
      <section
        ref={ref}
        className={cn(variantStyles[variant], sizeStyles[size], className)}
        style={{ ...gradientStyle, ...style }}
        {...props}
      >
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
          {children}
        </div>
      </section>
    );
  }
);

SectionWrapper.displayName = 'SectionWrapper';