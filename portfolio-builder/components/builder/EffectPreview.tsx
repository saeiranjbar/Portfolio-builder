'use client';

import React from 'react';
import { Eye } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { scrambleFrame } from '@/lib/scramble-text';

// Short looping demos shown in a popup next to each Interactive Effects toggle, so a user
// knows what an effect does before turning it on. They are simplified illustrations, not the
// real effect; the real one runs in the preview once enabled.

export type EffectKey = 'mouseColorShift' | 'splashButton' | 'colorRibbon' | 'rippleDistortion' | 'scrollExpand' | 'elasticMesh' | 'cipherReveal' | 'ghostType' | 'swarmCursor' | 'halftoneReveal' | 'pixelSwap' | 'cursorGrid' | 'fadeContent' | 'electricBorder' | 'orbitImages' | 'buttonPress' | 'doubleTapHeart' | 'browseLightbox' | 'footerScramble' | 'headerHideOnScroll' | 'builderBarHide' | 'coverflow' | 'slideshow' | 'staggerReveal' | 'expandCards' | 'tiltedCards' | 'flyingPosters' | 'cardSwap' | 'glassIcons' | 'elasticScrubber' | 'infiniteMenu' | 'bounceCards' | 'flipCards' | 'statsGauge' | 'statsDial' | 'lineSpiral' | 'neonGlyphs' | 'holoMosaic' | 'gradientAscii' | 'fluxLines' | 'aeroShards' | 'silk' | 'lanyard' | 'profileCard' | 'paperCrumple' | 'dock';

const EFFECT_INFO: Record<EffectKey, { title: string; description: string }> = {
  mouseColorShift: {
    title: 'Mouse Color Shift',
    description: 'As the cursor moves from left to right, the page background blends smoothly between the start and end colors.',
  },
  splashButton: {
    title: 'Splash CTA Button',
    description: 'A floating button sits at the bottom of the screen. Clicking it sends a liquid ripple out from the click point.',
  },
  colorRibbon: {
    title: 'Color Ribbon',
    description: 'A vertical ribbon runs from the left edge to the cursor. Its width grows and shrinks as the mouse moves.',
  },
  buttonPress: {
    title: 'Button Press',
    description: 'Buttons and CTAs spring down slightly while pressed, then bounce back on release.',
  },
  doubleTapHeart: {
    title: 'Double-Tap Heart',
    description: 'Double-tapping a gallery or project photo makes a heart pop out of the tap point and likes the photo.',
  },
  browseLightbox: {
    title: 'Full-Screen Photo Browse',
    description: 'The gallery shows one photo full size at a time, starting with the first — no grid. The visitor scrolls, swipes or uses the arrow keys to glide vertically from one photo to the next.',
  },
  footerScramble: {
    title: 'Footer Text Scramble',
    description: 'When the footer comes into view, its copyright line scrambles through random characters and settles into the real text, one letter at a time.',
  },
  coverflow: {
    title: 'Coverflow Gallery',
    description: 'The gallery shows one large photo in front, with the others turning away on either side. Visitors use the arrows or keys to move along the row, or click a side photo, and click the front photo to open it.',
  },
  slideshow: {
    title: 'Slideshow Gallery',
    description: 'The gallery shows one photo at a time, starting with the first. Next slides the new photo in from the right, Previous from the left — swipe, scroll sideways or use Arrow Left/Right to move between photos. The show wraps around at either end.',
  },
  expandCards: {
    title: 'Expanding Card Gallery',
    description: 'Each photo is a card in the grid. Clicking one grows it into a large centred card over a dark overlay. Clicking the overlay, the card or pressing Escape shrinks it back into its place.',
  },
  tiltedCards: {
    title: 'Tilted Card Gallery',
    description: 'Each photo is a card that tilts toward the cursor with a moving glare, a shifting shadow and a caption tag that swings after the pointer. The cards rise and settle into place as the gallery scrolls into view.',
  },
  flyingPosters: {
    title: 'Flying Posters Gallery',
    description: 'The gallery becomes a 3D wall of posters that fly past the camera, twisting as they cross the view. The wall drifts on its own, speeds up with the page scroll and can be dragged by hand, and clicking a poster opens it full screen.',
  },
  cardSwap: {
    title: 'Card Swap Gallery',
    description: 'The photos become a physical 3D deck. Drag or fling the front card away, click a card behind to fan the stack to it, or let the deck deal itself on a timer, paused while hovered. Clicking a card opens it full screen.',
  },
  glassIcons: {
    title: 'Glass Social Icons',
    description: 'The Social, Contact and Footer icon rows become liquid-glass tiles. Each tile bends, frosts and color-splits what sits behind it, with a tilted brand-colour plate peeking out underneath. Tiles tilt under the cursor and press down on hover; clicking one opens the profile link.',
  },
  elasticScrubber: {
    title: 'Elastic Scrubber Gallery',
    description: 'One large photo with a springy slider rail underneath. Drag the rail to scrub through the photos - the track stretches when you pull past an end and wobbles back with a spring, the bubble shows the position, and clicking the photo opens it full screen.',
  },
  infiniteMenu: {
    title: 'Photo Sphere Gallery',
    description: 'The photos become a sphere of tiles you can grab and fling. It spins with inertia, the tiles stretch with fast motion, and the tile that settles in front shows its caption beside it. Clicking the front tile opens it full screen.',
  },
  bounceCards: {
    title: 'Bouncing Card Fan',
    description: 'The photos become a loose pile of tilted cards that pop in one after another with a springy overshoot. Hovering a card straightens it, lifts it to the front and pushes the neighbors aside. Clicking opens it full screen.',
  },
  flipCards: {
    title: 'Flip-Card Gallery',
    description: 'Every photo sits on the front of a card: click, drag or flick it and it flips over to a panel showing the caption, with a button to open the photo full screen. The cards lean toward the cursor with a moving sheen.',
  },
  statsGauge: {
    title: 'Sloshing Stat Gauges',
    description: 'Each stat becomes a small glass tank that sloshes its liquid up to the stat\'s fill when the row scrolls into view. The surface leans with the speed and the fill overshoots and settles like a real drink; the exact number stays under each tank.',
  },
  statsDial: {
    title: 'Comet Dial Stats',
    description: 'Each stat becomes a circular dial whose lit arc races to the stat\'s share of the row, trailing a comet that grows with speed. Drag, flick or use the keyboard - the bead carries with momentum and springs with bounce; the real stat values never change.',
  },
  lineSpiral: {
    title: 'Line Spiral Background',
    description: 'A tunnel of winding, glowing lines rushes toward the viewer behind the hero, streaking with light and colored by the site palette. The cursor bends the lines in its wake, and clicks send waves of light out of the tunnel.',
  },
  neonGlyphs: {
    title: 'Neon Glyphs Background',
    description: 'Tilted planes of glowing glyphs sway in perspective behind the hero, drifting, flickering and scrambling their characters. The cursor wakes the glyphs around it, and clicks send rings of bright scrambling glyphs outward.',
  },
  holoMosaic: {
    title: 'Holo Mosaic Background',
    description: 'A wall of holographic tiles diffracts a drifting light into spectral color bands behind the hero. Each tile is etched differently, glitters, and tilts toward the cursor; clicks send waves of flipping tiles outward.',
  },
  gradientAscii: {
    title: 'Gradient ASCII Background',
    description: 'A field of ASCII characters samples a gradient of colored light glowing over the horizon behind the hero. Brighter areas fill with denser characters; they flicker, decode on mount, and scramble under the cursor and in click waves.',
  },
  fluxLines: {
    title: 'Flux Lines Background',
    description: 'A fluid field of glowing lines churned by layered noise drifts behind the hero, blending the site palette along each stroke. The cursor is a magnet that peels and curls the lines; clicks stir the fluid into a swirl.',
  },
  aeroShards: {
    title: 'Aero Shards Background',
    description: 'Ribbons of glassy shards flow behind the hero like silk in a wind, catching light along their bevelled edges and drifting past blinking survey markers. The cursor parts the shards; clicks send rings of light that flip them, and holding gathers them into a swirl.',
  },
  silk: {
    title: 'Silk Background',
    description: 'Glossy folds flow behind the hero, following the site palette. The fabric responds to the pointer and ripples on clicks.',
  },
  lanyard: {
    title: 'Lanyard Portrait',
    description: 'The portrait photo is printed on an ID badge that hangs from a strap. It sways on a gentle breeze, and visitors can grab, stretch and throw it, or click it to flip it over.',
  },
  profileCard: {
    title: 'Holo Profile Card',
    description: 'The portrait becomes a holographic trading-style card that tilts toward the cursor with parallax, a moving glare and a rainbow foil that lights up as you hover.',
  },
  paperCrumple: {
    title: 'Paper Crumple Portrait',
    description: 'The portrait is printed on a sheet of paper: press and hold it to crumple it into a wad, drag the wad around while holding, then let go and the sheet springs back flat. Escape resets it, and the keyboard works too.',
  },
  dock: {
    title: 'Dock',
    description: 'The nav bar is replaced by a macOS-style dock of section icons. Icons swell up as the pointer sweeps over them, hop when clicked and show name tooltips; the section you are viewing gets a little open-app dot.',
  },
  staggerReveal: {
    title: 'Stagger Reveal Gallery',
    description: 'The photos start hidden and pop in one by one in a random order with a springy bounce, as the gallery scrolls into view. Clicking a photo still opens it full screen.',
  },
  builderBarHide: {
    title: 'Hide Top Bar on Scroll',
    description: 'In Preview, the top bar collapses as the page is scrolled down, and returns as soon as it scrolls up.',
  },
  headerHideOnScroll: {
    title: 'Header Hide on Scroll',
    description: 'The navigation bar slides out of view as the visitor scrolls down, and slides back as soon as they scroll up.',
  },
  rippleDistortion: {
    title: 'Ripple Distortion',
    description: 'The hero image becomes a water surface: moving the pointer (or clicking) drops expanding ring ripples that fold, tint and refract the image like caustics. Needs a single image background on the Hero section.',
  },
  scrollExpand: {
    title: 'Scroll Expand',
    description: 'The hero image starts as a small rounded frame centered on the screen. Scrolling expands it until it fills the whole viewport, then releases after a short hold. Needs a single image background on the Hero section.',
  },
  elasticMesh: {
    title: 'Elastic Mesh',
    description: 'Your hero name inflates into a squishy 3D object: the cursor presses and dents it, dragging stretches the material, and a quick click pokes it — then it wobbles back with spring physics. Uses WebGL; choose a material finish and color below.',
  },
  cipherReveal: {
    title: 'Cipher Reveal',
    description: 'When the hero comes into view, your name decodes out of scrambled glyphs — letter by letter, from the start, the end, the middle or in random order. Works alongside every other effect; Elastic Mesh wins if both are on.',
  },
  ghostType: {
    title: 'Ghost Type',
    description: 'Your hero name writes itself out character by character with a blinking typing cursor, like a headline typing its own draft. Works alongside every other effect; Elastic Mesh and Cipher Reveal win if either is on.',
  },
  swarmCursor: {
    title: 'Swarm Cursor',
    description: 'A fluid swarm of hundreds of particles follows your cursor across the whole page — churning into eddies while it rests, streaming behind it when it moves, and splashing on every click. Page-level effect that works alongside the hero name effects; needs WebGL2.',
  },
  halftoneReveal: {
    title: 'Halftone Reveal',
    description: 'Photos are printed as a coarse newsprint screen of ink dots, and your cursor wipes the real photo back through the print wherever it moves, leaving a trail that slowly re-inks itself. Pick which photos get the press: the hero background image, the profile photo and gallery photos. Needs WebGL2.',
  },
  pixelSwap: {
    title: 'Pixel Swap',
    description:
      'Hovering or clicking a photo rebuilds it as a wave of square pixels — revealing an alternate image you uploaded for it, or a restyled copy (grayscale, sepia, inverted) when no alternate is set.',
  },
  cursorGrid: {
    title: 'Cursor Grid',
    description:
      'A fine grid is painted over the whole page: cells around your cursor light up and fade out again, the grid lines glow under the pointer, and clicks send a ring of lit cells outward. Colors adapt to your theme.',
  },
  fadeContent: {
    title: 'Fade Content',
    description:
      'Sections fade into view as you scroll: a plain fade, out of focus, developing from washed-out gray, through film grain, drifting mist, or block by block. Tune the timing, stagger the children, or tie the fade to the scroll position.',
  },
  electricBorder: {
    title: 'Electric Border',
    description:
      'A crackling current frames your photos: lightning strands crawl along the edges, sparks leap off the border, the current surges near the cursor and clicks send a jolt racing around the frame. Each framed photo owns a WebGL2 canvas, so framing whole galleries is GPU-heavy.',
  },
  orbitImages: {
    title: 'Photo Orbit',
    description:
      'Your gallery photos orbit around the hero avatar along an ellipse, circle, star, heart or wave path: photos shrink and pass behind the avatar in the back, grow in front, spin with a drag or swipe (with fling), slow down while hovered and glide to the front on click.',
  },
};

