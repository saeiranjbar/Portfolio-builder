'use client';

import React, { useMemo } from 'react';
import FluxLines from '@/components/core/FluxLines';
import { useWebgl2 } from './useWebgl2';

// Flux Lines hero background (optional Interactive Effect). A fluid field of glowing lines
// churned by layered noise drifts behind the hero; the strokes blend the site palette along
// their length, break up into shimmering strands, and the cursor acts as a magnet that peels
// them back and curls them around itself while a click stirs the fluid into a swirl. Drawn
// additively over a transparent canvas, so it floats over whatever the hero background is.
// Painted inside the same negative-z slot the background reel, the ripple canvas, the Line
// Spiral, the Neon Glyphs, the Holo Mosaic and the Gradient ASCII use - above the hero
// background, below every section. Needs WebGL2; browsers without it keep their plain background.

export function HeroFluxLines({ theme, light }: { theme: { colors?: { accent?: string; primary?: string; secondary?: string } }; light: boolean }) {
  const hasWebgl2 = useWebgl2();

  // The strokes blend the site palette along their length; the string signature keeps the memo
  // stable against the parent's per-render rebuilds (the effect re-reads props every frame and
  // a new array each render would re-parse the colors continuously).
  const paletteKey = [theme?.colors?.accent, theme?.colors?.primary, theme?.colors?.secondary].join('|');
  const colors = useMemo(
    () => [
      String(theme?.colors?.primary || '#38bdf8'),
      String(theme?.colors?.accent || '#a5d8ff'),
      String(theme?.colors?.secondary || '#7c6cf7')
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [paletteKey]
  );

  if (!hasWebgl2) return null;

  return (
    <FluxLines
      colors={colors}
      speed={0.35}
      scale={1.6}
      turbulence={0.9}
      fluidity={0.12}
      rimWidth={0.22}
      sharpness={2.4}
      shimmer={1.1}
      glow={light ? 1.1 : 1.5}
      lineWidth={1}
      flowDirection="down"
      opacity={0.9}
      mouseInteraction
      mouseStrength={1}
      mouseRadius={0.32}
      clickSwirl
      lightMode={light}
      transparent
      className="h-full w-full"
    />
  );
}