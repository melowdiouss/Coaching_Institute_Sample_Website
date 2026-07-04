'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export interface CountUpProps extends React.HTMLAttributes<HTMLSpanElement> {
  end: number;
  start?: number;
  duration?: number;
  delay?: number;
  decimals?: number;
  separator?: string;
  prefix?: string;
  suffix?: string;
  easing?: (t: number) => number;
}

export const CountUp = ({
  end,
  start = 0,
  duration = 2,
  delay = 0,
  decimals = 0,
  separator = ',',
  prefix = '',
  suffix = '',
  easing = (t) => t * (2 - t), // easeOutQuad
  className,
  ...props
}: CountUpProps) => {
  const [count, setCount] = useState(start);
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const animationFrameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  
  // Use refs to store the latest values to avoid re-running the effect
  const endRef = useRef(end);
  const startRef = useRef(start);
  const durationRef = useRef(duration);
  const easingRef = useRef(easing);
  
  endRef.current = end;
  startRef.current = start;
  durationRef.current = duration;
  easingRef.current = easing;

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay * 1000);

    return () => clearTimeout(timer);
  }, [delay]);

  const animate = useCallback(() => {
    if (!isVisible || hasAnimated) return;
    
    const startTime = startTimeRef.current ?? Date.now();
    startTimeRef.current = startTime;

    const frame = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / (durationRef.current * 1000), 1);
      const easedProgress = easingRef.current(progress);
      const current = startRef.current + (endRef.current - startRef.current) * easedProgress;

      setCount(current);

      if (progress < 1) {
        animationFrameRef.current = requestAnimationFrame(frame);
      } else {
        setHasAnimated(true);
      }
    };

    animationFrameRef.current = requestAnimationFrame(frame);
  }, [isVisible, hasAnimated]);

  useEffect(() => {
    if (!isVisible || hasAnimated) return;

    animate();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isVisible, hasAnimated, animate]);

  const formattedCount = count.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: true,
  });

  return (
    <span className={cn('font-mono tabular-nums', className)} {...props}>
      {prefix}
      {formattedCount}
      {suffix}
    </span>
  );
};

CountUp.displayName = 'CountUp';