import type { CSSProperties } from 'react';

export type ParticlesShape = 'square' | 'ring' | 'sparkle' | 'circle';
export type ParticlesHoverEffect = 'parallax' | 'repel' | 'attract';
export type ParticlesDrift = 'up' | 'down' | 'forward' | 'none';

export interface ParticlesProps {
  /** How many particles there are. */
  particleCount?: number;
  /** How far the particles spread out from the center. */
  particleSpread?: number;
  /** Speed of the floating motion, twinkle and rotation. */
  speed?: number;
  /** Colors the particles are picked from. */
  particleColors?: string[];
  /** Base size of the particles. Nearer particles are drawn larger. */
  particleBaseSize?: number;
  /** How much particle sizes vary. 0 draws every particle at the base size in px. */
  sizeRandomness?: number;
  /** Shape of each particle. */
  shape?: ParticlesShape;
  /** Soft glow around each particle. */
  glow?: number;
  /** How much the particles flicker, from 0 to 1. */
  twinkle?: number;
  /** Blurs the nearest particles into soft bokeh, like a camera lens. */
  depthOfField?: number;
  /** Joins nearby particles with thin lines, like a constellation. */
  connections?: boolean;
  /** How close particles need to be to connect, in px. */
  connectionDistance?: number;
  /** Sends the particles drifting up like embers, down like snow, or toward you like a starfield. */
  drift?: ParticlesDrift;
  /** How fast the particles drift. */
  driftSpeed?: number;
  /** Lets the cursor move the particles. */
  moveParticlesOnHover?: boolean;
  /** Parallax shifts the whole field away from the cursor. Repel and attract push or pull nearby particles. */
  hoverEffect?: ParticlesHoverEffect;
  /** Strength of the hover effect. */
  particleHoverFactor?: number;
  /** Radius around the cursor that repel and attract reach, in px. */
  hoverRadius?: number;
  /** Clicking sends a burst of light rippling through the particles. */
  clickBurst?: boolean;
  /** Draws softer, slightly see-through particles. */
  alphaParticles?: boolean;
  /** Distance from the camera to the particles. Lower values feel closer and deeper. */
  cameraDistance?: number;
  /** Stops the slow rotation of the whole field. */
  disableRotation?: boolean;
  /** Picks a different particle layout. */
  variation?: number;
  /** Flies the particles in from the distance on mount. */
  intro?: boolean;
  /** Opacity of the whole effect. */
  opacity?: number;
  /** Draws the particles as ink for light backgrounds. */
  lightMode?: boolean;
  /** Freezes the animation. */
  paused?: boolean;
  /** Maximum device pixel ratio. Defaults to the screen's, capped at 2. */
  pixelRatio?: number;
  className?: string;
  style?: CSSProperties;
}

declare const Particles: (props: ParticlesProps) => JSX.Element;

export default Particles;