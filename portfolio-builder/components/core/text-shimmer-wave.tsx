'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion, type Variants } from 'motion/react';
import { cn } from '@/lib/utils';

// Adapted from motion-primitives' TextShimmerWave: every character pulses
// base → highlight → base, each one phase-shifted, so a crest of color
// travels through the text and repeats forever.
//
//   <TextShimmerWave className="font-mono text-sm" duration={1}>
//     Generating code...
//   </TextShimmerWave>

interface TextShimmerWaveProps {
  children: string;
  /** Element to render. Defaults to span. */
  as?: React.ElementType;
  className?: string;
  /** Seconds for one full wave cycle. */
  duration?: number;
  /** Seconds before the wave starts (once the text is in view). */
  delay?: number;
  /** Fraction of the cycle the crest spends traveling across the text. */
  spread?: number;
  /** Resting color. Default: --base-color variable, else the computed
   * text color, so theme colors keep working. */
  baseColor?: string;
  /** Crest color. Default: --base-gradient-color variable, else white. */
  shimmerColor?: string;
}

export function TextShimmerWave({
  children,
  as,
  className,
  duration = 1,
  delay = 0,
  spread = 0.6,
  baseColor,
  shimmerColor,
}: TextShimmerWaveProps) {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement | null>(null);
  const [colors, setColors] = useState<{ base: string; shimmer: string } | null>(null);

  // Word-grouped tokens so spaces stay wrappable between words.
  const tokens = useMemo(
    () => (children ? children.split(/(\s+)/).filter((token) => token.length > 0) : []),
    [children],
  );

  // Resolve colors from props, className CSS variables, or the live computed
  // text color (motion needs concrete colors to interpolate).
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const style = getComputedStyle(el);
    setColors({
      base: baseColor || style.getPropertyValue('--base-color').trim() || style.color,
      shimmer: shimmerColor || style.getPropertyValue('--base-gradient-color').trim() || '#ffffff',
    });
  }, [baseColor, shimmerColor]);

  if (!children) return null;

  const MotionTag = (as
    ? (motion as unknown as Record<string, React.ElementType>)[as as string]
    : motion.span) as React.ElementType;

  // Reduced motion renders the plain inherited-color text.
  if (reduceMotion) {
    return <MotionTag ref={containerRef} className={className}>{children}</MotionTag>;
  }

  // Each character shares the cycle period (flash + repeatDelay = duration),
  // phase-shifted by its position, so the crest travels without drifting.
  const clampedSpread = Math.min(Math.max(spread, 0.1), 0.9);
  const flash = Math.max(duration * (1 - clampedSpread), 0.05);
  const step = (duration * clampedSpread) / Math.max(tokens.reduce((n, t) => n + (/^\s+$/.test(t) ? 0 : Array.from(t).length), 0), 1);
  const charVariants = (secondsDelay: number): Variants => ({
    idle: { color: colors!.base },
    wave: {
      color: [colors!.base, colors!.shimmer, colors!.base],
      transition: { duration: flash, ease: 'easeInOut', repeat: Infinity, repeatDelay: duration - flash, delay: secondsDelay },
    },
  });

  let charIndex = -1;
  return (
    <MotionTag
      ref={containerRef}
      className={cn('inline', className)}
      variants={{ idle: {}, wave: {} }}
      initial="idle"
      whileInView="wave"
      viewport={{ once: true, amount: 0.4 }}
    >
      {!colors
        ? children
        : tokens.map((token, tokenIndex) => {
            if (/^\s+$/.test(token)) {
              return (
                <span key={`gap-${tokenIndex}`} className="whitespace-pre">
                  {token}
                </span>
              );
            }
            return (
              <span key={`word-${tokenIndex}`} className="inline-block">
                {Array.from(token).map((char, charPosition) => {
                  charIndex += 1;
                  return (
                    <motion.span key={charPosition} variants={charVariants(delay + charIndex * step)}>
                      {char}
                    </motion.span>
                  );
                })}
              </span>
            );
          })}
    </MotionTag>
  );
}