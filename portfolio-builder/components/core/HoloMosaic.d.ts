export type HoloMosaicSpectrum = 'full' | 'warm' | 'cool' | 'pearl';
export type HoloMosaicFilter = 'none' | 'ascii' | 'dither';

export interface HoloMosaicProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Base color of the tiles. Set it to your page background; the seams show the page through. */
  color?: string;
  /** Tint of the metal where no color diffracts, and of the glints and sheen. */
  metalColor?: string;
  /** Range of colors the tiles split light into. */
  spectrum?: HoloMosaicSpectrum;
  /** Size of the tiles. */
  tileSize?: number;
  /** Width of the seams between tiles. */
  gap?: number;
  /** Corner radius of the tiles. */
  roundness?: number;
  /** How much the tile edges round off and catch the light. */
  bevel?: number;
  /** Rotation of the tile grid, in degrees. */
  rotation?: number;
  /** How differently each tile is etched. 0 keeps the color flowing, 1 gives every tile its own. */
  scatter?: number;
  /** How much the tiles lean in random directions. */
  tilt?: number;
  /** Size of the swirling color pattern. Higher makes it finer. */
  swirl?: number;
  /** Strength of the slow rings that roll through the color. */
  ripple?: number;
  /** How many color bands fit across the tiles. */
  bands?: number;
  /** Size of the light. Higher blends the color bands more softly. */
  softness?: number;
  /** Strength of the colors. */
  intensity?: number;
  /** Color saturation. 0 gives plain silver. */
  saturation?: number;
  /** Amount of tiny glints that sparkle as the light moves. */
  glitter?: number;
  /** Soft reflection of the light on the tiles. */
  sheen?: number;
  /** Strength of the film grain. */
  grain?: number;
  /** Speed of the drifting light and the moving color. */
  speed?: number;
  /** Picks a different pattern of tiles and color. */
  variation?: number;
  /** Redraws the effect as colored ASCII characters or as an ordered dither. */
  filter?: HoloMosaicFilter;
  /** Size of the characters or dither dots. */
  filterSize?: number;
  /** Fades the edges into the page, from 0 to 1. */
  fade?: number;
  /** Opacity of the whole effect. */
  opacity?: number;
  /** Flips the tiles in from the center when the effect first appears. */
  intro?: boolean;
  /** Lets the light follow the cursor and the tiles around it tilt toward it. */
  mouseInteraction?: boolean;
  /** How far the tiles around the cursor tilt. */
  mouseStrength?: number;
  /** Size of the area around the cursor that tilts. */
  mouseRadius?: number;
  /** Sends a wave of flipping tiles out from wherever you click. */
  flipOnClick?: boolean;
  /** Prints the colors like ink on pale tiles, for light backgrounds. */
  lightMode?: boolean;
  /** Freezes the animation. */
  paused?: boolean;
  /** Maximum device pixel ratio, capped at 2. */
  dpr?: number;
  className?: string;
}

declare const HoloMosaic: (props: HoloMosaicProps) => JSX.Element;

export default HoloMosaic;