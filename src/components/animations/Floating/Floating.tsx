'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface FloatingProps extends HTMLMotionProps<'div'> {
  delay?: number;
  duration?: number;
  distance?: number;
  children: React.ReactNode;
}

export const Floating = forwardRef<HTMLDivElement, FloatingProps>(
  (
    {
      children,
      delay = 0,
      duration = 3,
      distance = 10,
      className,
      style,
      ...props
    },
    ref
  ) => {
    return (
      <motion.div
        ref={ref}
        animate={{ y: [-distance, distance, -distance] }}
        transition={{
          duration,
          delay,
          ease: 'easeInOut',
          repeat: Infinity,
          repeatType: 'loop',
        }}
        className={cn(className)}
        style={style}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

Floating.displayName = 'Floating';