'use client';
import React from 'react';
import LightRays, { type RaysOrigin } from '@/components/core/LightRays';
export function HeroLightRays({ containerRef, color, origin, light }: { containerRef: React.RefObject<HTMLElement | null>; color: string; origin: RaysOrigin; light: boolean }) {
  const [height, setHeight] = React.useState(0);
  React.useLayoutEffect(() => { const container = containerRef.current; if (!container) return; const measure = () => setHeight(container.clientHeight); measure(); const observer = new ResizeObserver(measure); observer.observe(container); return () => observer.disconnect(); }, [containerRef]);
  return <div aria-hidden className="pointer-events-none" style={{ position: 'sticky', top: 0, width: '100%', height: 0, zIndex: -1 }}>{height > 0 && <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height, overflow: 'hidden' }}><LightRays raysColor={color} raysOrigin={origin} lightMode={light} /></div>}</div>;
}
