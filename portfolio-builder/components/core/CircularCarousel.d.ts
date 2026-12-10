import React from 'react';

export type CircularCarouselPreset = 'cylinder' | 'orbit' | 'wheel' | 'panorama';
export type CircularCarouselIntro = 'assemble' | 'rise' | 'spin' | 'none';
export type CircularCarouselAutoplay = 'drift' | 'step' | 'off';
export type CircularCarouselDirection = 'left' | 'right';

export interface CircularCarouselItem {
  src: string;
  alt?: string;
  title?: string;
  subtitle?: string;
}

export interface CircularCarouselProps {
  /** Images placed around the ring. Default: 10 sample photos. */
  items?: CircularCarouselItem[];
  /** Shape of the ring. Default: 'cylinder'. */
  preset?: CircularCarouselPreset;
  /** Entrance once the images load. Default: 'rise'. */
  intro?: CircularCarouselIntro;
  /** Card width in px; the ring scales down to fit its container. Default: 220. */
  cardWidth?: number;
  /** Card width divided by its height. Default: 1. */
  aspectRatio?: number;
  /** Space between neighbouring cards, in px. Default: 25. */
  gap?: number;
  /** How far the cards bend to follow the ring (0..1). Default: from preset. */
  curve?: number;
  /** Camera angle in degrees; negative looks down onto the ring. Default: from preset. */
  tilt?: number;
  /** Camera distance in px; lower exaggerates depth. Default: from preset. */
  perspective?: number;
  /** Continuous drift, one-card steps, or manual only. Default: 'drift'. */
  autoplay?: CircularCarouselAutoplay;
  /** Drift speed in degrees per second. Default: 14. */
  speed?: number;
  /** Seconds between moves in step mode. Default: 3. */
  interval?: number;
  /** Which way the front cards travel. On the wheel, left means up. Default: 'left'. */
  direction?: CircularCarouselDirection;
  /** Grab and throw the ring with mouse, finger or horizontal trackpad scroll. Default: true. */
  draggable?: boolean;
  /** How long a throw keeps gliding (0..1). Default: 0.6. */
  momentum?: number;
  /** Settle on a card whenever the ring comes to rest. Default: true. */
  snap?: boolean;
  /** Ease the ring to a stop while the pointer is over it. Default: true. */
  pauseOnHover?: boolean;
  /** Clicking a card turns it to the front. Default: true. */
  focusOnClick?: boolean;
  /** How much the camera leans toward the pointer (0..1). Default: 0.3. */
  parallax?: number;
  /** How much the ring swells outward when it spins fast (0..1). Default: 0.5. */
  stretch?: number;
  /** How strongly cards fade into fadeColor as they turn away (0..1). Default: 0.55. */
  depthFade?: number;
  /** Color distant cards fade toward. Default: '#000000'. */
  fadeColor?: string;
  /** Brightness of the inside faces seen through the back of the ring (0..1). Default: 0.6. */
  innerShade?: number;
  /** Corner radius of the cards, in px. Default: 12. */
  cornerRadius?: number;
  /** Show the front card title, subtitle and position under the ring. Default: false. */
  captions?: boolean;
  /** Called when a different card reaches the front. */
  onChange?: (index: number) => void;
  /** Called when a card is clicked, or when Enter is pressed. */
  onItemClick?: (item: CircularCarouselItem, index: number) => void;
  className?: string;
  style?: React.CSSProperties;
}

declare const CircularCarousel: React.FC<CircularCarouselProps>;

export default CircularCarousel;