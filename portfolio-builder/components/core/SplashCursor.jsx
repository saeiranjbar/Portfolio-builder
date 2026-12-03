'use client';

// -----------------------------------------------------------------------------
// NOTE: This is an INDEPENDENT APPROXIMATION of the React Bits "SplashCursor"
// component, written from scratch (the upstream source could not be retrieved
// verbatim for this project). It keeps the SAME public props as the original so
// the real component can replace this file as a drop-in later. The effect is a
// canvas-2D ink-flow cursor: velocity-fed strokes, swirling eddies, fading
// trails, momentum and click splashes, with glowing ink on dark themes and
// absorbing ink on light themes.
// -----------------------------------------------------------------------------

import { useEffect, useRef } from 'react';
import './SplashCursor.css';

const QUALITY = { low: { dpr: 1, emit: 0.6 }, medium: { dpr: 1.5, emit: 1 }, high: { dpr: 2, emit: 1.6 } };
const DEFAULT_COLORS = ['#4f8cff', '#2dd4bf', '#ffd166'];

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const parseColor = value => {
  // Resolve any CSS color to [r,g,b] via a 1px canvas (same trick as StickerPeel).
  const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = '#ffffff';
  probe.fillStyle = String(value || '#ffffff');
  probe.fillRect(0, 0, 1, 1);
  const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
  return [r, g, b];
};

export default function SplashCursor({
  colors = DEFAULT_COLORS,
  rainbow = true,
  colorSpeed = 1,
  intensity = 1,
  size = 1,
  force = 1,
  swirl = 3,
  trail = 1,
  momentum = 1,
  shading = 1,
  glow = 0,
  quality = 'high',
  clickSplash = true,
  intro = true,
  contained = false,
  theme = 'dark',
  zIndex = 50,
  className = '',
  style
}) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const settingsRef = useRef(null);
  settingsRef.current = {
    colors,
    rainbow,
    colorSpeed,
    intensity,
    size,
    force,
    swirl,
    trail,
    momentum,
    shading,
    glow,
    quality,
    clickSplash,
    intro,
    contained,
    theme
  };

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    let width = 1;
    let height = 1;
    let dpr = 1;
    let raf = 0;
    let last = 0;
    let visible = true;
    let hueCursor = Math.random() * 360;
    let paletteIndex = 0;
    let strokeLeft = 0;
    let strokeColor = null; // [r,g,b] for the current stroke
    let introT = reduce ? -1 : 0;
    const blobs = [];
    const pointers = new Map();

    const bounds = () => {
      const s = settingsRef.current;
      if (s.contained && root.parentElement) {
        return { w: root.parentElement.clientWidth, h: root.parentElement.clientHeight };
      }
      return { w: window.innerWidth, h: window.innerHeight };
    };

    const resize = () => {
      const s = settingsRef.current;
      const q = QUALITY[s.quality] || QUALITY.high;
      dpr = Math.min(window.devicePixelRatio || 1, q.dpr);
      const rect = bounds();
      width = Math.max(1, rect.w);
      height = Math.max(1, rect.h);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    const nextStrokeColor = () => {
      const s = settingsRef.current;
      if (s.rainbow) {
        hueCursor = (hueCursor + 55 * clamp(s.colorSpeed, 0, 4)) % 360;
        const c = hslToRgb(hueCursor / 360, 0.85, 0.6);
        strokeColor = c;
        return c;
      }
      const list = Array.isArray(s.colors) && s.colors.length ? s.colors : DEFAULT_COLORS;
      strokeColor = parseColor(list[paletteIndex % list.length]);
      paletteIndex += 1;
      return strokeColor;
    };

    const spawn = (x, y, vx, vy, radius, color, speedFactor) => {
      const s = settingsRef.current;
      if (blobs.length > 900) blobs.splice(0, blobs.length - 900);
      const q = QUALITY[s.quality] || QUALITY.high;
      blobs.push({
        x,
        y,
        vx,
        vy,
        r: radius * (0.7 + Math.random() * 0.7),
        grow: 1.4 + Math.random() * 1.2,
        life: 0,
        maxLife: (0.55 + Math.random() * 0.5) * clamp(s.trail, 0.2, 4),
        color,
        seed: Math.random() * Math.PI * 2,
        spin: Math.random() < 0.5 ? -1 : 1,
        alpha: clamp(0.16 * s.intensity * speedFactor * q.emit, 0.02, 0.85)
      });
    };

    const burst = (x, y) => {
      const s = settingsRef.current;
      const color = strokeColor || nextStrokeColor();
      const count = 16;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.5;
        const speed = (70 + Math.random() * 260) * clamp(s.force, 0.2, 3);
        spawn(
          x,
          y,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          (10 + Math.random() * 16) * clamp(s.size, 0.3, 3),
          color,
          1.25
        );
      }
      for (let i = 0; i < 7; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (180 + Math.random() * 320) * clamp(s.force, 0.2, 3);
        const dist = 8 + Math.random() * 24;
        spawn(
          x + Math.cos(angle) * dist,
          y + Math.sin(angle) * dist,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          (3 + Math.random() * 6) * clamp(s.size, 0.3, 3),
          color,
          0.8
        );
      }
    };
