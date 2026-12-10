'use client';

import { useEffect, useRef, type RefObject } from 'react';
import type { HalftoneRevealEffect } from '@/lib/types';
import { HalftoneRenderer } from './halftoneEngine';
import { resolveHalftoneSettings } from './HalftoneReveal';

interface HalftoneStageProps {
  effect: Partial<HalftoneRevealEffect>;
  fallbackInk: string;
  fallbackPaper: string;
  // The preview scroll container: marked photos are hit-tested in viewport
  // space and re-projected into the container's (possibly zoomed) content
  // space so the canvas lands exactly on top of the photo.
  containerRef: RefObject<HTMLElement | null>;
  zoom?: number;
}

// One shared press for every small photo (avatar + gallery tiles). Photos opt
// in with data-halftone-src; the cursor moves the single canvas under itself,
// so a 40-image gallery still uses exactly one WebGL context.
export function HalftoneStage({ effect, fallbackInk, fallbackPaper, containerRef, zoom = 1 }: HalftoneStageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<HalftoneRenderer | null>(null);
  const settingsRef = useRef(resolveHalftoneSettings(effect, fallbackInk, fallbackPaper));
  settingsRef.current = resolveHalftoneSettings(effect, fallbackInk, fallbackPaper);
  const zoomRef = useRef(zoom);
  zoomRef.current = zoom > 0 ? zoom : 1;

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const renderer = HalftoneRenderer.create(canvas, settingsRef.current);
    if (!renderer) return;
    rendererRef.current = renderer;

    const images = new Map<string, HTMLImageElement>();
    let target: HTMLElement | null = null;
    let pointer = { x: 0, y: 0 };
    let lastW = 0;
    let lastH = 0;

    const localPointer = (rect: DOMRect) => {
      const z = zoomRef.current;
      return { x: (pointer.x - rect.left) / z, y: (pointer.y - rect.top) / z, z };
    };

    const activate = (el: HTMLElement) => {
      target = el;
      canvas.style.borderRadius = getComputedStyle(el).borderRadius || '0px';
      lastW = 0;
      lastH = 0;
      const src = el.getAttribute('data-halftone-src') || '';
      if (src) {
        const cached = images.get(src);
        if (cached) {
          renderer.setImage(cached);
        } else {
          const image = new Image();
          image.crossOrigin = 'anonymous';
          image.onload = () => {
            images.set(src, image);
            if (target === el) renderer.setImage(image);
          };
          image.src = src;
        }
      }
      canvas.style.opacity = '1';
    };

    const deactivate = () => {
      target = null;
      canvas.style.opacity = '0';
    };

    const tick = () => {
      requestAnimationFrame(tick);
      if (!target) return;
      if (!target.isConnected) {
        deactivate();
        return;
      }
      const rect = target.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      const z = zoomRef.current;
      canvas.style.left = `${(rect.left - containerRect.left) / z + container.scrollLeft}px`;
      canvas.style.top = `${(rect.top - containerRect.top) / z + container.scrollTop}px`;
      canvas.style.width = `${rect.width / z}px`;
      canvas.style.height = `${rect.height / z}px`;
      const w = Math.max(1, Math.round(rect.width / z));
      const h = Math.max(1, Math.round(rect.height / z));
      if (w !== lastW || h !== lastH) {
        lastW = w;
        lastH = h;
        renderer.setSize(w, h);
      }
      const local = localPointer(rect);
      const inside = pointer.x >= rect.left && pointer.x <= rect.right && pointer.y >= rect.top && pointer.y <= rect.bottom;
      renderer.setPointer(local.x, local.y, inside);
    };

    const move = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      const element = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-halftone-src]') as HTMLElement | null;
      if (element !== target) {
        if (element) activate(element);
        else deactivate();
      }
    };

    const down = (event: PointerEvent) => {
      if (!target) return;
      const rect = target.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) return;
      const local = localPointer(rect);
      renderer.click(local.x, local.y);
    };

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down, { passive: true });
    requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      renderer.destroy();
      rendererRef.current = null;
    };
  }, [containerRef]);

  useEffect(() => {
    rendererRef.current?.setSettings(resolveHalftoneSettings(effect, fallbackInk, fallbackPaper));
  }, [effect, fallbackInk, fallbackPaper]);

  return <canvas ref={canvasRef} className="halftone-stage-canvas" aria-hidden="true" style={{ zIndex: 3 }} />;
}