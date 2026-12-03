'use client';

import React, { useMemo } from 'react';
import FlexCarousel from '@/components/core/FlexCarousel';
import { usePortfolioStore } from '@/lib/store';
import type { FlexCarouselEffect } from '@/lib/types';

interface FlexPhoto {
  url: string;
  caption?: string;
}

// Flex Carousel settings when the effect is on AND there are at least two
// photos to fill the row, or null otherwise. Like carouselFor this reads the
// store directly so the deep preview renderers don't need prop drilling.
export const flexFor = (photoCount: number): FlexCarouselEffect | null => {
  const fx = usePortfolioStore.getState().portfolio.effects?.flexCarousel;
  if (!fx?.enabled || photoCount < 2) return null;
  return fx;
};

interface FlexStageProps {
  // Settings for the lens row (flexFor() already returned non-null).
  effect: FlexCarouselEffect;
  // Section gallery photos, in display order; the first maxImages are used.
  images: FlexPhoto[];
  // Called with the clicked card's url/caption so the section can open its
  // own lightbox, just like a grid tile click.
  onSelect?: (url: string, caption?: string) => void;
}

// Replaces a section's photo grid with the React-Bits FlexCarousel: the
// gallery photos form a looping horizontal row that bends, curls and splits
// into rainbow light where it passes an invisible WebGL glass lens. Photo
// management stays in the side panel while the row is on. Needs WebGL2; the
// component renders nothing (transparent stage) without it.
export function FlexStage({ effect, images, onSelect }: FlexStageProps) {
  const items = useMemo(
    () =>
      (images || [])
        .filter((img) => typeof img.url === 'string' && img.url.length > 0)
        .slice(0, Math.max(2, effect.maxImages))
        .map((img) => ({
          src: img.url,
          alt: img.caption || 'Gallery photo',
          ...(img.caption ? { title: img.caption } : {})
        })),
    [images, effect.maxImages]
  );

  if (items.length < 2) return null;

  // Lens sliders only override the preset while advanced mode is on; unset
  // props keep each preset's own lens values.
  const lens = effect.advancedLens
    ? { bend: effect.bend, tilt: effect.tilt, reach: effect.reach, dispersion: effect.dispersion }
    : {};

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 1136,
        marginInline: 'auto',
        height: Math.max(260, effect.height)
      }}
    >
      <FlexCarousel
        items={items}
        preset={effect.preset}
        intro={effect.intro}
        fit={effect.fit}
        cardHeight={effect.cardHeight}
        gap={effect.gap}
        radius={effect.radius}
        squeeze={effect.squeeze}
        focusOnClick={effect.focusOnClick}
        autoplay={effect.autoplay}
        interval={effect.interval}
        captions={effect.captions}
        captureWheel={effect.captureWheel}
        followCursor={effect.followCursor}
        {...lens}
        onSelect={(_index, item) => onSelect?.(item.src, item.title)}
      />
    </div>
  );
}