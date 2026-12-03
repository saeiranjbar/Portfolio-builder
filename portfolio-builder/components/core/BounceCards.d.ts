import type { CSSProperties } from 'react';

export interface BounceCardsImage {
  src: string;
  alt?: string;
}

export interface BounceCardsProps {
  /** Images for the cards, from left to right. */
  images?: Array<string | BounceCardsImage>;
  containerWidth?: number;
  containerHeight?: number;
  /** Width and height of each card in pixels. */
  cardSize?: number;
  /** Horizontal distance between cards in pixels. */
  spread?: number;
  /** Largest tilt in degrees; each card leans by a different share of it. */
  rotation?: number;
  /** Drops the outer cards by this many pixels so the fan curves. */
  arc?: number;
  /** Seconds before the first card pops in. */
  animationDelay?: number;
  /** Seconds between cards popping in. */
  animationStagger?: number;
  /** Overshoot of the pop-in spring, 0–1. */
  bounciness?: number;
  /** Spreads the cards apart on hover. */
  enableHover?: boolean;
  /** How far the other cards slide away from the hovered one, in pixels. */
  pushDistance?: number;
  /** Scale of the hovered card as it straightens and comes to the front. */
  hoverScale?: number;
  borderWidth?: number;
  borderColor?: string;
  /** Corner radius of the cards in pixels. */
  radius?: number;
  shadow?: boolean;
  /** Called with the card index on click or Enter; cards become focusable buttons. */
  onCardClick?: (index: number) => void;
  /** Optional custom positions such as "rotate(5deg) translate(-150px)". */
  transformStyles?: string[];
  className?: string;
  style?: CSSProperties;
}

export default function BounceCards(props: BounceCardsProps): JSX.Element;