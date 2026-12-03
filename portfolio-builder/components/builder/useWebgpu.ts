'use client';

import { useSyncExternalStore } from 'react';

// Shared WebGPU capability probe for the hero-background wrappers. The adapter request runs
// once per page session (its promise is cached at module level) because the answer never
// changes; listeners are notified when it settles, and the server snapshot reports false so
// no canvas is mounted during SSR. The real WebGPU entry point is feature-detected through a
// narrow cast because the DOM lib types do not include it.
interface WebgpuNavigator extends Navigator {
  gpu?: { requestAdapter: () => Promise<unknown> };
}

let webgpuSupport: Promise<boolean> | null = null;
let webgpuResult = false;
const listeners = new Set<() => void>();

const requestWebgpu = () => {
  if (!webgpuSupport) {
    const gpu = typeof navigator === 'undefined' ? undefined : (navigator as WebgpuNavigator).gpu;
    webgpuSupport = gpu
      ? gpu
          .requestAdapter()
          .then((adapter) => !!adapter)
          .catch(() => false)
      : Promise.resolve(false);
    webgpuSupport.then((value) => {
      webgpuResult = value;
      listeners.forEach((listener) => listener());
    });
  }
  return webgpuSupport;
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  requestWebgpu();
  return () => {
    listeners.delete(listener);
  };
};

export function useWebgpu(): boolean {
  return useSyncExternalStore(subscribe, () => webgpuResult, () => false);
}