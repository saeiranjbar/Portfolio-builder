import type { HTMLAttributes, ReactNode, RefAttributes, ForwardRefExoticComponent } from 'react';

export interface CardSwapItem {
  title?: string;
  image?: string;
  /** Optional leading badge icon (a React node). */
  icon?: ReactNode;
  alt?: string;
}

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  customClass?: string;
}

/** Wrapper for custom card content; gives it the deck's tile style. */
export declare const Card: ForwardRefExoticComponent<CardProps & RefAttributes<HTMLDivElement>>;

/** Imperative controls exposed through a ref. */
export interface CardSwapHandle {
  next: () => void;
  prev: () => void;
}

export interface CardSwapProps {
  /** Cards to show when no children are passed. Sample cards are used otherwise. */
  items?: CardSwapItem[];
  /** Your own cards. Wrap each one in the exported Card to get the matching tile style. */
  children?: ReactNode;
  /** Width of each card, in px. */
  width?: number;
  /** Height of each card, in px. */
  height?: number;
  /** Horizontal step between stacked cards, in px. */
  cardDistance?: number;
  /** Vertical step between stacked cards, in px. */
  verticalDistance?: number;
  /** How far back each card sits, in px. More depth makes the cards behind smaller. */
  depth?: number;
  /** Slant of the cards, in degrees. */
  skewAmount?: number;
  /** How many cards show in the stack. Extra cards wait hidden at the back. */
  visibleCards?: number;
  /** Time between swaps, in ms. */
  delay?: number;
  /** Sends the front card to the back on a timer. */
  autoplay?: boolean;
  /** Pauses the timer while the cursor is over a card. */
  pauseOnHover?: boolean;
  /** Lets people drag or fling the front card to send it to the back. */
  draggable?: boolean;
  /** Speed of the swap animation. */
  speed?: number;
  /** How much the cards overshoot as they settle, 0–1. */
  bounce?: number;
  /** How much the stack shifts in depth as the cursor moves, 0–1. */
  parallax?: number;
  /** How much the stack fans out while hovered. */
  hoverSpread?: number;
  /** How much the cards behind fade back, 0–1. */
  dim?: number;
  /** Corner radius of the cards, in px. */
  cardRadius?: number;
  /** Fans the cards out from the front one on mount. */
  intro?: boolean;
  /** Color theme of the cards. */
  theme?: 'dark' | 'light';
  /** Called when a card is clicked. Clicking a card behind also brings it to the front. */
  onCardClick?: (index: number) => void;
  /** Called with the index of the new front card after each swap. */
  onChange?: (index: number) => void;
  className?: string;
}

declare const CardSwap: ForwardRefExoticComponent<CardSwapProps & RefAttributes<CardSwapHandle>>;

export default CardSwap;