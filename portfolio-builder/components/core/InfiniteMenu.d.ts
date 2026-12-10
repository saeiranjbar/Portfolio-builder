import type { CSSProperties, ReactNode } from 'react';

export interface InfiniteMenuItem {
  image: string;
  title?: string;
  description?: string;
  link?: string;
}

export interface InfiniteMenuProps {
  items?: InfiniteMenuItem[];
  /** Number of tiles on the sphere (clamped 6–400). */
  count?: number;
  /** Tile size relative to the space around it. */
  tileSize?: number;
  /** Tile shape, 0 for squares to 1 for circles. */
  roundness?: number;
  /** How close the camera sits to the active tile at rest. */
  zoom?: number;
  /** How far the camera pulls back while dragging. 0 keeps it still. */
  pullBack?: number;
  /** How much the tiles stretch with fast motion. */
  stretch?: number;
  /** How long the sphere keeps spinning after release, 0–1. */
  inertia?: number;
  /** Seconds between automatic steps. 0 turns it off. */
  autoplay?: number;
  /** Show every tile except the active one in grayscale. */
  grayscale?: boolean;
  /** Fade the tiles around the active one toward the background, 0–1. */
  dim?: number;
  /** Spin the sphere into place on load. */
  intro?: boolean;
  /** Show the title, description and link button of the active item. */
  showInfo?: boolean;
  /** Replace the default title/description/button overlay. */
  renderInfo?: (item: InfiniteMenuItem, index: number, moving: boolean) => ReactNode;
  theme?: 'dark' | 'light';
  /** Background of the link button. */
  accentColor?: string;
  /** Background behind the sphere. Transparent by default. */
  backgroundColor?: string;
  /** Called when a new item settles in front. */
  onActiveChange?: (item: InfiniteMenuItem, index: number) => void;
  /** Called when the active tile or its button is clicked, or Enter is pressed. */
  onItemClick?: (item: InfiniteMenuItem, index: number) => void;
  className?: string;
  style?: CSSProperties;
}

declare function InfiniteMenu(props: InfiniteMenuProps): JSX.Element;

export default InfiniteMenu;