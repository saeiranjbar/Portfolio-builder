'use client';

import React from 'react';
import { motion, useReducedMotion, type Variants } from 'motion/react';
import { cn } from '@/lib/utils';

// Adapted from motion-primitives' TextShimmer: a highlight band loops across
// the text, produced by sweeping the background of a bg-clip-text gradient.
//
//   <TextShimmer className="font-mono text-sm" duration={1}>
//     Generating code...
//   </TextShimmer>

interface TextShimmerProps {
  children: string;
  /** Element to render. Defaults to span. */
  as?: React.ElementType;
  className?: string;
  /** Seconds each highlight sweep takes. */
  duration?: number;
  /** Seconds the highlight rests off-screen between sweeps. */
  repeatPause?: number;
  /** Seconds before the first sweep (once the text is in view). */
  startDelay?: number;
  /** Base text color; overrides the --base-color CSS variable when given.
   * Defaults to that variable, falling back to the inherited color. */
  baseColor?: string;
  /** Color of the sweeping highlight; overrides the --base-gradient-color
   * CSS variable when given. Defaults to that variable, falling back to
   * white. */
  shimmerColor?: string;
}

export function TextShimmer({
  children,
  as,
  className,
  duration = 1,
  repeatPause = 0,
  startDelay = 0,
  baseColor,
  shimmerColor,
}: TextShimmerProps) {
  const reduceMotion = useReducedMotion();

  if (!children) return null;

  const MotionTag = (as
    ? (motion as unknown as Record<string, React.ElementType>)[as as string]
    : motion.span) as React.ElementType;

  // Reduced motion renders the text in its plain inherited color.
  if (reduceMotion) {
    return <MotionTag className={className}>{children}</MotionTag>;
  }

  // -webkit-text-fill-color keeps `color` (and so currentColor) intact while
  // the transparent fill lets the clipped gradient show through.
  const variants: Variants = {
    base: { backgroundPosition: '200% 0%' },
    shimmer: {
      backgroundPosition: ['200% 0%', '-200% 0%'],
      transition: { duration, repeat: Infinity, repeatDelay: repeatPause, ease: 'linear', delay: startDelay },
    },
  };

  return (
    <MotionTag
      className={cn('bg-clip-text [-webkit-text-fill-color:transparent]', className)}
      style={{
        // Colors come from --base-color / --base-gradient-color, so they can
        // be set per usage via className ([--base-color:...] plus dark:
        // variants); the props override them via inline variables.
        ...(baseColor ? { ['--base-color' as string]: baseColor } : {}),
        ...(shimmerColor ? { ['--base-gradient-color' as string]: shimmerColor } : {}),
        backgroundImage:
          'linear-gradient(100deg, var(--base-color, currentColor) 0%, var(--base-color, currentColor) 40%, var(--base-gradient-color, #ffffff) 50%, var(--base-color, currentColor) 60%, var(--base-color, currentColor) 100%)',
        backgroundSize: '200% 100%',
        backgroundRepeat: 'repeat',
      }}
      variants={variants}
      initial="base"
      whileInView="shimmer"
      viewport={{ once: true, amount: 0.4 }}
    >
      {children}
    </MotionTag>
  );
}