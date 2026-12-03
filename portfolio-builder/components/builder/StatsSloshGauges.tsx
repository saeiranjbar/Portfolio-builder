'use client';

import React, { useEffect, useRef, useState } from 'react';
import SloshGauge from '@/components/core/SloshGauge';
import { AnimatedCounter } from './AnimatedSection';
import type { Stat } from '@/lib/types';

// Sloshing stats gauges (optional Interactive Effect). Each stat of a Stats section is drawn
// as a small glass tank that sloshes its liquid up to the stat's fill when the row scrolls
// into view. Stats that fit inside 0-100 (e.g. "98%") fill to their own number; as soon as
// one stat is larger, every tank fills relative to the biggest stat so the mix stays
// comparable. The exact number (with its animated counter and suffix) and the label always
// stay under the tank, so the fill only ever shows proportions, never a lie about the value.

const statFill = (value: number, max: number) => {
  const v = Number.isFinite(value) ? value : 0;
  if (max > 100) return Math.min(100, Math.max(0, (v / max) * 100));
  return Math.min(100, Math.max(0, v));
};

export function StatsSloshGauges({ stats }: { stats: Stat[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  // The liquid only sloshes when the level changes, so start every tank empty and raise the
  // levels once the row actually scrolls into view.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || seen) return undefined;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setSeen(true);
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [seen]);

  const max = stats.reduce((acc, stat) => Math.max(acc, Number.isFinite(stat.value) ? stat.value : 0), 0);

  return (
    <div ref={rootRef} className="stats-slosh-gauges grid grid-cols-2 @min-[768px]:grid-cols-4 gap-8 text-white">
      {stats.map((stat) => (
        <div key={stat.id} className="flex flex-col items-center gap-3 text-center">
          <SloshGauge
            value={seen ? statFill(stat.value, max) : 0}
            showValue={false}
            liquidColor="#f5f5f5"
            glassColor="rgba(0, 0, 0, 0.22)"
            width={72}
            height={150}
            radius={18}
            ticks={4}
            viscosity={0.3}
            tilt={0.5}
            splash={0.5}
            ariaLabel={`${stat.label}: ${stat.value}${stat.suffix}`}
          />
          <div className="text-xl @min-[768px]:text-2xl font-bold text-white">
            <AnimatedCounter value={stat.value} suffix={stat.suffix} />
          </div>
          <p className="text-sm text-white/80">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}