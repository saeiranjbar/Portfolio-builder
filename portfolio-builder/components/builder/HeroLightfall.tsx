'use client';

import React, { useMemo } from 'react';
import Lightfall from '@/components/core/Lightfall';
import { useWebgl2 } from './useWebgl2';

// Lightfall hero background (optional Interactive Effect). Streaks of light plunge from a
// glowing sky deep into the screen, falling down a slow-burning tunnel of their own glow. The
// streak colors follow the site palette and the sky burns in the accent color. The cursor acts
// as a lens that bends the falling light and brightens the streaks near it, pressing and
// holding speeds the streaks into warp trails, and on mount the light arrives at warp speed
// before settling to a steady fall. Painted inside the same negative-z slot the other hero
// backgrounds use, so it sits above the hero background but below every section.
// Needs WebGL2; browsers without it simply keep their plain hero background.

export function HeroLightfall({ theme, light }: { theme: { colors?: { accent?: string; primary?: string; secondary?: string } }; light: boolean }) {
  const hasWebgl2 = useWebgl2();

  // The palette follows the site theme; the string signature keeps the memo stable against
  // the parent's per-render rebuilds (Lightfall re-parses its colors through a 2d canvas
  // probe on every prop pass, and freshly built arrays would re-probe on every render).
  const paletteKey = [theme?.colors?.primary, theme?.colors?.secondary, theme?.colors?.accent].join('|');
  const palette = useMemo(
    () => ({
      streaks: [String(theme?.colors?.primary || '#896ABD'), String(theme?.colors?.secondary || '#A855F7')],
      sky: String(theme?.colors?.accent || '#A855F7')
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [paletteKey]
  );

  if (!hasWebgl2) return null;

  return (
    <Lightfall
      colors={palette.streaks}
      backgroundColor={palette.sky}
      speed={0.3}
      streakCount={2}
      streakWidth={0.8}
      twinkle={0.3}
      backgroundGlow={0.1}
      headGlow={0.6}
      bloom={0.35}
      fade={0.35}
      lightMode={light}
      mouseInteraction
      holdToWarp
      intro
      className="h-full w-full"
    />
  );
}