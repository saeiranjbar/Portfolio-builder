export interface LineSpiralProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Line colors. They flow along the lines as the tunnel moves. */
  colors?: string[];
  /** How quickly the colors change along the depth of the tunnel. */
  colorSpread?: number;
  /** How fast the colors cycle on their own. */
  colorSpeed?: number;
  /** Number of lines in each layer. */
  lines?: number;
  /** Number of line layers at different depths, from 1 to 4. */
  layers?: number;
  /** How tightly the lines wind around the center. */
  twist?: number;
  /** Which way the lines curl and turn. */
  direction?: 'clockwise' | 'counterclockwise';
  /** How fast you travel through the tunnel. Negative values travel backwards. */
  speed?: number;
  /** Rotation speed of the spiral. Inner layers turn faster than outer ones. */
  spin?: number;
  /** Line thickness. */
  thickness?: number;
  /** How much the lines ripple as they wind inward. */
  warp?: number;
  /** Strength of the bright streaks that race along the lines. */
  streaks?: number;
  /** How far into the tunnel the lines stay visible before fading out. */
  depth?: number;
  /** Softens the lines closest to the viewer, like a shallow depth of field. */
  blur?: number;
  /** Strength of the bloom around the brightest lines. */
  glow?: number;
  /** Overall brightness of the lines. */
  brightness?: number;
  /** Amount of film grain. */
  grain?: number;
  /** Fades the edges into the page, from 0 to 1. */
  fade?: number;
  /** Picks a different arrangement of lines, colors and streaks. */
  variation?: number;
  /** Opacity of the whole effect. */
  opacity?: number;
  /** Lines emerge from the center and rush outward when the effect first appears. */
  intro?: boolean;
  /** Lines near the cursor brighten and gently bend in its wake, then settle back. */
  mouseInteraction?: boolean;
  /** How strongly the lines react to the cursor. */
  mouseStrength?: number;
  /** A click sends a wave of light out of the tunnel and briefly speeds everything up. */
  clickBurst?: boolean;
  /** Draws the lines as ink for light backgrounds. */
  lightMode?: boolean;
  /** Freezes the animation. */
  paused?: boolean;
  /** Maximum device pixel ratio, capped at 2. */
  dpr?: number;
  className?: string;
}

declare const LineSpiral: (props: LineSpiralProps) => JSX.Element;

export default LineSpiral;