# Motion research — how modern sites animate, and our plan

Researched 2026-11-22. Sources: Motion (Framer Motion) v12 docs — animation and scroll guides; Chrome for Developers "Animate elements on scroll with scroll-driven animations"; GSAP site (note: GSAP is now free for everyone since Webflow's acquisition); Awwwards animation collection taxonomy (tags their winners carry: Microinteractions, Parallax, Transitions, Scrolling, Gestures/Interaction, Typography). Codrops was Cloudflare-blocked; browser support notes below are from knowledge, marked accordingly.

## 1. What "every modern website" actually does

Motion on current portfolio/SaaS/agency sites clusters into seven families. Ranked roughly by how common:

1. **Scroll-reveal on content blocks** — the near-universal one. Elements fade + rise (translateY 20–40px) or scale up slightly when they enter the viewport, usually once, often staggered across children (cards, timeline entries, gallery tiles). Two flavors per Motion docs: *scroll-triggered* (fires once on entry — fade-ins) vs *scroll-linked* (value bound to scroll position — parallax, progress).
2. **Button/interaction micro-interactions** — spring hover lift (translateY −2/-4px + shadow), tap scale-down (0.96–0.98), magnetic pull toward the cursor (Linear-style), shine/gradient sweep on hover, icon nudge (arrow slides right). These are the "feels alive" details.
3. **Hero motion** — auto-playing muted background video (we have this, incl. crossfade scene sequences), Ken Burns slow zoom on hero images, staggered headline reveal (word/line mask rising from a clip band), CTA entrance after the headline.
4. **Scroll-linked chrome** — sticky navbar that shrinks/gains blur+shadow after scroll, reading/section progress bars, parallax layers (background moves slower than foreground), scroll-scrubbed opacity/scale on hero content.
5. **Text animation** — word-by-word color reveal (we already support `wordColorReveal` in text styles), scramble/decode, typewriter (we have one for the wizard), line-mask reveals.
6. **Marquee/ticker** — infinite horizontal scroll rows of logos/images/short clips. Signature element of agency and portfolio sites.
7. **Ambient/cursor layer** — spotlight cards (cursor-following radial highlight), noise/grain overlays, animated gradient blobs/aurora backdrops, custom cursors. (We have SpotlightCard + AtmosphereBackdrop + the three Interactive Effects already.)

### Techniques mapped to our stack

| Technique | Modern implementation | Fits us? |
|---|---|---|
| Scroll reveals | framer-motion `whileInView` (builder) / **CSS `animation-timeline: view()`** (exported HTML — pure CSS, zero JS, degrades to static via `@supports`) | Yes — the key insight, see §3 |
| Scroll-linked parallax | CSS `animation-timeline: scroll()` in export; `useScroll`/`useTransform` in preview | Yes, same split |
| Button springs/magnetism | framer-motion `whileHover`/`whileTap`/spring; magnetic = small translate toward pointer, spring return | Yes; export needs ~30 lines vanilla (pointermove + CSS transform) |
| Marquee | Duplicate the track, translate −50% over N seconds linear infinite; pause on hover | Yes — pure CSS, survives export untouched |
| Ken Burns | CSS keyframes scale 1→1.08, ~20s ease alternate | Yes — pure CSS |
| Headline word reveal | Split into spans, staggered translateY+opacity; CSS `nth-child` delays survive export | Yes |
| GSAP ScrollTrigger | The classic award-site tool; now free | No — we already ship framer-motion, and GSAP doesn't help the vanilla-export constraint |

### Performance + accessibility rules (Chrome/web.dev guidance, consistent across sources)
- Animate **transform and opacity only** (compositor thread). Never animate layout properties (width/top/margin).
- Respect `prefers-reduced-motion`: disable transforms/auto-motion, keep instant opacity states. We already do this in AtmosphereBackdrop/SpotlightCard/PortfolioPreview/SignInScreen — any new motion must follow.
- Scroll-driven CSS animations run off the main thread in Chrome; IntersectionObserver reveals are the cheap cross-browser fallback; never block first paint on motion — content must start visible when neither the timeline nor JS applies (avoids invisible-content bugs).
- Reveal once (`once: true`) beats re-triggering for portfolio content — less jank, less distraction.
- Autoplay hero video stays muted, `preload="metadata"`, paused offscreen (export.ts already does the pause part).

## 2. What we already have (audit, 2026-11-22)

**Builder/preview (React + framer-motion 12):**
- `AnimatedSection/AnimatedStagger/AnimatedItem/AnimatedCounter` — opacity-only `whileInView` fade, 38 refs in PortfolioPreview. No translate/scale variants, no user control.
- `AnimatedText` + `wordColorReveal` text style; `TypingAnimation`; `MagneticButton` (spring, reduced-motion aware); `SplashButton`; `SpotlightCard`; `AtmosphereBackdrop` (keyframes, reduced-motion aware); `FloatingVideos` (marquee row — hardcoded to the wizard with fixed /vid*.mp4 files, not a user feature).
- Hero background `video` + crossfading scene sequences; Interactive Effects (mouse color shift, splash, ribbon) configured in EffectsPanel via `portfolio.effects`.

**Exported/published site (vanilla HTML/JS via lib/export.ts):**
- Keeps `<style>` blocks, video scenes with crossfade + offscreen pause, and `generateEffects()` re-implementing the 3 effects as vanilla JS.
- **Missing almost everything:** the React reveal animations do not exist in export — published sites are static. No reveals, no hover springs, no marquee, no parallax, no scroll chrome.

**The gap in one sentence:** the builder has tasteful-but-invisible-in-export motion; published sites have none; and neither has user-configurable per-section animation, scroll-linked effects, marquees, or button micro-interaction presets.
## 3. Architecture decision: the motion contract

Every motion feature must exist in two flavours from day one:
- **Builder:** framer-motion (already a dependency, reduced-motion aware).
- **Export:** plain CSS keyframes + `animation-timeline: view()/scroll()` inside a `@supports (animation-timeline: view())` block, with an IntersectionObserver fallback (~25 lines, one shared script) for browsers without scroll-driven CSS. Support as of late 2026 (from knowledge — verify on caniuse before shipping): Chrome/Edge yes since 115, Safari added in v26, Firefox not shipped. Content is fully visible when neither applies.
- Data model: `portfolio.motion` (portfolio-level: enabled flag, speed, reduced-motion respect) + `section.animation` (per-section: type, stagger, once). Add to `lib/types.ts`, the zod schema in `site-types.ts`, `normalizeImportedPortfolio`, templates, and the store, so it survives save/load/import/export round-trips (the import-validation work from earlier QA is the safety net).

## 4. Phased plan

- **Phase 1 — Reveal system (biggest visual win):** Motion tab in the builder panel: per-section `fade-up | fade | scale | slide-left | slide-right | blur-in | none`, stagger toggle, speed (slow/normal/fast). Builder: upgrade AnimatedSection to variant-based. Export: keyframes + `animation-timeline: view()` + IO fallback. Default `none` — zero surprise changes to existing drafts.
- **Phase 2 — Buttons:** hover-lift + tap-scale + optional shine sweep; magnetic option. Preview via the existing MagneticButton/framer springs; export as CSS transitions + a ~30-line vanilla magnetic script. Applies to CTA/contact/social buttons in preview and export.
- **Phase 3 — Scroll chrome:** navbar shrink-on-scroll, optional top progress bar, hero parallax (scroll-linked translate; CSS `scroll()` in export), Ken Burns for hero images.
- **Phase 4 — Signatures:** image/logo marquee section (generalizes FloatingVideos into a real user feature with uploads), word/line-mask headline reveals, spotlight-grid for project cards.

Order rationale: Phase 1 is what visitors notice first and is the pure win for exported sites; Phase 2 is the cheapest "feels premium" upgrade; Phases 3–4 are taste-level and configurable, so they ride on the settings foundation Phase 1 builds.

## 5. Open questions for the user
1. Defaults: motion strictly opt-in per section (`none` default), or ship a tasteful preset (fade-up + stagger) on **new** sections/templates only, never touching existing drafts?
2. Phase 1 granularity: per-section settings only, or per-element overrides later too?
3. Marquees: source content — uploaded images, existing project covers, or both?
4. Verification budget: each phase needs tsc + npm test + browser checks; browser passes depend on the user's Chrome session (no browser tooling in agent sessions).