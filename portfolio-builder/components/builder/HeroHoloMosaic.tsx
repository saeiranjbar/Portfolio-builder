'use client';

import React, { useMemo } from 'react';
import HoloMosaic from '@/components/core/HoloMosaic';
import { useWebgl2 } from './useWebgl2';

// Holo Mosaic hero background (optional Interactive Effect). A wall of holographic tiles
// diffracts a drifting light into spectral color bands behind the hero; each tile is etched
// differently, glitters, tilts toward the cursor, and a click sends a wave of flipping tiles
// outward. The tile base color follows the page background so the seams between tiles show
// the page through seamlessly. Painted inside the same negative-z slot the background reel,
// the ripple canvas, the Line Spiral and the Neon Glyphs use - above the hero background,
// below every section. Needs WebGL2; browsers without it keep their plain background.

export function HeroHoloMosaic({ theme, light }: { theme: { colors?: { background?: string } }; light: boolean }) {
  const hasWebgl2 = useWebgl2();

  // The tile base is the page background itself; the string signature keeps the memo stable
  // against the parent's per-render rebuilds (the effect re-reads props every frame).
  const baseKey = String(theme?.colors?.background || '#120f17');
  const palette = useMemo(
    () => ({
      color: baseKey,
      // Pale metal for dark pages; darker brushed metal so glints still read on light pages.
      metalColor: light ? '#3c414c' : '#e8ebf1'
    }),
    [baseKey, light]
  );

  if (!hasWebgl2) return null;

  return (
    <HoloMosaic
      color={palette.color}
      metalColor={palette.metalColor}
      spectrum="full"
      tileSize={1}
      gap={0.08}
      scatter={0.3}
      tilt={0.35}
      saturation={0.35}
      intensity={1.1}
      ripple={0.6}
      glitter={0.7}
      sheen={0.75}
      grain={0.06}
      speed={0.45}
      fade={0.45}
      lightMode={light}
      mouseInteraction
      flipOnClick
      className="h-full w-full"
    />
  );
}