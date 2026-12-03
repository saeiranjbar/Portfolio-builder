'use client';

import React, { useEffect, useRef, useState } from 'react';
import CometDial from '@/components/core/CometDial';
import type { Stat } from '@/lib/types';

// Comet dial stats (optional Interactive Effect). Each stat of a Stats section is drawn as a
// circular dial whose lit arc races to the stat's share of the row when it scrolls into view,
// trailing a comet that grows with speed. The dials stay playable in the preview - flick one
// and the bead carries with momentum - but the underlying stat values never change: editing
// the stats in the settings panel snaps every dial back to the real numbers.
//
// Fill scale: the arc always spans 0 to at least 100, so stats that fit inside 0-100 (e.g.
// "98%") fill their own share of the ring; a larger stat stretches the scale to itself and
// every dial fills relative to it. The exact number and suffix sit in the dial's own readout.

export function StatsCometDials({ stats }: { stats: Stat[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  // The dials read 0 until the row actually scrolls into view, then the values are pushed in
  // from outside and the springs launch - the comet only shows on a fast arrival.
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

  // Playing with a dial overrides its shown value locally; any real edit to the stats
  // (value, suffix, added, removed) resets every override so the dials snap back.
  const sig = stats.map(stat => `${stat.id}:${stat.value}:${stat.suffix}`).join('|');
  const [overrides, setOverrides] = useState<Record<string, number>>({});
  const [lastSig, setLastSig] = useState(sig);
  if (sig !== lastSig) {
    setLastSig(sig);
    setOverrides({});
  }

  const statValue = (stat: Stat) => (Number.isFinite(stat.value) ? stat.value : 0);
  const maxStat = stats.reduce((acc, stat) => Math.max(acc, statValue(stat)), 0);
  const dialMax = Math.max(100, maxStat);

  return (
    <div ref={rootRef} className="stats-comet-dials grid grid-cols-2 @min-[768px]:grid-cols-4 gap-8 text-white">
      {stats.map(stat => (
        <div key={stat.id} className="flex flex-col items-center gap-2">
          <CometDial
            value={overrides[stat.id] ?? (seen ? statValue(stat) : 0)}
            min={0}
            max={dialMax}
            step={1}
            unit={stat.suffix || ''}
            label={stat.label}
            accent="#f5f5f5"
            ink="#fdfdfd"
            size={150}
            sweep={300}
            thickness={6}
            speed={35}
            onChange={next => setOverrides(prev => ({ ...prev, [stat.id]: next }))}
          />
          <p className="text-sm text-white/80">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}