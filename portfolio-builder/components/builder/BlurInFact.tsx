'use client';

import React from 'react';
import { animate, motionValue, styleEffect, transformValue } from 'motion';
import { usePortfolioStore } from '@/lib/store';

// Wraps one quick fact so it comes into focus (blur 12px to 0) each time it scrolls into view,
// and blurs again when it leaves, so the effect replays on every scroll.
export function BlurInFact({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const motionOn = usePortfolioStore((s) => s.portfolio.motion)?.enabled !== false;

  React.useEffect(() => {
    const el = ref.current;
    if (!el || !motionOn || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const blur = motionValue(12);
    const filter = transformValue(() => `blur(${blur.get()}px)`);
    const stopStyle = styleEffect(el, { filter });

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) animate(blur, 0, { duration: 0.6, ease: [0.22, 1, 0.36, 1] });
      else animate(blur, 12, { duration: 0 });
    }, { threshold: 0.3 });
    observer.observe(el);

    return () => {
      observer.disconnect();
      stopStyle();
    };
  }, [motionOn]);

  return <div ref={ref}>{children}</div>;
}
