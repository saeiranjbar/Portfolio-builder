'use client';

import React from 'react';
import Lightning from '@/components/core/Lightning';
import { useWebgl2 } from './useWebgl2';

// Lightning hero background (optional Interactive Effect). Two jagged bolts in the site
// accent color crawl and flicker down behind the hero, shedding side branches that flash
// in and out. The bolts bend toward the cursor, crackle and grow extra branches near it,
// clicking calls a fresh bolt down onto the spot and briefly flashes the others, and on
// mount the bolts descend from the top. Painted inside the same negative-z slot the other
// hero backgrounds use, so it sits above the hero background but below every section.
// Needs WebGL2; browsers without it simply keep their plain hero background.

export function HeroLightning({ theme, light }: { theme: { colors?: { accent?: string; primary?: string } }; light: boolean }) {
  const hasWebgl2 = useWebgl2();

  if (!hasWebgl2) return null;

  return (
    <Lightning
      color={String(theme?.colors?.accent || '#A855F7')}
      bolts={2}
      spread={0.5}
      branches={0.5}
      size={1}
      thickness={1}
      glow={1}
      intensity={1}
      speed={1}
      flicker={0.6}
      mouseInteraction
      mouseStrength={1}
      clickStrike
      intro
      fade={0.2}
      opacity={1}
      lightMode={light}
      className="h-full w-full"
    />
  );
}