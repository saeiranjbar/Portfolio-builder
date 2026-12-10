import type { CSSProperties } from 'react';

export interface StrandsProps {
  /** Strand colors, in role order (red edge → orange → amber → warm white core → cyan → blue → deep blue). Fewer colors are spread across the roles. */
  colors?: string[];
  /** Strands inside the bulge of light, 1–3. */
  count?: number;
  /** How fast the light turns. 0 holds it still. */
  speed?: number;
  /** How tall the arch rises and how deeply the ribbon curves. */
  amplitude?: number;
  /** How tightly the ribbon twists along its length. */
  waviness?: number;
  /** How lively the light is on its own, 0–1. 0 rests as a calm white line. */
  energy?: number;
  /** How thick the edges of the light are. */
  thickness?: number;
  /** How wide the ribbon opens, fanning its colors out. */
  spread?: number;
  /** Strength of the soft glow around the light. */
  glow?: number;
  /** How quickly the light fades toward the sides of the orb. */
  taper?: number;
  /** Overall brightness of the light. */
  intensity?: number;
  /** Color saturation of the light. 0 is greyscale. */
  saturation?: number;
  /** Rotates the colors around the color wheel, 0–1. */
  hueShift?: number;
  /** Width of the light. */
  scale?: number;
  /** Shows the glass orb; off for the light on its own. */
  glass?: boolean;
  /** Size of the glass orb. */
  glassSize?: number;
  /** How strongly the edge of the glass bends the light. */
  refraction?: number;
  /** Brightness of the glass rim and the light it catches. */
  rim?: number;
  /** Amount of rainbow color separation along the edge of the glass. */
  dispersion?: number;
  /** Animates the orb as if hearing someone speak. */
  listening?: boolean;
  /** Drives the orb from an external audio level 0–1. Overrides listening. */
  level?: number;
  /** The light tilts toward the cursor and stirs as it gets close. */
  interactive?: boolean;
  /** Clicking sends a burst of motion through the light. */
  clickPulse?: boolean;
  /** Orb fades in and the light unfolds from the center on first render. */
  intro?: boolean;
  /** For light pages: frosted white glass with deeper strand colors. */
  lightMode?: boolean;
  /** Overall opacity. */
  opacity?: number;
  /** Highest pixel ratio the canvas renders at. */
  maxDevicePixelRatio?: number;
  className?: string;
  style?: CSSProperties;
}

declare function Strands(props: StrandsProps): JSX.Element;

export default Strands;