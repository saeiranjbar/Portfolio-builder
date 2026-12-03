'use client';

import React, { useMemo } from 'react';
import NeonGlyphs from '@/components/core/NeonGlyphs';
import { useWebgl2 } from './useWebgl2';

// Neon Glyphs hero background (optional Interactive Effect). Tilted planes of glowing glyphs
// sway in perspective behind the hero, drifting, flickering and scrambling their characters.
// The cursor wakes the glyphs around it and clicks send rings of bright scrambling glyphs
// outward. Painted inside the same negative-z slot the background reel, the ripple canvas and
// the Line Spiral use, so it sits above the hero background but below every section.
// Needs WebGL2; browsers without it simply keep their plain hero background.

export function HeroNeonGlyphs({ theme, light }: { theme: { colors?: { accent?: string; primary?: string; secondary?: string; text?: string } }; light: boolean }) {
  const hasWebgl2 = useWebgl2();

  // The palette follows the site theme; the string signature keeps the array identity stable
  // against the parent's per-render rebuilds (the effect re-reads props every frame, and a
  // new array each render would re-parse the colors continuously).
  const paletteKey = [theme?.colors?.accent, theme?.colors?.primary, theme?.colors?.secondary].join('|');
  const colors = useMemo(
    () => [
      String(theme?.colors?.accent || '#a6f3fa'),
      String(theme?.colors?.primary || '#6fd6f7'),
      String(theme?.colors?.secondary || '#ea6fe0')
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [paletteKey]
  );

  if (!hasWebgl2) return null;

  return (
    <NeonGlyphs
      colors={colors}
      cellSize={18}
      depth={10}
      tilt={28}
      sway={0.45}
      speed={0.18}
      density={0.08}
      trails={0.3}
      glow={0.7}
      flicker={0.4}
      scramble={0.5}
      fade={0.8}
      aberration={0.5}
      lightMode={light}
      mouseInteraction
      burstOnClick
      className="h-full w-full"
    />
  );
}