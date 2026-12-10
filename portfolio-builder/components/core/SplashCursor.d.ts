import type { CSSProperties } from 'react';

export type SplashQuality = 'low' | 'medium' | 'high';

export interface SplashCursorProps {
  /** Palette the ink cycles through when rainbow is off. */
  colors?: string[];
  /** Cycles through the full spectrum instead of the palette. */
  rainbow?: boolean;
  /** How fast the colors shift while moving. 0 keeps one color per stroke. */
  colorSpeed?: number;
  /** How much ink each movement leaves behind. */
  intensity?: number;
  /** Width of the stroke and the splash. */
  size?: number;
  /** How hard the cursor pushes the fluid. */
  force?: number;
  /** Amount of curling eddies in the flow. */
  swirl?: number;
  /** How long the ink lingers before it fades. */
  trail?: number;
  /** How long the fluid keeps moving after the cursor stops. */
  momentum?: number;
  /** Depth shading on the ripples, 0–1. */
  shading?: number;
  /** Soft bloom around the brightest ink, 0–1. */
  glow?: number;
  /** Simulation detail. */
  quality?: SplashQuality;
  /** Bursts a splash where you click or tap. */
  clickSplash?: boolean;
  /** Plays a short stroke across the screen on mount. */
  intro?: boolean;
  /** Fills the parent element instead of the whole viewport. */
  contained?: boolean;
  /** Glowing ink ('dark') for dark backgrounds, absorbing ink ('light') for light ones. */
  theme?: 'dark' | 'light';
  /** Stacking order of the effect over your content. */
  zIndex?: number;
  className?: string;
  style?: CSSProperties;
}

declare function SplashCursor(props: SplashCursorProps): JSX.Element;

export default SplashCursor;