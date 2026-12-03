'use client';

import React, { useCallback, useMemo, useRef } from 'react';
import AccordionGallery from '@/components/core/AccordionGallery';
import { usePortfolioStore } from '@/lib/store';
import type { AccordionGalleryEffect } from '@/lib/types';

interface AccordionPhoto {
  url: string;
  caption?: string;
}

// Accordion Gallery settings when the effect is on AND there are at least two
// photos to fill the panels, or null otherwise. Like carouselFor this reads
// the store directly so the deep preview renderers don't need prop drilling.
export const accordionFor = (photoCount: number): AccordionGalleryEffect | null => {
  const fx = usePortfolioStore.getState().portfolio.effects?.accordionGallery;
  if (!fx?.enabled || photoCount < 2) return null;
  return fx;
};

interface AccordionStageProps {
  // Settings for the accordion (accordionFor() already returned non-null).
  effect: AccordionGalleryEffect;
  // Section gallery photos, in display order; the first maxImages are used.
  images: AccordionPhoto[];
  // Called with the clicked panel's url/caption so the section can open its
  // own lightbox, just like a grid tile click.
  onSelect?: (url: string, caption?: string) => void;
}

// Replaces a section's photo grid with the React-Bits AccordionGallery: the
// gallery photos sit in a row (or column) of panels that expand like an
// accordion — the active panel glides open, tilts flat, regains color and
// reveals its caption. Clicking a collapsed panel expands it; clicking the
// open panel again opens the photo. Photo management stays in the side panel.
export function AccordionStage({ effect, images, onSelect }: AccordionStageProps) {
  const items = useMemo(
    () =>
      (images || [])
        .filter((img) => typeof img.url === 'string' && img.url.length > 0)
        .slice(0, Math.max(2, effect.maxImages))
        .map((img) => ({
          image: img.url,
          label: img.caption || '',
          alt: img.caption || 'Gallery photo'
        })),
    [images, effect.maxImages]
  );

  // Which panel was open when the pointer went down. The component expands a
  // panel on the same pointer sequence (focus/click), so the lightbox only
  // opens when the clicked panel was ALREADY the open one — captured before
  // any handler can change the active panel.
  const pressedOpenRef = useRef(-1);

  const handlePointerDownCapture = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const panels = Array.from(e.currentTarget.querySelectorAll('.ag-panel'));
    pressedOpenRef.current = panels.findIndex((el) => el.classList.contains('ag-panel--active'));
  }, []);

  if (items.length < 2) return null;

  // The component has no item-click callback; panels carry their photo as
  // the img src, so map clicks are delegated from the wrapper instead.
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const panel = (e.target as HTMLElement | null)?.closest?.('.ag-panel');
    if (!panel) return;
    const panels = Array.from(e.currentTarget.querySelectorAll('.ag-panel'));
    const index = panels.indexOf(panel);
    if (index < 0 || index !== pressedOpenRef.current) return;
    const match = items[index];
    if (!match) return;
    onSelect?.(match.image, match.alt !== 'Gallery photo' ? match.alt : undefined);
  };

  return (
    <div
      onClick={handleClick}
      onPointerDownCapture={handlePointerDownCapture}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 1136,
        marginInline: 'auto'
      }}
    >
      <AccordionGallery
        items={items}
        defaultIndex={Math.min(Math.max(effect.defaultIndex, 0), items.length - 1)}
        accentColor={effect.accentColor}
        overlayColor={effect.overlayColor}
        textColor={effect.textColor}
        height={effect.height}
        gap={effect.gap}
        radius={effect.radius}
        expandRatio={effect.expandRatio}
        orientation={effect.orientation}
        duration={effect.duration}
        ease={effect.ease}
        parallax={effect.parallax}
        tilt={effect.tilt}
        stagger={effect.stagger}
        trigger={effect.trigger}
        showLabels={effect.showLabels}
        grayscale={effect.grayscale}
      />
    </div>
  );
}