import type { CSSProperties } from 'react';

export type AeroShardsPlacement = 'full' | 'left' | 'right' | 'center';
export type AeroShardsMaterial = 'chrome' | 'glass';
export type AeroShardsMarkers = 'plus' | 'dots' | 'none';

export interface AeroShardsProps {
  /** Main color of the shards. */
  shardColor?: string;
  /** Color of the light the shards catch, their rim light and the markers. */
  accentColor?: string;
  /** Fills the canvas behind the shards. Transparent lets the page show through. */
  backgroundColor?: string;
  /** Draws the shards as soft tinted glass for light backgrounds. */
  lightMode?: boolean;
  /** Where the ribbons flow: across the whole view, down one side, or in a ring around the center. */
  placement?: AeroShardsPlacement;
  /** Surface of the shards: thick glass that catches light along its edges, or polished chrome. */
  material?: AeroShardsMaterial;
  /** Survey markers floating at each depth. A few blink, and the one nearest the cursor gets a target frame. */
  markers?: AeroShardsMarkers;
  /** Number of shards across all the ribbons. */
  count?: number;
  /** Size of the shards. */
  shardSize?: number;
  /** Width of the ribbons. */
  spread?: number;
  /** How much the ribbons twist along their length. */
  twist?: number;
  /** How much the ribbons ripple like silk. */
  billow?: number;
  /** How fast the shards flow. */
  speed?: number;
  /** Zoom of the whole scene. */
  scale?: number;
  /** How soft the farther ribbons get. 0 keeps everything sharp. */
  depthOfField?: number;
  /** Soft bloom around the brightest glints. */
  glow?: number;
  /** Film grain on the shards. 0 turns it off. */
  grain?: number;
  /** Fades everything out toward the edges of the frame. 0 runs edge to edge. */
  vignette?: number;
  /** The ribbons draw in from the left, front to back, on mount. */
  intro?: boolean;
  /** The cursor parts the shards it passes through and leans the camera toward it. */
  mouseInteraction?: boolean;
  /** How strongly the cursor parts the shards. */
  mouseStrength?: number;
  /** Clicking sends a ring of light out through every depth, flipping the shards it passes. */
  pulseOnClick?: boolean;
  /** Pressing and holding gathers nearby shards into a swirl that scatters back on release. */
  holdToGather?: boolean;
  /** How far the camera leans toward the cursor. */
  parallax?: number;
  /** Freezes the flow. */
  paused?: boolean;
  /** Maximum device pixel ratio of the canvas. */
  dpr?: number;
  /** Called if WebGPU is unavailable or fails, so you can show a fallback. */
  onError?: (error: Error) => void;
  className?: string;
  style?: CSSProperties;
}

declare const AeroShards: (props: AeroShardsProps) => JSX.Element;

export default AeroShards;