const frame = now => {
      raf = 0;
      const s = settingsRef.current;
      const dt = last ? clamp((now - last) / 1000, 0.001, 1 / 30) : 1 / 60;
      last = now;

      // Intro: a short stroke sweeping across the surface on mount.
      if (introT >= 0 && introT < 1) {
        introT = Math.min(1, introT + dt / 1.3);
        const t = introT;
        const x = width * (0.12 + 0.76 * t);
        const y = height * (0.5 + 0.16 * Math.sin(t * Math.PI * 3));
        trackPointer('intro', x, y, true);
      } else if (introT >= 1) {
        pointers.delete('intro');
        introT = -1;
      }

      // Emit ink along each pointer's path since the previous frame.
      pointers.forEach(pointer => {
        if (!pointer.ready) return;
        const dx = pointer.x - pointer.lastX;
        const dy = pointer.y - pointer.lastY;
        const dist = Math.hypot(dx, dy);
        const speed = dist / dt;
        if (dist > 0.5 || pointer.held) {
          strokeLeft -= dist;
          if (strokeLeft <= 0 || !strokeColor) {
            strokeLeft = 90;
            nextStrokeColor();
          }
          const color = strokeColor || [120, 160, 255];
          const steps = clamp(Math.round(dist / 5), pointer.held ? 1 : 0, 24);
          const speedFactor = clamp(0.4 + speed / 900, 0.4, 1.6);
          for (let i = 1; i <= steps; i++) {
            const t = i / steps;
            spawn(
              pointer.lastX + dx * t,
              pointer.lastY + dy * t,
              (dx / dt) * 0.14 * clamp(s.force, 0.2, 3) + (Math.random() - 0.5) * 26,
              (dy / dt) * 0.14 * clamp(s.force, 0.2, 3) + (Math.random() - 0.5) * 26,
              (11 + Math.random() * 9) * clamp(s.size, 0.3, 3),
              color,
              speedFactor
            );
          }
        }
        pointer.lastX = pointer.x;
        pointer.lastY = pointer.y;
      });

      // Fade the accumulated ink (frame-rate independent, driven by trail).
      const fade = 1 - Math.exp((-dt * 60 * 0.05) / clamp(s.trail, 0.2, 4));
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = `rgba(0, 0, 0, ${clamp(fade, 0.002, 0.2)})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and paint blobs.
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = s.theme === 'light' ? 'source-over' : 'lighter';
      const decay = Math.exp(-dt / (0.22 + clamp(s.momentum, 0.2, 4) * 0.55));
      const swirlAmount = clamp(s.swirl, 0, 8);
      for (let i = blobs.length - 1; i >= 0; i--) {
        const blob = blobs[i];
        blob.life += dt;
        const t = blob.life / blob.maxLife;
        if (t >= 1) {
          blobs.splice(i, 1);
          continue;
        }
        blob.x += blob.vx * dt;
        blob.y += blob.vy * dt;
        blob.vx *= decay;
        blob.vy *= decay;
        // Curl: bend the velocity sideways for eddying motion.
        const curl = swirlAmount * 1.6 * blob.spin * dt * (1 - t);
        const nvx = blob.vx * Math.cos(curl) - blob.vy * Math.sin(curl);
        const nvy = blob.vx * Math.sin(curl) + blob.vy * Math.cos(curl);
        blob.vx = nvx;
        blob.vy = nvy;
        const wobble = Math.sin(blob.seed + blob.life * 5.5) * swirlAmount * 1.8 * t;
        const radius = blob.r * (1 + t * blob.grow);
        const alpha = blob.alpha * Math.pow(1 - t, 1.6);
        if (radius < 0.4 || alpha < 0.004) continue;
        const [r, g, b] = blob.color;
        const x = blob.x + wobble;
        const y = blob.y - wobble * 0.6;
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        const lift = s.theme === 'light' ? -0.18 * clamp(s.shading, 0, 1) : 0.22 * clamp(s.shading, 0, 1);
        const core = shade([r, g, b], lift);
        gradient.addColorStop(0, `rgba(${core[0]}, ${core[1]}, ${core[2]}, ${alpha})`);
        gradient.addColorStop(0.65, `rgba(${r}, ${g}, ${b}, ${alpha * 0.75})`);
        gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
        if (s.glow > 0) {
          const halo = ctx.createRadialGradient(x, y, 0, x, y, radius * 2.3);
          halo.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${alpha * 0.3 * s.glow})`);
          halo.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(x, y, radius * 2.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const moving = blobs.length > 0 || introT >= 0 || pointers.size > 0;
      if (moving && visible && !document.hidden) raf = requestAnimationFrame(frame);
      else last = 0;
    };

    const wake = () => {
      if (!raf && visible && !document.hidden) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    function trackPointer(id, x, y, held) {
      const existing = pointers.get(id);
      if (existing) {
        existing.x = x;
        existing.y = y;
        if (held !== undefined) existing.held = held;
        existing.ready = true;
      } else {
        pointers.set(id, { x, y, lastX: x, lastY: y, ready: true, held: held === true });
      }
      wake();
    }
const local = event => {
      if (settingsRef.current.contained && root.parentElement) {
        const rect = root.parentElement.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        if (x < 0 || y < 0 || x > rect.width || y > rect.height) return null;
        return { x, y };
      }
      return { x: event.clientX, y: event.clientY };
    };

    const onPointerMove = event => {
      if (event.pointerType === 'touch') return;
      const point = local(event);
      if (!point) return;
      trackPointer(`p${event.pointerId}`, point.x, point.y);
    };
    const onPointerDown = event => {
      if (event.pointerType === 'touch') return;
      const point = local(event);
      if (!point) return;
      trackPointer(`p${event.pointerId}`, point.x, point.y, true);
      if (settingsRef.current.clickSplash && !reduce) burst(point.x, point.y);
    };
    const onPointerUp = event => {
      const pointer = pointers.get(`p${event.pointerId}`);
      if (pointer) pointer.held = false;
    };
    const onTouchStart = event => {
      Array.from(event.changedTouches).forEach(touch => {
        const point = local(touch);
        if (!point) return;
        trackPointer(`t${touch.identifier}`, point.x, point.y, true);
        if (settingsRef.current.clickSplash && !reduce) burst(point.x, point.y);
      });
    };
    const onTouchMove = event => {
      Array.from(event.changedTouches).forEach(touch => {
        const point = local(touch);
        if (point) trackPointer(`t${touch.identifier}`, point.x, point.y);
      });
    };
    const onTouchEnd = event => {
      Array.from(event.changedTouches).forEach(touch => pointers.delete(`t${touch.identifier}`));
      wake();
    };
    const onLeave = () => {
      pointers.forEach((pointer, id) => {
        if (!pointer.held) pointers.delete(id);
      });
      wake();
    };
    const onVisibility = () => {
      if (!document.hidden) wake();
    };
    const onResize = () => {
      resize();
      wake();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize);

    const intersection = new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting);
      if (visible) wake();
    });
    intersection.observe(root);

    resize();
    wake();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
      intersection.disconnect();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={['splash-cursor', className].filter(Boolean).join(' ')}
      style={{ zIndex, ...style }}
      data-contained={contained ? '' : undefined}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="splash-cursor__canvas" />
    </div>
  );
}

// Small color helpers (module scope so the effect closure stays readable).
function hslToRgb(h, s, l) {
  const a = s * Math.min(l, 1 - l);
  const f = n => {
    const k = (n + h * 12) % 12;
    return l - a * Math.max(-1, Math.min(Math.min(k - 3, 9 - k), 1));
  };
  return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
}

function shade(rgb, amount) {
  const mix = value => (amount >= 0 ? value + (255 - value) * amount : value * (1 + amount));
  return [mix(rgb[0]), mix(rgb[1]), mix(rgb[2])].map(value => Math.round(clamp(value, 0, 255)));
}