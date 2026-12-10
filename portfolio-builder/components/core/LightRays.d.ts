import type { CSSProperties, ReactElement } from 'react';
export type RaysOrigin = 'top-center' | 'top-left' | 'top-right' | 'left' | 'right' | 'bottom-center' | 'bottom-left' | 'bottom-right';
declare function LightRays(props: { raysColor?: string; raysOrigin?: RaysOrigin; lightMode?: boolean; followMouse?: boolean; raysSpeed?: number; className?: string; style?: CSSProperties }): ReactElement;
export default LightRays;
