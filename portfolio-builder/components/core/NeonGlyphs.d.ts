export interface NeonGlyphsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Neon colors. Every column and row of glyphs picks one of them, up to 8. */
  colors?: string[];
  /** Characters the glyphs are drawn from. */
  characters?: string;
  /** Font used to draw the glyphs. A monospace font keeps them aligned in the grid. */
  fontFamily?: string;
  /** Size of each glyph cell in pixels, before perspective. */
  cellSize?: number;
  /** How many layers of glyphs the plane holds. 1 makes it a single flat sheet. */
  depth?: number;
  /** How far the top of the plane leans away, in degrees. */
  tilt?: number;
  /** How far the plane turns to the side, in degrees. */
  turn?: number;
  /** Rotation of the glyph grid within the plane, in degrees. */
  rotation?: number;
  /** Field of view in degrees. */
  perspective?: number;
  /** How much the plane slowly sways, so its layers drift past each other. */
  sway?: number;
  /** Speed of the floating glyphs. */
  speed?: number;
  /** Share of the plane filled with glyphs at any moment. */
  density?: number;
  /** Motion blur on the drifting glyphs. */
  trails?: number;
  /** Strength of the bloom around the glyphs. */
  glow?: number;
  /** How often glyphs flash white-hot. */
  flicker?: number;
  /** How fast the characters change. */
  scramble?: number;
  /** Overall brightness of the glyphs. */
  brightness?: number;
  /** Fades the edges into the page, splitting the colors slightly as they go. */
  fade?: number;
  /** How far the red and blue split apart toward the faded edges. */
  aberration?: number;
  /** Picks a different arrangement of columns, rows and colors. */
  variation?: number;
  /** Opacity of the whole effect. */
  opacity?: number;
  /** Lights the glyphs up from the center outward when the effect first appears. */
  intro?: boolean;
  /** Wakes up scrambling glyphs around the cursor. */
  mouseInteraction?: boolean;
  /** Sends a ring of bright, scrambling glyphs out from wherever you click. */
  burstOnClick?: boolean;
  /** Draws the glyphs as colored ink for light backgrounds. */
  lightMode?: boolean;
  /** Freezes the animation. */
  paused?: boolean;
  /** Maximum device pixel ratio, capped at 2. */
  dpr?: number;
  className?: string;
}

declare const NeonGlyphs: (props: NeonGlyphsProps) => JSX.Element;

export default NeonGlyphs;