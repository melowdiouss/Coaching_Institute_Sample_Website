'use client';

import { forwardRef, LabelHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
  size?: 'sm' | 'md' | 'lg';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
}

const sizeStyles = {
  sm: 'text-sm',
  md: 'text-sm',
  lg: 'text-base',
};

const weightStyles = {
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
};

export const Label = forwardRef<HTMLLabelElement, LabelProps>(
  ({ children, required, size = 'md', weight = 'medium', className, ...props }, ref) => {
    return (
      <label
        ref={ref}
        className={cn(
          'block text-neutral-700 dark:text-neutral-300',
          sizeStyles[size],
          weightStyles[weight],
          className
        )}
        {...props}
      >
        {children}
        {required && (
          <span className="text-error-500 ml-0.5" aria-hidden="true">
            *
          </span>
        )}
      </label>
    );
  }
);

Label.displayName = 'Label';