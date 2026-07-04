'use client';

import { forwardRef, AnchorHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface FooterLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  label: string;
  description?: string;
}

export const FooterLink = forwardRef<HTMLAnchorElement, FooterLinkProps>(
  ({ label, description, className, ...props }, ref) => {
    return (
      <a
        ref={ref}
        className={cn(
          'flex flex-col gap-0.5 text-neutral-600 hover:text-primary-600 dark:text-neutral-400 dark:hover:text-primary-400 transition-colors',
          className
        )}
        {...props}
      >
        <span className="font-medium">{label}</span>
        {description && (
          <span className="text-sm text-neutral-500 dark:text-neutral-500">{description}</span>
        )}
      </a>
    );
  }
);

FooterLink.displayName = 'FooterLink';