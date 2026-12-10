'use client';

import React, { useMemo } from 'react';
import Antigravity from '@/components/core/Antigravity';
import { useWebgl2 } from './useWebgl2';

// Antigravity hero background (optional Interactive Effect). A field of drifting particles
// around the hero is captured by an invisible magnet at the cursor and snapped into a rippling
// ring that spins and pulses, the palette of the site theme swirling conically around its
// center. When the cursor rests the ring wanders off on its own, pressing pulls it tight and
// spins it up, and releasing blasts the particles outward before they settle back to their
// drift. Painted inside the same negative-z slot the other hero backgrounds use, so it sits
// above the hero background but below every section.
// Needs WebGL2; browsers without it simply keep their plain hero background.

export function HeroAntigravity({ theme, light }: { theme: { colors?: { accent?: string; primary?: string; secondary?: string } }; light: boolean }) {
  const hasWebgl2 = useWebgl2();

  // The palette follows the site theme; the string signature keeps the memo stable against
  // the parent's per-render rebuilds (Antigravity rebuilds its 256-stop oklab palette
  // texture whenever the colors array it receives is not the same reference).
  const paletteKey = [theme?.colors?.primary, theme?.colors?.accent, theme?.colors?.secondary].join('|');
  const colors = useMemo(
    () => [
      String(theme?.colors?.primary || '#896ABD'),
      String(theme?.colors?.accent || '#A855F7'),
      String(theme?.colors?.secondary || '#CBB4F5')
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [paletteKey]
  );

  if (!hasWebgl2) return null;

  return (
    <Antigravity
      colors={colors}
      count={1500}
      magnetRadius={9}
      ringRadius={7}
      particleSize={0.9}
      colorMode="conic"
      autoAnimate
      clickBurst
      intro
      lightMode={light}
      className="h-full w-full"
    />
  );
}