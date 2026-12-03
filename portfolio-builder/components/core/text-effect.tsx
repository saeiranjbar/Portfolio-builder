'use client';

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion, type Transition, type Variants } from 'motion/react';
import { cn } from '@/lib/utils';

// Adapted from motion-primitives' TextEffect (components/core/text-effect):
// splits a string into word, character or measured-line segments and staggers
// them into view. Lines are detected by measuring which word spans share the
// same rendered top, and re-detected whenever the container resizes.
//
//   <TextEffect per="char" preset="fade">Animate your ideas</TextEffect>

export type TextEffectPer = 'word' | 'char' | 'line';
export type TextEffectPreset = 'fade' | 'blur' | 'scale' | 'slide' | 'rotate' | 'flip' | 'glow' | 'fade-in-blur';

interface TextEffectProps {
  children: string;
  /** Element to render. Defaults to div. */
  as?: React.ElementType;
  className?: string;
  /** Seconds each segment starts after the previous one. When omitted and the
   * container variants declare staggerChildren, that value is used instead. */
  delay?: number;
  /** Seconds before the first segment starts. Falls back to the container
   * variants' delayChildren when left at 0. */
  startOffset?: number;
  /** Total seconds the whole reveal should take. Overrides the per-segment
   * stagger: each segment starts speedReveal / segmentCount seconds apart. */
  speedReveal?: number;
  /** Seconds each segment's own animation takes, overriding the transition's
   * duration. Pair with speedReveal for motion-primitives style speed control. */
  speedSegment?: number;
  /** Split the text per word, per character, or per rendered line. */
  per?: TextEffectPer;
  /** Built-in animation, ignored when item variants are provided. */
  preset?: TextEffectPreset;
  /** Class added to every animated segment. */
  segmentClassName?: string;
  /** Class added to each line's masking wrapper (line mode only). Lines are
   * already wrapped in an overflow-hidden block while animating. */
  segmentWrapperClassName?: string;
  /** Custom variants: either flat hidden/visible (applied to every segment) or
   * motion-primitives style { container, item } pairs. */
  variants?: Variants | { container?: Variants; item?: Variants };
  /** Motion transition applied to each segment. */
  transition?: Transition;
  /** Style for the container element. */
  style?: React.CSSProperties;
  /** Externally driven reveal: true animates the visible state, false the exit
   * state (segments need an exit variant). Overrides the scroll reveal. */
  trigger?: boolean;
  /** Fires when the animation finishes. */
  onAnimationComplete?: () => void;
}

const presetVariants: Record<TextEffectPreset, Variants> = {
  fade: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  blur: { hidden: { opacity: 0, filter: 'blur(8px)' }, visible: { opacity: 1, filter: 'blur(0px)' } },
  scale: { hidden: { opacity: 0, scale: 0.5 }, visible: { opacity: 1, scale: 1 } },
  slide: { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } },
  rotate: { hidden: { opacity: 0, rotate: -30, scale: 0.9 }, visible: { opacity: 1, rotate: 0, scale: 1 } },
  // rotateX needs perspective on the container — added automatically below.
  flip: { hidden: { opacity: 0, rotateX: 90, y: 10 }, visible: { opacity: 1, rotateX: 0, y: 0 } },
  // Blur + brightness blink with an exit state, for trigger-driven in/out loops.
  glow: {
    hidden: { opacity: 0, filter: 'blur(10px) brightness(0%)', y: 0 },
    visible: { opacity: 1, filter: 'blur(0px) brightness(100%)', y: 0 },
    exit: { opacity: 0, y: -30, filter: 'blur(10px) brightness(0%)' },
  },
  // motion-primitives 'fade-in-blur': fade + blur + a slight rise.
  'fade-in-blur': {
    hidden: { opacity: 0, filter: 'blur(10px)', y: 12 },
    visible: { opacity: 1, filter: 'blur(0px)', y: 0 },
  },
};

const defaultTransition: Transition = { duration: 0.3, ease: 'easeOut' };

// Grapheme/word aware split into plain segments. Whitespace stays its own
// segment so word spacing survives the per-segment inline-block spans.
function splitSegments(text: string, per: TextEffectPer): string[] {
  const AnyIntl = Intl as unknown as { Segmenter?: new (locale?: string, options?: { granularity?: string }) => { segment: (input: string) => Iterable<{ segment: string }> } };
  if (typeof AnyIntl.Segmenter === 'function') {
    try {
      const segmenter = new AnyIntl.Segmenter(undefined, { granularity: per === 'char' ? 'grapheme' : 'word' });
      return Array.from(segmenter.segment(text), (s) => s.segment);
    } catch {
      // fall through to the plain split below
    }
  }
  return per === 'char' ? Array.from(text) : text.split(/(\s+)/).filter(Boolean);
}

