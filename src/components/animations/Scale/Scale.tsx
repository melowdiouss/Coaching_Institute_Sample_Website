'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface ScaleProps extends HTMLMotionProps<'div'> {
  delay?: number;
  duration?: number;
  scale?: number;
  children: React.ReactNode;
}

export const Scale = forwardRef<HTMLDivElement, ScaleProps>(
  (
    {
      children,
      delay = 0,
      duration = 0.5,
      scale = 0.9,
      className,
      style,
      ...props
    },
    ref
  ) => {
    return (
      <motion.div
        ref={ref}
        initial={{ scale, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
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

Scale.displayName = 'Scale';