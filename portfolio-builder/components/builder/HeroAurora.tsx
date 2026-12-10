'use client';

import React, { useMemo } from 'react';
import Aurora from '@/components/core/Aurora';
import { useWebgl2 } from './useWebgl2';

// Aurora hero background (optional Interactive Effect). Curtains of northern-light glow in
// the site palette drift along the top edge of the hero, their noise-driven edge rippling
// and spilling soft light past itself. The glow gently reaches toward the cursor, a second
// curtain shimmers fainter behind for depth, and on mount the aurora unfurls downward into
// place. Painted inside the same negative-z slot the other hero backgrounds use, so it sits
// above the hero background but below every section.
// Needs WebGL2; browsers without it simply keep their plain hero background.

export function HeroAurora({ theme, light }: { theme: { colors?: { accent?: string; primary?: string; secondary?: string } }; light: boolean }) {
  const hasWebgl2 = useWebgl2();

  // The ribbon blends across the site theme's colors; the string signature keeps the memo
  // stable against the parent's per-render rebuilds (Aurora re-parses its color stops on
  // every frame it is handed a new array reference).
  const paletteKey = [theme?.colors?.primary, theme?.colors?.accent, theme?.colors?.secondary].join('|');
  const colorStops = useMemo(
    () => [
      String(theme?.colors?.primary || '#896ABD'),
      String(theme?.colors?.accent || '#A855F7'),
      String(theme?.colors?.secondary || '#CBB4F5'),
      String(theme?.colors?.primary || '#896ABD')
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [paletteKey]
  );

  if (!hasWebgl2) return null;

  return (
    <Aurora
      colorStops={colorStops}
      amplitude={1}
      blend={0.5}
      height={0.45}
      speed={1}
      glow={0.6}
      layers={2}
      direction="top"
      mouseInteraction
      intro
      lightMode={light}
      className="h-full w-full"
    />
  );
}