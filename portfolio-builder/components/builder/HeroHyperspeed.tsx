'use client';
import React from 'react';
import Hyperspeed from '@/components/core/Hyperspeed';
import { useWebgl2 } from './useWebgl2';
import { useReducedMotion } from 'motion/react';
export function HeroHyperspeed({ containerRef, color, light }: { containerRef: React.RefObject<HTMLElement | null>; color: string; light: boolean }) {
  const [height, setHeight] = React.useState(0);
  const colors = React.useMemo(() => [color], [color]);
  const supported = useWebgl2();
  const reducedMotion = useReducedMotion();
  React.useLayoutEffect(() => { const container = containerRef.current; if (!container) return; const measure = () => setHeight(container.clientHeight); measure(); const observer = new ResizeObserver(measure); observer.observe(container); return () => observer.disconnect(); }, [containerRef]);
  if (!supported || reducedMotion) return null;
  return <div aria-hidden className="pointer-events-none" style={{ position: 'sticky', top: 0, width: '100%', height: 0, zIndex: -1 }}>{height > 0 && <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height, overflow: 'hidden' }}><Hyperspeed tailColors={colors} theme={light ? 'light' : 'dark'} interactive={false} /></div>}</div>;
}
