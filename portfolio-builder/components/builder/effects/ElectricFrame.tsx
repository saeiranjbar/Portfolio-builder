'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import ElectricBorder from '@/components/core/ElectricBorder';
import { usePortfolioStore } from '@/lib/store';
import { resolveTheme } from '@/lib/dark-theme';
import type { ElectricBorderEffect } from '@/lib/types';

// Luminance check used to resolve the 'auto' theme: light page backgrounds
// get the crisp ink variant so the current stays readable.
const isLightHex = (hex: string): boolean => {
  const m = /^#?([0-9a-fA-F]{6})$/.exec(hex.trim());
  if (!m) return false;
  const n = parseInt(m[1], 16);
  return 0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) > 160;
};

// Electric Border settings for a photo slot, or null when off. Like
// pixelSwapFor this reads the store directly so the deep preview renderers
// (HeroPreview / AboutPreview) don't need prop drilling.
export const electricBorderFor = (kind: 'avatar' | 'gallery'): ElectricBorderEffect | null => {
  const fx = usePortfolioStore.getState().portfolio.effects?.electricBorder;
  if (!fx?.enabled) return null;
  return (kind === 'avatar' ? fx.targets.avatar : fx.targets.gallery) ? fx : null;
};

// Turn a computed border-radius token into px: percentages resolve against
// the shorter side of the box (50% of a square = a full circle).
const radiusToPx = (raw: string, width: number, height: number): number => {
  const value = parseFloat(raw);
  if (!Number.isFinite(value)) return 0;
  if (raw.trim().endsWith('%')) return (value / 100) * Math.min(width, height);
  return value;
};

interface ElectricFrameProps {
  // Null/undefined when the effect (or this target) is off — the photo then
  // renders exactly as before.
  effect: ElectricBorderEffect | null | undefined;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

// Wraps a portfolio photo in the React-Bits ElectricBorder component: strands
// of current crackle along the photo's frame, sparks leap off the edge, and
// the current surges as the cursor passes near. With the corner radius set to
// "match photo" the border follows the photo's own (even percentage-based)
// border-radius, re-measured whenever the photo resizes.
export function ElectricFrame({ effect, className, style, children }: ElectricFrameProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [measuredRadius, setMeasuredRadius] = useState(0);

  // Primitive selector output: re-renders only when the resolved light/dark
  // choice actually flips.
  const lightMode = usePortfolioStore((s) => {
    const fx = s.portfolio.effects?.electricBorder;
    if (fx?.theme === 'dark') return false;
    if (fx?.theme === 'light') return true;
    const resolved = resolveTheme(s.portfolio.theme, s.portfolio.darkMode);
    return isLightHex(String(resolved?.colors?.background || ''));
  });

  const follow = !!effect && effect.borderRadius < 0;

  useEffect(() => {
    if (!follow) return undefined;
    const measure = () => {
      const host = wrapRef.current;
      if (!host) return;
      const target = (host.querySelector('img') as HTMLImageElement | null) || (host.firstElementChild as HTMLElement | null);
      if (!target) return;
      const rect = target.getBoundingClientRect();
      if (rect.width < 4 || rect.height < 4) return;
      const cs = window.getComputedStyle(target);
      let best = 0;
      [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius].forEach((raw) => {
        best = Math.max(best, radiusToPx(raw, rect.width, rect.height));
      });
      setMeasuredRadius((prev) => (Math.abs(prev - best) < 1 ? prev : Math.round(best)));
    };
    measure();
    const settle = window.setTimeout(measure, 350);
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    if (wrapRef.current && observer) observer.observe(wrapRef.current);
    return () => {
      window.clearTimeout(settle);
      observer?.disconnect();
    };
  }, [follow]);

  if (!effect) return <>{children}</>;

  return (
    <div ref={wrapRef}>
      <ElectricBorder
        color={effect.color || '#7df9ff'}
        glowColor={effect.glowColor || undefined}
        speed={effect.speed}
        chaos={effect.chaos}
        spread={effect.spread}
        thickness={effect.thickness}
        strands={effect.strands}
        glow={effect.glow}
        intensity={effect.intensity}
        arcs={effect.arcs}
        flicker={effect.flicker}
        borderRadius={follow ? measuredRadius : effect.borderRadius}
        offset={effect.offset}
        intro={effect.intro}
        interactive={effect.interactive}
        cursorRadius={effect.cursorRadius}
        theme={lightMode ? 'light' : 'dark'}
        className={className}
        style={style}
      >
        {children}
      </ElectricBorder>
    </div>
  );
}