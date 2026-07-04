'use client';

import { cn } from '@/lib/utils';
import { Star } from 'lucide-react';

export interface RatingStarsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  rating: number;
  maxRating?: number;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onChange?: (rating: number) => void;
  showValue?: boolean;
}

export const RatingStars = ({
  rating,
  maxRating = 5,
  size = 'md',
  interactive = false,
  onChange,
  showValue = false,
  className,
  ...props
}: RatingStarsProps) => {
  const sizeStyles = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const stars = Array.from({ length: maxRating }, (_, i) => i + 1);

  const handleClick = (value: number) => {
    if (interactive && onChange) {
      onChange(value);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, value: number) => {
    if (!interactive) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onChange?.(value);
    } else if (e.key === 'ArrowRight' && value < maxRating) {
      e.preventDefault();
      onChange?.(value + 1);
    } else if (e.key === 'ArrowLeft' && value > 1) {
      e.preventDefault();
      onChange?.(value - 1);
    }
  };

  return (
    <div
      className={cn('flex items-center gap-0.5', className)}
      role={interactive ? 'radiogroup' : 'img'}
      aria-label={`${rating} out of ${maxRating} stars`}
      {...props}
    >
      {stars.map((star) => {
        const isFilled = star <= Math.floor(rating);
        const isHalf = star === Math.ceil(rating) && rating % 1 !== 0;

        return (
          <button
            key={star}
            type="button"
            onClick={() => handleClick(star)}
            onKeyDown={(e) => handleKeyDown(e, star)}
            disabled={!interactive}
            className={cn(
              'flex items-center justify-center p-0.5 transition-transform hover:scale-110',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
              'disabled:cursor-not-allowed disabled:hover:scale-100',
              interactive && 'cursor-pointer'
            )}
            aria-label={`${star} star${star !== 1 ? 's' : ''}`}
            aria-checked={isFilled || isHalf}
            role={interactive ? 'radio' : undefined}
          >
            {isFilled ? (
              <Star className={cn(sizeStyles[size], 'text-warning-500 fill-current')} />
            ) : isHalf ? (
              <Star className={cn(sizeStyles[size], 'text-warning-500 fill-current')} style={{ opacity: 0.5 }} />
            ) : (
              <Star className={cn(sizeStyles[size], 'text-neutral-300 dark:text-neutral-600 fill-current')} />
            )}
          </button>
        );
      })}
      {showValue && (
        <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300 ml-1">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
};

RatingStars.displayName = 'RatingStars';
