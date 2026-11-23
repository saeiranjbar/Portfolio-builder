// Scroll-reveal motion shared by the builder preview and the exported site.
// Pure functions only (type-only imports), so the preview, lib/export.ts and
// the node test script can all use it. See docs/motion-research.md §3.
import type {
  MotionSettings,
  SectionAnimationSettings,
  SectionAnimationType,
  MotionSpeed,
} from './types';

export const SECTION_ANIMATION_TYPES: readonly SectionAnimationType[] = [
  'fade',
  'fade-up',
  'scale',
  'slide-left',
  'slide-right',
  'blur-in',
  'none',
];

// Global default per the product decision: subtle fade-up on every section,
// once, unless a section sets type 'none' or the portfolio disables motion.
export const DEFAULT_SECTION_ANIMATION: Exclude<SectionAnimationType, 'none'> = 'fade-up';

const SPEEDS: readonly MotionSpeed[] = ['slow', 'normal', 'fast'];

export interface ResolvedSectionMotion {
  type: Exclude<SectionAnimationType, 'none'>;
  speed: MotionSpeed;
}

// null means "no reveal for this section".
export function resolveSectionMotion(
  motion: MotionSettings | undefined,
  animation: SectionAnimationSettings | undefined,
): ResolvedSectionMotion | null {
  if (motion && motion.enabled === false) return null;
  const rawType = animation?.type ?? motion?.defaultAnimation ?? DEFAULT_SECTION_ANIMATION;
  if (rawType === 'none') return null;
  const type = (SECTION_ANIMATION_TYPES as readonly string[]).includes(rawType)
    ? rawType
    : DEFAULT_SECTION_ANIMATION;
  const rawSpeed = animation?.speed ?? motion?.speed ?? 'normal';
  const speed = (SPEEDS as readonly string[]).includes(rawSpeed) ? rawSpeed : 'normal';
  return { type: type as ResolvedSectionMotion['type'], speed: speed as MotionSpeed };
}

// Classes emitted on the exported section wrapper; the CSS below does the rest.
export function motionClass(resolved: ResolvedSectionMotion): string {
  return `pb-anim pb-${resolved.type} pb-speed-${resolved.speed}`;
}

const ANIMATION_NAME: Record<ResolvedSectionMotion['type'], string> = {
  fade: 'pb-anim-fade',
  'fade-up': 'pb-anim-fade-up',
  scale: 'pb-anim-scale',
  'slide-left': 'pb-anim-slide-left',
  'slide-right': 'pb-anim-slide-right',
  'blur-in': 'pb-anim-blur-in',
};

const HIDDEN_STATE: Record<ResolvedSectionMotion['type'], string> = {
  fade: 'opacity:0;',
  'fade-up': 'opacity:0;transform:translateY(32px);',
  scale: 'opacity:0;transform:scale(0.94);',
  'slide-left': 'opacity:0;transform:translateX(-48px);',
  'slide-right': 'opacity:0;transform:translateX(48px);',
  'blur-in': 'opacity:0;filter:blur(12px);',
};

// Scroll-driven reveal length as a share of the element's entry into view.
const ENTRY_RANGE: Record<MotionSpeed, string> = {
  fast: 'entry 0% entry 40%',
  normal: 'entry 0% entry 70%',
  slow: 'entry 0% entry 95%',
};

const FALLBACK_DURATION: Record<MotionSpeed, string> = {
  fast: '0.45s',
  normal: '0.7s',
  slow: '1.1s',
};

// CSS for the exported page: scroll-driven animations where supported
// (zero JS), an IntersectionObserver-driven transition fallback elsewhere
// (the pb-js flag is set by motionHeadScript), and content always visible
// under prefers-reduced-motion or when neither mechanism applies.
export function motionCSS(): string {
  const keyframes = Object.entries(ANIMATION_NAME)
    .map(([type, name]) => `@keyframes ${name}{from{${HIDDEN_STATE[type as ResolvedSectionMotion['type']]}}to{opacity:1;transform:none;filter:blur(0)}}`)
    .join('\n');
  const timelineNames = Object.entries(ANIMATION_NAME)
    .map(([type, name]) => `.pb-${type}{--pb-name:${name}}`)
    .join('');
  const ranges = Object.entries(ENTRY_RANGE)
    .map(([speed, range]) => `.pb-speed-${speed}{--pb-range:${range}}`)
    .join('');
  const fallbackHidden = Object.entries(HIDDEN_STATE)
    .map(([type, styles]) => `.pb-js .pb-${type}{${styles}}`)
    .join('');
  const fallbackDurations = Object.entries(FALLBACK_DURATION)
    .map(([speed, duration]) => `.pb-js .pb-speed-${speed}{transition-duration:${duration}}`)
    .join('');
  return `
/* Scroll reveal (motion) */
${keyframes}
@supports (animation-timeline: view()){
${timelineNames}
${ranges}
.pb-anim{animation-name:var(--pb-name);animation-fill-mode:both;animation-timing-function:ease-out;animation-timeline:view();animation-range:var(--pb-range, entry 0% entry 70%);}
}
.pb-js .pb-anim{transition:opacity 0.7s ease-out,transform 0.7s ease-out,filter 0.7s ease-out;}
${fallbackHidden}
${fallbackDurations}
.pb-js .pb-anim.pb-in{opacity:1;transform:none;filter:blur(0);}
@media (prefers-reduced-motion: reduce){
.pb-anim{opacity:1!important;transform:none!important;filter:none!important;animation:none!important;transition:none!important;}
}
`;
}

// ---- Button press (Phase 2) -------------------------------------------------
// Springy press-down feel for every button/CTA on the site. Default ON; the
// user turns it off with motion.buttonPress === false, and the global
// motion kill switch also disables it. The same stylesheet is injected in the
// builder preview and the exported page, so the feel matches everywhere.
export function buttonPressEnabled(motion: MotionSettings | undefined): boolean {
  if (motion?.enabled === false) return false;
  return motion?.buttonPress !== false;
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

// Two small scripts for the exported page. head runs before first paint and
// only raises the pb-js flag (so fallback hidden states never flash then
// jump); foot wires the IntersectionObserver that adds .pb-in on entry.
export function motionScripts(): { head: string; foot: string } {
  return {
    head: `<script>(function(){try{if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(window.CSS&&CSS.supports&&CSS.supports('animation-timeline','view()'))return;document.documentElement.className+=' pb-js';}catch(e){}})();</script>`,
    foot: `<script>(function(){if(!document.documentElement.classList.contains('pb-js'))return;var els=[].slice.call(document.querySelectorAll('.pb-anim'));if(!els.length)return;if(!('IntersectionObserver' in window)){els.forEach(function(el){el.classList.add('pb-in');});return;}var io=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add('pb-in');io.unobserve(entry.target);}});},{threshold:0.1});els.forEach(function(el){io.observe(el);});})();</script>`,
  };
}