interface AnimSegment {
  key: string;
  text: string;
  delay: number;
}

// Consecutive non-space segments (letters, marks, punctuation) are grouped
// into one 'word' that never breaks across lines; only 'gap' (whitespace)
// segments are line-break candidates. Every segment keeps a running index so
// the stagger stays global across the whole string.
function buildGroups(text: string, per: TextEffectPer, delay: number, startOffset: number) {
  const raw = splitSegments(text, per);
  const groups: ({ type: 'gap'; seg: AnimSegment } | { type: 'word'; segs: AnimSegment[] })[] = [];
  let index = 0;
  raw.forEach((seg, segNo) => {
    const anim: AnimSegment = { key: `${segNo}`, text: seg, delay: startOffset + index * delay };
    index += 1;
    if (/^\s+$/.test(seg)) {
      groups.push({ type: 'gap', seg: anim });
    } else {
      const last = groups[groups.length - 1];
      if (last && last.type === 'word') last.segs.push(anim);
      else groups.push({ type: 'word', segs: [anim] });
    }
  });
  return groups;
}

export function TextEffect({
  children,
  as,
  className,
  delay,
  startOffset = 0,
  speedReveal,
  speedSegment,
  per = 'word',
  preset = 'fade',
  segmentClassName,
  segmentWrapperClassName,
  variants,
  transition = defaultTransition,
  style,
  trigger,
  onAnimationComplete,
}: TextEffectProps) {
  const reduceMotion = useReducedMotion();

  // Accept either flat hidden/visible variants (applied to every segment) or
  // motion-primitives style { container, item } pairs.
  const { containerVariants, itemVariants } = useMemo(() => {
    if (!variants) return { containerVariants: undefined, itemVariants: presetVariants[preset] ?? presetVariants.fade };
    const pair = variants as { container?: Variants; item?: Variants };
    if ('container' in pair || 'item' in pair) {
      return {
        containerVariants: pair.container,
        itemVariants: pair.item ?? presetVariants[preset] ?? presetVariants.fade,
      };
    }
    return { containerVariants: undefined, itemVariants: variants as Variants };
  }, [variants, preset]);

  // Stagger/offset come from the explicit props, falling back to the container
  // variant's staggerChildren/delayChildren (the motion-primitives convention).
  const containerVisible = containerVariants?.visible as { transition?: { staggerChildren?: number; delayChildren?: number } } | undefined;
  const effectiveStagger = delay ?? containerVisible?.transition?.staggerChildren ?? 0.03;
  const effectiveOffset = startOffset || containerVisible?.transition?.delayChildren || 0;

  const groups = useMemo(() => {
    if (!children) return [];
    const splitPer = per === 'line' ? 'word' : per;
    if (speedReveal && speedReveal > 0) {
      // Spread the segments so the whole reveal fits speedReveal seconds.
      const count = buildGroups(children, splitPer, 0, 0).length;
      return buildGroups(children, splitPer, speedReveal / Math.max(count, 1), effectiveOffset);
    }
    return buildGroups(children, splitPer, effectiveStagger, effectiveOffset);
  }, [children, per, effectiveStagger, effectiveOffset, speedReveal]);

  // --- Line mode: measure which word spans share the same rendered top ------
  const words = useMemo(() => (children && per === 'line' ? splitSegments(children, 'word') : []), [children, per]);
  const containerRef = useRef<HTMLElement | null>(null);
  const wordRefs = useRef<Record<string, HTMLElement | null>>({});
  const [lineGroups, setLineGroups] = useState<number[][] | null>(null);
  const [linesSettled, setLinesSettled] = useState(false);

  const measureLines = useCallback(() => {
    const detected: number[][] = [];
    let current: number[] = [];
    let lineTop: number | null = null;
    words.forEach((word, index) => {
      if (/^\s+$/.test(word)) {
        current.push(index);
        return;
      }
      const el = wordRefs.current[`${index}`];
      if (!el) {
        current.push(index);
        return;
      }
      const top = el.offsetTop;
      if (lineTop !== null && Math.abs(top - lineTop) > 4) {
        if (current.length) detected.push(current);
        current = [];
        lineTop = top;
      } else if (lineTop === null) {
        lineTop = top;
      }
      current.push(index);
    });
    if (current.length) detected.push(current);
    setLineGroups((previous) => {
      const same =
        !!previous &&
        previous.length === detected.length &&
        previous.every((line, i) => line.length === detected[i].length && line.every((value, j) => value === detected[i][j]));
      return same ? previous : detected;
    });
  }, [words]);

  useLayoutEffect(() => {
    if (per !== 'line') return;
    setLinesSettled(false);
    measureLines();
  }, [per, measureLines]);

  useEffect(() => {
    if (per !== 'line') return;
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => measureLines());
    observer.observe(el);
    return () => observer.disconnect();
  }, [per, measureLines]);

  if (!children) return null;

  const MotionTag = (as
    ? (motion as unknown as Record<string, React.ElementType>)[as as string]
    : motion.div) as React.ElementType;

  // rotateX-style flips need perspective on the element hosting the segments.
  const containerStyle: React.CSSProperties | undefined =
    style || preset === 'flip'
      ? { ...(style ?? {}), ...(preset === 'flip' ? { perspective: '1000px' } : {}) }
      : undefined;

  // With reduced motion (or before any text exists) render the plain string.
  if (reduceMotion) {
    return <MotionTag className={className} style={containerStyle}>{children}</MotionTag>;
  }

  const segmentTransition = (secondsDelay: number): Transition =>
    speedSegment && speedSegment > 0
      ? { ...transition, duration: speedSegment, delay: secondsDelay }
      : { ...transition, delay: secondsDelay };

  // Trigger mode: an external boolean drives visible/exit instead of scroll.
  const revealProps =
    trigger === undefined
      ? { whileInView: 'visible' as const, viewport: { once: true, amount: 0.4 } }
      : { animate: trigger ? ('visible' as const) : ('exit' as const) };

  // Line mode: each measured line slides up from behind an overflow mask.
  if (per === 'line') {
    const measured = lineGroups && lineGroups.flat().length === words.length ? lineGroups : null;
    const lineIndexes = measured ?? [words.map((_, index) => index)];
    const lastLine = lineIndexes.length - 1;
    return (
      <MotionTag
        ref={containerRef}
        className={className}
        style={containerStyle}
        variants={containerVariants}
        initial="hidden"
        {...revealProps}
        onAnimationComplete={onAnimationComplete}
      >
        {lineIndexes.map((line, lineIndex) => (
          <span
            key={`line-${lineIndex}`}
            className={cn('block', linesSettled ? 'overflow-visible' : 'overflow-hidden', segmentWrapperClassName)}
          >
            <motion.span
              className="block"
              variants={itemVariants}
              transition={segmentTransition(effectiveOffset + lineIndex * effectiveStagger)}
              onAnimationComplete={lineIndex === lastLine ? () => setLinesSettled(true) : undefined}
            >
              {line.map((wordIndex) => {
                const word = words[wordIndex];
                const isSpace = /^\s+$/.test(word);
                return (
                  <span
                    key={wordIndex}
                    ref={isSpace ? undefined : (el) => { wordRefs.current[`${wordIndex}`] = el; }}
                    className={cn('inline-block', isSpace ? 'whitespace-pre' : 'whitespace-nowrap', segmentClassName)}
                  >
                    {word}
                  </span>
                );
              })}
            </motion.span>
          </span>
        ))}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      className={className}
      style={containerStyle}
      variants={containerVariants}
      initial="hidden"
      {...revealProps}
      onAnimationComplete={onAnimationComplete}
    >
      {groups.map((group, groupIndex) =>
        group.type === 'gap' ? (
          <motion.span
            key={`gap-${group.seg.key}`}
            variants={itemVariants}
            transition={segmentTransition(group.seg.delay)}
            className={cn('inline-block whitespace-pre', segmentClassName)}
          >
            {group.seg.text}
          </motion.span>
        ) : (
          <span key={`word-${groupIndex}`} className="inline-block whitespace-nowrap">
            {group.segs.map((seg) => (
              <motion.span
                key={seg.key}
                variants={itemVariants}
                transition={segmentTransition(seg.delay)}
                className={cn('inline-block', segmentClassName)}
              >
                {seg.text}
              </motion.span>
            ))}
          </span>
        ),
      )}
    </MotionTag>
  );
}