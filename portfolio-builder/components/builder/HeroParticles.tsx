'use client';

import React, { useMemo } from 'react';
import Particles from '@/components/core/Particles';
import { useWebgl2 } from './useWebgl2';

// Particles hero background (optional Interactive Effect). A slowly rotating 3D cloud of
// glowing, twinkling particles in the site palette floats behind the hero, joined by thin
// constellation lines wherever two particles pass near each other. The whole field slides
// away from the cursor with a soft parallax, clicking sends rings of light rippling through
// it, and on mount the cloud flies in from the distance. Painted inside the same negative-z
// slot the other hero backgrounds use, so it sits above the hero background but below every
// section.
// Needs WebGL2; browsers without it simply keep their plain hero background.

export function HeroParticles({ theme, light }: { theme: { colors?: { accent?: string; primary?: string; secondary?: string } }; light: boolean }) {
  const hasWebgl2 = useWebgl2();

  // Particles picks a color per particle from the palette; the string signature keeps the
  // memo stable against the parent's per-render rebuilds.
  const paletteKey = [theme?.colors?.primary, theme?.colors?.accent, theme?.colors?.secondary].join('|');
  const particleColors = useMemo(
    () => [
      String(theme?.colors?.primary || '#CBB4F5'),
      String(theme?.colors?.accent || '#A855F7'),
      String(theme?.colors?.secondary || '#E9D5FF')
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [paletteKey]
  );

  if (!hasWebgl2) return null;

  return (
    <Particles
      particleColors={particleColors}
      particleCount={400}
      particleSpread={12}
      speed={0.1}
      particleBaseSize={120}
      glow={0.5}
      twinkle={0.35}
      connections
      moveParticlesOnHover
      hoverEffect="parallax"
      clickBurst
      intro
      lightMode={light}
      className="h-full w-full"
    />
  );
}