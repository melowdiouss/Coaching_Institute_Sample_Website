'use client';

import { forwardRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/atoms/Button';
import { ChevronDown } from 'lucide-react';

export interface NavbarItemProps extends HTMLAttributes<HTMLLIElement> {
  label: string;
  href?: string;
  onClick?: () => void;
  isActive?: boolean;
  variant?: 'default' | 'button';
  buttonVariant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  children?: ReactNode;
  dropdown?: {
    items: {
      label: string;
      href: string;
      description?: string;
    }[];
    trigger: 'hover' | 'click';
  };
}

export const NavbarItem = forwardRef<HTMLLIElement, NavbarItemProps>(
  (
    {
      label,
      href,
      onClick,
      isActive = false,
      variant = 'default',
      buttonVariant = 'primary',
      dropdown,
      className,
      ...props
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false);

    const open = () => {
      if (dropdown?.trigger === 'hover') {
        setIsOpen(true);
      }
    };

    const close = () => {
      if (dropdown?.trigger === 'hover') {
        setIsOpen(false);
      }
    };

    if (dropdown) {
      return (
        <li
          ref={ref}
          className={cn('relative', className)}
          onMouseEnter={open}
          onMouseLeave={close}
          {...props}
        >
          <Button
            variant={variant === 'button' ? buttonVariant : 'ghost'}
            size="sm"
            onClick={() => {
              if (dropdown.trigger === 'click') {
                setIsOpen((prev) => !prev);
              }
            }}
            aria-expanded={isOpen}
            aria-haspopup="menu"
            rightIcon={<ChevronDown className="h-4 w-4" />}
          >
            {label}
          </Button>

          {isOpen && (
            <div
              className="absolute left-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-xl dark:border-neutral-800 dark:bg-neutral-900"
              role="menu"
            >
              {dropdown.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block border-b border-neutral-100 px-4 py-3 transition hover:bg-neutral-50 last:border-none dark:border-neutral-800 dark:hover:bg-neutral-800"
                >
                  <div className="font-medium text-neutral-900 dark:text-white">
                    {item.label}
                  </div>

                  {item.description && (
                    <div className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                      {item.description}
                    </div>
                  )}
                </Link>
              ))}
            </div>
          )}
        </li>
      );
    }

    if (variant === 'button') {
      return (
        <li ref={ref} className={className} {...props}>
          <Button
            variant={buttonVariant}
            size="sm"
            onClick={onClick}
          >
            {label}
          </Button>
        </li>
      );
    }

    return (
      <li ref={ref} className={className} {...props}>
        {href ? (
          <Link
            href={href}
            className={cn(
              'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
              isActive
                ? 'bg-primary-50 text-primary-600 dark:bg-primary-950/50 dark:text-primary-400'
                : 'text-neutral-700 hover:bg-neutral-100 hover:text-primary-600 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-primary-400'
            )}
          >
            {label}
          </Link>
        ) : (
          <button
            onClick={onClick}
            className={cn(
              'w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors',
              isActive
                ? 'bg-primary-50 text-primary-600 dark:bg-primary-950/50 dark:text-primary-400'
                : 'text-neutral-700 hover:bg-neutral-100 hover:text-primary-600 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-primary-400'
            )}
          >
            {label}
          </button>
        )}
      </li>
    );
  }
);

NavbarItem.displayName = 'NavbarItem';