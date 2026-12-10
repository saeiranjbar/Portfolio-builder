'use client';

import React from 'react';
import { useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

/** Morph between phrases while inheriting the surrounding text styles. */
export function MorphingText({ texts, className }: { texts: string[]; className?: string }) {
  const phrases = texts.filter(Boolean);
  const signature = JSON.stringify(phrases);
  const first = React.useRef<HTMLSpanElement>(null);
  const second = React.useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const filterId = 'morph-threshold-' + React.useId().replace(/:/g, '');
  const longest = phrases.reduce((a, b) => b.length > a.length ? b : a, '');

  React.useEffect(() => {
    const words: string[] = JSON.parse(signature);
    const a = first.current, b = second.current;
    if (!a || !b || words.length < 2 || reduced) return;
    let frame = 0;
    let start: number | null = null;
    const tick = (now: number) => {
      if (start === null) start = now;
      const elapsed = (now - start) / 1000;
      const cycle = 2;
      const index = Math.floor(elapsed / cycle) % words.length;
      const fraction = Math.min(1, Math.max(0, (elapsed % cycle - 0.5) / 1.5));
      const inverse = 1 - fraction;
      a.textContent = words[index]; b.textContent = words[(index + 1) % words.length];
      a.style.opacity = String(Math.pow(inverse, 0.4)); b.style.opacity = String(Math.pow(fraction, 0.4));
      a.style.filter = 'blur(' + Math.min(100, 8 / Math.max(inverse, 0.001) - 8) + 'px)';
      b.style.filter = 'blur(' + Math.min(100, 8 / Math.max(fraction, 0.001) - 8) + 'px)';
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [signature, reduced]);

  if (!phrases.length) return null;
  if (phrases.length === 1 || reduced) return <span className={className}>{phrases[0]}</span>;
  return <span className={cn('relative inline-grid max-w-full align-baseline', className)} aria-label={phrases.join(', ')}>
    <span aria-hidden="true" style={{ visibility: 'hidden', whiteSpace: 'pre-wrap', gridArea: '1 / 1' }}>{longest}</span>
    <span aria-hidden="true" style={{ gridArea: '1 / 1', filter: 'url(#' + filterId + ') blur(0.6px)', whiteSpace: 'pre-wrap' }}><span ref={first}>{phrases[0]}</span><span ref={second} style={{ position: 'absolute', inset: 0, opacity: 0 }}>{phrases[1]}</span></span>
    <svg aria-hidden="true" width="0" height="0" style={{ position: 'absolute' }}><defs><filter id={filterId}><feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 255 -140" /></filter></defs></svg>
  </span>;
}
