'use client';

import React, { useCallback, useMemo, useRef } from 'react';
import DepthCarousel from '@/components/core/DepthCarousel';
import { usePortfolioStore } from '@/lib/store';
import type { DepthCarouselEffect } from '@/lib/types';

interface DepthPhoto {
  url: string;
  caption?: string;
}

// Depth Carousel settings when the effect is on AND there are at least two
// photos to fill the stack, or null otherwise. Like carouselFor this reads
// the store directly so the deep preview renderers don't need prop drilling.
export const depthFor = (photoCount: number): DepthCarouselEffect | null => {
  const fx = usePortfolioStore.getState().portfolio.effects?.depthCarousel;
  if (!fx?.enabled || photoCount < 2) return null;
  return fx;
};

interface DepthStageProps {
  // Settings for the depth stack (depthFor() already returned non-null).
  effect: DepthCarouselEffect;
  // Section gallery photos, in display order; the first maxImages are used.
  images: DepthPhoto[];
  // Called with the clicked card's url/caption so the section can open its
  // own lightbox, just like a grid tile click.
  onSelect?: (url: string, caption?: string) => void;
}

// Replaces a section's photo grid with the React-Bits DepthCarousel: gallery
// photos stack along a perspective depth rail — the focused card sits front,
// the rest fan out sideways, darkening and blurring with distance. Clicking
// a card focuses it; clicking the already-focused card opens the lightbox.
// Photo management stays in the side panel while the carousel is on.
export function DepthStage({ effect, images, onSelect }: DepthStageProps) {
  const items = useMemo(
    () =>
      (images || [])
        .filter((img) => typeof img.url === 'string' && img.url.length > 0)
        .slice(0, Math.max(2, effect.maxImages))
        .map((img) => ({
          image: img.url,
          alt: img.caption || 'Gallery photo'
        })),
    [images, effect.maxImages]
  );

  // The focused card index, mirrored from the component's onChange so the
  // click delegation below can tell "focus this card" from "open it".
  const activeRef = useRef(0);
  // Index that was focused when the pointer went down, so focusing a card
  // with a click does not immediately open the lightbox with the same tap.
  const pressedFocusRef = useRef(0);

  const handleChange = useCallback((index: number) => {
    activeRef.current = index;
  }, []);

  const handlePointerDown = useCallback(() => {
    pressedFocusRef.current = activeRef.current;
  }, []);

  if (items.length < 2) return null;

  // Cards focus themselves on click (component behavior); the wrapper only
  // opens the lightbox when the clicked card was already the focused one.
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = (e.target as HTMLElement | null)?.closest?.('.depth-carousel__card');
    if (!card) return;
    const cards = Array.from(e.currentTarget.querySelectorAll('.depth-carousel__card'));
    const index = cards.indexOf(card);
    if (index < 0 || index !== pressedFocusRef.current) return;
    const match = items[index];
    if (!match) return;
    onSelect?.(match.image, match.alt !== 'Gallery photo' ? match.alt : undefined);
  };

  return (
    <div
      onClick={handleClick}
      onPointerDownCapture={handlePointerDown}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 1136,
        marginInline: 'auto',
        height: Math.max(320, effect.height)
      }}
    >
      <DepthCarousel
        items={items}
        cardWidth={effect.cardWidth}
        cardHeight={effect.cardHeight}
        radius={effect.radius}
        tint={effect.tint}
        depth={effect.depth}
        spread={effect.spread}
        tilt={effect.tilt}
        tiltDirection={effect.tiltDirection}
        perspective={effect.perspective}
        visibleCards={effect.visibleCards}
        falloff={effect.falloff}
        blur={effect.blur}
        duration={effect.duration}
        ease={effect.ease}
        autoplay={effect.autoplay}
        autoplayDelay={effect.autoplayDelay}
        loop={effect.loop}
        showControls={effect.showControls}
        showIndicators={effect.showIndicators}
        onChange={handleChange}
      />
    </div>
  );
}