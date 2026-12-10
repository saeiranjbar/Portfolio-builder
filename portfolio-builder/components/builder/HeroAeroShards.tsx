'use client';

import React, { useMemo } from 'react';
import AeroShards from '@/components/core/AeroShards';
import { useWebgpu } from './useWebgpu';

// Aero Shards hero background (optional Interactive Effect). A WebGPU field of glassy shard
// ribbons that flow across the hero like silk ribbons in a wind, catching light along their
// edges and drifting past survey markers at five depths. The cursor parts the shards it passes
// through and leans the camera toward it, a click sends a ring of light outward that flips the
// shards it crosses, and pressing and holding gathers nearby shards into a swirl that scatters
// back on release. Painted inside the same negative-z slot the background reel and the ripple
// canvas use, so it sits above the hero background but below every section.
// Needs WebGPU; browsers without it simply keep their plain hero background.

export function HeroAeroShards({ theme, light }: { theme: { colors?: { accent?: string; primary?: string; secondary?: string } }; light: boolean }) {
  const hasWebgpu = useWebgpu();

  // The palette follows the site theme; the string signature keeps the memo stable against
  // the parent's per-render rebuilds (AeroShards reads its settings object every prop pass,
  // and freshly parsed colors would re-parse on every parent render).
  const paletteKey = [theme?.colors?.accent, theme?.colors?.primary].join('|');
  const colors = useMemo(
    () => ({
      shard: String(theme?.colors?.primary || '#896ABD'),
      accent: String(theme?.colors?.accent || '#A855F7')
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [paletteKey]
  );

  if (!hasWebgpu) return null;

  return (
    <AeroShards
      shardColor={colors.shard}
      accentColor={colors.accent}
      lightMode={light}
      placement="full"
      material="glass"
      markers="plus"
      count={1300}
      depthOfField={0.75}
      vignette={0.3}
      mouseInteraction
      pulseOnClick
      holdToGather
      className="h-full w-full"
    />
  );
}