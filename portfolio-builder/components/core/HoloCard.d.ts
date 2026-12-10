import React from 'react';

export type HoloCardPreset =
  | 'bursts'
  | 'stars'
  | 'shards'
  | 'cosmos'
  | 'rainbow'
  | 'swirl'
  | 'glitter'
  | 'gold';

export interface HoloCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Front artwork URL (same-origin or CORS-enabled). */
  image?: string;
  /** Back artwork URL; when set, click/Enter flips the card. */
  backImage?: string;
  /** Accessible description of the card. */
  alt?: string;
  /** Holo pattern on the card face. Default: 'bursts'. */
  preset?: HoloCardPreset;
  /** Colour of the metal under the print. Default: '#e2e6ec'. */
  foilColor?: string;
  /** How strongly the foil shows through the print (0..1). Default: 0.85. */
  intensity?: number;
  /** Size of the holo pattern; higher packs in more, smaller elements. Default: 1. */
  scale?: number;
  /** Brightness of the border glitter (0..1). Default: 0.8. */
  edgeSparkle?: number;
  /** Sparkling border width as a percentage of card width. Default: 4. */
  frame?: number;
  /** Strength of the glossy highlight (0..1). Default: 0.5. */
  glare?: number;
  /** Largest tilt in degrees as the pointer moves. Default: 14. */
  tiltMax?: number;
  /** How much the card lifts while hovered. Default: 1.04. */
  hoverScale?: number;
  /** Corner radius in px. Default: 14. */
  radius?: number;
  /** Card width in px; the height follows the image. Default: 320. */
  width?: number;
  /** Drift the light and tilt when nobody is hovering. Default: true. */
  idle?: boolean;
  /** Soft shadow under the card that follows the tilt. Default: true. */
  shadow?: boolean;
  className?: string;
}

declare const HoloCard: React.FC<HoloCardProps>;

export default HoloCard;