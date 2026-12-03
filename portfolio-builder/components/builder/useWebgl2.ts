'use client';

import { useSyncExternalStore } from 'react';

// Shared WebGL2 capability probe for the hero-background wrappers. The result never changes
// during a page session, so it is computed once and served through useSyncExternalStore with a
// no-op subscription; the server snapshot reports false so no canvas is mounted during SSR and
// the real answer arrives on the first client render.
let webgl2Support: boolean | null = null;
const getWebgl2 = () => {
  if (webgl2Support === null) {
    try {
      webgl2Support = typeof WebGL2RenderingContext !== 'undefined' && !!document.createElement('canvas').getContext('webgl2');
    } catch {
      webgl2Support = false;
    }
  }
  return webgl2Support;
};
const subscribeNoop = () => () => {};

export function useWebgl2(): boolean {
  return useSyncExternalStore(subscribeNoop, getWebgl2, () => false);
}