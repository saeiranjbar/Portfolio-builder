'use client';

import React, { useMemo } from 'react';
import ScrollStack, { ScrollStackItem } from '@/components/core/ScrollStack';
import { usePortfolioStore } from '@/lib/store';
import type { ScrollStackEffect } from '@/lib/types';

interface StackPhoto {
  url: string;
  caption?: string;
}

// Scroll Stack settings when the effect is on AND there are at least two
// photos to pile up, or null otherwise. Like accordionFor this reads the
// store directly so the deep preview renderers don't need prop drilling.
export const scrollStackFor = (photoCount: number): ScrollStackEffect | null => {
  const fx = usePortfolioStore.getState().portfolio.effects?.scrollStack;
  if (!fx?.enabled || photoCount < 2) return null;
  return fx;
};

interface StackStageProps {
  // Settings for the stack (scrollStackFor() already returned non-null).
  effect: ScrollStackEffect;
  // Section gallery photos, in display order; the first maxImages are used.
  images: StackPhoto[];
  // Called with the clicked card's url/caption so the section can open its
  // own lightbox, just like a grid tile click.
  onSelect?: (url: string, caption?: string) => void;
}

// Replaces a section's photo grid with the React-Bits ScrollStack: gallery
// photos on cards that scroll up and pin into a pile — each buried card
// shrinks, dims, blurs and leans back as the next one lands on top. Clicking
// a card opens the photo. Runs in the component's contained mode (its own
// scroll region): with up to three sections able to mount the effect, the
// window-scroll mode would let several stacks fight over the page scroll.
// Photo management stays in the side panel.
export function StackStage({ effect, images, onSelect }: StackStageProps) {
  const items = useMemo(
    () =>
      (images || [])
        .filter((img) => typeof img.url === 'string' && img.url.length > 0)
        .slice(0, Math.max(2, effect.maxImages)),
    [images, effect.maxImages]
  );

  if (items.length < 2) return null;

  return (
    <div style={{ width: '100%', height: `${effect.stageHeight}px` }}>
      <ScrollStack
        itemDistance={effect.itemDistance}
        itemStackDistance={effect.itemStackDistance}
        stackPosition={`${effect.stackPosition}%`}
        itemScale={effect.itemScale}
        baseScale={effect.baseScale}
        dimAmount={effect.dimAmount}
        blurAmount={effect.blurAmount}
        tiltAmount={effect.tiltAmount}
        rotationAmount={effect.rotationAmount}
        holdDistance={effect.holdDistance}
        smoothScroll={effect.smoothScroll}
        snap={effect.snap}
      >
        {items.map((img, i) => (
          <ScrollStackItem
            key={`${img.url}-${i}`}
            style={{
              height: `${effect.cardHeight}px`,
              padding: 0,
              borderRadius: `${effect.cardRadius}px`,
              overflow: 'hidden',
              background: '#101014',
              cursor: onSelect ? 'pointer' : 'default'
            }}
          >
            <div onClick={() => onSelect?.(img.url, img.caption)} style={{ position: 'absolute', inset: 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.url}
                alt={img.caption || 'Gallery photo'}
                draggable={false}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  pointerEvents: 'none'
                }}
              />
              {img.caption && (
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: 0,
                    padding: '28px 20px 14px',
                    background: 'linear-gradient(180deg, transparent, rgba(0,0,0,0.65))',
                    color: '#fff',
                    fontSize: 14,
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    pointerEvents: 'none'
                  }}
                >
                  {img.caption}
                </div>
              )}
            </div>
          </ScrollStackItem>
        ))}
      </ScrollStack>
    </div>
  );
}