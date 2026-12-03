'use client';

import React, { useMemo } from 'react';
import LineSpiral from '@/components/core/LineSpiral';
import { useWebgl2 } from './useWebgl2';

// Line Spiral hero background (optional Interactive Effect). A WebGL2 tunnel of winding,
// glowing lines rushes toward the viewer behind the hero, streaking with light. The lines
// brighten and bend in the cursor's wake, and a click anywhere on the hero sends a wave of
// light out of the tunnel. Painted inside the same negative-z slot the background reel and
// the ripple canvas use, so it sits above the hero background but below every section.
// Needs WebGL2; browsers without it simply keep their plain hero background.

export function HeroLineSpiral({ theme, light }: { theme: { colors?: { accent?: string; primary?: string; secondary?: string } }; light: boolean }) {
  const hasWebgl2 = useWebgl2();

  // The palette follows the site theme; the string signature keeps the array identity stable
  // against the parent's per-render rebuilds (the spiral re-reads props every frame, and a
  // new array each render would re-parse the colors continuously).
  const paletteKey = [theme?.colors?.accent, theme?.colors?.primary, theme?.colors?.secondary].join('|');
  const colors = useMemo(
    () => [
      String(theme?.colors?.accent || '#7fb2ff'),
      String(theme?.colors?.primary || '#2f6bff'),
      String(theme?.colors?.secondary || '#f2f5ff')
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [paletteKey]
  );

  if (!hasWebgl2) return null;

  return (
    <LineSpiral
      colors={colors}
      lines={6}
      layers={3}
      twist={1.1}
      speed={0.8}
      spin={0.15}
      warp={0.55}
      streaks={0.55}
      blur={0.4}
      glow={0.65}
      grain={0.05}
      fade={0.45}
      lightMode={light}
      mouseInteraction
      clickBurst
      className="h-full w-full"
    />
  );
}