// Loops the scramble on a sample line: hold the text, scramble it in, hold, then reset.
function ScrambleDemo() {
  const text = '© 2026 Your Name. All rights reserved.';
  const [shown, setShown] = React.useState(text);
  React.useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const start = performance.now();
    const timer = window.setInterval(() => {
      const t = ((performance.now() - start) % 3600) / 1000; // 1s scramble, 2.6s hold
      setShown(t < 1 ? scrambleFrame(text, t) : text);
    }, 50);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <div className="flex h-[200px] items-center justify-center rounded-xl bg-slate-900 px-4 text-center font-mono text-sm text-white/80" aria-hidden="true">
      {shown}
    </div>
  );
}

const DEMO_CSS = `
.pb-demo{position:relative;width:100%;height:200px;border-radius:12px;overflow:hidden;background:#f1f5f9;color:#0f172a;font-family:inherit}
.pb-demo .pb-cursor{position:absolute;width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 0 0 2px rgba(15,23,42,.35);transform:translate(-50%,-50%)}
.pb-tint{position:absolute;inset:0;background:linear-gradient(90deg,#3b82f6,#8b5cf6);animation:pb-tint 4s ease-in-out infinite}
@keyframes pb-tint{0%,100%{opacity:0}50%{opacity:1}}
.pb-cursor-sweep{animation:pb-sweep 4s ease-in-out infinite;top:50%}
@keyframes pb-sweep{0%,100%{left:8%}50%{left:92%}}
.pb-sw-wrap{position:absolute;top:0;bottom:0;left:8%;animation:pb-sweep 4s ease-in-out infinite}
.pb-sw-cloud{position:absolute;left:0;top:50%;width:3px;height:3px;margin:-1.5px 0 0 -1.5px;border-radius:50%;background:#334155;box-shadow:10px -7px 0 0 rgba(51,65,85,.85),-12px -4px 0 0 rgba(51,65,85,.8),16px 3px 0 -0.5px rgba(100,116,139,.8),-9px 6px 0 -0.5px rgba(100,116,139,.85),22px -2px 0 -1px rgba(148,163,184,.7),-20px -9px 0 -1px rgba(148,163,184,.75),6px 11px 0 -0.5px rgba(51,65,85,.7),-16px 12px 0 -1px rgba(100,116,139,.7),28px 8px 0 -1px rgba(148,163,184,.6),-26px 1px 0 -1px rgba(148,163,184,.65),3px -13px 0 -0.5px rgba(100,116,139,.75),-4px 15px 0 -1px rgba(148,163,184,.7),32px -8px 0 -1.5px rgba(148,163,184,.5),-30px -6px 0 -1.5px rgba(148,163,184,.55);animation:pb-sw-churn 2.6s ease-in-out infinite}
.pb-sw-cloud::after{content:"";position:absolute;left:0;top:0;width:3px;height:3px;border-radius:50%;background:#8b5cf6;box-shadow:12px -5px 0 -0.5px rgba(139,92,246,.8),-14px 8px 0 -0.5px rgba(139,92,246,.7),20px 4px 0 -1px rgba(139,92,246,.6)}
@keyframes pb-sw-churn{0%,100%{transform:rotate(-10deg) scale(1)}50%{transform:rotate(12deg) scale(1.18)}}
@media (prefers-reduced-motion: reduce){.pb-sw-wrap,.pb-sw-cloud{animation:none}}
.pb-ribbon{position:absolute;left:0;top:0;bottom:0;background:#8b5cf6;opacity:.85;animation:pb-ribbon 4s ease-in-out infinite}
@keyframes pb-ribbon{0%,100%{width:15%}50%{width:85%}}
.pb-ribbon-cursor{animation:pb-ribbon-x 4s ease-in-out infinite;top:50%}
@keyframes pb-ribbon-x{0%,100%{left:15%}50%{left:85%}}
.pb-splash-btn{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);padding:8px 18px;border-radius:999px;background:#3b82f6;color:#fff;font-size:13px;font-weight:600;overflow:hidden}
.pb-ripple{position:absolute;left:50%;top:50%;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;background:rgba(255,255,255,.55);animation:pb-ripple 2.6s ease-out infinite}
@keyframes pb-ripple{0%{transform:scale(0);opacity:.9}70%,100%{transform:scale(9);opacity:0}}
.pb-press-btn{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:10px 22px;border-radius:10px;background:#0f172a;color:#fff;font-size:14px;font-weight:600;animation:pb-press 2.4s ease-in-out infinite}
@keyframes pb-press{0%,100%{transform:translate(-50%,-50%) scale(1)}40%{transform:translate(-50%,-50%) scale(.8)}60%{transform:translate(-50%,-50%) scale(1.04)}}
.pb-photo{position:absolute;left:50%;top:50%;width:150px;height:150px;margin:-75px 0 0 -75px;border-radius:14px;background:linear-gradient(135deg,#94a3b8,#334155)}
.pb-tap{position:absolute;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;border:2px solid #fff;animation:pb-tap 2.4s ease-out infinite}
@keyframes pb-tap{0%,8%{transform:scale(.4);opacity:1}16%,100%{transform:scale(2.4);opacity:0}}
.pb-heart{position:absolute;left:50%;top:50%;width:70px;height:70px;margin:-35px 0 0 -35px;opacity:0;animation:pb-heart 2.4s ease-out infinite;filter:drop-shadow(0 4px 10px rgba(0,0,0,.35))}
@keyframes pb-heart{0%,12%{transform:scale(0);opacity:0}25%{transform:scale(1.15);opacity:1}35%{transform:scale(1);opacity:1}75%,100%{transform:scale(1);opacity:0}}
.pb-browse-frame{position:absolute;inset:0;background:rgba(0,0,0,.92);overflow:hidden}
.pb-browse-track{position:absolute;left:0;right:0;top:0;height:300%;display:flex;flex-direction:column;animation:pb-browse 7.5s ease-in-out infinite}
.pb-browse-slide{flex:0 0 33.3333%;display:flex;align-items:center;justify-content:center;padding:14px 48px;box-sizing:border-box}
.pb-browse-photo{width:100%;height:100%;border-radius:8px}
@keyframes pb-browse{0%,18%{transform:translateY(0)}30%,50%{transform:translateY(-33.3333%)}62%,82%{transform:translateY(-66.6666%)}94%,100%{transform:translateY(0)}}
.pb-browse-arrows{position:absolute;right:8px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:8px;z-index:2}
.pb-browse-arrow{width:26px;height:26px;border-radius:50%;background:rgba(255,255,255,.18);color:#fff;font-size:11px;line-height:26px;text-align:center}
.pb-hdr{position:absolute;top:0;left:0;right:0;height:36px;display:flex;align-items:center;justify-content:space-between;padding:0 12px;background:#0f172a;color:#fff;font-size:11px;font-weight:600;z-index:2;animation:pb-hdr 4s ease-in-out infinite}
@keyframes pb-hdr{0%,20%{transform:translateY(0)}35%,70%{transform:translateY(-100%)}85%,100%{transform:translateY(0)}}
.pb-hdr-body{position:absolute;left:16px;right:16px;top:52px;display:flex;flex-direction:column;gap:9px}
.pb-hdr-body span{display:block;height:9px;border-radius:4px;background:#cbd5e1}
.pb-slides{position:absolute;inset:0;overflow:hidden;display:flex;align-items:center;justify-content:center}
.pb-slides-track{position:absolute;top:0;bottom:0;left:0;width:300%;display:flex;animation:pb-slides 7.5s ease-in-out infinite}
.pb-slide{flex:0 0 33.3333%;margin:24px 40px;border-radius:10px}
@keyframes pb-slides{0%,18%{transform:translateX(0)}30%,50%{transform:translateX(-33.3333%)}62%,82%{transform:translateX(-66.6666%)}94%,100%{transform:translateX(0)}}
.pb-stg{position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;padding:16px;align-content:center}
.pb-stg-cell{aspect-ratio:1;border-radius:6px;opacity:0;animation:pb-stg 3.2s cubic-bezier(.34,1.56,.64,1) infinite both}
@keyframes pb-stg{0%{opacity:0;transform:scale(0)}12%,80%{opacity:1;transform:scale(1)}92%,100%{opacity:0;transform:scale(0)}}
@media (prefers-reduced-motion: reduce){.pb-stg-cell{animation:none;opacity:1}}
.pb-exp{position:absolute;inset:0;overflow:hidden}
.pb-exp-tile{position:absolute;left:12%;top:30%;width:26%;aspect-ratio:1;border-radius:8px}
.pb-exp-overlay{position:absolute;inset:0;background:#000;opacity:0;animation:pb-exp-overlay 4s ease-in-out infinite}
.pb-exp-card{position:absolute;left:12%;top:20%;width:76%;height:60%;border-radius:12px;opacity:0;transform-origin:0 0;animation:pb-exp-card 4s cubic-bezier(.34,1.3,.64,1) infinite}
@keyframes pb-exp-overlay{0%,18%{opacity:0}30%,72%{opacity:.8}84%,100%{opacity:0}}
@keyframes pb-exp-card{0%,18%{opacity:0;transform:translate(0,0) scale(.2)}28%{opacity:1}30%,70%{opacity:1;transform:translate(0,0) scale(1)}84%,100%{opacity:0;transform:translate(0,0) scale(.2)}}
@media (prefers-reduced-motion: reduce){.pb-exp-overlay,.pb-exp-card{animation:none}.pb-exp-card{opacity:1}}
.pb-cf{position:absolute;inset:0;perspective:500px}
.pb-cf-card{position:absolute;left:50%;top:50%;width:90px;height:90px;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.25)}
.pb-cf-c{transform:translate(-50%,-50%);z-index:3;animation:pb-cf-sway 3.6s ease-in-out infinite}
.pb-cf-l{transform:translate(-190%,-50%) rotateY(28deg) scale(.78);z-index:2}
.pb-cf-r{transform:translate(90%,-50%) rotateY(-28deg) scale(.78);z-index:2}
@keyframes pb-cf-sway{0%,100%{transform:translate(-50%,-50%) scale(1)}50%{transform:translate(-50%,-50%) scale(1.06)}}
@media (prefers-reduced-motion: reduce){.pb-cf-sway{animation:none}}
.pb-water{position:absolute;inset:0;background:linear-gradient(135deg,#475569,#0f172a)}
.pb-water-ring{position:absolute;left:55%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:radial-gradient(circle,rgba(168,85,247,.5) 0 28%,rgba(255,255,255,.4) 42% 54%,rgba(168,85,247,.25) 62% 70%,transparent 75%);animation:pb-water 3s ease-out infinite}
.pb-water-ring-2{left:32%;top:62%;animation-delay:1.5s}
@keyframes pb-water{0%{transform:scale(0);opacity:1}80%,100%{transform:scale(6.5);opacity:0}}
.pb-se-frame{position:absolute;left:50%;top:50%;width:34%;height:52%;transform:translate(-50%,-50%);border-radius:14px;background:linear-gradient(135deg,#38bdf8,#6366f1 55%,#f472b6);box-shadow:0 12px 34px rgba(0,0,0,.5);animation:pb-se 4.5s ease-in-out infinite}
@keyframes pb-se{0%,12%{width:34%;height:52%;border-radius:14px}52%,78%{width:100%;height:100%;border-radius:0}100%{width:34%;height:52%;border-radius:14px}}
.pb-se-caption{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);color:#fff;font-size:10px;font-weight:700;letter-spacing:.04em;text-shadow:0 1px 6px rgba(0,0,0,.6)}
.pb-se-hint{position:absolute;left:0;right:0;bottom:8px;text-align:center;font-size:9px;letter-spacing:.03em;color:rgba(255,255,255,.55);animation:pb-se-hint 4.5s ease-in-out infinite}
@keyframes pb-se-hint{0%,12%{opacity:1}24%,88%{opacity:0}100%{opacity:1}}
.pb-em-text{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:34px;font-weight:900;letter-spacing:.04em;background:radial-gradient(circle at 35% 28%,#b9c9ff,#3b5bff 55%,#1c2c9c);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 7px 10px rgba(20,32,120,.5));animation:pb-em 3.4s ease-in-out infinite}
@keyframes pb-em{0%,100%{transform:translate(-50%,-50%) scale(1,1)}16%{transform:translate(-50%,-45%) scale(1.16,.82)}32%{transform:translate(-50%,-55%) scale(.88,1.14)}48%{transform:translate(-50%,-49%) scale(1.07,.94)}64%{transform:translate(-50%,-51.5%) scale(.96,1.04)}}
.pb-em-shadow{position:absolute;left:50%;top:72%;width:46%;height:10px;transform:translateX(-50%);border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.5),transparent 70%);animation:pb-em-shadow 3.4s ease-in-out infinite}
@keyframes pb-em-shadow{0%,100%{transform:translateX(-50%) scaleX(1)}16%{transform:translateX(-50%) scaleX(1.18)}32%{transform:translateX(-50%) scaleX(.85)}}
.pb-gt-line{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:24px;font-weight:800;color:#e2e8f0;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;white-space:nowrap;overflow:hidden;width:0;border-right:2px solid #38bdf8;padding-right:2px;animation:pb-gt-type 5s steps(11,end) infinite,pb-gt-caret 1s step-end infinite}
@keyframes pb-gt-type{0%,4%{width:0}40%,84%{width:9.2em}94%,100%{width:0}}
@keyframes pb-gt-caret{0%,100%{border-color:#38bdf8}50%{border-color:transparent}}
.pb-tlt{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:16px;perspective:520px}
.pb-tlt-card{width:88px;height:112px;border-radius:10px;box-shadow:0 16px 26px -10px rgba(2,6,23,.55);animation:pb-tlt-tilt 3.4s ease-in-out infinite}
.pb-tlt-card:nth-child(2){animation-delay:.35s}
.pb-tlt-card:nth-child(3){animation-delay:.7s}
@keyframes pb-tlt-tilt{0%,100%{transform:rotateX(7deg) rotateY(-11deg) translateY(0)}50%{transform:rotateX(-7deg) rotateY(11deg) translateY(-6px)}}
.pb-fp{position:absolute;inset:0;display:flex;justify-content:center;gap:14px;overflow:hidden;perspective:600px}
.pb-fp-col{display:flex;flex-direction:column;gap:10px;width:64px}
.pb-fp-tile{height:64px;border-radius:8px;flex:none;box-shadow:0 10px 18px -8px rgba(2,6,23,.6)}
.pb-fp-up{animation:pb-fp-fly 4.4s linear infinite}
.pb-fp-down{animation:pb-fp-fly 4.4s linear infinite reverse}
.pb-fp-col .pb-fp-tile{animation:pb-fp-twist 2.2s ease-in-out infinite}
.pb-fp-col .pb-fp-tile:nth-child(2){animation-delay:.35s}
.pb-fp-col .pb-fp-tile:nth-child(3){animation-delay:.7s}
@keyframes pb-fp-fly{0%{transform:translateY(74px)}100%{transform:translateY(-74px)}}
@keyframes pb-fp-twist{0%,100%{transform:rotateY(-28deg) scale(.92)}50%{transform:rotateY(28deg) scale(1)}}
.pb-cs{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;perspective:600px}
.pb-cs-card{position:absolute;width:110px;height:82px;border-radius:10px;box-shadow:0 12px 22px -10px rgba(2,6,23,.6)}
.pb-cs-3{transform:translate(34px,-20px) scale(.86);filter:brightness(.6)}
.pb-cs-2{transform:translate(17px,-10px) scale(.93);filter:brightness(.8)}
.pb-cs-1{animation:pb-cs-swap 3.6s ease-in-out infinite}
@keyframes pb-cs-swap{0%,55%{transform:translate(0,0) rotate(0)}70%{transform:translate(-120px,64px) rotate(-14deg)}71%{transform:translate(44px,-52px) rotate(6deg);opacity:.35}85%,100%{transform:translate(0,0) rotate(0);opacity:1}}
.pb-lny{position:absolute;inset:0;display:flex;justify-content:center}
.pb-lny-wrap{position:absolute;top:6px;transform-origin:top center;animation:pb-lny-swing 3.4s ease-in-out infinite}
.pb-lny-string{width:2px;height:42px;background:#475569;margin:0 auto}
.pb-lny-ring{width:10px;height:10px;border:2px solid #94a3b8;border-radius:50%;margin:-2px auto 0}
.pb-lny-card{width:72px;height:96px;border-radius:8px;margin:-2px auto 0;background:linear-gradient(160deg,#e2e8f0 0 22%,#60a5fa 22%,#1e3a8a);box-shadow:0 14px 22px -8px rgba(2,6,23,.6)}
@keyframes pb-lny-swing{0%,100%{transform:rotate(9deg)}50%{transform:rotate(-9deg)}}
.pb-pc{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;perspective:700px}
.pb-pc-card{position:relative;width:132px;height:166px;border-radius:14px;background:linear-gradient(160deg,#3f3f46 0%,#18181b 70%);box-shadow:0 18px 30px -12px rgba(2,6,23,.7);overflow:hidden;animation:pb-pc-tilt 4s ease-in-out infinite}
.pb-pc-photo{position:absolute;inset:8px 8px 42px;border-radius:10px;background:linear-gradient(160deg,#e2e8f0 0 20%,#60a5fa 20%,#1e3a8a)}
.pb-pc-foil{position:absolute;inset:0;background:repeating-linear-gradient(-45deg,hsla(180,80%,70%,.45) 0 6px,hsla(300,80%,70%,.45) 6px 12px,hsla(50,90%,70%,.45) 12px 18px);mix-blend-mode:screen;animation:pb-pc-sweep 2.6s ease-in-out infinite alternate}
.pb-pc-foot{position:absolute;left:8px;right:8px;bottom:8px;height:26px;border-radius:8px;background:rgba(255,255,255,.14)}
@keyframes pb-pc-tilt{0%,100%{transform:rotateX(6deg) rotateY(-10deg)}50%{transform:rotateX(-6deg) rotateY(10deg)}}
@keyframes pb-pc-sweep{0%{transform:translateX(-38%)}100%{transform:translateX(38%)}}
.pb-dock{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);display:flex;align-items:flex-end;gap:6px;padding:7px 10px;border-radius:16px;background:rgba(38,35,46,.66);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.pb-dock i{display:block;width:22px;height:22px;border-radius:7px;background:linear-gradient(180deg,#3a3644,#27242f);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}
.pb-dock .pb-dock-near{animation:pb-dock-near 2.4s ease-in-out infinite}
.pb-dock .pb-dock-mid{animation:pb-dock-mid 2.4s ease-in-out infinite}
.pb-dock-tip{position:absolute;left:50%;bottom:82px;transform:translateX(-50%);padding:4px 8px;border-radius:6px;background:#fff;color:#18181b;font-size:10px;font-weight:600;white-space:nowrap;animation:pb-dock-tip 2.4s ease-in-out infinite}
@keyframes pb-dock-mid{0%,100%{height:22px}50%{height:40px}}
@keyframes pb-dock-near{0%,100%{height:22px}50%{height:30px}}
@keyframes pb-dock-tip{0%,15%,100%{opacity:0}45%,60%{opacity:1}}
@media (prefers-reduced-motion: reduce){.pb-demo *{animation:none!important}}
.pb-gi{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:16px;background:linear-gradient(160deg,#312e81,#0f172a 60%,#3b0764);overflow:hidden}
.pb-gi::before{content:'';position:absolute;width:130%;height:130%;left:-15%;top:-15%;background:radial-gradient(circle at 32% 42%,rgba(96,165,250,.55),transparent 42%),radial-gradient(circle at 70% 60%,rgba(236,72,153,.45),transparent 40%);animation:pb-gi-drift 6s ease-in-out infinite alternate}
.pb-gi b{position:relative;display:block;width:30px;height:30px;animation:pb-gi-bob 3s ease-in-out infinite}
.pb-gi .pb-gi-2{animation-delay:.4s}
.pb-gi .pb-gi-3{animation-delay:.8s}
.pb-gi b::before{content:'';position:absolute;inset:3px;border-radius:9px;transform:rotate(-10deg) translate(2px,3px)}
.pb-gi .pb-gi-1::before{background:linear-gradient(135deg,#93c5fd,#1d4ed8)}
.pb-gi .pb-gi-2::before{background:linear-gradient(135deg,#f9a8d4,#be185d)}
.pb-gi .pb-gi-3::before{background:linear-gradient(135deg,#7dd3fc,#0369a1)}
.pb-gi b::after{content:'';position:absolute;inset:0;border-radius:10px;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.14);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 6px 14px rgba(0,0,0,.35)}
.pb-gi b i{position:absolute;left:50%;top:50%;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:rgba(255,255,255,.92);z-index:1}
@keyframes pb-gi-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes pb-gi-drift{0%{transform:translate(-4%,-3%)}100%{transform:translate(4%,3%)}}
.pb-es{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:#0b0e14;overflow:hidden}
.pb-es-photo{position:relative;width:150px;height:86px;border-radius:10px;overflow:hidden;background:linear-gradient(135deg,#7dd3fc,#1e3a8a);box-shadow:0 10px 22px -10px rgba(0,0,0,.7)}
.pb-es-photo span{position:absolute;inset:0;background:linear-gradient(135deg,#fbbf24,#b45309);animation:pb-es-swap 6s ease-in-out infinite}
.pb-es-rail{position:relative;width:172px;height:8px;border-radius:99px;background:rgba(255,255,255,.16)}
.pb-es-fill{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:#60a5fa;animation:pb-es-fill 6s ease-in-out infinite}
.pb-es-thumb{position:absolute;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:99px;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.4);animation:pb-es-thumb 6s ease-in-out infinite}
@keyframes pb-es-swap{0%,40%{opacity:0}55%,90%{opacity:1}100%{opacity:0}}
@keyframes pb-es-fill{0%,40%{width:34%}55%,90%{width:72%}100%{width:34%}}
@keyframes pb-es-thumb{0%,40%{left:34%}50%{left:88%}57%{left:66%}64%{left:76%}72%,90%{left:72%}100%{left:34%}}
.pb-im{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#0b0a0f;overflow:hidden}
.pb-im-sphere{position:relative;width:120px;height:120px;animation:pb-im-spin 10s linear infinite}
.pb-im-sphere i{position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px;border-radius:5px;background:#5b5866;opacity:.75}
.pb-im-sphere .pb-im-t1{transform:rotate(0deg) translateX(48px)}
.pb-im-sphere .pb-im-t2{transform:rotate(60deg) translateX(48px)}
.pb-im-sphere .pb-im-t3{transform:rotate(120deg) translateX(48px)}
.pb-im-sphere .pb-im-t4{transform:rotate(180deg) translateX(48px)}
.pb-im-sphere .pb-im-t5{transform:rotate(240deg) translateX(48px)}
.pb-im-sphere .pb-im-t6{transform:rotate(300deg) translateX(48px)}
.pb-im-core{position:absolute;left:50%;top:50%;width:36px;height:36px;margin:-18px;border-radius:8px;z-index:1;background:linear-gradient(135deg,#93c5fd,#1e3a8a);box-shadow:0 0 20px rgba(96,165,250,.5)}
@keyframes pb-im-spin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}
.pb-bc{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#f4f2ee;overflow:hidden}
.pb-bc-fan{position:relative;width:160px;height:96px}
.pb-bc-fan i{position:absolute;left:50%;top:50%;width:54px;height:66px;margin:-33px 0 0 -27px;border:3px solid #fff;border-radius:8px;box-shadow:0 6px 14px rgba(0,0,0,.28);background:linear-gradient(135deg,#93c5fd,#1e3a8a)}
.pb-bc-fan .pb-bc-a{animation:pb-bc-a 4s ease-out infinite}
.pb-bc-fan .pb-bc-b{animation:pb-bc-b 4s ease-out .12s infinite;background:linear-gradient(135deg,#fca5a5,#7f1d1d)}
.pb-bc-fan .pb-bc-c{animation:pb-bc-c 4s ease-out .24s infinite;background:linear-gradient(135deg,#86efac,#14532d)}
@keyframes pb-bc-a{0%{transform:translate(-36px,6px) rotate(-14deg) scale(0)}12%{transform:translate(-36px,6px) rotate(-14deg) scale(1.12)}18%,86%{transform:translate(-36px,6px) rotate(-14deg) scale(1)}100%{transform:translate(-36px,6px) rotate(-14deg) scale(0)}}
@keyframes pb-bc-b{0%{transform:translate(0,-2px) rotate(2deg) scale(0)}12%{transform:translate(0,-2px) rotate(2deg) scale(1.12)}18%,86%{transform:translate(0,-2px) rotate(2deg) scale(1)}100%{transform:translate(0,-2px) rotate(2deg) scale(0)}}
@keyframes pb-bc-c{0%{transform:translate(36px,6px) rotate(13deg) scale(0)}12%{transform:translate(36px,6px) rotate(13deg) scale(1.12)}18%,86%{transform:translate(36px,6px) rotate(13deg) scale(1)}100%{transform:translate(36px,6px) rotate(13deg) scale(0)}}
.pb-pc{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#efe9df;overflow:hidden}
.pb-pc-sheet{position:relative;width:72px;height:92px;border:3px solid #fff;border-radius:4px;background:linear-gradient(135deg,#fda4af,#6b21a8);box-shadow:0 8px 16px rgba(0,0,0,.25);transform-origin:50% 55%;animation:pb-pc-crump 3.6s ease-in-out infinite}
.pb-pc-sheet::after{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 38%,rgba(0,0,0,.3) 43%,transparent 47%,transparent 60%,rgba(255,255,255,.4) 65%,transparent 70%);opacity:0;animation:pb-pc-crease 3.6s ease-in-out infinite}
@keyframes pb-pc-crump{0%,30%{transform:scale(1,1) skewX(0deg) rotate(0deg);border-radius:4px}45%,60%{transform:scale(.6,.56) skewX(-14deg) rotate(-8deg);border-radius:20px}75%{transform:scale(1.06,1.05) skewX(3deg) rotate(2deg);border-radius:5px}85%,100%{transform:scale(1,1) skewX(0deg) rotate(0deg);border-radius:4px}}
@keyframes pb-pc-crease{0%,38%{opacity:0}48%,58%{opacity:1}72%,100%{opacity:0}}
.pb-fc{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#101014;overflow:hidden;perspective:800px}
.pb-fc-card{position:relative;width:74px;height:96px;transform-style:preserve-3d;animation:pb-fc-flip 4.2s ease-in-out infinite}
.pb-fc-card i{position:absolute;inset:0;border-radius:8px;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.pb-fc-card .pb-fc-front{background:linear-gradient(135deg,#7dd3fc,#1d4ed8)}
.pb-fc-card .pb-fc-back{background:#27272a;transform:rotateY(180deg);display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 0 1px #3f3f46}
.pb-fc-card .pb-fc-back::after{content:'';width:40px;height:5px;border-radius:3px;background:#71717a;box-shadow:0 14px 0 #52525b,0 -14px 0 #a1a1aa}
@keyframes pb-fc-flip{0%,30%{transform:rotateY(0deg)}45%,70%{transform:rotateY(-180deg)}85%,100%{transform:rotateY(0deg)}}
.pb-sg{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:14px;background:#0f0f13;overflow:hidden}
.pb-sg-tank{position:relative;width:34px;height:108px;border-radius:10px;background:rgba(255,255,255,.09);overflow:hidden}
.pb-sg-fill{position:absolute;left:0;right:0;bottom:0;background:#f5f5f5;border-radius:2px;transform-origin:50% 100%}
.pb-sg-a{animation:pb-sg-a 4.5s ease-out infinite}
.pb-sg-b{animation:pb-sg-a 4.5s ease-out .3s infinite}
.pb-sg-c{animation:pb-sg-c 4.5s ease-out .6s infinite}
@keyframes pb-sg-a{0%{height:12%;transform:skewX(0deg)}18%{height:76%;transform:skewX(-14deg)}26%{height:56%;transform:skewX(10deg)}34%{height:70%;transform:skewX(-5deg)}42%,88%{height:65%;transform:skewX(0deg)}100%{height:12%;transform:skewX(0deg)}}
@keyframes pb-sg-c{0%{height:12%;transform:skewX(0deg)}18%{height:48%;transform:skewX(-12deg)}26%{height:32%;transform:skewX(9deg)}34%{height:42%;transform:skewX(-4deg)}42%,88%{height:38%;transform:skewX(0deg)}100%{height:12%;transform:skewX(0deg)}}
@property --pbcd{syntax:"<angle>";inherits:false;initial-value:0deg}
.pb-cd{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#0f0f13;overflow:hidden}
.pb-cd-d{position:relative;width:96px;height:96px;--pbcd:0deg;animation:pb-cd-sweep 4.5s ease-in-out infinite}
.pb-cd-d::before{content:'';position:absolute;inset:0;border-radius:50%;background:conic-gradient(from -90deg,#f5f5f5 var(--pbcd),rgba(255,255,255,.16) 0);-webkit-mask:radial-gradient(circle,transparent 63%,#000 64%);mask:radial-gradient(circle,transparent 63%,#000 64%)}
.pb-cd-b{position:absolute;inset:0;transform:rotate(var(--pbcd))}
.pb-cd-b i{position:absolute;top:-3px;left:50%;margin-left:-5px;width:10px;height:10px;border-radius:50%;background:#f5f5f5;box-shadow:0 0 10px rgba(245,245,245,.8)}
.pb-cd-num{position:absolute;font-size:15px;font-weight:600;color:#fdfdfd;font-variant-numeric:tabular-nums}
@keyframes pb-cd-sweep{0%{--pbcd:0deg}8%{--pbcd:255deg}18%{--pbcd:200deg}28%,80%{--pbcd:223deg}100%{--pbcd:0deg}}
.pb-ls{position:absolute;inset:0;background:#04060e;overflow:hidden}
.pb-ls-r{position:absolute;top:50%;left:50%;width:120px;height:120px;margin:-60px 0 0 -60px;border:2px solid rgba(127,178,255,.8);border-radius:48% 52% 46% 54%/52% 48% 54% 46%;opacity:0;animation:pb-ls-warp 3.2s linear infinite}
.pb-ls-2{animation-delay:.8s;border-color:rgba(47,107,255,.8)}
.pb-ls-3{animation-delay:1.6s;border-color:rgba(242,245,255,.6)}
.pb-ls-4{animation-delay:2.4s;border-color:rgba(127,178,255,.5)}
@keyframes pb-ls-warp{0%{transform:scale(.06) rotate(0deg);opacity:0}12%{opacity:.9}75%{opacity:.6}100%{transform:scale(2.6) rotate(80deg);opacity:0}}
.pb-ng{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:20px;background:#060410;overflow:hidden;perspective:420px;transform:rotateX(18deg)}
.pb-ng-c{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:16px;font-weight:600;writing-mode:vertical-rl;letter-spacing:.55em;animation:pb-ng-drift 2.6s linear infinite}
.pb-ng-1{color:#a6f3fa;text-shadow:0 0 9px #a6f3fa}
.pb-ng-2{color:#ea6fe0;text-shadow:0 0 9px #ea6fe0;animation-delay:.65s}
.pb-ng-3{color:#6fd6f7;text-shadow:0 0 9px #6fd6f7;animation-delay:1.3s}
.pb-ng-4{color:#d351b6;text-shadow:0 0 9px #d351b6;animation-delay:1.95s}
@keyframes pb-ng-drift{0%{transform:translateY(70%);opacity:0}18%{opacity:1}55%{opacity:.85}82%{opacity:1}100%{transform:translateY(-70%);opacity:0}}
.pb-hm{position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:7px;padding:16px;background:#120f17;overflow:hidden}
.pb-hm i{border-radius:5px;background:linear-gradient(120deg,#8f96a3,#aef3f7 18%,#f7d9a0 34%,#ea6fe0 52%,#6fd6f7 70%,#d351b6 85%,#8f96a3);background-size:280% 100%;filter:saturate(.55) brightness(.85);box-shadow:inset 0 1px 0 rgba(255,255,255,.25);animation:pb-hm-flip 3.6s ease-in-out infinite}
.pb-hm i:nth-child(2){animation-delay:.18s}
.pb-hm i:nth-child(3){animation-delay:.36s}
.pb-hm i:nth-child(4){animation-delay:.54s}
.pb-hm i:nth-child(5){animation-delay:.72s}
.pb-hm i:nth-child(6){animation-delay:.9s}
.pb-hm i:nth-child(7){animation-delay:1.08s}
.pb-hm i:nth-child(8){animation-delay:1.26s}
.pb-hm i:nth-child(9){animation-delay:1.44s}
@keyframes pb-hm-flip{0%,100%{transform:scaleX(1);background-position:0% 0%;filter:saturate(.55) brightness(.85)}28%{transform:scaleX(.12);filter:saturate(1) brightness(1.6)}50%{transform:scaleX(1);background-position:100% 0%;filter:saturate(.9) brightness(1.05)}}
.pb-ga{position:absolute;inset:0;background:radial-gradient(130% 95% at 50% 118%,#38bdf8 0%,#1e3fd8 34%,#0b1020 68%,#05070f 100%);overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;padding:8px 0 12px}
.pb-ga span{white-space:pre;text-align:center;color:#eaf6ff;font:600 10px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;letter-spacing:2px;animation:pb-ga-fl 3.2s steps(4) infinite}
.pb-ga span:nth-child(2){animation-delay:.2s}
.pb-ga span:nth-child(3){animation-delay:.4s}
.pb-ga span:nth-child(4){animation-delay:.6s}
.pb-ga span:nth-child(5){animation-delay:.8s}
.pb-ga span:nth-child(6){animation-delay:1s}
.pb-ga span:nth-child(7){animation-delay:1.2s}
@keyframes pb-ga-fl{0%,100%{filter:brightness(1)}50%{filter:brightness(1.5)}}
.pb-fl{position:absolute;inset:0;background:#0d0b12;overflow:hidden}
.pb-fl i{position:absolute;top:-60%;left:var(--x);width:2px;height:220%;transform:rotate(18deg);background:linear-gradient(180deg,transparent,var(--c) 35%,#fff 50%,var(--c) 65%,transparent);filter:blur(1px) drop-shadow(0 0 6px var(--c));opacity:.85;animation:pb-fl-flow 4.2s linear infinite}
.pb-fl i:nth-child(1){--x:14%;--c:#38bdf8;animation-duration:3.6s}
.pb-fl i:nth-child(2){--x:38%;--c:#a5d8ff;animation-duration:4.8s;animation-delay:.9s}
.pb-fl i:nth-child(3){--x:62%;--c:#7c6cf7;animation-duration:4.1s;animation-delay:1.7s}
.pb-fl i:nth-child(4){--x:84%;--c:#38bdf8;animation-duration:5.3s;animation-delay:2.6s}
@keyframes pb-fl-flow{0%{transform:rotate(18deg) translateY(-18%)}100%{transform:rotate(18deg) translateY(18%)}}
.pb-as{position:absolute;inset:0;background:radial-gradient(120% 90% at 50% 45%,#171029 0%,#0a0714 70%);overflow:hidden}
.pb-as i{position:absolute;top:var(--y);left:4%;width:30px;height:15px;background:linear-gradient(115deg,#896abd,#cbb4f5 55%,#f1e9ff 70%,#a855f7);clip-path:polygon(0 45%,72% 0,100% 60%,26% 100%);filter:drop-shadow(0 0 7px rgba(168,85,247,.8));opacity:0;animation:pb-as-drift 4.8s linear infinite}
.pb-as i:nth-child(1){--y:26%;animation-duration:4.2s}
.pb-as i:nth-child(2){--y:44%;animation-duration:5.4s;animation-delay:1.1s;transform:scale(.7)}
.pb-as i:nth-child(3){--y:58%;animation-duration:4.6s;animation-delay:2s}
.pb-as i:nth-child(4){--y:70%;animation-duration:5.9s;animation-delay:3.1s;transform:scale(.6)}
.pb-as i:nth-child(5){--y:36%;animation-duration:5s;animation-delay:2.6s;transform:scale(.85)}
.pb-as-plus{position:absolute;font-size:13px;font-weight:700;color:#cbb4f5;text-shadow:0 0 8px rgba(168,85,247,.9);animation:pb-as-blink 2.6s ease-in-out infinite}
.pb-as-p1{top:30%;left:64%}
.pb-as-p2{top:64%;left:30%;animation-delay:1.3s}
@keyframes pb-as-blink{0%,100%{opacity:.15}50%{opacity:.95}}
@keyframes pb-as-drift{0%{transform:translateX(0) rotate(-8deg);opacity:0}15%{opacity:.9}80%{opacity:.5}100%{transform:translateX(320px) rotate(14deg);opacity:0}}
`;

