'use client';
import React from 'react';
import { Vortex } from '@/components/velora/vortex';

export function HeroVortex({ containerRef, colors, speed }: { containerRef: React.RefObject<HTMLElement | null>; colors: { primary: string; accent: string; secondary: string; text: string }; speed: number }) {
  const [height, setHeight] = React.useState(0);
  React.useLayoutEffect(() => { const container = containerRef.current; if (!container) return; const measure = () => setHeight(container.clientHeight); measure(); const observer = new ResizeObserver(measure); observer.observe(container); return () => observer.disconnect(); }, [containerRef]);
  const style = { '--brand-from': colors.primary, '--brand-via': colors.accent, '--brand-to': colors.secondary, color: colors.text } as React.CSSProperties;
  const key = [colors.primary, colors.accent, colors.secondary, colors.text].join('|');
  return <div aria-hidden className="pointer-events-none" style={{ position: 'sticky', top: 0, width: '100%', height: 0, zIndex: -1 }}>{height > 0 && <div style={{ ...style, position: 'absolute', top: 0, left: 0, width: '100%', height, overflow: 'hidden' }}><Vortex key={key} speed={speed} /></div>}</div>;
}



import { WavyBackground } from '@/components/velora/wavy-background';

export function HeroWavyBackground({ containerRef, colors, speed }: { containerRef: React.RefObject<HTMLElement | null>; colors: { primary: string; accent: string; secondary: string; text: string }; speed: 'slow' | 'fast' }) {
  const [height, setHeight] = React.useState(0);
  React.useLayoutEffect(() => { const container = containerRef.current; if (!container) return; const measure = () => setHeight(container.clientHeight); measure(); const observer = new ResizeObserver(measure); observer.observe(container); return () => observer.disconnect(); }, [containerRef]);
  const style = { '--brand-from': colors.primary, '--brand-via': colors.accent, '--brand-to': colors.secondary, color: colors.text } as React.CSSProperties;
  const key = [colors.primary, colors.accent, colors.secondary, colors.text].join('|');
  return <div aria-hidden className="pointer-events-none" style={{ position: 'sticky', top: 0, width: '100%', height: 0, zIndex: -1 }}>{height > 0 && <div style={{ ...style, position: 'absolute', top: 0, left: 0, width: '100%', height, overflow: 'hidden' }}><WavyBackground key={key} speed={speed} /></div>}</div>;
}

import { NoiseBackground } from '@/components/velora/noise-background';

export function HeroNoiseBackground({ containerRef, colors, speed, grain }: { containerRef: React.RefObject<HTMLElement | null>; colors: { primary: string; accent: string; secondary: string; text: string }; speed: number; grain: number }) {
  const [height, setHeight] = React.useState(0);
  React.useLayoutEffect(() => { const container = containerRef.current; if (!container) return; const measure = () => setHeight(container.clientHeight); measure(); const observer = new ResizeObserver(measure); observer.observe(container); return () => observer.disconnect(); }, [containerRef]);
  const style = { '--brand-from': colors.primary, '--brand-via': colors.accent, '--brand-to': colors.secondary, color: colors.text } as React.CSSProperties;
  return <div aria-hidden className="pointer-events-none" style={{ position: 'sticky', top: 0, width: '100%', height: 0, zIndex: -1 }}>{height > 0 && <NoiseBackground speed={speed} grain={grain} pauseOnHover={false} style={{ ...style, position: 'absolute', top: 0, left: 0, width: '100%', height, backgroundColor: 'transparent' }} />}</div>;
}
