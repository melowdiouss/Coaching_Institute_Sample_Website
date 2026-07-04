'use client';

import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

export interface SpinnerProps extends React.SVGAttributes<SVGSVGElement> {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  color?: 'primary' | 'secondary' | 'white' | 'current';
}

export const Spinner = ({
  size = 'md',
  color = 'primary',
  className,
  ...props
}: SpinnerProps) => {
  const sizeStyles = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-10 h-10',
  };

  const colorStyles = {
    primary: 'text-primary-600 dark:text-primary-400',
    secondary: 'text-secondary-500',
    white: 'text-white',
    current: 'text-current',
  };

  return (
    <Loader2
      className={cn('animate-spin', sizeStyles[size], colorStyles[color], className)}
      role="status"
      aria-label="Loading"
      {...props}
    />
  );
};

Spinner.displayName = 'Spinner';
