'use client';

import React, { useMemo } from 'react';
import type { ReactNode } from 'react';
import OrbitImages from '@/components/core/OrbitImages';
import { usePortfolioStore } from '@/lib/store';
import type { OrbitImagesEffect } from '@/lib/types';
import './OrbitStage.css';

export type OrbitTarget = 'avatar' | 'gallery';

// Photo Orbit settings for one target slot, or null when the effect or that
// target is off. Like electricBorderFor this reads the store directly so the
// deep preview renderers don't need prop drilling.
export const orbitFor = (target: OrbitTarget = 'avatar'): OrbitImagesEffect | null => {
  const fx = usePortfolioStore.getState().portfolio.effects?.orbitImages;
  if (!fx?.enabled) return null;
  const targets = { avatar: fx.targets?.avatar ?? true, gallery: fx.targets?.gallery ?? true };
  return target === 'avatar' ? (targets.avatar ? fx : null) : (targets.gallery ? fx : null);
};

// Photo sources for the orbit: the section gallery, deduped, capped to the
// configured maximum. Empty/invalid entries are dropped so the orbit never
// renders a broken tile.
const orbitUrls = (urls: Array<string | null | undefined> | undefined, max: number): string[] =>
  Array.from(new Set((urls || []).filter((url): url is string => typeof url === 'string' && url.length > 0))).slice(0, Math.max(1, max));

interface OrbitStageProps {
  // Null/undefined when the effect (or this target) is off — children render
  // exactly as before.
  effect: OrbitImagesEffect | null | undefined;
  // Section gallery URLs; the first `maxImages` become the orbiting photos.
  urls: Array<string | null | undefined> | undefined;
  // 'avatar': children (the avatar) stay interactive in the orbit's center.
  // 'gallery': the orbit replaces the photo grid, so children are dropped.
  target?: OrbitTarget;
  children?: ReactNode;
}

// Wraps a photo slot in the React-Bits OrbitImages component: the section's
// gallery photos travel along a configurable SVG path, with depth (back photos
// shrink, dim and pass behind the center), drag-to-spin with fling, hover
// slowdown and click-to-front. Around the avatar the avatar stays fully
// interactive in the center; over the photo grid the grid itself is replaced
// while the effect is on (photo management stays in the side panel).
export function OrbitStage({ effect, urls, target = 'avatar', children }: OrbitStageProps) {
  const sources = useMemo(
    () => orbitUrls(urls, effect?.maxImages ?? 8),
    [urls, effect?.maxImages]
  );

  if (!effect || sources.length === 0) return <>{children}</>;
  const centered = target === 'avatar' ? children : undefined;

  // Fixed design-space width keeps the band sized like the preview even inside
  // shrink-to-fit wrappers (drag-positioned heroes); .pb-orbit-stage caps it
  // at the available width and the engine scales the orbit down to fit.
  const wide = effect.shape === 'ellipse' || effect.shape === 'rectangle' || effect.shape === 'infinity' || effect.shape === 'wave';
  const band = Math.round((wide ? effect.radiusX : effect.radius) * 2 + effect.itemSize * 1.6);

  return (
    <OrbitImages
      className="pb-orbit-stage"
      images={sources}
      altPrefix="Orbiting gallery photo"
      shape={effect.shape}
      radiusX={effect.radiusX}
      radiusY={effect.radiusY}
      radius={effect.radius}
      rotation={effect.rotation}
      duration={effect.duration}
      itemSize={effect.itemSize}
      direction={effect.direction}
      fill={effect.fill}
      depth={effect.depth}
      itemRadius={effect.itemRadius}
      shadow={effect.shadow}
      hoverScale={effect.hoverScale}
      hoverSpeed={effect.hoverSpeed}
      draggable={effect.draggable}
      clickToFront={effect.clickToFront}
      intro={effect.intro}
      paused={effect.paused}
      easing={effect.easing}
      showPath={effect.showPath}
      pathColor={effect.pathColor}
      pathWidth={effect.pathWidth}
      pathDash={effect.pathDash}
      width={band}
      centerContent={<div className="pb-orbit-center">{children}</div>}
    />
  );
}