import type { CSSProperties } from 'react';

export interface LightfallProps {
  /** Colors of the falling streaks, up to 8. Each streak picks one. */
  colors?: string[];
  /** Color of the soft light glowing at the top, where the streaks come from. */
  backgroundColor?: string;
  /** How fast the streaks fall. */
  speed?: number;
  /** Layers of streaks, from 1 to 16. More layers fill the tunnel. */
  streakCount?: number;
  /** Thickness of the streaks. */
  streakWidth?: number;
  /** Length of the glowing tails. */
  streakLength?: number;
  /** How closely the streaks follow each other down the tunnel. */
  density?: number;
  /** How much the streaks flicker, from 0 to 1. */
  twinkle?: number;
  /** Overall brightness. */
  glow?: number;
  /** Brightness of the soft light at the top. 0 turns it off. */
  backgroundGlow?: number;
  /** How white-hot the leading tips burn, from 0 to 1. */
  headGlow?: number;
  /** Dims streaks deep in the tunnel so the near ones stand out. */
  depth?: number;
  /** Soft glow around the brightest tips. */
  bloom?: number;
  /** Field of view into the tunnel. Higher values zoom further in. */
  zoom?: number;
  /** Opacity of the whole effect. */
  opacity?: number;
  /** The cursor bends the falling light like a lens and brightens the streaks near it. */
  mouseInteraction?: boolean;
  /** How much the cursor brightens nearby streaks. */
  mouseStrength?: number;
  /** Reach of the cursor light. */
  mouseRadius?: number;
  /** How long the cursor light takes to catch up, in seconds. 0 follows instantly. */
  mouseDampening?: number;
  /** How strongly the cursor bends the streaks. */
  lens?: number;
  /** Holding the pointer down speeds the streaks up into warp trails. */
  holdToWarp?: boolean;
  /** The light arrives at warp speed and slows to a steady fall. */
  intro?: boolean;
  /** Fades the edges into the page, from 0 to 1. */
  fade?: number;
  /** Draws the streaks as colored light on a white background. */
  lightMode?: boolean;
  /** CSS blend mode for the canvas, such as screen or lighten. */
  mixBlendMode?: string;
  /** Freezes the animation. */
  paused?: boolean;
  /** Maximum device pixel ratio, capped at 2. */
  dpr?: number;
  className?: string;
  style?: CSSProperties;
}

declare const Lightfall: (props: LightfallProps) => JSX.Element;

export default Lightfall;