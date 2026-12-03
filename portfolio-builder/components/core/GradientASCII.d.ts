import type { CSSProperties } from 'react';

export interface GradientASCIIProps {
  /** Two to eight colors for the light, from the edge of the shadow to the brightest point. */
  colors?: string[];
  /** Shape of the light: horizon, pinch, rise, or eclipse. */
  shape?: 'horizon' | 'pinch' | 'rise' | 'eclipse';
  /** Characters from dimmest to brightest. */
  characters?: string;
  /** Height of each character cell in px. */
  cellSize?: number;
  /** Share of cells that show a character, from 0 to 1. */
  density?: number;
  /** How strongly the characters stand out from the gradient. */
  glyphOpacity?: number;
  /** Opacity of the gradient behind the characters. At 0 only the characters are left. */
  gradientOpacity?: number;
  /** Soft glow around the characters, from 0 to 1.5. */
  glow?: number;
  /** Share of characters drawn out of focus, from 0 to 1. */
  depthOfField?: number;
  /** How often characters swap with their neighbors in brightness, from 0 to 1. */
  flicker?: number;
  /** How soft the edges of the shape are, from 0 to 1. */
  softness?: number;
  /** Size of the shape, from 0.4 to 2.5. */
  scale?: number;
  /** How much the light wavers as it drifts, from 0 to 2. */
  flow?: number;
  /** Speed of the drift. 0 holds the shape still. */
  speed?: number;
  /** Strength of the film grain, from 0 to 0.4. */
  grain?: number;
  /** Picks a different drift and a different pattern of characters. */
  variation?: number;
  /** Scrambles the characters under the cursor as it moves. */
  mouseInteraction?: boolean;
  /** Size of the scrambled area around the cursor, relative to the container height. */
  scrambleRadius?: number;
  /** Wave sends a ring of scrambled characters out from the click, burst scrambles a patch. */
  clickEffect?: 'wave' | 'burst' | 'none';
  /** Fades the light in from its source while the characters decode. */
  intro?: boolean;
  /** Draws the gradient as a wash on light backgrounds, with characters a shade darker. */
  lightMode?: boolean;
  /** Font used for the characters. Monospaced fonts keep the grid even. */
  fontFamily?: string;
  /** Maximum device pixel ratio, capped at 2. */
  dpr?: number;
  className?: string;
  style?: CSSProperties;
}

declare function GradientASCII(props: GradientASCIIProps): JSX.Element;

export default GradientASCII;