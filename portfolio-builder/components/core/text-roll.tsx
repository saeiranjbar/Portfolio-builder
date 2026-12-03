'use client';

import React, { useMemo } from 'react';
import { motion, useReducedMotion, type Target, type Transition, type Variants } from 'motion/react';
import { cn } from '@/lib/utils';

// Adapted from motion-primitives' TextRoll: every character is a 3D flip
// (two backface-hidden faces on a preserve-3d hinge) that rolls upright,
// character by character.
//
//   <TextRoll className="text-4xl">motion-primitives</TextRoll>

interface TextRollProps {
  children: string;
  className?: string;
  /** Each character's roll duration: seconds when <= 1 (motion-primitives
   * style, e.g. 0.3), milliseconds when > 1 (e.g. 600). */
  duration?: number;
  /** Milliseconds between each character starting (default stagger). */
  delay?: number;
  /** Milliseconds before the first character starts. */
  startDelay?: number;
  /** Externally driven: true rolls in, false rolls out. When omitted the
   * roll runs the first time the text scrolls into view. */
  trigger?: boolean;
  /** Transition for each character; defaults to a springy bounce
   * (motion-primitives' TextRoll spring). */
  transition?: Transition;
  /** Custom per-character states. enter describes the roll-in (initial →
   * animate), exit the roll-out; defaults are the rotateX drum flip. */
  variants?: {
    enter?: { initial?: Target; animate?: Target };
    exit?: { initial?: Target; animate?: Target };
  };
  /** Seconds before character i starts rolling in. */
  getEnterDelay?: (index: number) => number;
  /** Seconds before character i starts rolling out. */
  getExitDelay?: (index: number) => number;
}

const containerVariants: Variants = { hidden: {}, visible: {}, exit: {} };

export function TextRoll({
  children,
  className,
  duration = 600,
  delay = 30,
  startDelay = 0,
  trigger,
  transition,
  variants,
  getEnterDelay,
  getExitDelay,
}: TextRollProps) {
  const reduceMotion = useReducedMotion();

  // Word-grouped tokens so spaces stay wrappable between words.
  const tokens = useMemo(() => {
    if (!children) return [];
    return children.split(/(\s+)/).filter((token) => token.length > 0);
  }, [children]);

  // enter/exit variant pairs override the default rotateX drum flip.
  const charVariants = useMemo<Variants>(
    () => ({
      hidden: variants?.enter?.initial ?? { rotateX: -90 },
      visible: variants?.enter?.animate ?? { rotateX: 0 },
      exit: variants?.exit?.animate ?? { rotateX: -90 },
    }),
    [variants],
  );

  if (!children) return null;

  // Reduced motion (or no animation preference) renders the plain string.
  if (reduceMotion) {
    return <span className={className}>{children}</span>;
  }

  const rollProps =
    trigger === undefined
      ? { whileInView: 'visible' as const, viewport: { once: true, amount: 0.4 } }
      : { animate: trigger ? ('visible' as const) : ('exit' as const) };

  let charIndex = -1;
  // motion-primitives passes seconds (e.g. 0.3); values above 1 are milliseconds.
  const secondsDuration = duration > 1 ? duration / 1000 : Math.max(duration, 0);
  const secondsDelay = Math.max(delay, 0) / 1000;
  const secondsStart = Math.max(startDelay, 0) / 1000;
  // NOTE: a bare `ease: 'back'` string is NOT a valid easing in motion v12+
  // (only 'backIn'/'backOut'/'backInOut' are named, or the back() generator).
  // The motion-primitives TextRoll look is a spring, so default to one; the
  // merged `duration` below acts as the spring's approximate duration.
  const charTransitionBase: Transition = {
    ...(transition ?? { type: 'spring' as const, bounce: 0.5 }),
    duration: secondsDuration,
  };
  const rollingIn = trigger !== false;
  const delayFor = (index: number) =>
    secondsStart + (rollingIn ? getEnterDelay?.(index) ?? index * secondsDelay : getExitDelay?.(index) ?? index * secondsDelay);

  return (
    <motion.span
      className={cn('inline', className)}
      style={{ perspective: '1000px' }}
      variants={containerVariants}
      initial="hidden"
      {...rollProps}
    >
      {tokens.map((token, tokenIndex) => {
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
                <motion.span
                  key={charPosition}
                  className="relative inline-block align-middle [transform-style:preserve-3d]"
                  variants={charVariants}
                  transition={{ ...charTransitionBase, delay: delayFor(charIndex) }}
                >
                  <span className="inline-block [backface-visibility:hidden]">{char}</span>
                  <span
                    aria-hidden
                    className="absolute inset-0 flex items-center justify-center [backface-visibility:hidden] [transform:rotateX(180deg)]"
                  >
                    {char}
                  </span>
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </motion.span>
  );
}