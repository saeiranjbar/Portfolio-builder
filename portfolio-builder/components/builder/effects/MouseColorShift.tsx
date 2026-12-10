'use client';

import { useEffect, useRef, useState } from 'react';

interface MouseColorShiftProps {
  startColor: string;
  endColor: string;
  intensity: number;
  containerRef: React.RefObject<HTMLElement | null>;
}

function hexToRgb(value: string) {
  const match = /^#?([0-9a-f]{6})$/i.exec(value.trim());
  const n = match ? parseInt(match[1], 16) : 0;
  return [n >> 16, (n >> 8) & 255, n & 255];
}

export function MouseColorShift({ startColor, endColor, intensity, containerRef }: MouseColorShiftProps) {
  const layerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const measure = () => setHeight(container.clientHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, [containerRef]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const start = hexToRgb(startColor);
    const end = hexToRgb(endColor);
    const opacity = Math.max(0, Math.min(100, intensity)) / 100;
    let target = 0.5;
    let current = 0.5;
    let frame = 0;
    const paint = () => {
      current += (target - current) * 0.08;
      const color = start.map((value, i) => Math.round(value + (end[i] - value) * current));
      if (layerRef.current) layerRef.current.style.backgroundColor = `rgba(${color.join(',')},${opacity})`;
      if (Math.abs(target - current) > 0.001) frame = requestAnimationFrame(paint);
      else frame = 0;
    };
    const move = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      target = Math.max(0, Math.min(1, (event.clientX - rect.left) / (rect.width || 1)));
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    container.addEventListener('pointermove', move, { passive: true });
    return () => { container.removeEventListener('pointermove', move); cancelAnimationFrame(frame); };
  }, [startColor, endColor, intensity, containerRef]);

  return <div aria-hidden className="pointer-events-none" style={{ position: 'sticky', top: 0, height: 0, zIndex: -1 }}>
    <div ref={layerRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height }} />
  </div>;
}
