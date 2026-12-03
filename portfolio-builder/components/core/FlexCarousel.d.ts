import React from 'react';

export type FlexCarouselPreset = 'liquid' | 'ribbon' | 'vortex' | 'arch';
export type FlexCarouselIntro = 'rise' | 'bloom' | 'spin' | 'deal' | 'none';
export type FlexCarouselFit = 'natural' | 'portrait' | 'square' | 'landscape';
export type FlexCarouselCurl = 'twist' | 'rise' | 'fall';

export interface FlexCarouselItem {
  src: string;
  alt?: string;
  title?: string;
  subtitle?: string;
}

export interface FlexCarouselProps {
  /** Images shown in the row. Default: 12 sample photos. */
  items?: FlexCarouselItem[];
  /** Starting shape of the invisible glass lens. Default: 'liquid'. */
  preset?: FlexCarouselPreset;
  /** Entrance once the images load. Default: 'rise'. */
  intro?: FlexCarouselIntro;
  /** Card shape: uncropped or fixed aspect. Default: 'natural'. */
  fit?: FlexCarouselFit;
  /** Card height as a fraction of the container height. Default: 0.5. */
  cardHeight?: number;
  /** Space between cards, in px. Default: 12. */
  gap?: number;
  /** Corner radius of the cards, in px. Default: 0. */
  radius?: number;
  /** Width of the invisible glass as a fraction of container width. Default: from preset. */
  lensWidth?: number;
  /** Height of the invisible glass as a fraction of container width. Default: from preset. */
  lensHeight?: number;
  /** Rotation of the glass in degrees. Default: from preset. */
  tilt?: number;
  /** Rounded rectangle (0) to perfect ellipse (1). Default: from preset. */
  roundness?: number;
  /** How far the row flexes at the glass edge. Default: from preset. */
  bend?: number;
  /** Width of the curved glass edge. Default: from preset. */
  reach?: number;
  /** Which way the ends of the row flex. Default: from preset. */
  curl?: FlexCarouselCurl;
  /** Rainbow splitting at the bent edge. Default: from preset. */
  dispersion?: number;
  /** Liquid stretch and wobble while moving (0..1). Default: from preset (off). */
  liquid?: number;
  /** Let the lens drift after the cursor like a loupe. Default: from preset. */
  followCursor?: boolean;
  /** How much cards shrink while the row moves fast (0..1). Default: 0.2. */
  squeeze?: number;
  /** Clicking a card centers and opens it; others part, bend melts, card grows. Default: true. */
  focusOnClick?: boolean;
  /** Advance one card at a time; pauses on hover/focus/interaction. Default: false. */
  autoplay?: boolean;
  /** Seconds between autoplay steps. Default: 4. */
  interval?: number;
  /** Show the centered card title above the row and a counter below. Default: true. */
  captions?: boolean;
  /** Let a vertical mouse wheel scroll the carousel while hovering. Default: true. */
  captureWheel?: boolean;
  /** Called whenever a different card reaches the center. */
  onChange?: (index: number, item: FlexCarouselItem) => void;
  /** Called when the centered card is clicked or Enter is pressed. */
  onSelect?: (index: number, item: FlexCarouselItem) => void;
  className?: string;
  style?: React.CSSProperties;
}

declare const FlexCarousel: React.FC<FlexCarouselProps>;

export default FlexCarousel;