import type { CSSProperties, ForwardRefExoticComponent, ReactNode, RefAttributes } from 'react';

export type ClickSparkShape = 'line' | 'streak' | 'dot' | 'star';
export type ClickSparkEasing = 'linear' | 'ease-in' | 'ease-out' | 'ease-in-out' | 'spring';

/** Imperative handle — call spark() to fire a burst from code. */
export interface ClickSparkHandle {
  /** Fire a burst at x/y px from the wrapper's top left; centers when omitted. */
  spark: (x?: number, y?: number) => void;
}

export interface ClickSparkProps {
  /** Spark color — pass a list to mix colors through each burst. */
  sparkColor?: string | string[];
  /** Look of each spark: dash, comet with fading tail, dot, or twinkling star. */
  shape?: ClickSparkShape;
  /** Number of sparks in each burst (clamped 1–64). */
  sparkCount?: number;
  /** Length of each spark in px. */
  sparkSize?: number;
  /** Thickness of each spark in px. */
  sparkWidth?: number;
  /** How far the sparks travel from the click, in px. */
  sparkRadius?: number;
  /** Length of a burst in ms (min 60). */
  duration?: number;
  /** How the sparks slow down as they fly out. Spring overshoots and settles. */
  easing?: ClickSparkEasing;
  /** Varies angle/length/speed of each spark, 0–1. 0 gives a perfect star. */
  randomness?: number;
  /** Pulls sparks down as they fly, 0–2. */
  gravity?: number;
  /** Angle the sparks fan across in degrees; 360 is a full circle. */
  spread?: number;
  /** Where a partial spread points in degrees; 0 is up, 90 is right. */
  direction?: number;
  /** Soft light around each spark, 0–1. */
  glow?: number;
  /** Adds a thin ring that expands from the click. */
  ring?: boolean;
  /** Draw sparks over content ('front') or behind it ('back'). */
  layer?: 'front' | 'back';
  /** Multiplies how far the sparks travel. */
  extraScale?: number;
  /** Stops new bursts. */
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
  /** Content to wrap — clicks anywhere inside it send sparks. */
  children?: ReactNode;
}

declare const ClickSpark: ForwardRefExoticComponent<ClickSparkProps & RefAttributes<ClickSparkHandle>>;

export default ClickSpark;