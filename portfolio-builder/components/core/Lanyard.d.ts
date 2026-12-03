import type { CSSProperties, ReactElement } from 'react';

export interface LanyardProps {
  /** Image URL printed on the front of the card. */
  frontImage?: string;
  /** Image URL printed on the back. Falls back to frontImage, then to a blank card. */
  backImage?: string;
  imageFit?: 'cover' | 'contain';
  cardColor?: string;
  orientation?: 'portrait' | 'landscape';
  finish?: 'glossy' | 'matte' | 'holographic' | 'metallic';
  /** Roundness of the card corners, 0 square to 1 very round. */
  cornerRadius?: number;
  /** Height of the card as a fraction of the container height. */
  size?: number;
  anchor?: 'left' | 'center' | 'right';
  /** How far below the top edge the card hangs, 0 short band to 1 long. */
  strapLength?: number;
  strapImage?: string;
  strapColor?: string;
  strapWidth?: number;
  metal?: 'graphite' | 'silver' | 'gold';
  gravity?: number;
  damping?: number;
  elasticity?: number;
  breeze?: number;
  interactive?: boolean;
  intro?: boolean;
  className?: string;
  style?: CSSProperties;
}

declare function Lanyard(props: LanyardProps): ReactElement;

export default Lanyard;