'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { usePortfolioStore } from '@/lib/store';
import { resolveSectionMotion } from '@/lib/motion';
import type { SectionAnimationSettings } from '@/lib/types';

const DURATION: Record<'slow' | 'normal' | 'fast', number> = { slow: 1.1, normal: 0.7, fast: 0.45 };

// Must match HIDDEN_STATE in lib/motion.ts so preview and exported page agree.
const HIDDEN: Record<string, Record<string, number | string>> = {
  fade: { opacity: 0 },
  'fade-up': { opacity: 0, y: 28 },
  scale: { opacity: 0, scale: 0.94 },
  'slide-left': { opacity: 0, x: -48 },
  'slide-right': { opacity: 0, x: 48 },
  'blur-in': { opacity: 0, filter: 'blur(12px)' },
};

// Scroll-reveal wrapper for one preview section. Portfolio-level motion
// settings come from the store; each section overrides via section.animation.
// Renders plain children when there is nothing to do (disabled, 'none', or
// the visitor asked for reduced motion).
export function SectionMotion({ animation, children }: { animation?: SectionAnimationSettings; children: React.ReactNode }) {
  const motionSettings = usePortfolioStore((s) => s.portfolio.motion);
  const reduceMotion = useReducedMotion();
  const resolved = reduceMotion ? null : resolveSectionMotion(motionSettings, animation);
  if (!resolved) return <>{children}</>;
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={{ hidden: HIDDEN[resolved.type], visible: { opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)' } }}
      transition={{ duration: DURATION[resolved.speed], ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}