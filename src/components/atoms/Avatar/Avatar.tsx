'use client';

import { forwardRef, ImgHTMLAttributes, useState } from 'react';
import { cn } from '@/lib/utils';

export interface AvatarProps extends ImgHTMLAttributes<HTMLImageElement> {
  src?: string;
  alt?: string;
  fallback?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  shape?: 'circle' | 'square' | 'rounded';
  status?: 'online' | 'offline' | 'busy' | 'away';
  statusPosition?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
}

const sizeStyles = {
  xs: 'w-6 h-6 text-xs',
  sm: 'w-8 h-8 text-sm',
  md: 'w-10 h-10 text-base',
  lg: 'w-12 h-12 text-lg',
  xl: 'w-16 h-16 text-xl',
  '2xl': 'w-24 h-24 text-2xl',
};

const shapeStyles = {
  circle: 'rounded-full',
  square: 'rounded-none',
  rounded: 'rounded-lg',
};

const statusStyles = {
  online: 'bg-success-500',
  offline: 'bg-neutral-400',
  busy: 'bg-error-500',
  away: 'bg-warning-500',
};

const statusPositionStyles = {
  'bottom-right': 'bottom-0 right-0',
  'bottom-left': 'bottom-0 left-0',
  'top-right': 'top-0 right-0',
  'top-left': 'top-0 left-0',
};

const statusSizeStyles = {
  xs: 'w-1.5 h-1.5',
  sm: 'w-2 h-2',
  md: 'w-2.5 h-2.5',
  lg: 'w-3 h-3',
  xl: 'w-4 h-4',
  '2xl': 'w-5 h-5',
};

export const Avatar = forwardRef<HTMLImageElement, AvatarProps>(
  (
    {
      src,
      alt = '',
      fallback,
      size = 'md',
      shape = 'circle',
      status,
      statusPosition = 'bottom-right',
      className,
      ...props
    },
    ref
  ) => {
    const [imageError, setImageError] = useState(false);

    const initials = fallback
      ? fallback
          .split(' ')
          .map((n) => n[0])
          .join('')
          .toUpperCase()
          .slice(0, 2)
      : '?';

    const bgColor = fallback
      ? `hsl(${fallback.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % 360}, 70%, 50%)`
      : 'hsl(0, 0%, 50%)';

    if (src && !imageError) {
      return (
        <div className={cn('relative inline-flex shrink-0', className)}>
          <img
            ref={ref}
            src={src}
            alt={alt}
            className={cn(
              'object-cover',
              sizeStyles[size],
              shapeStyles[shape],
              'bg-neutral-100 dark:bg-neutral-800'
            )}
            onError={() => setImageError(true)}
            {...props}
          />
          {status && (
            <span
              className={cn(
                'absolute border-2 border-white dark:border-neutral-950 rounded-full',
                statusStyles[status],
                statusPositionStyles[statusPosition],
                statusSizeStyles[size]
              )}
              aria-label={status}
            />
          )}
        </div>
      );
    }

    return (
      <div
        className={cn(
          'inline-flex items-center justify-center font-medium text-white select-none',
          sizeStyles[size],
          shapeStyles[shape],
          className
        )}
        style={{ backgroundColor: bgColor }}
        aria-label={alt || initials}
      >
        {initials}
        {status && (
          <span
            className={cn(
              'absolute border-2 border-white dark:border-neutral-950 rounded-full',
              statusStyles[status],
              statusPositionStyles[statusPosition],
              statusSizeStyles[size]
            )}
            aria-label={status}
          />
        )}
      </div>
    );
  }
);

Avatar.displayName = 'Avatar';