const HEART = 'M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.4 4.5 6.9 4.5c2.1 0 3.6 1.2 5.1 3 1.5-1.8 3-3 5.1-3 3.5 0 5.5 3.5 4.2 6.8-1.8 4.6-9.3 9.2-9.3 9.2z';

export function EffectDemo({ effect }: { effect: EffectKey }) {
  return (
    <div className="pb-demo" aria-hidden="true">
      <style dangerouslySetInnerHTML={{ __html: DEMO_CSS }} />
      {effect === 'mouseColorShift' && (
        <>
          <div className="pb-tint" />
          <div className="pb-cursor pb-cursor-sweep" />
          <span className="absolute left-3 top-3 text-xs font-semibold text-white/90">Start</span>
          <span className="absolute right-3 top-3 text-xs font-semibold text-white/90">End</span>
        </>
      )}
      {effect === 'colorRibbon' && (
        <>
          <div className="pb-ribbon" />
          <div className="pb-cursor pb-ribbon-cursor" />
        </>
      )}
      {effect === 'rippleDistortion' && (
        <>
          <div className="pb-water" />
          <span className="pb-water-ring" />
          <span className="pb-water-ring pb-water-ring-2" />
          <div className="pb-cursor pb-cursor-sweep" />
        </>
      )}
      {effect === 'scrollExpand' && (
        <>
          <div style={{ position: 'absolute', inset: 0, background: '#0f172a' }} />
          <div className="pb-se-frame" />
          <span className="pb-se-caption">Built to scale</span>
          <span className="pb-se-hint">Scroll</span>
        </>
      )}
      {effect === 'elasticMesh' && (
        <>
          <div style={{ position: 'absolute', inset: 0, background: '#0f172a' }} />
          <span className="pb-em-shadow" />
          <span className="pb-em-text">Squish</span>
          <div className="pb-cursor pb-cursor-sweep" />
        </>
      )}
      {effect === 'splashButton' && (
        <div className="pb-splash-btn">
          Click Me!
          <span className="pb-ripple" />
        </div>
      )}
      {effect === 'buttonPress' && <div className="pb-press-btn">Get in touch</div>}
      {effect === 'doubleTapHeart' && (
        <>
          <div className="pb-photo" />
          <span className="pb-tap" />
          <svg className="pb-heart" viewBox="0 0 24 24" aria-hidden="true"><path d={HEART} fill="#ffffff" /></svg>
        </>
      )}
      {effect === 'footerScramble' && <ScrambleDemo />}
      {effect === 'cipherReveal' && <ScrambleDemo />}
      {effect === 'ghostType' && (
        <>
          <div style={{ position: 'absolute', inset: 0, background: '#0f172a' }} />
          <span className="pb-gt-line">Hello world</span>
        </>
      )}
      {effect === 'slideshow' && (
        <div className="pb-slides">
          <div className="pb-slides-track">
            <div className="pb-slide" style={{ background: 'linear-gradient(135deg,#94a3b8,#334155)' }} />
            <div className="pb-slide" style={{ background: 'linear-gradient(135deg,#60a5fa,#1e3a8a)' }} />
            <div className="pb-slide" style={{ background: 'linear-gradient(135deg,#f9a8d4,#7c3aed)' }} />
          </div>
        </div>
      )}
      {effect === 'expandCards' && (
        <div className="pb-exp">
          <div className="pb-exp-tile" style={{ background: 'linear-gradient(135deg,#60a5fa,#1e3a8a)' }} />
          <div className="pb-exp-overlay" />
          <div className="pb-exp-card" style={{ background: 'linear-gradient(135deg,#60a5fa,#1e3a8a)' }} />
        </div>
      )}
      {effect === 'swarmCursor' && (
        <div className="pb-sw-wrap">
          <div className="pb-sw-cloud" />
          <div className="pb-cursor" style={{ left: 0, top: '50%' }} />
        </div>
      )}
      {effect === 'halftoneReveal' && (
        <div className="relative h-24 w-full overflow-hidden rounded-md bg-[#f4f1ea]" title="The cursor wipes the real photo out of the printed dots">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg,#7c5c3e,#3d2b1f 55%,#141414)' }} />
          <div className="absolute inset-0 opacity-95" style={{ backgroundImage: 'radial-gradient(circle at center, #101014 36%, transparent 37%)', backgroundSize: '6px 6px' }} />
          <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full ring-2 ring-white/70">
            <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg,#e8c86a,#8a5a2b 60%,#3d2b1f)' }} />
          </div>
          <span className="absolute bottom-1 right-2 text-[10px] font-medium text-white/85">cursor reveals the photo</span>
        </div>
      )}
      {effect === 'pixelSwap' && (
        <div className="relative h-24 w-full overflow-hidden rounded-md" title="Pixels rebuild the photo with its alternate">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg,#93c5fd,#1e3a8a 60%,#0c1a45)' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg,#fbbf24,#92400e 70%)', clipPath: 'polygon(50% 0,100% 0,100% 100%,50% 100%)' }} />
          <div
            className="absolute inset-0 opacity-90"
            style={{ backgroundImage: 'conic-gradient(#0000 25%,rgba(255,255,255,0.55) 0 50%,#0000 0 75%,rgba(255,255,255,0.55) 0)', backgroundSize: '14px 14px', backgroundPosition: '50% 0' }}
          />
          <span className="absolute bottom-1 right-2 text-[10px] font-medium text-white/90">pixels rebuild the photo</span>
        </div>
      )}
      {effect === 'cursorGrid' && (
        <div className="relative h-24 w-full overflow-hidden rounded-md bg-slate-950" title="The cursor lights up the grid">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.16) 1px, transparent 1px)',
              backgroundSize: '16px 16px',
            }}
          />
          <div
            className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(96,165,250,0.4), transparent 70%)' }}
          />
          {[
            ['38%', '34%'],
            ['50%', '44%'],
            ['58%', '58%'],
            ['42%', '62%'],
          ].map(([left, top], i) => (
            <div key={i} className="absolute h-3.5 w-3.5 border border-blue-200/90 bg-blue-300/10" style={{ left, top }} />
          ))}
          <span className="absolute bottom-1 right-2 text-[10px] font-medium text-white/85">cursor lights the grid</span>
        </div>
      )}
      {effect === 'fadeContent' && (
        <div className="relative h-24 w-full overflow-hidden rounded-md bg-slate-950" title="Content rows fade in as they scroll into view">
          <div className="absolute left-3 right-3 top-3 h-3.5 rounded-sm bg-slate-100" />
          <div className="absolute left-3 right-8 top-9 h-2 rounded-sm bg-slate-400 opacity-70" />
          <div
            className="absolute left-3 right-5 top-[52px] h-7 rounded-sm"
            style={{
              opacity: 0.45,
              backgroundImage:
                'radial-gradient(circle at 12% 30%, #e2e8f0 1px, transparent 1.6px), radial-gradient(circle at 42% 65%, #94a3b8 1px, transparent 1.6px), radial-gradient(circle at 74% 25%, #cbd5e1 1px, transparent 1.6px)',
              backgroundSize: '9px 8px',
            }}
          />
          <div className="absolute bottom-3 left-3 right-6 h-3.5 rounded-sm bg-slate-100 opacity-15 blur-[1.5px]" />
          <span className="absolute bottom-1 right-2 text-[10px] font-medium text-white/85">fades in on scroll</span>
        </div>
      )}
      {effect === 'electricBorder' && (
        <div className="relative h-24 w-full overflow-hidden rounded-md bg-slate-950" title="Lightning strands crackle around the photo edge">
          <div className="absolute left-8 top-4 h-16 w-28 rounded-xl bg-slate-800" />
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 200 96" fill="none">
            <defs>
              <filter id="pb-elec-glow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="2.4" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d="M34 15 L52 16 L74 13 L104 17 L128 14 L142 30 L139 48 L143 66 L120 79 L92 77 L60 80 L40 78 L31 60 L35 42 L32 28 Z"
              stroke="#7df9ff"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.85"
              filter="url(#pb-elec-glow)"
            />
            <path
              d="M34 15 L52 16 L74 13 L104 17 L128 14"
              stroke="#ffffff"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.9"
            />
            <path d="M158 34 l-7 9 6 2 -8 11" stroke="#7df9ff" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
          </svg>
          <span className="absolute bottom-1 right-2 text-[10px] font-medium text-cyan-200/90">current crackles at the edge</span>
        </div>
      )}
      {effect === 'orbitImages' && (
        <div className="relative h-24 w-full overflow-hidden rounded-md bg-slate-100" title="Gallery photos orbit around the avatar">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 200 96" fill="none">
            <ellipse cx="100" cy="50" rx="78" ry="26" transform="rotate(-8 100 50)" stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="4 4" opacity="0.7" />
          </svg>
          {/* back photo: smaller + dimmer */}
          <div className="absolute left-[84px] top-[20px] h-6 w-6 rounded-md bg-amber-300/60" title="" />
          {/* avatar in the middle */}
          <div className="absolute left-[86px] top-[30px] h-10 w-10 rounded-full border-2 border-white bg-blue-500 shadow" />
          {/* front photos: bigger, passing in front */}
          <div className="absolute left-[148px] top-[52px] h-9 w-9 rounded-lg border border-white bg-rose-400 shadow-md" />
          <div className="absolute left-[36px] top-[58px] h-8 w-8 rounded-lg border border-white bg-emerald-400 shadow-md" />
          <span className="absolute bottom-1 right-2 text-[10px] font-medium text-slate-600">drag to spin · click pulls forward</span>
        </div>
      )}
      {effect === 'staggerReveal' && (
        <div className="pb-stg">
          {[
            { d: '0.6s', bg: 'linear-gradient(135deg,#94a3b8,#334155)' },
            { d: '0s', bg: 'linear-gradient(135deg,#60a5fa,#1e3a8a)' },
            { d: '1.2s', bg: 'linear-gradient(135deg,#f9a8d4,#7c3aed)' },
            { d: '0.3s', bg: 'linear-gradient(135deg,#fcd34d,#b45309)' },
            { d: '0.9s', bg: 'linear-gradient(135deg,#6ee7b7,#065f46)' },
            { d: '0.15s', bg: 'linear-gradient(135deg,#fca5a5,#991b1b)' },
          ].map((cell, i) => (
            <div key={i} className="pb-stg-cell" style={{ animationDelay: cell.d, background: cell.bg }} />
          ))}
        </div>
      )}
      {effect === 'coverflow' && (
        <div className="pb-cf">
          <div className="pb-cf-card pb-cf-l" style={{ background: 'linear-gradient(135deg,#94a3b8,#334155)' }} />
          <div className="pb-cf-card pb-cf-r" style={{ background: 'linear-gradient(135deg,#f9a8d4,#7c3aed)' }} />
          <div className="pb-cf-card pb-cf-c" style={{ background: 'linear-gradient(135deg,#60a5fa,#1e3a8a)' }} />
        </div>
      )}
      {effect === 'tiltedCards' && (
        <div className="pb-tlt">
          <div className="pb-tlt-card" style={{ background: 'linear-gradient(135deg,#60a5fa,#1e3a8a)' }} />
          <div className="pb-tlt-card" style={{ background: 'linear-gradient(135deg,#f9a8d4,#7c3aed)' }} />
          <div className="pb-tlt-card" style={{ background: 'linear-gradient(135deg,#6ee7b7,#065f46)' }} />
        </div>
      )}
      {effect === 'flyingPosters' && (
        <div className="pb-fp">
          <div className="pb-fp-col pb-fp-up">
            <div className="pb-fp-tile" style={{ background: 'linear-gradient(135deg,#60a5fa,#1e3a8a)' }} />
            <div className="pb-fp-tile" style={{ background: 'linear-gradient(135deg,#f9a8d4,#7c3aed)' }} />
            <div className="pb-fp-tile" style={{ background: 'linear-gradient(135deg,#6ee7b7,#065f46)' }} />
          </div>
          <div className="pb-fp-col pb-fp-down">
            <div className="pb-fp-tile" style={{ background: 'linear-gradient(135deg,#fbbf24,#b45309)' }} />
            <div className="pb-fp-tile" style={{ background: 'linear-gradient(135deg,#22d3ee,#0e7490)' }} />
            <div className="pb-fp-tile" style={{ background: 'linear-gradient(135deg,#a78bfa,#4c1d95)' }} />
          </div>
        </div>
      )}
      {effect === 'cardSwap' && (
        <div className="pb-cs">
          <div className="pb-cs-card pb-cs-3" style={{ background: 'linear-gradient(135deg,#6ee7b7,#065f46)' }} />
          <div className="pb-cs-card pb-cs-2" style={{ background: 'linear-gradient(135deg,#fbbf24,#b45309)' }} />
          <div className="pb-cs-card pb-cs-1" style={{ background: 'linear-gradient(135deg,#60a5fa,#1e3a8a)' }} />
        </div>
      )}
      {effect === 'glassIcons' && (
        <div className="pb-gi">
          <b className="pb-gi-1"><i /></b>
          <b className="pb-gi-2"><i /></b>
          <b className="pb-gi-3"><i /></b>
        </div>
      )}
      {effect === 'elasticScrubber' && (
        <div className="pb-es">
          <div className="pb-es-photo"><span /></div>
          <div className="pb-es-rail"><i className="pb-es-fill" /><b className="pb-es-thumb" /></div>
        </div>
      )}
      {effect === 'infiniteMenu' && (
        <div className="pb-im">
          <div className="pb-im-sphere">
            <i className="pb-im-t1" /><i className="pb-im-t2" /><i className="pb-im-t3" />
            <i className="pb-im-t4" /><i className="pb-im-t5" /><i className="pb-im-t6" />
            <span className="pb-im-core" />
          </div>
        </div>
      )}
      {effect === 'bounceCards' && (
        <div className="pb-bc">
          <div className="pb-bc-fan">
            <i className="pb-bc-a" /><i className="pb-bc-b" /><i className="pb-bc-c" />
          </div>
        </div>
      )}
      {effect === 'flipCards' && (
        <div className="pb-fc">
          <div className="pb-fc-card">
            <i className="pb-fc-front" /><i className="pb-fc-back" />
          </div>
        </div>
      )}
      {effect === 'statsGauge' && (
        <div className="pb-sg">
          <div className="pb-sg-tank"><i className="pb-sg-fill pb-sg-a" /></div>
          <div className="pb-sg-tank"><i className="pb-sg-fill pb-sg-b" /></div>
          <div className="pb-sg-tank"><i className="pb-sg-fill pb-sg-c" /></div>
        </div>
      )}
      {effect === 'statsDial' && (
        <div className="pb-cd">
          <div className="pb-cd-d">
            <i className="pb-cd-b"><i /></i>
          </div>
          <span className="pb-cd-num">62%</span>
        </div>
      )}
      {effect === 'lineSpiral' && (
        <div className="pb-ls">
          <i className="pb-ls-r pb-ls-1" />
          <i className="pb-ls-r pb-ls-2" />
          <i className="pb-ls-r pb-ls-3" />
          <i className="pb-ls-r pb-ls-4" />
        </div>
      )}
      {effect === 'neonGlyphs' && (
        <div className="pb-ng">
          <i className="pb-ng-c pb-ng-1">A7K#Q0Z</i>
          <i className="pb-ng-c pb-ng-2">4XW9$F2</i>
          <i className="pb-ng-c pb-ng-3">R*5JN1+</i>
          <i className="pb-ng-c pb-ng-4">0G?Y8V</i>
        </div>
      )}
      {effect === 'holoMosaic' && (
        <div className="pb-hm">
          <i /><i /><i /><i /><i /><i /><i /><i /><i />
        </div>
      )}
      {effect === 'gradientAscii' && (
        <div className="pb-ga">
          <span style={{ opacity: .12 }}>..  .  . .. . . .. . .</span>
          <span style={{ opacity: .22 }}>. . : - = . : . : - . :</span>
          <span style={{ opacity: .35 }}>.. - = + x . - = + : - =</span>
          <span style={{ opacity: .5 }}>- = + = x X 0 = + x - = +</span>
          <span style={{ opacity: .68 }}>= + x X 0 S = x X 0 + x =</span>
          <span style={{ opacity: .85 }}>+ X 0 S 8 # 0 S 8 # X 0 +</span>
          <span style={{ opacity: 1 }}>X 0 S 8 # @ # 8 # @ S 8 # 0</span>
        </div>
      )}
      {effect === 'fluxLines' && (
        <div className="pb-fl">
          <i /><i /><i /><i />
        </div>
      )}
      {effect === 'aeroShards' && (
        <div className="pb-as">
          <i /><i /><i /><i /><i />
          <span className="pb-as-plus pb-as-p1">+</span>
          <span className="pb-as-plus pb-as-p2">+</span>
        </div>
      )}
      {effect === 'silk' && (
        <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(125deg, #251736 0%, #684b89 12%, #d2b9e6 18%, #4d356b 25%, #251736 33%)' }} />
      )}
      {effect === 'paperCrumple' && (
        <div className="pb-pc">
          <div className="pb-pc-sheet" />
        </div>
      )}
      {effect === 'lanyard' && (
        <div className="pb-lny">
          <div className="pb-lny-wrap">
            <div className="pb-lny-string" />
            <div className="pb-lny-ring" />
            <div className="pb-lny-card" />
          </div>
        </div>
      )}
      {effect === 'profileCard' && (
        <div className="pb-pc">
          <div className="pb-pc-card">
            <div className="pb-pc-photo" />
            <div className="pb-pc-foil" />
            <div className="pb-pc-foot" />
          </div>
        </div>
      )}
      {effect === 'dock' && (
        <>
          <span className="pb-dock-tip">Projects</span>
          <div className="pb-dock">
            <i />
            <i className="pb-dock-near" />
            <i className="pb-dock-mid" />
            <i className="pb-dock-near" />
            <i />
          </div>
        </>
      )}
      {(effect === 'headerHideOnScroll' || effect === 'builderBarHide') && (
        <>
          <div className="pb-hdr"><span>Logo</span><span>Docs · Blog · Contact</span></div>
          <div className="pb-hdr-body">
            <span style={{ width: '70%' }} />
            <span style={{ width: '90%' }} />
            <span style={{ width: '55%' }} />
            <span style={{ width: '80%' }} />
          </div>
        </>
      )}
      {effect === 'browseLightbox' && (
        <div className="pb-browse-frame">
          <div className="pb-browse-track">
            <div className="pb-browse-slide"><div className="pb-browse-photo" style={{ background: 'linear-gradient(135deg,#94a3b8,#334155)' }} /></div>
            <div className="pb-browse-slide"><div className="pb-browse-photo" style={{ background: 'linear-gradient(135deg,#60a5fa,#1e3a8a)' }} /></div>
            <div className="pb-browse-slide"><div className="pb-browse-photo" style={{ background: 'linear-gradient(135deg,#f9a8d4,#7c3aed)' }} /></div>
          </div>
          <div className="pb-browse-arrows">
            <span className="pb-browse-arrow">▲</span>
            <span className="pb-browse-arrow">▼</span>
          </div>
        </div>
      )}
    </div>
  );
}

// "Preview" button with a popup that plays the demo for one effect.
export function EffectPreviewButton({ effect }: { effect: EffectKey }) {
  const [open, setOpen] = React.useState(false);
  const info = EFFECT_INFO[effect];
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1 rounded-md border border-gray-300 bg-white px-2 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50"
      >
        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
        Preview
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{info.title}</DialogTitle>
            <DialogDescription>{info.description}</DialogDescription>
          </DialogHeader>
          <EffectDemo effect={effect} />
          <p className="text-xs text-gray-500">A simplified loop. Turn the effect on to see it on your page.</p>
        </DialogContent>
      </Dialog>
    </>
  );
}
