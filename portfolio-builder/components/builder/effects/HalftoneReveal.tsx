'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { DEFAULT_HALFTONE_REVEAL, type HalftoneRevealEffect } from '@/lib/types';
import { HalftoneRenderer, HALFTONE_MODES, HALFTONE_SHAPES, halftoneClamp, type HalftoneRenderSettings } from './halftoneEngine';
import './HalftoneReveal.css';

// Cheap one-time WebGL2 probe so wrappers can skip mounting (and keep their
// plain CSS background) on machines without WebGL2.
let supported: boolean | null = null;
export const halftoneSupported = () => {
  if (supported === null) {
    try {
      supported = !!document.createElement('canvas').getContext('webgl2');
    } catch {
      supported = false;
    }
  }
  return supported;
};

const value = (raw: number | undefined, fallback: number, min: number, max: number) =>
  Number.isFinite(raw as number) ? halftoneClamp(raw as number, min, max) : fallback;

// Turns the stored (possibly partial / legacy) effect into fully-clamped
// renderer settings. inkColor/paperColor fall back to theme colors when empty.
export const resolveHalftoneSettings = (
  effect: Partial<HalftoneRevealEffect> | undefined,
  fallbackInk: string,
  fallbackPaper: string,
  fit: 'cover' | 'contain' = 'cover'
): HalftoneRenderSettings => {
  const d = DEFAULT_HALFTONE_REVEAL;
  return {
    fit,
    mode: HALFTONE_MODES[effect?.mode ?? d.mode] ?? 1,
    shape: HALFTONE_SHAPES[effect?.shape ?? d.shape] ?? 0,
    cellSize: value(effect?.cellSize, d.cellSize, 2, 80),
    angle: value(effect?.angle, d.angle, 0, 180),
    dotScale: value(effect?.dotScale, d.dotScale, 0.2, 2),
    inkColor: effect?.inkColor || fallbackInk,
    accentColor: effect?.accentColor || d.accentColor,
    paperColor: effect?.paperColor || fallbackPaper,
    contrast: value(effect?.contrast, d.contrast, 0.4, 2.2),
    brightness: value(effect?.brightness, d.brightness, -0.5, 0.5),
    invert: !!effect?.invert,
    roughness: value(effect?.roughness, d.roughness, 0, 1),
    misregistration: value(effect?.misregistration, d.misregistration, 0, 1),
    revealRadius: value(effect?.revealRadius, d.revealRadius, 24, 520),
    softness: value(effect?.softness, d.softness, 0, 1),
    linger: value(effect?.linger, d.linger, 0, 6),
    reverse: !!effect?.reverse,
    wander: !!effect?.wander,
    clickBurst: effect?.clickBurst !== false,
    intro: effect?.intro !== false,
  };
};

interface HalftoneRevealProps {
  effect: Partial<HalftoneRevealEffect>;
  src: string;
  fallbackInk: string;
  fallbackPaper: string;
  fit?: 'cover' | 'contain';
  // Optional overlay rendered above the press (e.g. the hero text scrim),
  // mirroring how the plain hero background layer stacks its scrim.
  scrim?: ReactNode;
}

// Full-container background press. The photo is painted as halftone everywhere
// and the cursor wipes it away, exactly like the React Bits original. Pointer
// events are window-level so the surrounding hero content keeps working.
export default function HalftoneReveal({ effect, src, fallbackInk, fallbackPaper, fit = 'cover', scrim }: HalftoneRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<HalftoneRenderer | null>(null);
  const settingsRef = useRef(resolveHalftoneSettings(effect, fallbackInk, fallbackPaper, fit));
  settingsRef.current = resolveHalftoneSettings(effect, fallbackInk, fallbackPaper, fit);

  useEffect(() => {
    rendererRef.current?.setSettings(settingsRef.current);
  }, [effect, fallbackInk, fallbackPaper, fit]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const renderer = HalftoneRenderer.create(canvas, settingsRef.current);
    if (!renderer) return;
    rendererRef.current = renderer;

    const resize = () => renderer.setSize(container.clientWidth, container.clientHeight);
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(container);

    // The press only animates while on screen; hidden tabs are skipped by the
    // renderer's own document.hidden check.
    const visibility = new IntersectionObserver(
      entries => renderer.setActive(entries.some(entry => entry.isIntersecting)),
      { threshold: 0 }
    );
    visibility.observe(container);

    const move = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      renderer.setPointer(x, y, x >= 0 && y >= 0 && x <= rect.width && y <= rect.height);
    };
    const down = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) renderer.click(x, y);
    };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down, { passive: true });

    return () => {
      observer.disconnect();
      visibility.disconnect();
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      renderer.destroy();
      rendererRef.current = null;
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    if (!src) {
      canvas.classList.remove('is-ready');
      return;
    }
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => {
      if (cancelled) return;
      rendererRef.current?.setImage(image);
      canvas.classList.add('is-ready');
    };
    image.src = src;
    return () => {
      cancelled = true;
    };
  }, [src]);

  return (
    <div ref={containerRef} className="halftone-reveal" aria-hidden="true">
      <canvas ref={canvasRef} />
      {scrim}
    </div>
  );
}