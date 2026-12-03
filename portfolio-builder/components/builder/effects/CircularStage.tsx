'use client';

import React, { useMemo } from 'react';
import CircularCarousel from '@/components/core/CircularCarousel';
import { usePortfolioStore } from '@/lib/store';
import type { CircularCarouselEffect } from '@/lib/types';

interface CarouselPhoto {
  url: string;
  caption?: string;
}

// Circular Carousel settings when the effect is on AND there are at least two
// photos to fill the ring, or null otherwise. Like orbitFor this reads the
// store directly so the deep preview renderers don't need prop drilling.
export const carouselFor = (photoCount: number): CircularCarouselEffect | null => {
  const fx = usePortfolioStore.getState().portfolio.effects?.circularCarousel;
  if (!fx?.enabled || photoCount < 2) return null;
  return fx;
};

interface CircularStageProps {
  // Settings for the ring (carouselFor() already returned non-null).
  effect: CircularCarouselEffect;
  // Section gallery photos, in display order; the first maxImages are used.
  images: CarouselPhoto[];
  // Page background — distant cards fade toward it when fadeColor is empty.
  background?: string;
  // Called with the clicked card's url/caption so the section can open its
  // own lightbox, just like a grid tile click.
  onSelect?: (url: string, caption?: string) => void;
}

// Replaces a section's photo grid with the React-Bits CircularCarousel: the
// gallery photos become cards on a 3D ring (cylinder / orbit / wheel /
// panorama) that drifts or steps, can be grabbed and thrown, snaps to the
// front card, and shows caption + rolling counter when enabled. Photo
// management stays in the side panel while the ring is on.
export function CircularStage({ effect, images, background, onSelect }: CircularStageProps) {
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
      <CircularCarousel
        items={items}
        preset={effect.preset}
        intro={effect.intro}
        cardWidth={effect.cardWidth}
        aspectRatio={effect.aspectRatio}
        gap={effect.gap}
        autoplay={effect.autoplay}
        speed={effect.speed}
        interval={effect.interval}
        direction={effect.direction}
        draggable={effect.draggable}
        momentum={effect.momentum}
        snap={effect.snap}
        pauseOnHover={effect.pauseOnHover}
        focusOnClick={effect.focusOnClick}
        parallax={effect.parallax}
        stretch={effect.stretch}
        depthFade={effect.depthFade}
        fadeColor={effect.fadeColor.trim() || background || '#000000'}
        innerShade={effect.innerShade}
        cornerRadius={effect.cornerRadius}
        captions={effect.captions}
        onItemClick={(item) => onSelect?.(item.src, item.title)}
      />
    </div>
  );
}