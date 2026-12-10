'use client';

import React, { useMemo } from 'react';
import GradientASCII from '@/components/core/GradientASCII';
import { useWebgl2 } from './useWebgl2';

// Gradient ASCII hero background (optional Interactive Effect). A field of ASCII characters
// samples a drifting gradient of colored light rising over the horizon; brighter areas fill
// with denser characters, they flicker and decode on mount, the cursor scrambles them and a
// click sends rings of scramble outward. The color ramp follows the site theme. Painted inside
// the same negative-z slot the background reel, the ripple canvas, the Line Spiral, the Neon
// Glyphs and the Holo Mosaic use - above the hero background, below every section.
// Needs WebGL2; browsers without it keep their plain background.

export function HeroGradientAscii({ theme, light }: { theme: { colors?: { accent?: string; primary?: string; secondary?: string; background?: string } }; light: boolean }) {
  const hasWebgl2 = useWebgl2();

  // The light ramps from a deep shadow tint through the accent to a bright highlight; the
  // string signature keeps the memo stable against the parent's per-render rebuilds (the
  // effect re-reads props every frame and a new array each render would re-parse colors).
  const paletteKey = [theme?.colors?.accent, theme?.colors?.primary, theme?.colors?.secondary].join('|');
  const colors = useMemo(
    () => [
      String(theme?.colors?.primary || '#1e3fd8'),
      String(theme?.colors?.accent || '#38bdf8'),
      String(theme?.colors?.secondary || '#a5d8ff'),
      '#f6f8ff'
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [paletteKey]
  );

  if (!hasWebgl2) return null;

  return (
    <GradientASCII
      colors={colors}
      shape="horizon"
      characters=" .:-=+xX0S8#@"
      cellSize={16}
      density={0.7}
      glyphOpacity={0.6}
      gradientOpacity={0.45}
      glow={0.25}
      depthOfField={0.18}
      flicker={0.25}
      softness={0.55}
      scale={1}
      flow={0.5}
      speed={0.7}
      grain={0.05}
      mouseInteraction
      clickEffect="wave"
      lightMode={light}
      className="h-full w-full"
    />
  );
}