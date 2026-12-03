'use client';

import React from 'react';
import { animate, motionValue, type MotionValue } from 'motion';
import { threeEffect } from 'motion/three';
import * as THREE from 'three/webgpu';
import {
  attribute,
  cos,
  float,
  mix,
  positionLocal,
  sin,
  time,
  uniform,
  vec2,
  vec3,
} from 'three/tsl';

// Opt-in particle intro: the gallery photos start as particles (a globe), settle into
// the collage, then the real grid is shown. It replays every time the gallery scrolls
// into view. Without the enabled flag, without WebGPU, or with reduced motion, the plain
// grid is shown and nothing is drawn.

const COLUMNS = 160;
const CELL = 256; // px per photo cell in the collage

type Collage = { width: number; height: number; pixels: Uint8ClampedArray };

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Could not load ${url}`));
    image.src = url;
  });
}

// Draws every photo into one grid (cover-fitted per cell) so the particles can take
// their colours from it. A cross-origin image without CORS makes getImageData throw.
// Uses the gallery's column count, so each photo forms in the cell the grid gives it.
async function buildCollage(urls: string[], columns: number): Promise<Collage> {
  const cols = Math.max(1, Math.min(columns, urls.length));
  const rows = Math.ceil(urls.length / cols);
  const canvas = document.createElement('canvas');
  canvas.width = cols * CELL;
  canvas.height = rows * CELL;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('2D canvas is not available');

  const images = await Promise.all(urls.map(loadImage));
  images.forEach((image, index) => {
    const cellX = (index % cols) * CELL;
    const cellY = Math.floor(index / cols) * CELL;
    const scale = Math.max(CELL / image.naturalWidth, CELL / image.naturalHeight);
    const width = image.naturalWidth * scale;
    const height = image.naturalHeight * scale;
    context.drawImage(image, cellX + (CELL - width) / 2, cellY + (CELL - height) / 2, width, height);
  });

  const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
  return { width: canvas.width, height: canvas.height, pixels: data };
}

// 0 = particles sit on their photo cell, 1 = particles sit on the globe.
const createGlobeUniform = () => uniform(1);
type GlobeUniform = ReturnType<typeof createGlobeUniform>;

function createParticles(collage: Collage, globe: GlobeUniform) {
  const imageAspect = collage.width / collage.height;
  const rows = Math.round(COLUMNS / imageAspect);
  const count = COLUMNS * rows;
  const imagePositions = new Float32Array(count * 3);
  const globePositions = new Float32Array(count * 3);
  const colours = new Float32Array(count * 3);
  const phases = new Float32Array(count);
  const speeds = new Float32Array(count);
  const colour = new THREE.Color();

  for (let index = 0; index < count; index++) {
    const column = index % COLUMNS;
    const row = Math.floor(index / COLUMNS);
    const sampleX = Math.min(collage.width - 1, Math.floor(((column + 0.5) / COLUMNS) * collage.width));
    const sampleY = Math.min(collage.height - 1, Math.floor(((row + 0.5) / rows) * collage.height));
    const pixel = (sampleY * collage.width + sampleX) * 4;
    const offset = index * 3;

    colour.setRGB(
      collage.pixels[pixel] / 255,
      collage.pixels[pixel + 1] / 255,
      collage.pixels[pixel + 2] / 255,
      THREE.SRGBColorSpace,
    );
    colours[offset] = colour.r;
    colours[offset + 1] = colour.g;
    colours[offset + 2] = colour.b;
    phases[index] = Math.random() * Math.PI * 2;
    speeds[index] = 0.7 + Math.random() * 0.35;
  }

  // One unit quad per particle; instanced attributes below place each copy.
  const quad = new THREE.PlaneGeometry(1, 1);
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.setAttribute('position', quad.getAttribute('position'));
  geometry.setAttribute('uv', quad.getAttribute('uv'));
  geometry.setIndex(quad.getIndex());
  geometry.instanceCount = count;
  geometry.setAttribute('imagePosition', new THREE.InstancedBufferAttribute(imagePositions, 3));
  geometry.setAttribute('globePosition', new THREE.InstancedBufferAttribute(globePositions, 3));
  geometry.setAttribute('colour', new THREE.InstancedBufferAttribute(colours, 3));
  geometry.setAttribute('phase', new THREE.InstancedBufferAttribute(phases, 1));
  geometry.setAttribute('speed', new THREE.InstancedBufferAttribute(speeds, 1));

  const imagePosition = attribute('imagePosition', 'vec3');
  const spherePosition = attribute('globePosition', 'vec3');
  const phase = attribute('phase', 'float');
  const speed = attribute('speed', 'float');
  const particleSize = uniform(new THREE.Vector2(0.01, 0.01));
  const turbulence = vec3(
    sin(time.mul(speed.add(0.6)).add(phase)).mul(0.045),
    cos(time.mul(speed.add(0.37)).add(phase.mul(1.71))).mul(0.035),
    sin(time.mul(speed.add(0.22)).add(phase.mul(2.13))).mul(0.045),
  );
  const material = new THREE.MeshBasicNodeMaterial({ toneMapped: false });
  material.colorNode = attribute('colour', 'vec3');
  const globeFactor = float(globe);
  const particleCenter = mix(imagePosition, spherePosition.add(turbulence), globeFactor);
  material.positionNode = particleCenter.add(vec3(positionLocal.xy.mul(vec2(particleSize)), 0));

  return {
    imageAspect,
    columns: COLUMNS,
    rows,
    particleSize,
    object: new THREE.Mesh(geometry, material),
  };
}

type Particles = ReturnType<typeof createParticles>;

// Positions the particles for the current viewport: the collage on the left-to-right
// plane, and a Fibonacci sphere for the globe state.
function layoutParticles(particles: Particles, aspect: number, globeYaw: number) {
  const { columns, object, particleSize, rows } = particles;
  // The collage fills the whole box the real grid occupies (aspect = box width / height),
  // so the grid does not change size when the particles hand over to it.
  const imageHalfWidth = aspect;
  const imageHalfHeight = 1;
  const globeRadius = Math.min(0.58, aspect * 0.82);
  const position = object.geometry.getAttribute('imagePosition');
  const sphere = object.geometry.getAttribute('globePosition');
  const yawCos = Math.cos(globeYaw);
  const yawSin = Math.sin(globeYaw);
  const tilt = -0.28;

  for (let index = 0; index < position.count; index++) {
    const column = index % columns;
    const row = Math.floor(index / columns);
    const x = (column + 0.5) / columns;
    const y = (row + 0.5) / rows;
    const sphereY = 1 - (index / Math.max(position.count - 1, 1)) * 2;
    const ringRadius = Math.sqrt(Math.max(0, 1 - sphereY * sphereY));
    const angle = index * 2.39996323;
    const sphereX = Math.cos(angle) * ringRadius;
    const sphereZ = Math.sin(angle) * ringRadius;
    const spunX = sphereX * yawCos + sphereZ * yawSin;
    const spunZ = -sphereX * yawSin + sphereZ * yawCos;

    position.setXYZ(index, (x - 0.5) * imageHalfWidth * 2, (0.5 - y) * imageHalfHeight * 2, 0);
    sphere.setXYZ(
      index,
      spunX * globeRadius,
      (sphereY * Math.cos(tilt) - spunZ * Math.sin(tilt)) * globeRadius,
      (sphereY * Math.sin(tilt) + spunZ * Math.cos(tilt)) * globeRadius,
    );
  }

  position.needsUpdate = true;
  sphere.needsUpdate = true;
  particleSize.value.set((imageHalfWidth * 2) / columns * 1.01, (imageHalfHeight * 2) / rows * 1.01);
}

type Stage = {
  renderer: THREE.WebGPURenderer;
  scene: THREE.Scene;
  camera: THREE.OrthographicCamera;
  globeValue: MotionValue<number>;
  resizeObserver: ResizeObserver;
};

export function GalleryParticleIntro({
  images,
  children,
  enabled,
  columns = 2,
}: {
  images: { url: string }[];
  children: React.ReactNode;
  enabled: boolean;
  columns?: number;
}) {
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const gridRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  // Key the effect on the URL list, not the array identity, so re-renders don't restart it.
  const urlKey = JSON.stringify(images.map((image) => image.url));

  // Layout effect: runs before the browser paints, so a gallery already on screen at mount
  // is covered in the same frame instead of showing its tiles for a moment.
  React.useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const grid = gridRef.current;
    const canvas = canvasRef.current;
    const urls: string[] = JSON.parse(urlKey);
    if (!enabled || !wrap || !grid || !canvas || urls.length === 0) return;
    if (!('gpu' in navigator)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let disposed = false;
    let playing = false;
    let current: { stop: () => void } | null = null;

    // The real grid sits inside the wrapper. The canvas is placed exactly over its box so
    // the particles take the grid's shape and size.
    const measured = (grid.firstElementChild as HTMLElement | null) ?? grid;
    const placeCanvas = () => {
      canvas.style.left = `${measured.offsetLeft}px`;
      canvas.style.top = `${measured.offsetTop}px`;
      canvas.style.width = `${Math.max(measured.offsetWidth, 1)}px`;
      canvas.style.height = `${Math.max(measured.offsetHeight, 1)}px`;
    };
    placeCanvas();

    // Builds the renderer once, ahead of the first play, so the intro can start the
    // moment the gallery is in view. Bails out if the effect was torn down meanwhile.
    const init = async (): Promise<Stage | null> => {
      const collage = await buildCollage(urls, columns);
      if (disposed) return null;

      const renderer = new THREE.WebGPURenderer({ canvas, antialias: true });
      await renderer.init();
      if (disposed) {
        renderer.dispose();
        return null;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const globe = createGlobeUniform();
      const globeValue = motionValue(1);
      threeEffect(globe, { value: globeValue });
      const globeYaw = Math.random() * Math.PI * 2;
      const particles = createParticles(collage, globe);
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0xffffff);
      scene.add(particles.object);
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
      camera.position.z = 4;

      const resize = () => {
        placeCanvas();
        const width = Math.max(measured.offsetWidth, 1);
        const height = Math.max(measured.offsetHeight, 1);
        const aspect = width / height;
        renderer.setSize(width, height, false);
        camera.left = -aspect;
        camera.right = aspect;
        camera.top = 1;
        camera.bottom = -1;
        camera.updateProjectionMatrix();
        layoutParticles(particles, aspect, globeYaw);
      };
      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(measured);
      resize();

      return { renderer, scene, camera, globeValue, resizeObserver };
    };

    const stagePromise = init().catch(() => null);
    let stage: Stage | null = null;
    void stagePromise.then((resolved) => {
      stage = resolved;
    });

    // Covers the grid synchronously, before the browser paints, so the real photos never
    // flash in the first frame. The intro always starts from the particle globe state.
    const play = async () => {
      if (playing || disposed) return;
      playing = true;
      canvas.style.opacity = '1';
      canvas.style.display = 'block';
      grid.style.visibility = 'hidden';

      try {
        const ready = await stagePromise;
        if (!ready || disposed) return;
        const { renderer, scene, camera, globeValue } = ready;
        globeValue.set(1);
        renderer.setAnimationLoop(() => renderer.render(scene, camera));

        const settle = animate(globeValue, 0, {
          type: 'spring',
          stiffness: 55,
          damping: 16,
          mass: 1,
          delay: 0.6,
        });
        current = settle;
        await settle.finished;
        if (disposed) return;
        await animate(canvas, { opacity: 0 }, { duration: 0.5 }).finished;
      } catch {
        // Any failure (tainted image, lost device, etc.) falls through to the plain grid.
      } finally {
        stage?.renderer.setAnimationLoop(null);
        if (!disposed) {
          canvas.style.display = 'none';
          grid.style.visibility = '';
        }
        current = null;
        playing = false;
      }
    };

    // Stays attached for the whole mount, so the intro replays every time the gallery
    // comes back into view, not only the first time. The root margin starts the cover
    // slightly before the first pixel of the grid reaches the viewport, so no tile is
    // visible before the particles take over.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void play();
    }, { rootMargin: '0px 0px 160px 0px', threshold: 0 });
    observer.observe(wrap);

    // Same test as the observer, applied synchronously for a gallery already in range.
    const rect = wrap.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < window.innerHeight + 160) void play();

    return () => {
      disposed = true;
      observer.disconnect();
      current?.stop();
      grid.style.visibility = '';
      canvas.style.display = 'none';
      void stagePromise.then((resolved) => {
        if (!resolved) return;
        resolved.resizeObserver.disconnect();
        resolved.renderer.setAnimationLoop(null);
        resolved.renderer.dispose();
      });
    };
  }, [enabled, urlKey, columns]);

  return (
    <div ref={wrapRef} className="relative w-full">
      <div ref={gridRef}>{children}</div>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{ display: 'none', background: '#fff' }}
      />
    </div>
  );
}
