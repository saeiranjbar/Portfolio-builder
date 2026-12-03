// Button-press motion shared by the builder preview and the exported site.
// Pure functions only (type-only imports), so the preview, lib/export.ts and
// the node test script can all use it. See docs/motion-research.md §3.
import type { MotionSettings } from './types';

// Springy press-down feel for every button/CTA on the site. Opt-in: off unless
// the user turns it on with motion.buttonPress === true. The global motion kill
// switch also disables it. The same stylesheet is injected in the builder
// preview and the exported page, so the feel matches everywhere.
export function buttonPressEnabled(motion: MotionSettings | undefined): boolean {
  if (motion?.enabled === false) return false;
  return motion?.buttonPress === true;
}

// Button-like targets: real buttons, form submits, .btn links, and the
// inline-flex CTA anchors the exporter/renderer emit for CTAs and resumes.
export function buttonPressCSS(): string {
  const targets = '.pb-press button,.pb-press input[type=submit],.pb-press .btn,.pb-press a[class*="inline-flex"],.pb-press a[style*="inline-flex"]';
  return `
/* Button press (motion) */
@media (prefers-reduced-motion: no-preference){
${targets}{transition:transform .5s cubic-bezier(.34,1.56,.64,1);will-change:transform;}
${targets}:active{transform:scale(.8);transition-duration:.12s;}
}
@media (prefers-reduced-motion: reduce){
${targets},${targets}:active{transform:none!important;transition:none!important;}
}
`;
}