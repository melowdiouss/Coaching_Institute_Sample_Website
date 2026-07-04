'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface SlideUpProps extends HTMLMotionProps<'div'> {
  delay?: number;
  duration?: number;
  distance?: number;
  children: React.ReactNode;
}

export const SlideUp = forwardRef<HTMLDivElement, SlideUpProps>(
  (
    {
      children,
      delay = 0,
      duration = 0.6,
      distance = 40,
      className,
      style,
      ...props
    },
    ref
  ) => {
    return (
      <motion.div
        ref={ref}
        initial={{ y: distance, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration,
          delay,
          ease: [0.25, 0.46, 0.45, 0.94],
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

SlideUp.displayName = 'SlideUp';