'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useAnimationFrame, useInView, useReducedMotion } from 'motion/react';

// Adapted from motion-primitives' TextScramble: the text decodes out of a
// field of random glyphs, character by character, left to right.
//
//   <TextScramble as="span" speed={0.01} trigger={isTrigger}>
//     Tyler, The Creator - I Hope You Find Your Way Home
//   </TextScramble>

const glyphPool = '!<>-_\\/[]{}—=+*^?#·░▒▓';

/** Named glyph pools for the scramble, keyed for storage in TextStyleSettings. */
export const scrambleCharacterSets = {
  symbols: glyphPool,
  binary: '01',
  blocks: '░▒▓█',
  dots: '. ',
  matrix: 'アイウエオカキクケコサシスセソタチツテトナニヌネノ',
} as const;
export type TextScrambleCharacterSet = keyof typeof scrambleCharacterSets;

const pickGlyph = (pool: string) => pool[Math.floor(Math.random() * pool.length)];
const scrambleAll = (pool: string, chars: string[]) => chars.map((char) => (/\s/.test(char) ? char : pickGlyph(pool))).join('');

interface TextScrambleProps {
  children: string;
  /** Element to render. Defaults to div. */
  as?: React.ElementType;
  className?: string;
  /** Seconds the decode spends per character (total time also honors
   * minDuration). Ignored when duration is set. */
  speed?: number;
  /** Explicit total decode time in seconds, overriding speed and
   * minDuration (motion-primitives style, e.g. 1.2). */
  duration?: number;
  /** Floor for the total decode time, in seconds. */
  minDuration?: number;
  /** Glyphs the unresolved characters flicker through; defaults to a symbol
   * pool (see scrambleCharacterSets for named options). */
  characterSet?: string;
  /** Externally driven: true starts the decode, false resets to the final
   * text. When omitted the scramble runs once when the text scrolls into
   * view. */
  trigger?: boolean;
  onHoverStart?: () => void;
  onHoverEnd?: () => void;
  /** Fires when the last character has decoded to its final value. */
  onScrambleComplete?: () => void;
}

export function TextScramble({
  children,
  as,
  className,
  speed = 0.02,
  duration,
  minDuration = 0.7,
  characterSet,
  trigger,
  onHoverStart,
  onHoverEnd,
  onScrambleComplete,
}: TextScrambleProps) {
  const reduceMotion = useReducedMotion();
  const chars = useMemo(() => Array.from(children ?? ''), [children]);
  const containerRef = useRef<HTMLElement | null>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.4 });
  const active = trigger !== undefined ? trigger : inView;
  const pool = characterSet && characterSet.length > 0 ? characterSet : glyphPool;

  const durationMs =
    duration !== undefined && duration > 0
      ? duration * 1000
      : Math.max(minDuration * 1000, Math.max(speed, 0) * 1000 * Math.max(chars.length, 1));

  const startRef = useRef<number | null>(null);
  const completeRef = useRef(false);
  const [scrambled, setScrambled] = useState<string | null>(null);

  // Keep the latest callback without resubscribing the frame loop.
  const completeCallback = useRef(onScrambleComplete);
  completeCallback.current = onScrambleComplete;

  // Each activation (trigger on, or text change) restarts a fresh run.
  useEffect(() => {
    startRef.current = null;
    completeRef.current = false;
    setScrambled(active ? scrambleAll(pool, chars) : null);
  }, [active, chars, pool]);

  useAnimationFrame((time) => {
    if (reduceMotion || !active || completeRef.current) return;
    if (startRef.current === null) startRef.current = time;
    const progress = Math.min((time - startRef.current) / durationMs, 1);
    if (progress >= 1) {
      completeRef.current = true;
      setScrambled(null);
      completeCallback.current?.();
      return;
    }
    const decoded = Math.floor(progress * chars.length);
    setScrambled(chars.map((char, index) => (index < decoded || /\s/.test(char) ? char : pickGlyph(pool))).join(''));
  });

  if (!children) return null;

  const MotionTag = (as
    ? (motion as unknown as Record<string, React.ElementType>)[as as string]
    : motion.div) as React.ElementType;

  // Reduced motion renders the final text directly.
  if (reduceMotion) {
    return <MotionTag className={className}>{children}</MotionTag>;
  }

  return (
    <MotionTag ref={containerRef} className={className} onHoverStart={onHoverStart} onHoverEnd={onHoverEnd}>
      {scrambled ?? children}
    </MotionTag>
  );
}