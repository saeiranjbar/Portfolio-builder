'use client';

import React from 'react';
import { useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import HoloCard from '@/components/core/HoloCard';
import PixelSwap from '@/components/core/PixelSwap';
import PixelTransition from '@/components/core/PixelTransition';
import ShapeBlur from '@/components/core/ShapeBlur';
import { usePortfolioStore } from '@/lib/store';
import type { PixelSwapAutoStyle, PixelSwapEffect } from '@/lib/types';

// CSS filter burned into the alternate layer when a photo has no dedicated
// swap image: the Pixel Swap effect then reveals a restyled copy of itself.
const AUTO_FILTERS: Record<PixelSwapAutoStyle, string> = {
  off: '',
  grayscale: 'grayscale(1) contrast(1.05)',
  sepia: 'sepia(0.9) contrast(1.05)',
  invert: 'invert(1) hue-rotate(180deg)',
  'high-contrast': 'contrast(1.7) saturate(1.5)',
};

export function pixelSwapAutoFilter(style: PixelSwapAutoStyle): string {
  return AUTO_FILTERS[style] ?? AUTO_FILTERS.grayscale;
}

interface PixelSwapPhotoProps {
  // Null/undefined when the effect (or this target) is off — the photo then
  // renders exactly as before.
  effect: PixelSwapEffect | null | undefined;
  gallery?: boolean;
  firstSrc: string;
  // Optional dedicated alternate photo; without it the autoStyle filter of the
  // first photo is used as the second content.
  swapSrc?: string | null;
  alt: string;
  // Known aspect (avatar squares, photos with captured natural sizes). When
  // omitted the wrapper measures the first photo and adapts.
  aspectRatio?: string;
  rootClassName?: string;
  rootStyle?: CSSProperties;
  children: ReactNode;
}

// Wraps a portfolio photo in the React-Bits PixelSwap component: hovering or
// clicking the photo builds in the alternate image as a wave of square
// pixels. With the trigger set to "click" the wrapper also swallows the click
// so gallery tiles don't open the lightbox at the same time as swapping.
export function PixelSwapPhoto({
  effect,
  gallery = false,
  firstSrc,
  swapSrc,
  alt,
  aspectRatio,
  rootClassName,
  rootStyle,
  children,
}: PixelSwapPhotoProps) {
  const holo = usePortfolioStore(state => gallery && state.portfolio.effects?.holoCard?.gallery ? state.portfolio.effects.holoCard : undefined);
  const shapeBlur = usePortfolioStore(state => gallery ? state.portfolio.effects?.shapeBlur : undefined);
  const transition = usePortfolioStore(state => gallery ? state.portfolio.effects?.pixelTransition : undefined);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [measured, setMeasured] = useState<string | null>(null);

  const swapable = !!firstSrc && (!!transition?.enabled || (!!effect && (!!swapSrc || effect.autoStyle !== 'off')));

  useLayoutEffect(() => {
    if (!swapable || aspectRatio) return undefined;
    const imgEl = wrapRef.current?.querySelector('img') as HTMLImageElement | null;
    if (!imgEl) return undefined;
    const measure = () => {
      const w = imgEl.offsetWidth;
      const h = imgEl.offsetHeight;
      if (w > 4 && h > 4) setMeasured(`${w} / ${h}`);
    };
    measure();
    if (!imgEl.complete) imgEl.addEventListener('load', measure, { once: true });
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    ro?.observe(imgEl);
    return () => {
      imgEl.removeEventListener('load', measure);
      ro?.disconnect();
    };
  }, [swapable, aspectRatio, firstSrc]);

  const frame = (content: ReactNode) => shapeBlur?.enabled ? <div style={{ position: 'relative' }}>{content}<div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}><ShapeBlur shape={shapeBlur.shape} color={shapeBlur.color} size={0.9} /></div></div> : content;
  if (holo?.enabled && firstSrc) return <>{frame(<HoloCard image={firstSrc} alt={alt} preset={holo.preset} foilColor={holo.foilColor} intensity={holo.intensity} style={{ width: '100%' }} />)}</>;
  if (!swapable) return <>{frame(children)}</>;

  const second = (
    <img
      src={swapSrc || firstSrc}
      alt={alt}
      draggable={false}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        display: 'block',
        ...(swapSrc ? {} : { filter: pixelSwapAutoFilter(effect?.autoStyle || 'grayscale') }),
      }}
    />
  );

  const clickTrigger = (transition?.enabled ? transition.trigger : effect?.trigger) === 'click';
  const swap = transition?.enabled ? <PixelTransition firstContent={children} secondContent={second} pixelColor={transition.color} trigger={transition.trigger} aspectRatio={aspectRatio || measured || '16 / 10'} className={rootClassName} style={rootStyle} /> : (
    <PixelSwap
      firstContent={children}
      secondContent={second}
      pattern={effect!.pattern}
      pixelSize={effect!.pixelSize}
      gap={effect!.gap}
      pixelRadius={effect!.pixelRadius}
      pixelScale={effect!.pixelScale}
      pixelSpin={effect!.pixelSpin}
      duration={effect!.duration}
      pixelDuration={effect!.pixelDuration}
      randomness={effect!.randomness}
      bounce={effect!.bounce}
      trigger={effect!.trigger}
      intro={effect!.intro}
      aspectRatio={aspectRatio || measured || '16 / 10'}
      className={rootClassName}
      style={rootStyle}
    />
  );

  return (
    <div
      ref={wrapRef}
      style={{ display: 'contents' }}
      onClick={clickTrigger ? (event) => event.stopPropagation() : undefined}
    >
      {frame(swap)}
    </div>
  );
}