'use client';

import { cn } from '@/lib/utils';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'circular' | 'rectangular' | 'button' | 'card' | 'avatar' | 'image';
  width?: string | number;
  height?: string | number;
  animation?: 'pulse' | 'wave' | 'none';
}

export const Skeleton = ({
  variant = 'rectangular',
  width,
  height,
  animation = 'pulse',
  className,
  ...props
}: SkeletonProps) => {
  const variantStyles = {
    text: 'h-4 rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
    button: 'h-10 w-24 rounded-lg',
    card: 'h-48 w-full rounded-xl',
    avatar: 'h-10 w-10 rounded-full',
    image: 'aspect-video w-full rounded-xl',
  };

  const sizeStyles = {
    width: width ? (typeof width === 'number' ? `${width}px` : width) : undefined,
    height: height ? (typeof height === 'number' ? `${height}px` : height) : undefined,
  };

  const animationStyles = {
    pulse: 'animate-pulse',
    wave: 'animate-[shimmer_2s_infinite] bg-gradient-to-r from-neutral-200 via-neutral-100 to-neutral-200 bg-[length:200%_100%] dark:from-neutral-700 dark:via-neutral-600 dark:to-neutral-700',
    none: '',
  };

  return (
    <div
      className={cn(
        'bg-neutral-200 dark:bg-neutral-700',
        variantStyles[variant],
        animationStyles[animation],
        className
      )}
      style={sizeStyles}
      aria-hidden="true"
      {...props}
    />
  );
};

Skeleton.displayName = 'Skeleton';