'use client';

import React from 'react';
import Silk from '@/components/core/Silk';

// A zero-height sticky anchor keeps the backdrop within the scrolling preview frame.
export function HeroSilk({ containerRef, color, light }: {
  containerRef: React.RefObject<HTMLElement | null>;
  color: string;
  light: boolean;
}) {
  const [height, setHeight] = React.useState(0);

  React.useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const measure = () => setHeight(container.clientHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, [containerRef]);

  return (
    <div aria-hidden className="pointer-events-none" style={{ position: 'sticky', top: 0, width: '100%', height: 0, zIndex: -1 }}>
      {height > 0 && (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height, overflow: 'hidden' }}>
          <Silk color={color} lightMode={light} />
        </div>
      )}
    </div>
  );
}
