'use client';

import React, { useMemo } from 'react';
import InfiniteSpiral from '@/components/core/InfiniteSpiral';
import { usePortfolioStore } from '@/lib/store';
import type { InfiniteSpiralEffect } from '@/lib/types';

interface SpiralPhoto {
  url: string;
  caption?: string;
}

// Infinite Spiral settings when the effect is on AND there are at least two
// photos to fill the helix, or null otherwise. Like carouselFor this reads
// the store directly so the deep preview renderers don't need prop drilling.
export const spiralFor = (photoCount: number): InfiniteSpiralEffect | null => {
  const fx = usePortfolioStore.getState().portfolio.effects?.infiniteSpiral;
  if (!fx?.enabled || photoCount < 2) return null;
  return fx;
};

interface SpiralStageProps {
  // Settings for the helix (spiralFor() already returned non-null).
  effect: InfiniteSpiralEffect;
  // Section gallery photos, in display order; the first maxImages are used.
  images: SpiralPhoto[];
  // Called with the clicked card's url/caption so the section can open its
  // own lightbox, just like a grid tile click.
  onSelect?: (url: string, caption?: string) => void;
}

// Replaces a section's photo grid with the React-Bits InfiniteSpiral: the
// gallery photos travel endlessly around a vertical 3D helix, scaling up in
// the center and blurring/fading toward the edges. Clicking a card opens the
// photo (drag gestures never count as clicks). Photo management stays in
// the side panel while the spiral is on.
export function SpiralStage({ effect, images, onSelect }: SpiralStageProps) {
  const items = useMemo(
    () =>
      (images || [])
        .filter((img) => typeof img.url === 'string' && img.url.length > 0)
        .slice(0, Math.max(2, effect.maxImages))
        .map((img) => ({
          src: img.url,
          alt: img.caption || 'Gallery photo'
        })),
    [images, effect.maxImages]
  );

  if (items.length < 2) return null;

  // The component has no item-click callback; cards carry their photo as the
  // img src, so map clicks are delegated from the wrapper instead. The
  // component's own capture handler already swallows clicks that ended a
  // drag, so only genuine taps reach this handler.
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = (e.target as HTMLElement | null)?.closest?.('.infinite-spiral__item');
    const src = card ? (card.querySelector('img')?.getAttribute('src') || '') : '';
    if (!src) return;
    const match = items.find((item) => item.src === src || src.endsWith(item.src) || item.src.endsWith(src));
    onSelect?.(match?.src || src, match?.alt !== 'Gallery photo' ? match?.alt : undefined);
  };

  return (
    <div
      onClick={handleClick}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 1136,
        marginInline: 'auto',
        height: Math.max(320, effect.height),
        cursor: 'pointer'
      }}
    >
      <InfiniteSpiral
        items={items}
        animationMode={effect.animationMode}
        direction={effect.direction}
        speed={effect.speed}
        radius={effect.radius}
        cardWidth={effect.cardWidth}
        cardHeight={effect.cardHeight}
        verticalSpacing={effect.verticalSpacing}
        perspective={effect.perspective}
        cardsPerTurn={effect.cardsPerTurn}
        rotation={effect.rotation}
        cardTilt={effect.cardTilt}
        cardRadius={effect.cardRadius}
        centerScale={effect.centerScale}
        edgeFade={effect.edgeFade}
        edgeBlur={effect.edgeBlur}
        pauseOnHover={effect.pauseOnHover}
        imageFit={effect.imageFit}
        grayscale={effect.grayscale}
      />
    </div>
  );
}