'use client';

import CrystalizedBall from '@/components/core/CrystalizedBall';
import DitherVeil from '@/components/core/DitherVeil';
import GlowCursor from '@/components/core/GlowCursor';
import { useWebgl2 } from './useWebgl2';

export function VisualEffect({ effect, src, color = '#8b5cf6', light = false, page = false }: { effect: 'crystalizedBall' | 'ditherVeil' | 'glowCursor'; src?: string; color?: string; light?: boolean; page?: boolean }) {
  const supported = useWebgl2();
  if (!supported) return null;
  if (effect === 'crystalizedBall') return <CrystalizedBall size={0.7} color={color} theme={light ? 'light' : 'dark'} />;
  if (effect === 'ditherVeil') return src ? <DitherVeil src={src} fit="cover" listenOnWindow={page} /> : null;
  return <GlowCursor color={color} theme={light ? 'light' : 'dark'} />;
}
