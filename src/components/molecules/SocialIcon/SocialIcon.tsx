'use client';

import { forwardRef, AnchorHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaWhatsapp,
  FaTelegram,
  FaGithub,
} from 'react-icons/fa6';

export interface SocialIconProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  platform: 'facebook' | 'twitter' | 'instagram' | 'linkedin' | 'youtube' | 'whatsapp' | 'telegram' | 'github';
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'filled' | 'outline';
}

const iconMap = {
  facebook: FaFacebookF,
  twitter: FaTwitter,
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
  youtube: FaYoutube,
  whatsapp: FaWhatsapp,
  telegram: FaTelegram,
  github: FaGithub,
};

const sizeMap = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
};

export const SocialIcon = forwardRef<HTMLAnchorElement, SocialIconProps>(
  (
    {
      platform,
      size = 'md',
      variant = 'default',
      className,
      children,
      ...props
    },
    ref
  ) => {
    const Icon = iconMap[platform];

    const baseStyles = 'inline-flex items-center justify-center transition-all duration-200 rounded-lg';
    
    const variantStyles = {
      default: 'text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400',
      filled: 'bg-primary-600 text-white hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600',
      outline: 'border border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:border-primary-500 hover:text-primary-600 dark:hover:border-primary-500 dark:hover:text-primary-400',
    };

    const sizeStyles = {
      sm: 'w-8 h-8',
      md: 'w-10 h-10',
      lg: 'w-12 h-12',
    };

    return (
      <a
        ref={ref}
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        aria-label={platform.charAt(0).toUpperCase() + platform.slice(1)}
        {...props}
      >
        <Icon className={sizeMap[size]} aria-hidden="true" />
      </a>
    );
  }
);

SocialIcon.displayName = 'SocialIcon';