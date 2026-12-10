import type { CSSProperties, ReactNode } from 'react';

export type PixelCardVariant = 'default' | 'blue' | 'yellow' | 'pink';
export type PixelShape = 'square' | 'circle' | 'diamond';
export type PixelOrigin = 'center' | 'pointer';
export type PixelTrigger = 'hover' | 'click' | 'always';

export interface PixelCardProps {
  /** Ready-made palette (with its own gap/speed/noFocus). Any explicit prop overrides it. */
  variant?: PixelCardVariant;
  /** Pixel colors as an array or a comma-separated string; each pixel picks one at random. */
  colors?: string | string[];
  /** Color of the soft light that follows the cursor across the card. */
  glowColor?: string;
  /** Distance between pixels, in px. */
  gap?: number;
  /** Largest size a pixel grows to, in px. */
  pixelSize?: number;
  /** How fast the pixels twinkle, 0–100. 0 holds them still. */
  speed?: number;
  /** Shape of each pixel. */
  shape?: PixelShape;
  /** Where the reveal wave starts: the middle of the card, or wherever the pointer enters. */
  origin?: PixelOrigin;
  /** How long the reveal wave takes to sweep across the card, in ms. */
  revealDuration?: number;
  /** How much pixels near the cursor swell and brighten, 0–1. */
  spotlight?: number;
  /** Strength of the soft light under the pixels, 0–1. */
  glow?: number;
  /** Opacity of the pixels and glow, 0–1. */
  opacity?: number;
  /** Fades the pixels out toward the middle so they frame content, 0–1. */
  fade?: number;
  /** What turns the effect on: hover/focus, click toggling, or always on. */
  trigger?: PixelTrigger;
  /** Clicking sends a ripple of brighter pixels out from the click. */
  clickPulse?: boolean;
  /** Plays the reveal once when the card first scrolls into view. */
  intro?: boolean;
  /** Wait before the intro, in ms. Stagger it across a row of cards. */
  introDelay?: number;
  /** Stops keyboard focus from triggering the effect. Defaults to the variant's value. */
  noFocus?: boolean;
  /** Color theme of the card. */
  theme?: 'dark' | 'light';
  /** Corner radius of the card, in px. */
  radius?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

declare function PixelCard(props: PixelCardProps): JSX.Element;

export default PixelCard;