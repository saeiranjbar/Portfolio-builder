'use client';

import React from 'react';
import { MousePointerClick, Droplet, Palette, Hand, Heart, Type, Images, PanelTop, Wand2, Sparkles, Move, RotateCcw, AlignLeft, Repeat, Gauge, FlipVertical2, Shuffle, Waves, Maximize2, Keyboard, Printer, LayoutGrid, Grid3x3, CloudFog, Zap, Orbit, Crosshair, Wind, Focus, StickyNote, Box, CircleDot, Droplets, Star, Aperture, CircleDashed, Dna, Layers, Layers2, Columns3, Gem, Dock, Plane, Layers3, Disc3, Binary, Grid2x2, Diamond } from 'lucide-react';
import { usePortfolioStore } from '@/lib/store';
import type { AboutSection, DockNavbarConfig, HeroSection, PortfolioSection, TextStyleSettings, RippleDistortionEffect, ScrollExpandEffect, ElasticMeshEffect, ElasticMeshMaterial, CipherRevealEffect, CipherRevealDirection, GhostTypeEffect, GhostTypeCursor, SwarmCursorEffect, SwarmIdle, SwarmClickEffect, OrbitImagesEffect, TargetCursorEffect, GhostCursorEffect, GradualBlurEffect, GradualBlurPosition, GradualBlurCurve, ClickSparkEffect, ClickSparkShape, ClickSparkEasing, StrandsEffect, SplashCursorEffect, SplashQuality, StickerPeelEffect, StickerFinish, CubesEffect, CubesEdgeStyle, MetaBallsEffect, MetaBallsVariant, MetaBallsMotion, BlobCursorEffect, BlobMaterial, BlobBlend, StarBorderEffect, StarBorderHover, StarBorderPosition, StarBorderDirection, HoloCardEffect, HoloPreset, HoloCardPosition, CircularCarouselEffect, CarouselPreset, CarouselIntro, CarouselAutoplay, FlexCarouselEffect, FlexPreset, FlexIntro, FlexFit, InfiniteSpiralEffect, SpiralAnimationMode, SpiralDirection, SpiralImageFit, DepthCarouselEffect, DepthTiltDirection, AccordionGalleryEffect, ScrollStackEffect, AccordionTrigger, AccordionOrientation, SpecularButtonEffect, SpecularButtonSize } from '@/lib/types';
import { DEFAULT_RIPPLE_DISTORTION, DEFAULT_SCROLL_EXPAND, DEFAULT_ELASTIC_MESH, DEFAULT_CIPHER_REVEAL, DEFAULT_GHOST_TYPE, DEFAULT_SWARM_CURSOR, DEFAULT_TARGET_CURSOR, DEFAULT_GHOST_CURSOR, DEFAULT_GRADUAL_BLUR, DEFAULT_CLICK_SPARK, DEFAULT_STRANDS, DEFAULT_SPLASH_CURSOR, DEFAULT_STICKER_PEEL, DEFAULT_CUBES, DEFAULT_METABALLS, DEFAULT_BLOB_CURSOR, DEFAULT_STAR_BORDER, DEFAULT_SPECULAR_BUTTON, DEFAULT_HOLO_CARD, DEFAULT_CIRCULAR_CAROUSEL, DEFAULT_FLEX_CAROUSEL, DEFAULT_INFINITE_SPIRAL, DEFAULT_DEPTH_CAROUSEL, DEFAULT_ACCORDION_GALLERY, DEFAULT_SCROLL_STACK, DEFAULT_HALFTONE_REVEAL, DEFAULT_PIXEL_SWAP, DEFAULT_CURSOR_GRID, DEFAULT_FADE_CONTENT, DEFAULT_ELECTRIC_BORDER, DEFAULT_ORBIT_IMAGES } from '@/lib/types';
import { CollapsibleSection } from './CollapsibleSection';
import { AnchorLinkInput } from './AnchorLinkInput';
import { CommaListInput } from './CommaListInput';
import { EffectPreviewButton } from './EffectPreview';

interface TypingWordsFieldProps {
  label: string;
  name: string;
  words: string[];
  fallback: string;
  placeholder: string;
  hint: string;
  onChange: (words: string[]) => void;
}

function TypingWordsField({ label, name, words, fallback, placeholder, hint, onChange }: TypingWordsFieldProps) {
  const isTyping = words.length > 0;
  return (
    <div className="space-y-2">
      <span className="text-xs text-gray-600 block">{label}</span>
      <label className="flex items-start gap-2 cursor-pointer">
        <input type="radio" name={name} className="mt-1" checked={!isTyping} onChange={() => onChange([])} />
        <span className="text-sm text-gray-700">Static {label.toLowerCase()}</span>
      </label>
      <label className="flex items-start gap-2 cursor-pointer">
        <input type="radio" name={name} className="mt-1" checked={isTyping} onChange={() => onChange([fallback])} />
        <span className="text-sm text-gray-700">Typing animation</span>
      </label>
      {isTyping && (
        <div className="space-y-2 pt-1">
          <CommaListInput values={words} onChange={onChange} placeholder={placeholder} />
          <p className="text-xs text-gray-500">{hint}</p>
        </div>
      )}
    </div>
  );
}

export function EffectsPanel() {
  const { portfolio, updateEffects, updateMotion, updateSection, updateNavbar } = usePortfolioStore();
  const buttonPress = portfolio.motion?.buttonPress === true;
  const doubleTapHeart = portfolio.motion?.doubleTapHeart === true;
  const headerHideOnScroll = portfolio.motion?.headerHideOnScroll === true;
  // Dock navbar variant (React Bits magnifying dock replaces the top bar).
  const dockNav = portfolio.navbar.variant === 'dock';
  const dockCfg = portfolio.navbar.dock ?? {};
  const dockBase = Math.min(72, Math.max(32, dockCfg.baseItemSize ?? 48));
  const dockPeak = Math.min(120, Math.max(dockBase, dockCfg.magnification ?? 70));
  const setDock = (patch: Partial<DockNavbarConfig>) => updateNavbar({ dock: { ...dockCfg, ...patch } });
  const hero = portfolio.sections.find((s) => s.type === 'hero') as HeroSection | undefined;
  const about = portfolio.sections.find((s) => s.type === 'about') as AboutSection | undefined;
  const statsSection = portfolio.sections.find((s) => s.type === 'stats') as { id: string; statsGauges?: boolean; statsDials?: boolean; stats: { id: string }[] } | undefined;
  const galleryTargets: { label: string; section: HeroSection | AboutSection }[] = [];
  if (hero) galleryTargets.push({ label: 'Hero', section: hero });
  if (about) galleryTargets.push({ label: 'About', section: about });
  // Sections that render a social-link row, each of which can be shown as glass tiles.
  const socialForGlass: { label: string; section: PortfolioSection; enabled: boolean }[] = [];
  const socialSectionForFooter = portfolio.sections.find((s) => s.type === 'social');
  portfolio.sections.forEach((s) => {
    if (s.type === 'social' && s.links.length > 0) socialForGlass.push({ label: 'Social', section: s, enabled: s.socialGlassIcons === true });
    if (s.type === 'contact' && (s.socialLinks?.length ?? 0) > 0) socialForGlass.push({ label: 'Contact', section: s, enabled: s.socialGlassIcons === true });
    if (s.type === 'footer' && (socialSectionForFooter?.type === 'social' ? socialSectionForFooter.links.length : 0) > 0) socialForGlass.push({ label: 'Footer', section: s, enabled: s.socialGlassIcons === true });
  });
  const effects = portfolio.effects || {
    mouseColorShift: { enabled: false, startColor: '#3b82f6', endColor: '#8b5cf6', intensity: 30 },
    splashButton: { enabled: false, text: 'Click Me!', link: '#contact', color: '#3b82f6', position: 'bottom-center' as const },
    colorRibbon: { enabled: false, color: '#8b5cf6', intensity: 40 },
  };
  // Portfolios saved before Ripple Distortion existed have no key — fall back.
  const ripple: RippleDistortionEffect = effects.rippleDistortion ?? DEFAULT_RIPPLE_DISTORTION;
  const rippleNeedsHeroImage =
    hero?.backgroundType !== 'image' || hero?.backgroundMode === 'sequence' || hero?.backgroundScope === 'section' || hero?.parallaxEnabled === true;
  // Portfolios saved before Scroll Expand existed have no key — fall back.
  const scrollExpand: ScrollExpandEffect = effects.scrollExpand ?? DEFAULT_SCROLL_EXPAND;
  const elasticMesh: ElasticMeshEffect = effects.elasticMesh ?? DEFAULT_ELASTIC_MESH;
  // Portfolios saved before Cipher Reveal existed have no key — fall back.
  const cipherReveal: CipherRevealEffect = effects.cipherReveal ?? DEFAULT_CIPHER_REVEAL;
  // Portfolios saved before Ghost Type existed have no key — fall back.
  const ghostType: GhostTypeEffect = effects.ghostType ?? DEFAULT_GHOST_TYPE;
  // Same fallback for the page-level swarm layer.
  const swarmCursor: SwarmCursorEffect = effects.swarmCursor ?? DEFAULT_SWARM_CURSOR;
  const targetCursorFx: TargetCursorEffect = effects.targetCursor ?? DEFAULT_TARGET_CURSOR;
  const ghostCursorFx: GhostCursorEffect = effects.ghostCursor ?? DEFAULT_GHOST_CURSOR;
  const gradualBlurFx: GradualBlurEffect = effects.gradualBlur ?? DEFAULT_GRADUAL_BLUR;
  const clickSparkFx: ClickSparkEffect = effects.clickSpark ?? DEFAULT_CLICK_SPARK;
  const strandsFx: StrandsEffect = effects.strands ?? DEFAULT_STRANDS;
  const splashCursorFx: SplashCursorEffect = effects.splashCursor ?? DEFAULT_SPLASH_CURSOR;
  const stickerPeelFx: StickerPeelEffect = effects.stickerPeel ?? DEFAULT_STICKER_PEEL;
  const cubesFx: CubesEffect = effects.cubes ?? DEFAULT_CUBES;
  const metaBallsFx: MetaBallsEffect = effects.metaBalls ?? DEFAULT_METABALLS;
  const blobCursorFx: BlobCursorEffect = effects.blobCursor ?? DEFAULT_BLOB_CURSOR;
  const starBorderFx: StarBorderEffect = effects.starBorder ?? DEFAULT_STAR_BORDER;
  const specularFx: SpecularButtonEffect = effects.specularButton ?? DEFAULT_SPECULAR_BUTTON;
  const holoCardFx: HoloCardEffect = effects.holoCard ?? DEFAULT_HOLO_CARD;
  const circularFx: CircularCarouselEffect = effects.circularCarousel ?? DEFAULT_CIRCULAR_CAROUSEL;
  const flexFx: FlexCarouselEffect = effects.flexCarousel ?? DEFAULT_FLEX_CAROUSEL;
  const spiralFx: InfiniteSpiralEffect = effects.infiniteSpiral ?? DEFAULT_INFINITE_SPIRAL;
  const depthFx: DepthCarouselEffect = effects.depthCarousel ?? DEFAULT_DEPTH_CAROUSEL;
  const accordFx: AccordionGalleryEffect = effects.accordionGallery ?? DEFAULT_ACCORDION_GALLERY;
  const stackFx: ScrollStackEffect = effects.scrollStack ?? DEFAULT_SCROLL_STACK;
  // Every image URL already used by the portfolio sections, for the Sticker
  // Peel image picker (a portfolio photo beats pasting a URL by hand).
  const stickerImageOptions: { url: string; label: string }[] = (() => {
    const found = new Map<string, string>();
    const walk = (value: unknown, label: string, depth: number, seen: Set<unknown>) => {
      if (!value || typeof value !== 'object' || depth > 3 || seen.has(value)) return;
      seen.add(value);
      if (Array.isArray(value)) {
        value.forEach((item) => walk(item, label, depth + 1, seen));
        return;
      }
      Object.entries(value as Record<string, unknown>).forEach(([key, entry]) => {
        if (typeof entry === 'string' && /image|photo|logo|src/i.test(key) && /^(https?:\/\/|\/|data:image\/)/.test(entry)) {
          if (!found.has(entry)) found.set(entry, label);
        } else {
          walk(entry, label, depth + 1, seen);
        }
      });
    };
    portfolio.sections.forEach((section) => {
      const label = (section as { title?: string }).title || section.type;
      walk(section, label, 0, new Set());
    });
    return Array.from(found, ([url, label]) => ({ url, label }));
  })();
  const halftonePress = effects.halftoneReveal ?? DEFAULT_HALFTONE_REVEAL;
  const pixelSwapFx = effects.pixelSwap ?? DEFAULT_PIXEL_SWAP;
  const cursorGridFx = effects.cursorGrid ?? DEFAULT_CURSOR_GRID;
  const fadeContentFx = effects.fadeContent ?? DEFAULT_FADE_CONTENT;
  const electricBorderFx = effects.electricBorder ?? DEFAULT_ELECTRIC_BORDER;
  const orbitFx = effects.orbitImages ?? DEFAULT_ORBIT_IMAGES;

  // --- Text Reveal effects -----------------------------------------------------
  // Optional per-segment reveal for the hero texts. Stored per field in the
  // hero's Text Styles (animationType), which makes the preview's AnimatedText
  // render the text through the TextEffect component:
  //   charFadeReveal — characters fade in one by one
  //   wordBlurReveal — words come out of a blur one by one
  //   wordSlideReveal — words slide up into place one by one
  //   charFlipReveal — characters flip upright one by one
  //   lineSlideReveal — whole text lines slide up out of a mask, one by one
  const heroTextFields: { key: 'name' | 'title' | 'subtitle' | 'bio'; label: string }[] = [
    { key: 'name', label: 'Name' },
    { key: 'title', label: 'Title' },
    { key: 'subtitle', label: 'Subtitle' },
    { key: 'bio', label: 'Bio' },
  ];
  type TextRevealMode = 'charFadeReveal' | 'wordBlurReveal' | 'wordSlideReveal' | 'charFlipReveal' | 'lineSlideReveal' | 'charBlurPulse' | 'wordSpeedBlurReveal' | 'charRollReveal' | 'textScrambleReveal' | 'textShimmer' | 'textShimmerWave';
  const revealDefaults: Record<TextRevealMode, { stagger: number; duration: number }> = {
    charFadeReveal: { stagger: 0.03, duration: 0.35 },
    wordBlurReveal: { stagger: 0.1, duration: 0.6 },
    wordSlideReveal: { stagger: 0.08, duration: 0.5 },
    charFlipReveal: { stagger: 0.04, duration: 0.3 },
    lineSlideReveal: { stagger: 0.2, duration: 0.4 },
    charBlurPulse: { stagger: 0.02, duration: 0.4 },
    wordSpeedBlurReveal: { stagger: 1.2, duration: 0.3 },
    charRollReveal: { stagger: 0.03, duration: 0.6 },
    textScrambleReveal: { stagger: 0.012, duration: 0.7 },
    textShimmer: { stagger: 0.4, duration: 1.2 },
    textShimmerWave: { stagger: 0.6, duration: 1.2 },
  };
  const toSeconds = (v: number | string | undefined, fallback: number) =>
    typeof v === 'string' ? parseFloat(v) || fallback : typeof v === 'number' ? v : fallback;
  const setReveal = (key: 'name' | 'title' | 'subtitle' | 'bio', on: boolean, mode: TextRevealMode) => {
    if (!hero) return;
    const prev: TextStyleSettings = hero.textStyles?.[key] || {};
    const defaults = revealDefaults[mode];
    const alreadyThisMode = prev.animationType === mode;
    updateSection(hero.id, {
      textStyles: {
        ...hero.textStyles,
        [key]: on
          // Switching from another animation restarts with this effect's defaults.
          ? { ...prev, animationType: mode, animationStagger: alreadyThisMode ? prev.animationStagger : defaults.stagger, animationDuration: alreadyThisMode ? prev.animationDuration : defaults.duration, animationDelay: prev.animationDelay ?? 0 }
          : { ...prev, animationType: 'none' as const },
      },
    } as Partial<PortfolioSection>);
  };
  const revealStyles = (mode: TextRevealMode) =>
    heroTextFields.map((field) => hero?.textStyles?.[field.key]).filter((style) => style?.animationType === mode);
  const revealStaggerMs = (mode: TextRevealMode) => Math.round(toSeconds(revealStyles(mode)[0]?.animationStagger, revealDefaults[mode].stagger) * 1000);
  const revealDurationMs = (mode: TextRevealMode) => Math.round(toSeconds(revealStyles(mode)[0]?.animationDuration, revealDefaults[mode].duration) * 1000);
  const revealDelayMs = (mode: TextRevealMode) => Math.round(toSeconds(revealStyles(mode)[0]?.animationDelay, 0) * 1000);
  const setRevealSpeed = (mode: TextRevealMode, patch: Partial<Pick<TextStyleSettings, 'animationStagger' | 'animationDuration' | 'animationDelay' | 'animationEase' | 'animationCharacterSet' | 'animationShimmerColor'>>) => {
    if (!hero) return;
    const next = { ...hero.textStyles };
    for (const field of heroTextFields) {
      const style = next[field.key];
      if (style?.animationType === mode) next[field.key] = { ...style, ...patch };
    }
    updateSection(hero.id, { textStyles: next } as Partial<PortfolioSection>);
  };
  // Shared checkbox list + speed sliders for one reveal mode.
  const renderRevealControls = (
    mode: TextRevealMode,
    intro: string,
    segmentName: string,
    staggerRange: { min: number; max: number; step: number },
    durationRange: { min: number; max: number; step: number },
    labels?: { stagger?: string; duration?: string; delay?: string },
    extra?: React.ReactNode,
  ) => (
    <div className="space-y-3">
      <p className="text-xs text-gray-500">{intro}</p>
      {heroTextFields.map((field) => (
        <label key={field.key} className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            className="h-4 w-4 accent-blue-600"
            checked={hero?.textStyles?.[field.key]?.animationType === mode}
            onChange={(e) => setReveal(field.key, e.target.checked, mode)}
          />
          <span className="text-sm text-gray-700">{field.label}</span>
        </label>
      ))}
      <div className="pt-3 space-y-3 border-t border-gray-200">
        <div>
          <span className="text-xs text-gray-600 block">{labels?.stagger ?? `Delay between ${segmentName}`}: {revealStaggerMs(mode)} ms</span>
          <input
            type="range"
            min={staggerRange.min}
            max={staggerRange.max}
            step={staggerRange.step}
            value={revealStaggerMs(mode)}
            onChange={(e) => setRevealSpeed(mode, { animationStagger: Number(e.target.value) / 1000 })}
            className="w-full mt-1"
          />
        </div>
        <div>
          <span className="text-xs text-gray-600 block">{labels?.duration ?? 'Reveal duration'}: {revealDurationMs(mode)} ms</span>
          <input
            type="range"
            min={durationRange.min}
            max={durationRange.max}
            step={durationRange.step}
            value={revealDurationMs(mode)}
            onChange={(e) => setRevealSpeed(mode, { animationDuration: Number(e.target.value) / 1000 })}
            className="w-full mt-1"
          />
        </div>
        <div>
          <span className="text-xs text-gray-600 block">{labels?.delay ?? 'Start delay'}: {revealDelayMs(mode)} ms</span>
          <input
            type="range"
            min={0}
            max={2000}
            step={100}
            value={revealDelayMs(mode)}
            onChange={(e) => setRevealSpeed(mode, { animationDelay: Number(e.target.value) / 1000 })}
            className="w-full mt-1"
          />
        </div>
      </div>
      {extra && <div className="pt-3 space-y-3 border-t border-gray-200">{extra}</div>}
      <p className="text-xs text-gray-500">
        If a Typing Animation is set for the title or subtitle, the typing wins there and this reveal applies to the remaining texts. Each text keeps its own colors and fonts from Text Styles.
      </p>
    </div>
  );

  return (
    <div className="space-y-3">
      {/* Mouse Color Shift Effect */}
      <CollapsibleSection title="Mouse Color Shift" icon={MousePointerClick} defaultOpen={false}>
        <div className="space-y-3">
          {/* Enable toggle */}
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect<EffectPreviewButton effect="mouseColorShift" /></span>
            <button
              onClick={() => updateEffects({ mouseColorShift: { ...effects.mouseColorShift, enabled: !effects.mouseColorShift.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${effects.mouseColorShift.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${effects.mouseColorShift.enabled ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          {effects.mouseColorShift.enabled && (
            <>
              <p className="text-xs text-gray-500">
                As the user moves their mouse from left to right, the screen background color smoothly shifts between two colors.
              </p>

              {/* Start color (left) */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Start Color (Left)</label>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded border border-gray-300 overflow-hidden" style={{ backgroundColor: effects.mouseColorShift.startColor }}>
                    <input
                      type="color"
                      value={effects.mouseColorShift.startColor}
                      onChange={(e) => updateEffects({ mouseColorShift: { ...effects.mouseColorShift, startColor: e.target.value } })}
                      className="w-full h-full opacity-0 cursor-pointer"
                    />
                  </div>
                  <input
                    type="text"
                    value={effects.mouseColorShift.startColor}
                    onChange={(e) => updateEffects({ mouseColorShift: { ...effects.mouseColorShift, startColor: e.target.value } })}
                    className="flex-1 px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-black"
                  />
                </div>
              </div>

              {/* End color (right) */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">End Color (Right)</label>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded border border-gray-300 overflow-hidden" style={{ backgroundColor: effects.mouseColorShift.endColor }}>
                    <input
                      type="color"
                      value={effects.mouseColorShift.endColor}
                      onChange={(e) => updateEffects({ mouseColorShift: { ...effects.mouseColorShift, endColor: e.target.value } })}
                      className="w-full h-full opacity-0 cursor-pointer"
                    />
                  </div>
                  <input
                    type="text"
                    value={effects.mouseColorShift.endColor}
                    onChange={(e) => updateEffects({ mouseColorShift: { ...effects.mouseColorShift, endColor: e.target.value } })}
                    className="flex-1 px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-black"
                  />
                </div>
              </div>

              {/* Intensity slider */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">
                  Intensity: {effects.mouseColorShift.intensity}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={effects.mouseColorShift.intensity}
                  onChange={(e) => updateEffects({ mouseColorShift: { ...effects.mouseColorShift, intensity: parseInt(e.target.value) } })}
                  className="w-full"
                />
              </div>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Splash Button Effect */}
      <CollapsibleSection title="Splash CTA Button" icon={Droplet} defaultOpen={false}>
        <div className="space-y-3">
          {/* Enable toggle */}
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect<EffectPreviewButton effect="splashButton" /></span>
            <button
              onClick={() => updateEffects({ splashButton: { ...effects.splashButton, enabled: !effects.splashButton.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${effects.splashButton.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${effects.splashButton.enabled ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          {effects.splashButton.enabled && (
            <>
              <p className="text-xs text-gray-500">
                A floating button appears at the bottom of the screen with a splash animation. When clicked, a liquid ripple expands outward.
              </p>

              {/* Button text */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Button Text</label>
                <input
                  type="text"
                  value={effects.splashButton.text}
                  onChange={(e) => updateEffects({ splashButton: { ...effects.splashButton, text: e.target.value } })}
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-black"
                  placeholder="Click Me!"
                />
              </div>

              {/* Button link */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Link (URL or #section)</label>
                <AnchorLinkInput
                  value={effects.splashButton.link}
                  onChange={(v) => updateEffects({ splashButton: { ...effects.splashButton, link: v } })}
                  placeholder="#contact"
                />
              </div>

              {/* Button color */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Splash Color</label>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded border border-gray-300 overflow-hidden" style={{ backgroundColor: effects.splashButton.color }}>
                    <input
                      type="color"
                      value={effects.splashButton.color}
                      onChange={(e) => updateEffects({ splashButton: { ...effects.splashButton, color: e.target.value } })}
                      className="w-full h-full opacity-0 cursor-pointer"
                    />
                  </div>
                  <input
                    type="text"
                    value={effects.splashButton.color}
                    onChange={(e) => updateEffects({ splashButton: { ...effects.splashButton, color: e.target.value } })}
                    className="flex-1 px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-black"
                  />
                </div>
              </div>

              {/* Position */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Position</label>
                <select
                  value={effects.splashButton.position}
                  onChange={(e) => updateEffects({ splashButton: { ...effects.splashButton, position: e.target.value as any } })}
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="bottom-center">Bottom Center</option>
                  <option value="bottom-right">Bottom Right</option>
                  <option value="bottom-left">Bottom Left</option>
                </select>
              </div>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Star Border CTA Effect */}
      <CollapsibleSection title="Star Border CTA" icon={Star} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect</span>
            <button
              type="button"
              onClick={() => updateEffects({ starBorder: { ...starBorderFx, enabled: !starBorderFx.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${starBorderFx.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${starBorderFx.enabled ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          {starBorderFx.enabled && (
            <>
              <p className="text-xs text-gray-500">
                A floating button with a star of light orbiting its border,
                leaving a glowing trail. Sparkle adds a twinkling glint that
                sheds stardust; clicking races light from the pressed point.
                The look follows the page theme automatically.
              </p>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Button text</label>
                <input
                  type="text"
                  value={starBorderFx.text}
                  onChange={(e) => updateEffects({ starBorder: { ...starBorderFx, text: e.target.value } })}
                  placeholder="Get started"
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Link (URL or #section)</label>
                <AnchorLinkInput
                  value={starBorderFx.link}
                  onChange={(v) => updateEffects({ starBorder: { ...starBorderFx, link: v } })}
                  placeholder="#contact"
                />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Position</label>
                <select
                  value={starBorderFx.position}
                  onChange={(e) => updateEffects({ starBorder: { ...starBorderFx, position: e.target.value as StarBorderPosition } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="bottom-center">Bottom center</option>
                  <option value="bottom-right">Bottom right</option>
                  <option value="bottom-left">Bottom left</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Lap time: {starBorderFx.duration}s</label>
                <input type="range" min={0.5} max={12} step={0.25} value={starBorderFx.duration} onChange={(e) => updateEffects({ starBorder: { ...starBorderFx, duration: Number(e.target.value) } })} className="w-full accent-blue-500" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Direction</label>
                <select
                  value={starBorderFx.direction}
                  onChange={(e) => updateEffects({ starBorder: { ...starBorderFx, direction: e.target.value as StarBorderDirection } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="clockwise">Clockwise</option>
                  <option value="counterclockwise">Counterclockwise</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Stars: {starBorderFx.stars}</label>
                <input type="range" min={1} max={6} step={1} value={starBorderFx.stars} onChange={(e) => updateEffects({ starBorder: { ...starBorderFx, stars: Number(e.target.value) } })} className="w-full accent-blue-500" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Trail length: {Math.round(starBorderFx.trailLength * 100)}% of border</label>
                <input type="range" min={0} max={1} step={0.05} value={starBorderFx.trailLength} onChange={(e) => updateEffects({ starBorder: { ...starBorderFx, trailLength: Number(e.target.value) } })} className="w-full accent-blue-500" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Border width: {starBorderFx.thickness} px</label>
                <input type="range" min={0.5} max={6} step={0.5} value={starBorderFx.thickness} onChange={(e) => updateEffects({ starBorder: { ...starBorderFx, thickness: Number(e.target.value) } })} className="w-full accent-blue-500" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Corner radius: {starBorderFx.radius} px</label>
                <input type="range" min={0} max={40} step={1} value={starBorderFx.radius} onChange={(e) => updateEffects({ starBorder: { ...starBorderFx, radius: Number(e.target.value) } })} className="w-full accent-blue-500" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Glow: {Math.round(starBorderFx.glow * 100)}%</label>
                <input type="range" min={0} max={1} step={0.05} value={starBorderFx.glow} onChange={(e) => updateEffects({ starBorder: { ...starBorderFx, glow: Number(e.target.value) } })} className="w-full accent-blue-500" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">On hover / focus</label>
                <select
                  value={starBorderFx.hover}
                  onChange={(e) => updateEffects({ starBorder: { ...starBorderFx, hover: e.target.value as StarBorderHover } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="lap">Lap — send the star once around</option>
                  <option value="brighten">Brighten — shine the light stronger</option>
                  <option value="reveal">Reveal — hidden until hovered</option>
                  <option value="none">Nothing</option>
                </select>
              </div>

              <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input type="checkbox" checked={starBorderFx.sparkle} onChange={(e) => updateEffects({ starBorder: { ...starBorderFx, sparkle: e.target.checked } })} className="rounded border-gray-300" />
                <span>Sparkle — twinkling glint shedding stardust</span>
              </label>

              <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input type="checkbox" checked={starBorderFx.clickPulse} onChange={(e) => updateEffects({ starBorder: { ...starBorderFx, clickPulse: e.target.checked } })} className="rounded border-gray-300" />
                <span>Click pulse — light races from the pressed point</span>
              </label>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Star color (empty = theme default)</label>
                <input
                  type="text"
                  value={starBorderFx.color}
                  onChange={(e) => updateEffects({ starBorder: { ...starBorderFx, color: e.target.value } })}
                  placeholder="auto (white / ink)"
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Trail color (empty = star color)</label>
                <input
                  type="text"
                  value={starBorderFx.trailColor}
                  onChange={(e) => updateEffects({ starBorder: { ...starBorderFx, trailColor: e.target.value } })}
                  placeholder="follows star color"
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Surface color (empty = theme)</label>
                <input
                  type="text"
                  value={starBorderFx.backgroundColor}
                  onChange={(e) => updateEffects({ starBorder: { ...starBorderFx, backgroundColor: e.target.value } })}
                  placeholder="auto (dark / light)"
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Text color (empty = theme)</label>
                <input
                  type="text"
                  value={starBorderFx.textColor}
                  onChange={(e) => updateEffects({ starBorder: { ...starBorderFx, textColor: e.target.value } })}
                  placeholder="auto"
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Resting border color (empty = theme)</label>
                <input
                  type="text"
                  value={starBorderFx.borderColor}
                  onChange={(e) => updateEffects({ starBorder: { ...starBorderFx, borderColor: e.target.value } })}
                  placeholder="auto"
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                />
              </div>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Specular CTA Button */}
      <CollapsibleSection title="Specular CTA Button" icon={Gem} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect</span>
            <button
              type="button"
              onClick={() => updateEffects({ specularButton: { ...specularFx, enabled: !specularFx.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${specularFx.enabled ? 'bg-blue-600' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${specularFx.enabled ? 'left-6' : 'left-1'}`} />
            </button>
          </div>
          {specularFx.enabled && (
            <>
              <p className="text-xs text-gray-500">
                A floating glass button whose edge catches a rim of light that
                sticks to the side nearest your cursor, brightens as you
                approach and flashes on press; auto-circle keeps the light
                orbiting while the cursor is away. Anchored like the Splash and
                Star Border CTAs — they can all be on at once. Empty color
                fields follow the page theme. Needs WebGL2; without it the
                button stays plain glass.
              </p>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Button text</label>
                <input
                  type="text"
                  value={specularFx.text}
                  onChange={(e) => updateEffects({ specularButton: { ...specularFx, text: e.target.value } })}
                  placeholder="Get started"
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Link (URL or #section)</label>
                <AnchorLinkInput
                  value={specularFx.link}
                  onChange={(v) => updateEffects({ specularButton: { ...specularFx, link: v } })}
                  placeholder="#contact"
                />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Position</label>
                <select
                  value={specularFx.position}
                  onChange={(e) => updateEffects({ specularButton: { ...specularFx, position: e.target.value as StarBorderPosition } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="bottom-center">Bottom center</option>
                  <option value="bottom-right">Bottom right</option>
                  <option value="bottom-left">Bottom left</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Size</label>
                <select
                  value={specularFx.size}
                  onChange={(e) => updateEffects({ specularButton: { ...specularFx, size: e.target.value as SpecularButtonSize } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="sm">Small</option>
                  <option value="md">Medium</option>
                  <option value="lg">Large</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Corner radius: {specularFx.radius}px</label>
                <input type="range" min="0" max="40" step="1" value={specularFx.radius} onChange={(e) => updateEffects({ specularButton: { ...specularFx, radius: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Glass fill: {Math.round(specularFx.tintOpacity * 100)}%</label>
                <input type="range" min="0" max="1" step="0.02" value={specularFx.tintOpacity} onChange={(e) => updateEffects({ specularButton: { ...specularFx, tintOpacity: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Backdrop blur: {specularFx.blur}px</label>
                <input type="range" min="0" max="20" step="1" value={specularFx.blur} onChange={(e) => updateEffects({ specularButton: { ...specularFx, blur: Number(e.target.value) } })} className="w-full" />
              </div>
<div>
                <label className="text-xs text-gray-600 mb-1 block">Light brightness: {specularFx.intensity.toFixed(1)}</label>
                <input type="range" min="0" max="2" step="0.1" value={specularFx.intensity} onChange={(e) => updateEffects({ specularButton: { ...specularFx, intensity: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Idle light: {Math.round(specularFx.idleIntensity * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={specularFx.idleIntensity} onChange={(e) => updateEffects({ specularButton: { ...specularFx, idleIntensity: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Lit arc: {specularFx.shineSize}°</label>
                <input type="range" min="2" max="90" step="1" value={specularFx.shineSize} onChange={(e) => updateEffects({ specularButton: { ...specularFx, shineSize: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Light fade: {specularFx.shineFade}°</label>
                <input type="range" min="2" max="180" step="2" value={specularFx.shineFade} onChange={(e) => updateEffects({ specularButton: { ...specularFx, shineFade: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Edge thickness: {specularFx.thickness.toFixed(1)}px</label>
                <input type="range" min="0.2" max="6" step="0.2" value={specularFx.thickness} onChange={(e) => updateEffects({ specularButton: { ...specularFx, thickness: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Glow: {specularFx.glow.toFixed(1)}</label>
                <input type="range" min="0" max="3" step="0.1" value={specularFx.glow} onChange={(e) => updateEffects({ specularButton: { ...specularFx, glow: Number(e.target.value) } })} className="w-full" />
              </div>
              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={specularFx.followMouse} onChange={(e) => updateEffects({ specularButton: { ...specularFx, followMouse: e.target.checked } })} className="rounded" />
                Light follows the cursor
              </label>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Tracking range: {specularFx.proximity}px</label>
                <input type="range" min="60" max="600" step="20" value={specularFx.proximity} onChange={(e) => updateEffects({ specularButton: { ...specularFx, proximity: Number(e.target.value) } })} className="w-full" />
              </div>
              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={specularFx.autoAnimate} onChange={(e) => updateEffects({ specularButton: { ...specularFx, autoAnimate: e.target.checked } })} className="rounded" />
                Keep the light circling when idle
              </label>
              {specularFx.autoAnimate && (
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Circle speed: {specularFx.speed.toFixed(2)} rounds/sec</label>
                  <input type="range" min="0.05" max="2" step="0.05" value={specularFx.speed} onChange={(e) => updateEffects({ specularButton: { ...specularFx, speed: Number(e.target.value) } })} className="w-full" />
                </div>
              )}
<div>
                <label className="text-xs text-gray-600 mb-1 block">Glass tint (empty = theme)</label>
                <input
                  type="text"
                  value={specularFx.tint}
                  onChange={(e) => updateEffects({ specularButton: { ...specularFx, tint: e.target.value } })}
                  placeholder="auto"
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Label color (empty = theme)</label>
                <input
                  type="text"
                  value={specularFx.textColor}
                  onChange={(e) => updateEffects({ specularButton: { ...specularFx, textColor: e.target.value } })}
                  placeholder="auto"
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Edge light color (empty = theme)</label>
                <input
                  type="text"
                  value={specularFx.lineColor}
                  onChange={(e) => updateEffects({ specularButton: { ...specularFx, lineColor: e.target.value } })}
                  placeholder="auto"
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Resting edge color (empty = theme)</label>
                <input
                  type="text"
                  value={specularFx.baseColor}
                  onChange={(e) => updateEffects({ specularButton: { ...specularFx, baseColor: e.target.value } })}
                  placeholder="auto"
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                />
              </div>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Color Ribbon Effect */}
      <CollapsibleSection title="Color Ribbon" icon={Palette} defaultOpen={false}>
        <div className="space-y-3">
          {/* Enable toggle */}
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect<EffectPreviewButton effect="colorRibbon" /></span>
            <button
              onClick={() => updateEffects({ colorRibbon: { ...effects.colorRibbon, enabled: !effects.colorRibbon.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${effects.colorRibbon.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${effects.colorRibbon.enabled ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          {effects.colorRibbon.enabled && (
            <>
              <p className="text-xs text-gray-500">
                A vertical ribbon spans the full page height from the left edge to the cursor. As the user moves the mouse left or right, the ribbon width expands or shrinks accordingly.
              </p>

              {/* Ribbon color */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Ribbon Color</label>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded border border-gray-300 overflow-hidden" style={{ backgroundColor: effects.colorRibbon.color }}>
                    <input
                      type="color"
                      value={effects.colorRibbon.color}
                      onChange={(e) => updateEffects({ colorRibbon: { ...effects.colorRibbon, color: e.target.value } })}
                      className="w-full h-full opacity-0 cursor-pointer"
                    />
                  </div>
                  <input
                    type="text"
                    value={effects.colorRibbon.color}
                    onChange={(e) => updateEffects({ colorRibbon: { ...effects.colorRibbon, color: e.target.value } })}
                    className="flex-1 px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-black"
                  />
                </div>
              </div>

              {/* Intensity slider */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">
                  Intensity: {effects.colorRibbon.intensity}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={effects.colorRibbon.intensity}
                  onChange={(e) => updateEffects({ colorRibbon: { ...effects.colorRibbon, intensity: parseInt(e.target.value) } })}
                  className="w-full"
                />
              </div>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Ripple Distortion Effect */}
      <CollapsibleSection title="Ripple Distortion" icon={Waves} defaultOpen={false}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect<EffectPreviewButton effect="rippleDistortion" /></span>
            <button
              type="button"
              onClick={() => updateEffects({ rippleDistortion: { ...ripple, enabled: !ripple.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${ripple.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${ripple.enabled ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          {ripple.enabled && (
            <>
              {rippleNeedsHeroImage && (
                <p className="text-xs text-amber-600">
                  Ripple Distortion needs the Hero section to use a single image background (not a color, gradient, video, switching background, section-scoped or parallax image).
                </p>
              )}

              {/* Trigger */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Disturbed by</label>
                <select
                  value={ripple.trigger}
                  onChange={(e) => updateEffects({ rippleDistortion: { ...ripple, trigger: e.target.value as RippleDistortionEffect['trigger'] } })}
                  className="w-full rounded border border-gray-300 px-2 py-1.5 text-sm"
                >
                  <option value="hover">Pointer motion</option>
                  <option value="click">Clicks only</option>
                  <option value="both">Motion and clicks</option>
                </select>
              </div>

              {/* Quality */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Quality</label>
                <select
                  value={ripple.quality}
                  onChange={(e) => updateEffects({ rippleDistortion: { ...ripple, quality: e.target.value as RippleDistortionEffect['quality'] } })}
                  className="w-full rounded border border-gray-300 px-2 py-1.5 text-sm"
                >
                  <option value="low">Low (fastest)</option>
                  <option value="medium">Medium</option>
                  <option value="high">High (crispest)</option>
                </select>
              </div>
{/* Strength slider */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">
                  Strength: {ripple.strength}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={ripple.strength}
                  onChange={(e) => updateEffects({ rippleDistortion: { ...ripple, strength: parseInt(e.target.value) } })}
                  className="w-full"
                />
              </div>

              {/* Rings slider */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">
                  Ripple rings: {ripple.rings}
                </label>
                <input
                  type="range"
                  min="0"
                  max="8"
                  value={ripple.rings}
                  onChange={(e) => updateEffects({ rippleDistortion: { ...ripple, rings: parseInt(e.target.value) } })}
                  className="w-full"
                />
                <p className="text-xs text-gray-500 mt-1">0 gives a single plain swell; more rings add concentric waves inside each ripple.</p>
              </div>

              {/* Tint color */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Water tint</label>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded border border-gray-300 overflow-hidden" style={{ backgroundColor: ripple.tint }}>
                    <input
                      type="color"
                      value={ripple.tint}
                      onChange={(e) => updateEffects({ rippleDistortion: { ...ripple, tint: e.target.value } })}
                      className="w-full h-full opacity-0 cursor-pointer"
                    />
                  </div>
                  <input
                    type="text"
                    value={ripple.tint}
                    onChange={(e) => updateEffects({ rippleDistortion: { ...ripple, tint: e.target.value } })}
                    className="flex-1 rounded border border-gray-300 px-2 py-1 text-sm"
                  />
                </div>
              </div>

              {/* Tint amount slider */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">
                  Tint strength: {ripple.tintAmount}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={ripple.tintAmount}
                  onChange={(e) => updateEffects({ rippleDistortion: { ...ripple, tintAmount: parseInt(e.target.value) } })}
                  className="w-full"
                />
              </div>

              {/* Grayscale toggle */}
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={ripple.grayscale}
                  onChange={(e) => updateEffects({ rippleDistortion: { ...ripple, grayscale: e.target.checked } })}
                />
                <span className="text-sm text-gray-700">Grayscale image</span>
              </label>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Scroll Expand Effect */}
      <CollapsibleSection title="Scroll Expand" icon={Maximize2} defaultOpen={false}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect<EffectPreviewButton effect="scrollExpand" /></span>
            <button
              type="button"
              onClick={() => updateEffects({ scrollExpand: { ...scrollExpand, enabled: !scrollExpand.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${scrollExpand.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${scrollExpand.enabled ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          {scrollExpand.enabled && (
            <>
              {rippleNeedsHeroImage && (
                <p className="text-xs text-amber-600">
                  Scroll Expand needs the Hero section to use a single image background (not a color, gradient, video, switching background, section-scoped or parallax image).
                </p>
              )}
              <p className="text-xs text-gray-500">
                The hero image starts as a small rounded frame and expands to fill the screen as the visitor scrolls, then releases after a short hold. Turning it on switches off Ripple Distortion — both take over the hero image background.
              </p>

              {/* Start frame width */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">
                  Frame width at rest: {scrollExpand.startWidth}%
                </label>
                <input
                  type="range"
                  min="20"
                  max="90"
                  value={scrollExpand.startWidth}
                  onChange={(e) => updateEffects({ scrollExpand: { ...scrollExpand, startWidth: parseInt(e.target.value) } })}
                  className="w-full"
                />
              </div>

              {/* Start frame height */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">
                  Frame height at rest: {scrollExpand.startHeight}%
                </label>
                <input
                  type="range"
                  min="30"
                  max="95"
                  value={scrollExpand.startHeight}
                  onChange={(e) => updateEffects({ scrollExpand: { ...scrollExpand, startHeight: parseInt(e.target.value) } })}
                  className="w-full"
                />
              </div>

              {/* Media zoom at rest */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">
                  Media zoom at rest: {Math.round(scrollExpand.mediaZoom * 100)}%
                </label>
                <input
                  type="range"
                  min="100"
                  max="200"
                  value={Math.round(scrollExpand.mediaZoom * 100)}
                  onChange={(e) => updateEffects({ scrollExpand: { ...scrollExpand, mediaZoom: parseInt(e.target.value) / 100 } })}
                  className="w-full"
                />
                <p className="text-xs text-gray-500 mt-1">The image is zoomed in at rest and eases back to normal size as the frame opens.</p>
              </div>

              {/* Scroll distance */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">
                  Expansion scroll: {scrollExpand.scrollDistance.toFixed(1)} screens
                </label>
                <input
                  type="range"
                  min="0.4"
                  max="3"
                  step="0.1"
                  value={scrollExpand.scrollDistance}
                  onChange={(e) => updateEffects({ scrollExpand: { ...scrollExpand, scrollDistance: parseFloat(e.target.value) } })}
                  className="w-full"
                />
              </div>

              {/* Hold distance */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">
                  Hold at full bleed: {scrollExpand.holdDistance.toFixed(2)} screens
                </label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={scrollExpand.holdDistance}
                  onChange={(e) => updateEffects({ scrollExpand: { ...scrollExpand, holdDistance: parseFloat(e.target.value) } })}
                  className="w-full"
                />
                <p className="text-xs text-gray-500 mt-1">Extra scroll the expanded image stays pinned before releasing to the page.</p>
              </div>

              {/* Smoothing */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">
                  Smoothing: {scrollExpand.smoothing <= 0 ? 'locked to scrollbar' : `${scrollExpand.smoothing.toFixed(2)} s`}
                </label>
                <input
                  type="range"
                  min="0"
                  max="0.4"
                  step="0.05"
                  value={scrollExpand.smoothing}
                  onChange={(e) => updateEffects({ scrollExpand: { ...scrollExpand, smoothing: parseFloat(e.target.value) } })}
                  className="w-full"
                />
              </div>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Elastic Mesh Effect */}
      <CollapsibleSection title="Elastic Mesh" icon={Sparkles} defaultOpen={false}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect<EffectPreviewButton effect="elasticMesh" /></span>
            <button
              type="button"
              onClick={() => updateEffects({ elasticMesh: { ...elasticMesh, enabled: !elasticMesh.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${elasticMesh.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${elasticMesh.enabled ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          {elasticMesh.enabled && (
            <>
              <p className="text-xs text-gray-500">
                The Hero name text is inflated into a squishy WebGL object the visitor can press, drag and poke.
                It replaces the plain name rendering and works alongside the other effects. Requires WebGL 2.
              </p>

              {/* Material finish */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Material</label>
                <select
                  value={elasticMesh.material}
                  onChange={(e) => updateEffects({ elasticMesh: { ...elasticMesh, material: e.target.value as ElasticMeshMaterial } })}
                  className="w-full border border-gray-300 rounded-md px-2 py-1.5 text-sm"
                >
                  <option value="balloon">Balloon (glossy)</option>
                  <option value="chrome">Chrome (mirror)</option>
                  <option value="jelly">Jelly (glowing)</option>
                  <option value="clay">Clay (matte)</option>
                </select>
              </div>

              {/* Base color */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Material color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={elasticMesh.color}
                    onChange={(e) => updateEffects({ elasticMesh: { ...elasticMesh, color: e.target.value } })}
                    className="h-8 w-12 cursor-pointer rounded border border-gray-300"
                  />
                  <input
                    type="text"
                    value={elasticMesh.color}
                    onChange={(e) => updateEffects({ elasticMesh: { ...elasticMesh, color: e.target.value } })}
                    className="flex-1 border border-gray-300 rounded-md px-2 py-1 text-sm"
                  />
                </div>
              </div>
              {/* Puffiness */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">
                  Puffiness: {elasticMesh.inflate.toFixed(2)}
                </label>
                <input
                  type="range"
                  min="0.2"
                  max="2"
                  step="0.05"
                  value={elasticMesh.inflate}
                  onChange={(e) => updateEffects({ elasticMesh: { ...elasticMesh, inflate: parseFloat(e.target.value) } })}
                  className="w-full"
                />
                <p className="text-xs text-gray-500 mt-1">1 gives round puffy tubes; lower is flatter, higher is balloon-like.</p>
              </div>

              {/* Stiffness */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">
                  Stiffness: {elasticMesh.stiffness.toFixed(2)}
                </label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={elasticMesh.stiffness}
                  onChange={(e) => updateEffects({ elasticMesh: { ...elasticMesh, stiffness: parseFloat(e.target.value) } })}
                  className="w-full"
                />
              </div>

              {/* Wobble */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">
                  Wobble: {elasticMesh.wobble.toFixed(2)}
                </label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={elasticMesh.wobble}
                  onChange={(e) => updateEffects({ elasticMesh: { ...elasticMesh, wobble: parseFloat(e.target.value) } })}
                  className="w-full"
                />
                <p className="text-xs text-gray-500 mt-1">How long the material jiggles after a poke or a pull.</p>
              </div>

              {/* Stretch */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">
                  Stretch: {elasticMesh.stretch.toFixed(2)}
                </label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={elasticMesh.stretch}
                  onChange={(e) => updateEffects({ elasticMesh: { ...elasticMesh, stretch: parseFloat(e.target.value) } })}
                  className="w-full"
                />
              </div>
{/* Press depth */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">
                  Press depth: {elasticMesh.press.toFixed(2)}
                </label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={elasticMesh.press}
                  onChange={(e) => updateEffects({ elasticMesh: { ...elasticMesh, press: parseFloat(e.target.value) } })}
                  className="w-full"
                />
                <p className="text-xs text-gray-500 mt-1">Depth of the dent under the cursor and of a poke.</p>
              </div>

              {/* Grab radius */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">
                  Grab radius: {elasticMesh.grabRadius}px
                </label>
                <input
                  type="range"
                  min="20"
                  max="160"
                  value={elasticMesh.grabRadius}
                  onChange={(e) => updateEffects({ elasticMesh: { ...elasticMesh, grabRadius: parseInt(e.target.value) } })}
                  className="w-full"
                />
              </div>

              {/* Shadow */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">
                  Shadow: {elasticMesh.shadow.toFixed(2)}
                </label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={elasticMesh.shadow}
                  onChange={(e) => updateEffects({ elasticMesh: { ...elasticMesh, shadow: parseFloat(e.target.value) } })}
                  className="w-full"
                />
              </div>

              {/* Intro */}
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={elasticMesh.intro}
                  onChange={(e) => updateEffects({ elasticMesh: { ...elasticMesh, intro: e.target.checked } })}
                />
                <span className="text-sm text-gray-700">Inflate letter by letter on load</span>
              </label>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Cipher Reveal Effect */}
      <CollapsibleSection title="Cipher Reveal" icon={Shuffle} defaultOpen={false}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect<EffectPreviewButton effect="cipherReveal" /></span>
            <button
              type="button"
              onClick={() => updateEffects({ cipherReveal: { ...cipherReveal, enabled: !cipherReveal.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${cipherReveal.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${cipherReveal.enabled ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          {cipherReveal.enabled && (
            <>
              <p className="text-xs text-gray-500">
                The Hero name decodes out of scrambled glyphs when the hero scrolls into view.
                If Elastic Mesh is also enabled, Elastic Mesh takes over the name and Cipher Reveal stays off.
              </p>

              {/* Reveal direction */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Decode direction</label>
                <select
                  value={cipherReveal.revealDirection}
                  onChange={(e) => updateEffects({ cipherReveal: { ...cipherReveal, revealDirection: e.target.value as CipherRevealDirection } })}
                  className="w-full border border-gray-300 rounded-md px-2 py-1.5 text-sm"
                >
                  <option value="start">From the start</option>
                  <option value="end">From the end</option>
                  <option value="center">From the middle out</option>
                  <option value="random">Random order</option>
                </select>
              </div>

              {/* Sequential decoding */}
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={cipherReveal.sequential}
                  onChange={(e) => updateEffects({ cipherReveal: { ...cipherReveal, sequential: e.target.checked } })}
                />
                <span className="text-sm text-gray-700">Letters settle one at a time (decoding feel)</span>
              </label>

              {/* Speed */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">
                  Scramble speed: {cipherReveal.speed} ms
                </label>
                <input
                  type="range"
                  min="16"
                  max="150"
                  step="1"
                  value={cipherReveal.speed}
                  onChange={(e) => updateEffects({ cipherReveal: { ...cipherReveal, speed: parseInt(e.target.value, 10) } })}
                  className="w-full"
                />
                <p className="text-xs text-gray-500 mt-1">Time between glyph changes — lower is a faster decode.</p>
              </div>

              {/* Scramble color */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Glyph color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={cipherReveal.scrambleColor}
                    onChange={(e) => updateEffects({ cipherReveal: { ...cipherReveal, scrambleColor: e.target.value } })}
                    className="h-8 w-12 cursor-pointer rounded border border-gray-300"
                  />
                  <input
                    type="text"
                    value={cipherReveal.scrambleColor}
                    onChange={(e) => updateEffects({ cipherReveal: { ...cipherReveal, scrambleColor: e.target.value } })}
                    className="flex-1 border border-gray-300 rounded-md px-2 py-1 text-sm"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">Tint of the scrambling glyphs while the name is unresolved.</p>
              </div>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Ghost Type Effect */}
      <CollapsibleSection title="Ghost Type" icon={Keyboard} defaultOpen={false}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect<EffectPreviewButton effect="ghostType" /></span>
            <button
              type="button"
              onClick={() => updateEffects({ ghostType: { ...ghostType, enabled: !ghostType.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${ghostType.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${ghostType.enabled ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          {ghostType.enabled && (
            <>
              <p className="text-xs text-gray-500">
                The Hero name writes itself out character by character with a blinking cursor when the hero scrolls into view.
                Elastic Mesh and Cipher Reveal take over the name when either is also enabled.
              </p>

              {/* Cursor style */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Typing cursor</label>
                <select
                  value={ghostType.cursorStyle}
                  onChange={(e) => updateEffects({ ghostType: { ...ghostType, cursorStyle: e.target.value as GhostTypeCursor } })}
                  className="w-full border border-gray-300 rounded-md px-2 py-1.5 text-sm"
                >
                  <option value="bar">Bar ( | )</option>
                  <option value="block">Block ( ▮ )</option>
                  <option value="underscore">Underscore ( _ )</option>
                  <option value="character">Character ( | )</option>
                </select>
              </div>

              {/* Typing speed */}
              <div>
                <label className="text-xs text-gray-600 mb-1 block">
                  Typing speed: {ghostType.typingSpeed} ms per character
                </label>
                <input
                  type="range"
                  min="15"
                  max="150"
                  step="1"
                  value={ghostType.typingSpeed}
                  onChange={(e) => updateEffects({ ghostType: { ...ghostType, typingSpeed: parseInt(e.target.value, 10) } })}
                  className="w-full"
                />
                <p className="text-xs text-gray-500 mt-1">Lower types faster.</p>
              </div>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Swarm Cursor Effect */}
      <CollapsibleSection title="Swarm Cursor" icon={Waves} defaultOpen={false}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect<EffectPreviewButton effect="swarmCursor" /></span>
            <button
              type="button"
              onClick={() => updateEffects({ swarmCursor: { ...swarmCursor, enabled: !swarmCursor.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${swarmCursor.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${swarmCursor.enabled ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          {swarmCursor.enabled && (
            <>
              <p className="text-xs text-gray-500">
                A living swarm of particles churns around the cursor across the whole page, splashing on clicks.
                Enabling it turns off the Target, Ghost, Splash and Blob Cursors.
                Page-level effect: it works alongside the hero name effects and needs WebGL2.
              </p>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Particles: {swarmCursor.count}</label>
                <input
                  type="range"
                  min="100"
                  max="2000"
                  step="50"
                  value={swarmCursor.count}
                  onChange={(e) => updateEffects({ swarmCursor: { ...swarmCursor, count: parseInt(e.target.value, 10) } })}
                  className="w-full"
                />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Particle size: {swarmCursor.size.toFixed(1)} px</label>
                <input
                  type="range"
                  min="0.5"
                  max="8"
                  step="0.1"
                  value={swarmCursor.size}
                  onChange={(e) => updateEffects({ swarmCursor: { ...swarmCursor, size: parseFloat(e.target.value) } })}
                  className="w-full"
                />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Swarm radius: {Math.round(swarmCursor.spread)} px</label>
                <input
                  type="range"
                  min="20"
                  max="250"
                  step="5"
                  value={swarmCursor.spread}
                  onChange={(e) => updateEffects({ swarmCursor: { ...swarmCursor, spread: parseFloat(e.target.value) } })}
                  className="w-full"
                />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Liveliness: {swarmCursor.speed.toFixed(1)}</label>
                <input
                  type="range"
                  min="0"
                  max="4"
                  step="0.1"
                  value={swarmCursor.speed}
                  onChange={(e) => updateEffects({ swarmCursor: { ...swarmCursor, speed: parseFloat(e.target.value) } })}
                  className="w-full"
                />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Swirl: {swarmCursor.swirl.toFixed(2)}</label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={swarmCursor.swirl}
                  onChange={(e) => updateEffects({ swarmCursor: { ...swarmCursor, swirl: parseFloat(e.target.value) } })}
                  className="w-full"
                />
                <p className="text-xs text-gray-500 mt-1">How long eddies keep turning — 0 calm, 1 stormy.</p>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Tail: {swarmCursor.tail.toFixed(2)}</label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={swarmCursor.tail}
                  onChange={(e) => updateEffects({ swarmCursor: { ...swarmCursor, tail: parseFloat(e.target.value) } })}
                  className="w-full"
                />
                <p className="text-xs text-gray-500 mt-1">How far the swarm streams behind a fast cursor.</p>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Idle behavior</label>
                <select
                  value={swarmCursor.idle}
                  onChange={(e) => updateEffects({ swarmCursor: { ...swarmCursor, idle: e.target.value as SwarmIdle } })}
                  className="w-full border border-gray-300 rounded-md px-2 py-1.5 text-sm"
                >
                  <option value="roam">Roam around the page</option>
                  <option value="gather">Wait in the middle</option>
                  <option value="hide">Fade out</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">On click</label>
                <select
                  value={swarmCursor.clickEffect}
                  onChange={(e) => updateEffects({ swarmCursor: { ...swarmCursor, clickEffect: e.target.value as SwarmClickEffect } })}
                  className="w-full border border-gray-300 rounded-md px-2 py-1.5 text-sm"
                >
                  <option value="burst">Burst — splash outward</option>
                  <option value="pulse">Pulse — wave of light</option>
                  <option value="none">Nothing</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Hide system cursor (swarm becomes the pointer)</span>
                <input
                  type="checkbox"
                  checked={swarmCursor.hideCursor}
                  onChange={(e) => updateEffects({ swarmCursor: { ...swarmCursor, hideCursor: e.target.checked } })}
                  className="w-4 h-4 accent-blue-500"
                />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded border border-gray-300 overflow-hidden shrink-0" style={{ backgroundColor: swarmCursor.color || 'transparent' }}>
                    <input
                      type="color"
                      value={/^#[0-9a-fA-F]{6}$/.test(swarmCursor.color) ? swarmCursor.color : '#ffffff'}
                      onChange={(e) => updateEffects({ swarmCursor: { ...swarmCursor, color: e.target.value } })}
                      className="w-full h-full opacity-0 cursor-pointer"
                    />
                  </div>
                  <input
                    type="text"
                    value={swarmCursor.color}
                    onChange={(e) => updateEffects({ swarmCursor: { ...swarmCursor, color: e.target.value.trim() } })}
                    className="flex-1 px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                    placeholder="Particle color — empty = auto"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">Leave empty for near-white on dark themes, near-black on light themes.</p>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded border border-gray-300 overflow-hidden shrink-0" style={{ backgroundColor: swarmCursor.accentColor || swarmCursor.color || 'transparent' }}>
                    <input
                      type="color"
                      value={/^#[0-9a-fA-F]{6}$/.test(swarmCursor.accentColor) ? swarmCursor.accentColor : '#8b5cf6'}
                      onChange={(e) => updateEffects({ swarmCursor: { ...swarmCursor, accentColor: e.target.value } })}
                      className="w-full h-full opacity-0 cursor-pointer"
                    />
                  </div>
                  <input
                    type="text"
                    value={swarmCursor.accentColor}
                    onChange={(e) => updateEffects({ swarmCursor: { ...swarmCursor, accentColor: e.target.value.trim() } })}
                    className="flex-1 px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                    placeholder="Accent color — empty = follow particle color"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">Tint when particles rush and on click.</p>
              </div>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Target Cursor Effect */}
      <CollapsibleSection title="Target Cursor" icon={Crosshair} defaultOpen={false}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect</span>
            <button
              type="button"
              onClick={() => updateEffects({ targetCursor: { ...targetCursorFx, enabled: !targetCursorFx.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${targetCursorFx.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${targetCursorFx.enabled ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          {targetCursorFx.enabled && (
            <>
              <p className="text-xs text-gray-500">
                The pointer becomes a bracket reticle that locks onto gallery photos.
                Only plain side-by-side gallery tiles are targeted: tiles using other
                effects (coverflow, slideshow, deck, expand cards, stagger reveal,
                particle intro, pixel swap, halftone, electric border, tile hover,
                blur-in) are left alone. Enabling it turns off the other cursor layers (Swarm, Ghost, Splash and Blob Cursor).
              </p>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">
                  Ring speed: {targetCursorFx.spinDuration === 0 ? 'stopped' : `${targetCursorFx.spinDuration.toFixed(1)} s / revolution`}
                </label>
                <input
                  type="range"
                  min="0"
                  max="8"
                  step="0.5"
                  value={targetCursorFx.spinDuration}
                  onChange={(e) => updateEffects({ targetCursor: { ...targetCursorFx, spinDuration: parseFloat(e.target.value) } })}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded border border-gray-300 overflow-hidden shrink-0" style={{ backgroundColor: targetCursorFx.color || 'transparent' }}>
                    <input
                      type="color"
                      value={/^#[0-9a-fA-F]{6}$/.test(targetCursorFx.color) ? targetCursorFx.color : '#ffffff'}
                      onChange={(e) => updateEffects({ targetCursor: { ...targetCursorFx, color: e.target.value } })}
                      className="w-full h-full opacity-0 cursor-pointer"
                    />
                  </div>
                  <input
                    type="text"
                    value={targetCursorFx.color}
                    onChange={(e) => updateEffects({ targetCursor: { ...targetCursorFx, color: e.target.value.trim() } })}
                    className="flex-1 px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                    placeholder="Reticle color — empty = auto"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">Leave empty for near-white on dark themes, near-black on light themes.</p>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded border border-gray-300 overflow-hidden shrink-0" style={{ backgroundColor: targetCursorFx.colorOnTarget || 'transparent' }}>
                    <input
                      type="color"
                      value={/^#[0-9a-fA-F]{6}$/.test(targetCursorFx.colorOnTarget) ? targetCursorFx.colorOnTarget : '#a78bfa'}
                      onChange={(e) => updateEffects({ targetCursor: { ...targetCursorFx, colorOnTarget: e.target.value } })}
                      className="w-full h-full opacity-0 cursor-pointer"
                    />
                  </div>
                  <input
                    type="text"
                    value={targetCursorFx.colorOnTarget}
                    onChange={(e) => updateEffects({ targetCursor: { ...targetCursorFx, colorOnTarget: e.target.value.trim() } })}
                    className="flex-1 px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                    placeholder="Lock tint — empty = no tint"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">Tint applied to the brackets while they are locked on a photo.</p>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Lean locked brackets toward the pointer</span>
                <input
                  type="checkbox"
                  checked={targetCursorFx.parallax}
                  onChange={(e) => updateEffects({ targetCursor: { ...targetCursorFx, parallax: e.target.checked } })}
                  className="w-4 h-4 accent-blue-500"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Hide system cursor (reticle becomes the pointer)</span>
                <input
                  type="checkbox"
                  checked={targetCursorFx.hideCursor}
                  onChange={(e) => updateEffects({ targetCursor: { ...targetCursorFx, hideCursor: e.target.checked } })}
                  className="w-4 h-4 accent-blue-500"
                />
              </div>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Ghost Cursor Effect */}
      <CollapsibleSection title="Ghost Cursor" icon={Wind} defaultOpen={false}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect</span>
            <button
              type="button"
              onClick={() => updateEffects({ ghostCursor: { ...ghostCursorFx, enabled: !ghostCursorFx.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${ghostCursorFx.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${ghostCursorFx.enabled ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          {ghostCursorFx.enabled && (
            <>
              <p className="text-xs text-gray-500">
                A plume of smoke trails the pointer across the whole page, curling
                and fading once the cursor stops. Needs WebGL2; the glowing (dark)
                vs ink (light) look follows the page background. Enabling it turns
                off the Swarm, Target, Splash and Blob Cursors.
              </p>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Ghost size: {ghostCursorFx.size} px</label>
                <input type="range" min="20" max="200" step="5" value={ghostCursorFx.size} onChange={(e) => updateEffects({ ghostCursor: { ...ghostCursorFx, size: parseInt(e.target.value, 10) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Trail length: {ghostCursorFx.trailLength}</label>
                <input type="range" min="1" max="200" step="1" value={ghostCursorFx.trailLength} onChange={(e) => updateEffects({ ghostCursor: { ...ghostCursorFx, trailLength: parseInt(e.target.value, 10) } })} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">How long the smoke lingers behind the cursor.</p>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Inertia: {ghostCursorFx.inertia.toFixed(2)}</label>
                <input type="range" min="0" max="0.95" step="0.05" value={ghostCursorFx.inertia} onChange={(e) => updateEffects({ ghostCursor: { ...ghostCursorFx, inertia: parseFloat(e.target.value) } })} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">Higher floats farther behind the cursor and glides on when it leaves.</p>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Turbulence: {ghostCursorFx.turbulence.toFixed(2)}</label>
                <input type="range" min="0" max="2" step="0.05" value={ghostCursorFx.turbulence} onChange={(e) => updateEffects({ ghostCursor: { ...ghostCursorFx, turbulence: parseFloat(e.target.value) } })} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">How much the smoke swirls and curls as it drifts.</p>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Drift: {ghostCursorFx.drift.toFixed(2)}</label>
                <input type="range" min="-1" max="1" step="0.05" value={ghostCursorFx.drift} onChange={(e) => updateEffects({ ghostCursor: { ...ghostCursorFx, drift: parseFloat(e.target.value) } })} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">How fast the smoke rises. Negative values let it sink.</p>
              </div>
<div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded border border-gray-300 overflow-hidden shrink-0" style={{ backgroundColor: ghostCursorFx.color || '#B497CF' }}>
                    <input
                      type="color"
                      value={/^#[0-9a-fA-F]{6}$/.test(ghostCursorFx.color) ? ghostCursorFx.color : '#b497cf'}
                      onChange={(e) => updateEffects({ ghostCursor: { ...ghostCursorFx, color: e.target.value } })}
                      className="w-full h-full opacity-0 cursor-pointer"
                    />
                  </div>
                  <input
                    type="text"
                    value={ghostCursorFx.color}
                    onChange={(e) => updateEffects({ ghostCursor: { ...ghostCursorFx, color: e.target.value.trim() } })}
                    className="flex-1 px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                    placeholder="Smoke color — empty = default lilac"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">Dense parts of the smoke glow lighter than this color.</p>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Clicking releases a puff of smoke</span>
                <input
                  type="checkbox"
                  checked={ghostCursorFx.clickPuff}
                  onChange={(e) => updateEffects({ ghostCursor: { ...ghostCursorFx, clickPuff: e.target.checked } })}
                  className="w-4 h-4 accent-blue-500"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Intro sweep when the page appears</span>
                <input
                  type="checkbox"
                  checked={ghostCursorFx.intro}
                  onChange={(e) => updateEffects({ ghostCursor: { ...ghostCursorFx, intro: e.target.checked } })}
                  className="w-4 h-4 accent-blue-500"
                />
              </div>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Gradual Blur Effect */}
      <CollapsibleSection title="Gradual Blur" icon={Focus} defaultOpen={false}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect</span>
            <button
              type="button"
              onClick={() => updateEffects({ gradualBlur: { ...gradualBlurFx, enabled: !gradualBlurFx.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${gradualBlurFx.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${gradualBlurFx.enabled ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          {gradualBlurFx.enabled && (
            <>
              <p className="text-xs text-gray-500">
                A glassy blur ramp fixed to one edge of the screen fades content
                as it scrolls past. Purely decorative, so it works alongside the
                cursor effects. Uses backdrop-filter (all modern browsers).
              </p>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Edge</label>
                <select
                  value={gradualBlurFx.position}
                  onChange={(e) => updateEffects({ gradualBlur: { ...gradualBlurFx, position: e.target.value as GradualBlurPosition } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="bottom">Bottom — content blurs as you scroll down</option>
                  <option value="top">Top</option>
                  <option value="left">Left</option>
                  <option value="right">Right</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Reach: {gradualBlurFx.height} px</label>
                <input type="range" min="24" max="240" step="8" value={gradualBlurFx.height} onChange={(e) => updateEffects({ gradualBlur: { ...gradualBlurFx, height: parseInt(e.target.value, 10) } })} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">How far the blur grows in from the edge.</p>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Strength: {gradualBlurFx.strength.toFixed(1)} (~{Math.round(gradualBlurFx.strength * 12)} px blur at the edge)</label>
                <input type="range" min="0" max="6" step="0.5" value={gradualBlurFx.strength} onChange={(e) => updateEffects({ gradualBlur: { ...gradualBlurFx, strength: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Layers: {gradualBlurFx.layers}</label>
                <input type="range" min="1" max="16" step="1" value={gradualBlurFx.layers} onChange={(e) => updateEffects({ gradualBlur: { ...gradualBlurFx, layers: parseInt(e.target.value, 10) } })} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">More layers give a smoother falloff; fewer show visible steps.</p>
              </div>
<div>
                <label className="text-xs text-gray-600 mb-1 block">Curve</label>
                <select
                  value={gradualBlurFx.curve}
                  onChange={(e) => updateEffects({ gradualBlur: { ...gradualBlurFx, curve: e.target.value as GradualBlurCurve } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="linear">Linear</option>
                  <option value="bezier">Bezier — smooth S-curve</option>
                  <option value="ease-in">Ease in</option>
                  <option value="ease-out">Ease out</option>
                  <option value="ease-in-out">Ease in-out</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Exponential ramp (gentle start)</span>
                <input
                  type="checkbox"
                  checked={gradualBlurFx.exponential}
                  onChange={(e) => updateEffects({ gradualBlur: { ...gradualBlurFx, exponential: e.target.checked } })}
                  className="w-4 h-4 accent-blue-500"
                />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Glass saturation: {gradualBlurFx.saturation.toFixed(2)}x</label>
                <input type="range" min="1" max="2" step="0.05" value={gradualBlurFx.saturation} onChange={(e) => updateEffects({ gradualBlur: { ...gradualBlurFx, saturation: parseFloat(e.target.value) } })} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">Color boost building toward the edge, for a glassy look.</p>
              </div>

              <div>
                <input
                  type="text"
                  value={gradualBlurFx.tint}
                  onChange={(e) => updateEffects({ gradualBlur: { ...gradualBlurFx, tint: e.target.value.trim() } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                  placeholder="Tint — empty = none, e.g. rgba(18, 15, 23, 0.6)"
                />
                <p className="text-xs text-gray-500 mt-1">Color the content fades into at the edge. Any CSS color; rgba gives a lighter wash.</p>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Fade out when the edge is reached</span>
                <input
                  type="checkbox"
                  checked={gradualBlurFx.autoHide}
                  onChange={(e) => updateEffects({ gradualBlur: { ...gradualBlurFx, autoHide: e.target.checked } })}
                  className="w-4 h-4 accent-blue-500"
                />
              </div>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Click Spark Effect */}
      <CollapsibleSection title="Click Spark" icon={Sparkles} defaultOpen={false}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect</span>
            <button
              type="button"
              onClick={() => updateEffects({ clickSpark: { ...clickSparkFx, enabled: !clickSparkFx.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${clickSparkFx.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${clickSparkFx.enabled ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          {clickSparkFx.enabled && (
            <>
              <p className="text-xs text-gray-500">
                Every click inside the page bursts a sprinkle of sparks at the
                cursor. Decorative, and works alongside the cursor effects.
              </p>

              <div>
                <input
                  type="text"
                  value={clickSparkFx.color}
                  onChange={(e) => updateEffects({ clickSpark: { ...clickSparkFx, color: e.target.value.trim() } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                  placeholder="Spark color — empty = auto (fits the page theme)"
                />
                <p className="text-xs text-gray-500 mt-1">Any CSS color, e.g. #fbbf24 or rgb(251, 191, 36).</p>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Shape</label>
                <select
                  value={clickSparkFx.shape}
                  onChange={(e) => updateEffects({ clickSpark: { ...clickSparkFx, shape: e.target.value as ClickSparkShape } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="line">Line — short dashes</option>
                  <option value="streak">Streak — comets with fading tails</option>
                  <option value="dot">Dot — round sparks</option>
                  <option value="star">Star — twinkling sparkles</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Sparks per click: {clickSparkFx.sparkCount}</label>
                <input type="range" min="1" max="32" step="1" value={clickSparkFx.sparkCount} onChange={(e) => updateEffects({ clickSpark: { ...clickSparkFx, sparkCount: parseInt(e.target.value, 10) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Travel distance: {clickSparkFx.sparkRadius} px</label>
                <input type="range" min="10" max="120" step="2" value={clickSparkFx.sparkRadius} onChange={(e) => updateEffects({ clickSpark: { ...clickSparkFx, sparkRadius: parseInt(e.target.value, 10) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Burst duration: {clickSparkFx.duration} ms</label>
                <input type="range" min="200" max="1500" step="50" value={clickSparkFx.duration} onChange={(e) => updateEffects({ clickSpark: { ...clickSparkFx, duration: parseInt(e.target.value, 10) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Easing</label>
                <select
                  value={clickSparkFx.easing}
                  onChange={(e) => updateEffects({ clickSpark: { ...clickSparkFx, easing: e.target.value as ClickSparkEasing } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="ease-out">Ease out — fast launch, gentle stop</option>
                  <option value="ease-in">Ease in</option>
                  <option value="ease-in-out">Ease in-out</option>
                  <option value="linear">Linear</option>
                  <option value="spring">Spring — overshoots and settles</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Glow: {Math.round(clickSparkFx.glow * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={clickSparkFx.glow} onChange={(e) => updateEffects({ clickSpark: { ...clickSparkFx, glow: parseFloat(e.target.value) } })} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">Soft light around each spark.</p>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Expanding ring on click</span>
                <input
                  type="checkbox"
                  checked={clickSparkFx.ring}
                  onChange={(e) => updateEffects({ clickSpark: { ...clickSparkFx, ring: e.target.checked } })}
                  className="w-4 h-4 accent-blue-500"
                />
              </div>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Light Orb (Strands) Effect */}
      <CollapsibleSection title="Light Orb" icon={Orbit} defaultOpen={false}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect</span>
            <button
              type="button"
              onClick={() => updateEffects({ strands: { ...strandsFx, enabled: !strandsFx.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${strandsFx.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${strandsFx.enabled ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          {strandsFx.enabled && (
            <>
              <p className="text-xs text-gray-500">
                A glassy orb of woven light floats in the middle of the page,
                animated like a listening assistant. Decorative overlay — it
                never blocks clicks. Light pages switch it to frosted glass
                automatically.
              </p>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Orb size: {strandsFx.size} px</label>
                <input type="range" min="160" max="900" step="20" value={strandsFx.size} onChange={(e) => updateEffects({ strands: { ...strandsFx, size: parseInt(e.target.value, 10) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Strands in the bulge</label>
                <select
                  value={strandsFx.count}
                  onChange={(e) => updateEffects({ strands: { ...strandsFx, count: parseInt(e.target.value, 10) } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value={1}>One ribbon</option>
                  <option value={2}>Two ribbons</option>
                  <option value={3}>Three ribbons</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Energy: {strandsFx.energy.toFixed(2)}</label>
                <input type="range" min="0" max="1" step="0.05" value={strandsFx.energy} onChange={(e) => updateEffects({ strands: { ...strandsFx, energy: parseFloat(e.target.value) } })} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">0 rests as a calm white line, 1 keeps the ribbons fully open.</p>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Speed: {strandsFx.speed.toFixed(1)}x</label>
                <input type="range" min="0" max="3" step="0.1" value={strandsFx.speed} onChange={(e) => updateEffects({ strands: { ...strandsFx, speed: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Amplitude: {strandsFx.amplitude.toFixed(1)}</label>
                <input type="range" min="0" max="2" step="0.1" value={strandsFx.amplitude} onChange={(e) => updateEffects({ strands: { ...strandsFx, amplitude: parseFloat(e.target.value) } })} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">How tall the arch rises and how deeply the ribbon curves.</p>
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Waviness: {strandsFx.waviness.toFixed(1)}</label>
                <input type="range" min="0" max="3" step="0.1" value={strandsFx.waviness} onChange={(e) => updateEffects({ strands: { ...strandsFx, waviness: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Spread: {strandsFx.spread.toFixed(1)}</label>
                <input type="range" min="0" max="2" step="0.1" value={strandsFx.spread} onChange={(e) => updateEffects({ strands: { ...strandsFx, spread: parseFloat(e.target.value) } })} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">How wide the ribbon opens, fanning its colors out.</p>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Thickness: {strandsFx.thickness.toFixed(1)}</label>
                <input type="range" min="0" max="2" step="0.1" value={strandsFx.thickness} onChange={(e) => updateEffects({ strands: { ...strandsFx, thickness: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Glow: {strandsFx.glow.toFixed(1)}</label>
                <input type="range" min="0" max="2" step="0.1" value={strandsFx.glow} onChange={(e) => updateEffects({ strands: { ...strandsFx, glow: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Brightness: {strandsFx.intensity.toFixed(1)}</label>
                <input type="range" min="0" max="2" step="0.1" value={strandsFx.intensity} onChange={(e) => updateEffects({ strands: { ...strandsFx, intensity: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Hue shift: {Math.round(strandsFx.hueShift * 360)}°</label>
                <input type="range" min="0" max="1" step="0.01" value={strandsFx.hueShift} onChange={(e) => updateEffects({ strands: { ...strandsFx, hueShift: parseFloat(e.target.value) } })} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">Rotates the strand colors around the color wheel.</p>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Glass orb</span>
                <input
                  type="checkbox"
                  checked={strandsFx.glass}
                  onChange={(e) => updateEffects({ strands: { ...strandsFx, glass: e.target.checked } })}
                  className="w-4 h-4 accent-blue-500"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">"Listening" animation</span>
                <input
                  type="checkbox"
                  checked={strandsFx.listening}
                  onChange={(e) => updateEffects({ strands: { ...strandsFx, listening: e.target.checked } })}
                  className="w-4 h-4 accent-blue-500"
                />
              </div>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Splash Cursor Effect */}
      <CollapsibleSection title="Splash Cursor" icon={Waves} defaultOpen={false}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect</span>
            <button
              type="button"
              onClick={() => updateEffects({ splashCursor: { ...splashCursorFx, enabled: !splashCursorFx.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${splashCursorFx.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${splashCursorFx.enabled ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          {splashCursorFx.enabled && (
            <>
              <p className="text-xs text-gray-500">
                Rainbow ink flows behind the cursor, curling into eddies and
                bursting on click. A cursor layer — enabling it turns off
                Swarm, Target, Ghost and Blob Cursor.
              </p>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Quality</label>
                <select
                  value={splashCursorFx.quality}
                  onChange={(e) => updateEffects({ splashCursor: { ...splashCursorFx, quality: e.target.value as SplashQuality } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="high">High — richest flow</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low — lighter on old devices</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Rainbow (full spectrum)</span>
                <input
                  type="checkbox"
                  checked={splashCursorFx.rainbow}
                  onChange={(e) => updateEffects({ splashCursor: { ...splashCursorFx, rainbow: e.target.checked } })}
                  className="w-4 h-4 accent-blue-500"
                />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Stroke width: {splashCursorFx.size.toFixed(1)}x</label>
                <input type="range" min="0.3" max="2.5" step="0.1" value={splashCursorFx.size} onChange={(e) => updateEffects({ splashCursor: { ...splashCursorFx, size: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Push force: {splashCursorFx.force.toFixed(1)}</label>
                <input type="range" min="0.2" max="3" step="0.1" value={splashCursorFx.force} onChange={(e) => updateEffects({ splashCursor: { ...splashCursorFx, force: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Swirl: {splashCursorFx.swirl.toFixed(1)}</label>
                <input type="range" min="0" max="8" step="0.5" value={splashCursorFx.swirl} onChange={(e) => updateEffects({ splashCursor: { ...splashCursorFx, swirl: parseFloat(e.target.value) } })} className="w-full" />
              </div>
<div>
                <label className="text-xs text-gray-600 mb-1 block">Trail length: {splashCursorFx.trail.toFixed(1)}x</label>
                <input type="range" min="0.2" max="4" step="0.1" value={splashCursorFx.trail} onChange={(e) => updateEffects({ splashCursor: { ...splashCursorFx, trail: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Momentum: {splashCursorFx.momentum.toFixed(1)}</label>
                <input type="range" min="0.2" max="4" step="0.1" value={splashCursorFx.momentum} onChange={(e) => updateEffects({ splashCursor: { ...splashCursorFx, momentum: parseFloat(e.target.value) } })} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">How long the ink keeps flowing after the cursor stops.</p>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Ink amount: {splashCursorFx.intensity.toFixed(1)}</label>
                <input type="range" min="0.2" max="2.5" step="0.1" value={splashCursorFx.intensity} onChange={(e) => updateEffects({ splashCursor: { ...splashCursorFx, intensity: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Depth shading: {Math.round(splashCursorFx.shading * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={splashCursorFx.shading} onChange={(e) => updateEffects({ splashCursor: { ...splashCursorFx, shading: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Glow: {Math.round(splashCursorFx.glow * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={splashCursorFx.glow} onChange={(e) => updateEffects({ splashCursor: { ...splashCursorFx, glow: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Splash on click / tap</span>
                <input
                  type="checkbox"
                  checked={splashCursorFx.clickSplash}
                  onChange={(e) => updateEffects({ splashCursor: { ...splashCursorFx, clickSplash: e.target.checked } })}
                  className="w-4 h-4 accent-blue-500"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Intro stroke on load</span>
                <input
                  type="checkbox"
                  checked={splashCursorFx.intro}
                  onChange={(e) => updateEffects({ splashCursor: { ...splashCursorFx, intro: e.target.checked } })}
                  className="w-4 h-4 accent-blue-500"
                />
              </div>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Sticker Peel Effect */}
      <CollapsibleSection title="Sticker Peel" icon={StickyNote} defaultOpen={false}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect</span>
            <button
              type="button"
              onClick={() => updateEffects({ stickerPeel: { ...stickerPeelFx, enabled: !stickerPeelFx.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${stickerPeelFx.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${stickerPeelFx.enabled ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          {stickerPeelFx.enabled && (
            <>
              <p className="text-xs text-gray-500">
                A die-cut sticker floats over the page. It peel-curls at the
                corner nearest the cursor, and visitors can drag and throw it
                around the viewport. PNGs with transparent backgrounds work
                best. Works alongside every other effect.
              </p>

              {!stickerPeelFx.imageSrc.trim() && (
                <p className="text-xs text-amber-600 font-medium">
                  Pick an image below — no sticker shows until one is chosen.
                </p>
              )}

              {stickerImageOptions.length > 0 && (
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Pick an image from your portfolio</label>
                  <select
                    value={stickerImageOptions.some((option) => option.url === stickerPeelFx.imageSrc) ? stickerPeelFx.imageSrc : ''}
                    onChange={(e) => {
                      if (!e.target.value) return;
                      updateEffects({ stickerPeel: { ...stickerPeelFx, imageSrc: e.target.value } });
                    }}
                    className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                  >
                    <option value="">Choose an image…</option>
                    {stickerImageOptions.map((option) => (
                      <option key={option.url} value={option.url}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <input
                  type="text"
                  value={stickerPeelFx.imageSrc}
                  onChange={(e) => updateEffects({ stickerPeel: { ...stickerPeelFx, imageSrc: e.target.value.trim() } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                  placeholder="Sticker image URL (or paste any image link)"
                />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Sticker width: {stickerPeelFx.width} px</label>
                <input type="range" min="80" max="480" step="10" value={stickerPeelFx.width} onChange={(e) => updateEffects({ stickerPeel: { ...stickerPeelFx, width: parseInt(e.target.value, 10) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Resting rotation: {stickerPeelFx.rotate}°</label>
                <input type="range" min="-45" max="45" step="1" value={stickerPeelFx.rotate} onChange={(e) => updateEffects({ stickerPeel: { ...stickerPeelFx, rotate: parseInt(e.target.value, 10) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Finish</label>
                <select
                  value={stickerPeelFx.finish}
                  onChange={(e) => updateEffects({ stickerPeel: { ...stickerPeelFx, finish: e.target.value as StickerFinish } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="gloss">Gloss — reflective vinyl</option>
                  <option value="matte">Matte — flat print</option>
                  <option value="holo">Holo — rainbow foil film</option>
                </select>
              </div>
<div>
                <label className="text-xs text-gray-600 mb-1 block">Peel on hover: {stickerPeelFx.peelBackHoverPct}%</label>
                <input type="range" min="0" max="60" step="5" value={stickerPeelFx.peelBackHoverPct} onChange={(e) => updateEffects({ stickerPeel: { ...stickerPeelFx, peelBackHoverPct: parseInt(e.target.value, 10) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Peel while pressed: {stickerPeelFx.peelBackActivePct}%</label>
                <input type="range" min="0" max="80" step="5" value={stickerPeelFx.peelBackActivePct} onChange={(e) => updateEffects({ stickerPeel: { ...stickerPeelFx, peelBackActivePct: parseInt(e.target.value, 10) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Curl radius: {stickerPeelFx.curlRadius} px</label>
                <input type="range" min="2" max="60" step="2" value={stickerPeelFx.curlRadius} onChange={(e) => updateEffects({ stickerPeel: { ...stickerPeelFx, curlRadius: parseInt(e.target.value, 10) } })} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">Larger curls feel like thicker vinyl.</p>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Backing color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={/^#[0-9a-fA-F]{6}$/.test(stickerPeelFx.backColor) ? stickerPeelFx.backColor : '#d4d4d8'}
                    onChange={(e) => updateEffects({ stickerPeel: { ...stickerPeelFx, backColor: e.target.value } })}
                    className="w-9 h-8 p-0.5 border border-gray-300 rounded cursor-pointer bg-white"
                  />
                  <input
                    type="text"
                    value={stickerPeelFx.backColor}
                    onChange={(e) => updateEffects({ stickerPeel: { ...stickerPeelFx, backColor: e.target.value.trim() } })}
                    className="flex-1 px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">The sticker's paper backing, visible under the peeled corner.</p>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Highlight strength: {Math.round(stickerPeelFx.lightingIntensity * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={stickerPeelFx.lightingIntensity} onChange={(e) => updateEffects({ stickerPeel: { ...stickerPeelFx, lightingIntensity: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Shadow strength: {Math.round(stickerPeelFx.shadowIntensity * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={stickerPeelFx.shadowIntensity} onChange={(e) => updateEffects({ stickerPeel: { ...stickerPeelFx, shadowIntensity: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Draggable (visitors can throw it)</span>
                <input
                  type="checkbox"
                  checked={stickerPeelFx.draggable}
                  onChange={(e) => updateEffects({ stickerPeel: { ...stickerPeelFx, draggable: e.target.checked } })}
                  className="w-4 h-4 accent-blue-500"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Peel the corner nearest the cursor</span>
                <input
                  type="checkbox"
                  checked={stickerPeelFx.followPointer}
                  onChange={(e) => updateEffects({ stickerPeel: { ...stickerPeelFx, followPointer: e.target.checked } })}
                  className="w-4 h-4 accent-blue-500"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Drop-in animation on load</span>
                <input
                  type="checkbox"
                  checked={stickerPeelFx.intro}
                  onChange={(e) => updateEffects({ stickerPeel: { ...stickerPeelFx, intro: e.target.checked } })}
                  className="w-4 h-4 accent-blue-500"
                />
              </div>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Holo Card */}
      <CollapsibleSection title="Holo Card" icon={Aperture} defaultOpen={false}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect</span>
            <button
              type="button"
              onClick={() => updateEffects({ holoCard: { ...holoCardFx, enabled: !holoCardFx.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${holoCardFx.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${holoCardFx.enabled ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          {holoCardFx.enabled && (
            <>
              <p className="text-xs text-gray-500">
                One of your images floats in a corner as a collectible
                holographic trading card: the foil shimmers and throws
                rainbow bands as the cursor moves over it, the silver
                border sparkles, and adding a back image lets visitors
                click the card to flip it. Needs WebGL2; without it the
                plain image shows. Works alongside every other effect.
              </p>

              {!holoCardFx.imageSrc.trim() && (
                <p className="text-xs text-amber-600 font-medium">
                  Pick an image below — no card shows until one is chosen.
                </p>
              )}

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Front image</label>
                {stickerImageOptions.length > 0 && (
                  <select
                    value={stickerImageOptions.some((option) => option.url === holoCardFx.imageSrc) ? holoCardFx.imageSrc : ''}
                    onChange={(e) => {
                      if (!e.target.value) return;
                      updateEffects({ holoCard: { ...holoCardFx, imageSrc: e.target.value } });
                    }}
                    className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900 mb-1"
                  >
                    <option value="">Choose an image…</option>
                    {stickerImageOptions.map((option) => (
                      <option key={option.url} value={option.url}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                )}
                <input
                  type="text"
                  value={holoCardFx.imageSrc}
                  onChange={(e) => updateEffects({ holoCard: { ...holoCardFx, imageSrc: e.target.value.trim() } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                  placeholder="Card artwork URL (or paste any image link)"
                />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Back image (optional — makes the card flippable)</label>
                {stickerImageOptions.length > 0 && (
                  <select
                    value={holoCardFx.backImage.trim() && stickerImageOptions.some((option) => option.url === holoCardFx.backImage) ? holoCardFx.backImage : ''}
                    onChange={(e) => {
                      if (!e.target.value) return;
                      updateEffects({ holoCard: { ...holoCardFx, backImage: e.target.value } });
                    }}
                    className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900 mb-1"
                  >
                    <option value="">No back image</option>
                    {stickerImageOptions.map((option) => (
                      <option key={option.url} value={option.url}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                )}
                <input
                  type="text"
                  value={holoCardFx.backImage}
                  onChange={(e) => updateEffects({ holoCard: { ...holoCardFx, backImage: e.target.value.trim() } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                  placeholder="Back artwork URL — click or Enter flips the card"
                />
              </div>
<div>
                <label className="text-xs text-gray-600 mb-1 block">Card description (for screen readers)</label>
                <input
                  type="text"
                  value={holoCardFx.alt}
                  onChange={(e) => updateEffects({ holoCard: { ...holoCardFx, alt: e.target.value } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                  placeholder="e.g. Holographic portrait card"
                />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Screen position</label>
                <select
                  value={holoCardFx.position}
                  onChange={(e) => updateEffects({ holoCard: { ...holoCardFx, position: e.target.value as HoloCardPosition } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="top-right">Top right</option>
                  <option value="top-left">Top left</option>
                  <option value="bottom-right">Bottom right</option>
                  <option value="bottom-left">Bottom left</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Foil pattern</label>
                <select
                  value={holoCardFx.preset}
                  onChange={(e) => updateEffects({ holoCard: { ...holoCardFx, preset: e.target.value as HoloPreset } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="stars">Stars — scattered star foils</option>
                  <option value="bursts">Bursts — rings of foil dashes</option>
                  <option value="shards">Shards — cracked ice</option>
                  <option value="cosmos">Cosmos — orbiting rings and dust</option>
                  <option value="rainbow">Rainbow — fine full-bleed spectrum</option>
                  <option value="swirl">Swirl — one big round rainbow</option>
                  <option value="glitter">Glitter — coarse sparkles</option>
                  <option value="gold">Gold — warm etched foil</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Foil metal colour (hex, e.g. #e2e6ec)</label>
                <input
                  type="text"
                  value={holoCardFx.foilColor}
                  onChange={(e) => updateEffects({ holoCard: { ...holoCardFx, foilColor: e.target.value.trim() } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                  placeholder="#e2e6ec"
                />
              </div>
<div>
                <label className="text-xs text-gray-600 mb-1 block">Foil strength: {Math.round(holoCardFx.intensity * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={holoCardFx.intensity} onChange={(e) => updateEffects({ holoCard: { ...holoCardFx, intensity: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Pattern density: {holoCardFx.scale.toFixed(2)}×</label>
                <input type="range" min="0.5" max="2" step="0.05" value={holoCardFx.scale} onChange={(e) => updateEffects({ holoCard: { ...holoCardFx, scale: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Border sparkle: {Math.round(holoCardFx.edgeSparkle * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={holoCardFx.edgeSparkle} onChange={(e) => updateEffects({ holoCard: { ...holoCardFx, edgeSparkle: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Border width: {holoCardFx.frame}% of card</label>
                <input type="range" min="0" max="20" step="1" value={holoCardFx.frame} onChange={(e) => updateEffects({ holoCard: { ...holoCardFx, frame: parseInt(e.target.value, 10) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Glossy glare: {Math.round(holoCardFx.glare * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={holoCardFx.glare} onChange={(e) => updateEffects({ holoCard: { ...holoCardFx, glare: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Card width: {holoCardFx.width} px</label>
                <input type="range" min="140" max="400" step="10" value={holoCardFx.width} onChange={(e) => updateEffects({ holoCard: { ...holoCardFx, width: parseInt(e.target.value, 10) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Corner radius: {holoCardFx.radius} px</label>
                <input type="range" min="0" max="32" step="1" value={holoCardFx.radius} onChange={(e) => updateEffects({ holoCard: { ...holoCardFx, radius: parseInt(e.target.value, 10) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Max tilt: {holoCardFx.tiltMax}°</label>
                <input type="range" min="0" max="30" step="1" value={holoCardFx.tiltMax} onChange={(e) => updateEffects({ holoCard: { ...holoCardFx, tiltMax: parseInt(e.target.value, 10) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Hover lift: {holoCardFx.hoverScale.toFixed(2)}×</label>
                <input type="range" min="0.9" max="1.2" step="0.01" value={holoCardFx.hoverScale} onChange={(e) => updateEffects({ holoCard: { ...holoCardFx, hoverScale: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Idle shimmer</span>
                <input
                  type="checkbox"
                  checked={holoCardFx.idle}
                  onChange={(e) => updateEffects({ holoCard: { ...holoCardFx, idle: e.target.checked } })}
                  className="w-4 h-4 accent-blue-500"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Drop shadow</span>
                <input
                  type="checkbox"
                  checked={holoCardFx.shadow}
                  onChange={(e) => updateEffects({ holoCard: { ...holoCardFx, shadow: e.target.checked } })}
                  className="w-4 h-4 accent-blue-500"
                />
              </div>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Cubes Effect */}
      <CollapsibleSection title="Cubes" icon={Box} defaultOpen={false}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect</span>
            <button
              type="button"
              onClick={() => updateEffects({ cubes: { ...cubesFx, enabled: !cubesFx.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${cubesFx.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${cubesFx.enabled ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          {cubesFx.enabled && (
            <>
              <p className="text-xs text-gray-500">
                A grid of outlined cubes tilts toward the cursor, spins under
                fast sweeps, drifts in a slow idle wave and flashes in rings
                when the page is clicked. Decorative — composes with every
                other effect.
              </p>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Grid size: {cubesFx.gridSize} × {cubesFx.gridSize}</label>
                <input type="range" min="4" max="28" step="1" value={cubesFx.gridSize} onChange={(e) => updateEffects({ cubes: { ...cubesFx, gridSize: parseInt(e.target.value, 10) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Edge style</label>
                <select
                  value={cubesFx.edgeStyle}
                  onChange={(e) => updateEffects({ cubes: { ...cubesFx, edgeStyle: e.target.value as CubesEdgeStyle } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="solid">Solid outlines</option>
                  <option value="dashed">Dashed outlines</option>
                  <option value="dotted">Dotted outlines</option>
                  <option value="none">No outlines (solid faces only)</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Edge width: {cubesFx.edgeWidth.toFixed(2)} px</label>
                <input type="range" min="0.25" max="4" step="0.25" value={cubesFx.edgeWidth} onChange={(e) => updateEffects({ cubes: { ...cubesFx, edgeWidth: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Face opacity: {Math.round(cubesFx.faceOpacity * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={cubesFx.faceOpacity} onChange={(e) => updateEffects({ cubes: { ...cubesFx, faceOpacity: parseFloat(e.target.value) } })} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">0 gives see-through wireframes; 1 gives solid cubes.</p>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Gap between cubes: {Math.round(cubesFx.gap * 100)}%</label>
                <input type="range" min="0" max="0.6" step="0.02" value={cubesFx.gap} onChange={(e) => updateEffects({ cubes: { ...cubesFx, gap: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Face color</label>
                <input
                  type="text"
                  value={cubesFx.faceColor}
                  onChange={(e) => updateEffects({ cubes: { ...cubesFx, faceColor: e.target.value.trim() } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                  placeholder="Face color — empty = match the page background"
                />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Edge color</label>
                <input
                  type="text"
                  value={cubesFx.edgeColor}
                  onChange={(e) => updateEffects({ cubes: { ...cubesFx, edgeColor: e.target.value.trim() } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                  placeholder="Edge color — empty = auto (ink on light, white on dark)"
                />
              </div>
<div>
                <label className="text-xs text-gray-600 mb-1 block">Shading: {cubesFx.shading.toFixed(2)}</label>
                <input type="range" min="0" max="1.5" step="0.05" value={cubesFx.shading} onChange={(e) => updateEffects({ cubes: { ...cubesFx, shading: parseFloat(e.target.value) } })} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">How much turned cube sides pick up light, so they read as solid 3D shapes.</p>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Max tilt: {cubesFx.maxAngle}°</label>
                <input type="range" min="0" max="90" step="1" value={cubesFx.maxAngle} onChange={(e) => updateEffects({ cubes: { ...cubesFx, maxAngle: parseInt(e.target.value, 10) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Cursor reach: {cubesFx.radius.toFixed(1)} cubes</label>
                <input type="range" min="0.5" max="10" step="0.5" value={cubesFx.radius} onChange={(e) => updateEffects({ cubes: { ...cubesFx, radius: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Response speed: ×{cubesFx.speed.toFixed(2)}</label>
                <input type="range" min="0.2" max="3" step="0.05" value={cubesFx.speed} onChange={(e) => updateEffects({ cubes: { ...cubesFx, speed: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Bounce: {Math.round(cubesFx.bounce * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={cubesFx.bounce} onChange={(e) => updateEffects({ cubes: { ...cubesFx, bounce: parseFloat(e.target.value) } })} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">How much cubes overshoot and wobble as they settle.</p>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Sweep spin: {cubesFx.brush.toFixed(2)}</label>
                <input type="range" min="0" max="3" step="0.05" value={cubesFx.brush} onChange={(e) => updateEffects({ cubes: { ...cubesFx, brush: parseFloat(e.target.value) } })} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">How strongly fast cursor sweeps spin the cubes they pass over.</p>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Perspective: {Math.round(cubesFx.perspective * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={cubesFx.perspective} onChange={(e) => updateEffects({ cubes: { ...cubesFx, perspective: parseFloat(e.target.value) } })} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">0 is a flat front view, 1 gives strong camera depth.</p>
              </div>

              <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input type="checkbox" checked={cubesFx.autoAnimate} onChange={(e) => updateEffects({ cubes: { ...cubesFx, autoAnimate: e.target.checked } })} className="rounded border-gray-300" />
                <span>Idle wave — drift a gentle wave across the grid while the cursor is away</span>
              </label>

              <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input type="checkbox" checked={cubesFx.rippleOnClick} onChange={(e) => updateEffects({ cubes: { ...cubesFx, rippleOnClick: e.target.checked } })} className="rounded border-gray-300" />
                <span>Ripple on click — clicking sends a ring through the cubes that lights their edges</span>
              </label>

              {cubesFx.rippleOnClick && (
                <>
                  <div>
                    <label className="text-xs text-gray-600 mb-1 block">Ripple color</label>
                    <input
                      type="text"
                      value={cubesFx.rippleColor}
                      onChange={(e) => updateEffects({ cubes: { ...cubesFx, rippleColor: e.target.value.trim() } })}
                      className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                      placeholder="Ripple color — empty = same as the edge color"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-600 mb-1 block">Ripple speed: ×{cubesFx.rippleSpeed.toFixed(2)}</label>
                    <input type="range" min="0.2" max="3" step="0.05" value={cubesFx.rippleSpeed} onChange={(e) => updateEffects({ cubes: { ...cubesFx, rippleSpeed: parseFloat(e.target.value) } })} className="w-full" />
                  </div>
                </>
              )}

              <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input type="checkbox" checked={cubesFx.intro} onChange={(e) => updateEffects({ cubes: { ...cubesFx, intro: e.target.checked } })} className="rounded border-gray-300" />
                <span>Play intro — cubes tumble into place from the center (plays when the effect is enabled)</span>
              </label>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* MetaBalls Effect */}
      <CollapsibleSection title="MetaBalls" icon={CircleDot} defaultOpen={false}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect</span>
            <button
              type="button"
              onClick={() => updateEffects({ metaBalls: { ...metaBallsFx, enabled: !metaBallsFx.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${metaBallsFx.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${metaBallsFx.enabled ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          {metaBallsFx.enabled && (
            <>
              <p className="text-xs text-gray-500">
                A gooey field of blobs that merge and split, stretch along
                their motion and jiggle. A blob of their own follows the
                cursor across the whole page and splashes the others outward
                on click. Decorative — composes with every other effect.
              </p>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Blob color</label>
                <input
                  type="text"
                  value={metaBallsFx.color}
                  onChange={(e) => updateEffects({ metaBalls: { ...metaBallsFx, color: e.target.value.trim() } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                  placeholder="Blob color — empty = auto (ink on light, white on dark)"
                />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Cursor blob color</label>
                <input
                  type="text"
                  value={metaBallsFx.cursorBallColor}
                  onChange={(e) => updateEffects({ metaBalls: { ...metaBallsFx, cursorBallColor: e.target.value.trim() } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                  placeholder="Cursor blob color — empty = same as the blob color"
                />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Variant</label>
                <select
                  value={metaBallsFx.variant}
                  onChange={(e) => updateEffects({ metaBalls: { ...metaBallsFx, variant: e.target.value as MetaBallsVariant } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="contour">Contour — outline with rings</option>
                  <option value="outline">Outline — single edge line</option>
                  <option value="solid">Solid — filled blobs</option>
                </select>
              </div>

              {metaBallsFx.variant !== 'solid' && (
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Line width: {metaBallsFx.lineWidth.toFixed(2)} px</label>
                  <input type="range" min="0.25" max="4" step="0.25" value={metaBallsFx.lineWidth} onChange={(e) => updateEffects({ metaBalls: { ...metaBallsFx, lineWidth: parseFloat(e.target.value) } })} className="w-full" />
                </div>
              )}

              {metaBallsFx.variant === 'contour' && (
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Contour rings: {metaBallsFx.rings}</label>
                  <input type="range" min="0" max="12" step="1" value={metaBallsFx.rings} onChange={(e) => updateEffects({ metaBalls: { ...metaBallsFx, rings: parseInt(e.target.value, 10) } })} className="w-full" />
                </div>
              )}
<div>
                <label className="text-xs text-gray-600 mb-1 block">Motion</label>
                <select
                  value={metaBallsFx.motion}
                  onChange={(e) => updateEffects({ metaBalls: { ...metaBallsFx, motion: e.target.value as MetaBallsMotion } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="orbit">Orbit — circling a cluster</option>
                  <option value="drift">Drift — wandering the area</option>
                  <option value="lava">Lava — rising and sinking</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Speed: ×{metaBallsFx.speed.toFixed(2)}</label>
                <input type="range" min="0.05" max="1" step="0.05" value={metaBallsFx.speed} onChange={(e) => updateEffects({ metaBalls: { ...metaBallsFx, speed: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Blobs: {metaBallsFx.ballCount}</label>
                <input type="range" min="1" max="50" step="1" value={metaBallsFx.ballCount} onChange={(e) => updateEffects({ metaBalls: { ...metaBallsFx, ballCount: parseInt(e.target.value, 10) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">World size: {metaBallsFx.animationSize}</label>
                <input type="range" min="10" max="80" step="1" value={metaBallsFx.animationSize} onChange={(e) => updateEffects({ metaBalls: { ...metaBallsFx, animationSize: parseInt(e.target.value, 10) } })} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">Higher values zoom out and make the blobs smaller.</p>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Clump: {metaBallsFx.clumpFactor.toFixed(2)}</label>
                <input type="range" min="0.2" max="1.25" step="0.05" value={metaBallsFx.clumpFactor} onChange={(e) => updateEffects({ metaBalls: { ...metaBallsFx, clumpFactor: parseFloat(e.target.value) } })} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">How far the blobs travel from the center. Lower packs them together.</p>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Gooeyness: {Math.round(metaBallsFx.gooeyness * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={metaBallsFx.gooeyness} onChange={(e) => updateEffects({ metaBalls: { ...metaBallsFx, gooeyness: parseFloat(e.target.value) } })} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">How far blobs reach toward each other before merging. 50% is the classic look.</p>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Stickiness: {Math.round(metaBallsFx.stickiness * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={metaBallsFx.stickiness} onChange={(e) => updateEffects({ metaBalls: { ...metaBallsFx, stickiness: parseFloat(e.target.value) } })} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">How strongly merged blobs cling together before the neck between them snaps.</p>
              </div>
<div>
                <label className="text-xs text-gray-600 mb-1 block">Stretch: {Math.round(metaBallsFx.stretch * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={metaBallsFx.stretch} onChange={(e) => updateEffects({ metaBalls: { ...metaBallsFx, stretch: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Wobble: {Math.round(metaBallsFx.wobble * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={metaBallsFx.wobble} onChange={(e) => updateEffects({ metaBalls: { ...metaBallsFx, wobble: parseFloat(e.target.value) } })} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">How much blobs jiggle after stretching or being pushed.</p>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Cursor blob size: {metaBallsFx.cursorBallSize.toFixed(1)}</label>
                <input type="range" min="0.5" max="8" step="0.5" value={metaBallsFx.cursorBallSize} onChange={(e) => updateEffects({ metaBalls: { ...metaBallsFx, cursorBallSize: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Cursor smoothness: {metaBallsFx.hoverSmoothness.toFixed(2)}</label>
                <input type="range" min="0.01" max="1" step="0.01" value={metaBallsFx.hoverSmoothness} onChange={(e) => updateEffects({ metaBalls: { ...metaBallsFx, hoverSmoothness: parseFloat(e.target.value) } })} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">How quickly the cursor blob catches up with the pointer. Lower is smoother.</p>
              </div>

              <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input type="checkbox" checked={metaBallsFx.clickBurst} onChange={(e) => updateEffects({ metaBalls: { ...metaBallsFx, clickBurst: e.target.checked } })} className="rounded border-gray-300" />
                <span>Click burst — clicking pulses the cursor blob and splashes the others outward</span>
              </label>

              <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input type="checkbox" checked={metaBallsFx.intro} onChange={(e) => updateEffects({ metaBalls: { ...metaBallsFx, intro: e.target.checked } })} className="rounded border-gray-300" />
                <span>Play intro — a single drop buds into the blobs (plays when the effect is enabled)</span>
              </label>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Blob Cursor Effect */}
      <CollapsibleSection title="Blob Cursor" icon={Droplets} defaultOpen={false}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect</span>
            <button
              type="button"
              onClick={() => updateEffects({ blobCursor: { ...blobCursorFx, enabled: !blobCursorFx.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${blobCursorFx.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${blobCursorFx.enabled ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          {blobCursorFx.enabled && (
            <>
              <p className="text-xs text-gray-500">
                A liquid blob chases the cursor and swallows it: chrome, jelly,
                pearl or ink, with a gooey tail, drips on fast moves and a
                droplet splash on every click. Needs WebGL; enabling it turns
                off Swarm, Target, Ghost and Splash Cursor.
              </p>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Material</label>
                <select
                  value={blobCursorFx.material}
                  onChange={(e) => updateEffects({ blobCursor: { ...blobCursorFx, material: e.target.value as BlobMaterial } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="chrome">Chrome — liquid metal</option>
                  <option value="jelly">Jelly — glossy colored gel</option>
                  <option value="pearl">Pearl — iridescent shell</option>
                  <option value="ink">Ink — flat colored goo</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Color</label>
                <input
                  type="text"
                  value={blobCursorFx.color}
                  onChange={(e) => updateEffects({ blobCursor: { ...blobCursorFx, color: e.target.value } })}
                  placeholder="#3B82F6"
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Blend with page</label>
                <select
                  value={blobCursorFx.blend}
                  onChange={(e) => updateEffects({ blobCursor: { ...blobCursorFx, blend: e.target.value as BlobBlend } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="normal">Normal</option>
                  <option value="difference">Difference — ink inverts what it covers</option>
                  <option value="exclusion">Exclusion</option>
                  <option value="multiply">Multiply</option>
                  <option value="screen">Screen</option>
                  <option value="overlay">Overlay</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Blob diameter: {blobCursorFx.size} px</label>
                <input type="range" min={12} max={400} step={4} value={blobCursorFx.size} onChange={(e) => updateEffects({ blobCursor: { ...blobCursorFx, size: Number(e.target.value) } })} className="w-full accent-blue-500" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Follow lag: {Math.round(blobCursorFx.lag * 100)}% — slow and floaty</label>
                <input type="range" min={0} max={1} step={0.05} value={blobCursorFx.lag} onChange={(e) => updateEffects({ blobCursor: { ...blobCursorFx, lag: Number(e.target.value) } })} className="w-full accent-blue-500" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Tail links: {blobCursorFx.trail}</label>
                <input type="range" min={0} max={16} step={1} value={blobCursorFx.trail} onChange={(e) => updateEffects({ blobCursor: { ...blobCursorFx, trail: Number(e.target.value) } })} className="w-full accent-blue-500" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Goo: {Math.round(blobCursorFx.goo * 100)}%</label>
                <input type="range" min={0} max={1} step={0.05} value={blobCursorFx.goo} onChange={(e) => updateEffects({ blobCursor: { ...blobCursorFx, goo: Number(e.target.value) } })} className="w-full accent-blue-500" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Stretch into a teardrop: {Math.round(blobCursorFx.stretch * 100)}%</label>
                <input type="range" min={0} max={1} step={0.05} value={blobCursorFx.stretch} onChange={(e) => updateEffects({ blobCursor: { ...blobCursorFx, stretch: Number(e.target.value) } })} className="w-full accent-blue-500" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Wobble: {Math.round(blobCursorFx.wobble * 100)}%</label>
                <input type="range" min={0} max={1} step={0.05} value={blobCursorFx.wobble} onChange={(e) => updateEffects({ blobCursor: { ...blobCursorFx, wobble: Number(e.target.value) } })} className="w-full accent-blue-500" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Shape drift: {Math.round(blobCursorFx.morph * 100)}%</label>
                <input type="range" min={0} max={1} step={0.05} value={blobCursorFx.morph} onChange={(e) => updateEffects({ blobCursor: { ...blobCursorFx, morph: Number(e.target.value) } })} className="w-full accent-blue-500" />
              </div>
              {blobCursorFx.morph > 0 && (
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Shape change speed: {Math.round(blobCursorFx.morphSpeed * 100)}%</label>
                  <input type="range" min={0} max={1} step={0.05} value={blobCursorFx.morphSpeed} onChange={(e) => updateEffects({ blobCursor: { ...blobCursorFx, morphSpeed: Number(e.target.value) } })} className="w-full accent-blue-500" />
                </div>
              )}

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Liquid height: {Math.round(blobCursorFx.depth * 100)}%</label>
                <input type="range" min={0} max={1} step={0.05} value={blobCursorFx.depth} onChange={(e) => updateEffects({ blobCursor: { ...blobCursorFx, depth: Number(e.target.value) } })} className="w-full accent-blue-500" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Drips on fast moves: {Math.round(blobCursorFx.drip * 100)}%</label>
                <input type="range" min={0} max={1} step={0.05} value={blobCursorFx.drip} onChange={(e) => updateEffects({ blobCursor: { ...blobCursorFx, drip: Number(e.target.value) } })} className="w-full accent-blue-500" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Shine: {Math.round(blobCursorFx.shine * 100)}%</label>
                <input type="range" min={0} max={1} step={0.05} value={blobCursorFx.shine} onChange={(e) => updateEffects({ blobCursor: { ...blobCursorFx, shine: Number(e.target.value) } })} className="w-full accent-blue-500" />
              </div>

              <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input type="checkbox" checked={blobCursorFx.splash} onChange={(e) => updateEffects({ blobCursor: { ...blobCursorFx, splash: e.target.checked } })} className="rounded border-gray-300" />
                <span>Splash — clicking throws droplets out of the blob</span>
              </label>

              {blobCursorFx.splash && (
                <>
                  <div>
                    <label className="text-xs text-gray-600 mb-1 block">Droplets per click: {blobCursorFx.splashCount}</label>
                    <input type="range" min={1} max={32} step={1} value={blobCursorFx.splashCount} onChange={(e) => updateEffects({ blobCursor: { ...blobCursorFx, splashCount: Number(e.target.value) } })} className="w-full accent-blue-500" />
                  </div>

                  <div>
                    <label className="text-xs text-gray-600 mb-1 block">Splash speed: {Math.round(blobCursorFx.splashSpeed * 100)}%</label>
                    <input type="range" min={0} max={1} step={0.05} value={blobCursorFx.splashSpeed} onChange={(e) => updateEffects({ blobCursor: { ...blobCursorFx, splashSpeed: Number(e.target.value) } })} className="w-full accent-blue-500" />
                  </div>

                  <div>
                    <label className="text-xs text-gray-600 mb-1 block">Droplet size: {Math.round(blobCursorFx.splashSize * 100)}%</label>
                    <input type="range" min={0} max={1} step={0.05} value={blobCursorFx.splashSize} onChange={(e) => updateEffects({ blobCursor: { ...blobCursorFx, splashSize: Number(e.target.value) } })} className="w-full accent-blue-500" />
                  </div>

                  <div>
                    <label className="text-xs text-gray-600 mb-1 block">Splash gravity: {Math.round(blobCursorFx.splashGravity * 100)}%</label>
                    <input type="range" min={0} max={1} step={0.05} value={blobCursorFx.splashGravity} onChange={(e) => updateEffects({ blobCursor: { ...blobCursorFx, splashGravity: Number(e.target.value) } })} className="w-full accent-blue-500" />
                  </div>

                  <div>
                    <label className="text-xs text-gray-600 mb-1 block">Regrow speed: {Math.round(blobCursorFx.regrow * 100)}%</label>
                    <input type="range" min={0} max={1} step={0.05} value={blobCursorFx.regrow} onChange={(e) => updateEffects({ blobCursor: { ...blobCursorFx, regrow: Number(e.target.value) } })} className="w-full accent-blue-500" />
                  </div>
                </>
              )}

              <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input type="checkbox" checked={blobCursorFx.shadow} onChange={(e) => updateEffects({ blobCursor: { ...blobCursorFx, shadow: e.target.checked } })} className="rounded border-gray-300" />
                <span>Cast a soft shadow so the blob sits on the page</span>
              </label>

              <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input type="checkbox" checked={blobCursorFx.hideCursor} onChange={(e) => updateEffects({ blobCursor: { ...blobCursorFx, hideCursor: e.target.checked } })} className="rounded border-gray-300" />
                <span>Hide the system cursor so the blob becomes the cursor</span>
              </label>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Halftone Reveal Effect */}
      <CollapsibleSection title="Halftone Reveal" icon={Printer} defaultOpen={false}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect<EffectPreviewButton effect="halftoneReveal" /></span>
            <button
              type="button"
              onClick={() => updateEffects({ halftoneReveal: { ...halftonePress, enabled: !halftonePress.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${halftonePress.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${halftonePress.enabled ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          {halftonePress.enabled && (
            <>
              <p className="text-xs text-gray-500">
                Photos get printed as a coarse press screen of ink dots; the cursor wipes the real
                photo back through the print, and the ink slowly re-covers the trail. Needs a
                single image background on the Hero section for the background target, and WebGL2.
              </p>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Apply to</label>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-700">
                  <label className="flex items-center gap-1.5">
                    <input type="checkbox" checked={halftonePress.targets.background} onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, targets: { ...halftonePress.targets, background: e.target.checked } } })} />
                    Hero background
                  </label>
                  <label className="flex items-center gap-1.5">
                    <input type="checkbox" checked={halftonePress.targets.avatar} onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, targets: { ...halftonePress.targets, avatar: e.target.checked } } })} />
                    Profile photo
                  </label>
                  <label className="flex items-center gap-1.5">
                    <input type="checkbox" checked={halftonePress.targets.gallery} onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, targets: { ...halftonePress.targets, gallery: e.target.checked } } })} />
                    Gallery photos
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Screen</label>
                  <select
                    value={halftonePress.mode}
                    onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, mode: e.target.value as typeof halftonePress.mode } })}
                    className="w-full rounded border border-gray-300 px-2 py-1 text-xs"
                  >
                    <option value="mono">One-ink mono</option>
                    <option value="duotone">Duotone</option>
                    <option value="color">Full-color CMY/RGB</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Dot shape</label>
                  <select
                    value={halftonePress.shape}
                    onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, shape: e.target.value as typeof halftonePress.shape } })}
                    className="w-full rounded border border-gray-300 px-2 py-1 text-xs"
                  >
                    <option value="dot">Round dot</option>
                    <option value="ellipse">Ellipse</option>
                    <option value="square">Square</option>
                    <option value="diamond">Diamond</option>
                    <option value="line">Line</option>
                    <option value="cross">Cross</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Screen spacing: {halftonePress.cellSize} px</label>
                <input type="range" min="2" max="80" step="1" value={halftonePress.cellSize} onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, cellSize: parseInt(e.target.value, 10) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Screen angle: {halftonePress.angle}°</label>
                <input type="range" min="0" max="180" step="1" value={halftonePress.angle} onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, angle: parseInt(e.target.value, 10) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Dot size: ×{halftonePress.dotScale.toFixed(2)}</label>
                <input type="range" min="0.2" max="2" step="0.05" value={halftonePress.dotScale} onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, dotScale: parseFloat(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Ink roughness: {Math.round(halftonePress.roughness * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={halftonePress.roughness} onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, roughness: parseFloat(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Misregistration: {Math.round(halftonePress.misregistration * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={halftonePress.misregistration} onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, misregistration: parseFloat(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Reveal radius: {halftonePress.revealRadius} px</label>
                <input type="range" min="24" max="520" step="4" value={halftonePress.revealRadius} onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, revealRadius: parseInt(e.target.value, 10) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Reveal softness: {Math.round(halftonePress.softness * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={halftonePress.softness} onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, softness: parseFloat(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Trail linger: {halftonePress.linger.toFixed(1)} s</label>
                <input type="range" min="0" max="6" step="0.1" value={halftonePress.linger} onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, linger: parseFloat(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Tonal contrast: {halftonePress.contrast.toFixed(2)}</label>
                <input type="range" min="0.4" max="2.2" step="0.05" value={halftonePress.contrast} onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, contrast: parseFloat(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Brightness: {halftonePress.brightness > 0 ? '+' : ''}{halftonePress.brightness.toFixed(2)}</label>
                <input type="range" min="-0.5" max="0.5" step="0.05" value={halftonePress.brightness} onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, brightness: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Ink</label>
                  <div className="flex gap-1">
                    <input type="color" value={halftonePress.inkColor || '#18181b'} onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, inkColor: e.target.value } })} className="h-7 w-9 cursor-pointer rounded border border-gray-300" />
                    <input type="text" value={halftonePress.inkColor} onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, inkColor: e.target.value.trim() } })} placeholder="auto" className="w-full min-w-0 rounded border border-gray-300 px-1 py-1 text-xs" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Accent</label>
                  <div className="flex gap-1">
                    <input type="color" value={halftonePress.accentColor || '#ff4f2a'} onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, accentColor: e.target.value } })} className="h-7 w-9 cursor-pointer rounded border border-gray-300" />
                    <input type="text" value={halftonePress.accentColor} onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, accentColor: e.target.value.trim() } })} className="w-full min-w-0 rounded border border-gray-300 px-1 py-1 text-xs" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Paper</label>
                  <div className="flex gap-1">
                    <input type="color" value={halftonePress.paperColor || '#ffffff'} onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, paperColor: e.target.value } })} className="h-7 w-9 cursor-pointer rounded border border-gray-300" />
                    <input type="text" value={halftonePress.paperColor} onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, paperColor: e.target.value.trim() } })} placeholder="theme" className="w-full min-w-0 rounded border border-gray-300 px-1 py-1 text-xs" />
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-500 -mt-2">Empty Ink prints dark on light themes / light on dark themes. Empty Paper uses the theme background.</p>

              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-gray-700">
                <label className="flex items-center gap-1.5">
                  <input type="checkbox" checked={halftonePress.reverse} onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, reverse: e.target.checked } })} />
                  Reverse (print under cursor)
                </label>
                <label className="flex items-center gap-1.5">
                  <input type="checkbox" checked={halftonePress.invert} onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, invert: e.target.checked } })} />
                  Negative print
                </label>
                <label className="flex items-center gap-1.5">
                  <input type="checkbox" checked={halftonePress.wander} onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, wander: e.target.checked } })} />
                  Wander while idle
                </label>
                <label className="flex items-center gap-1.5">
                  <input type="checkbox" checked={halftonePress.clickBurst} onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, clickBurst: e.target.checked } })} />
                  Click bursts
                </label>
                <label className="flex items-center gap-1.5">
                  <input type="checkbox" checked={halftonePress.intro} onChange={(e) => updateEffects({ halftoneReveal: { ...halftonePress, intro: e.target.checked } })} />
                  Dots grow in
                </label>
              </div>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Pixel Swap Effect */}
<CollapsibleSection title="Pixel Swap" icon={LayoutGrid} defaultOpen={false}>
  <div className="space-y-3">
    {/* Enable toggle */}
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect<EffectPreviewButton effect="pixelSwap" /></span>
      <button
        onClick={() => updateEffects({ pixelSwap: { ...pixelSwapFx, enabled: !pixelSwapFx.enabled } })}
        className={`relative w-11 h-6 rounded-full transition-colors ${pixelSwapFx.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
      >
        <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${pixelSwapFx.enabled ? 'translate-x-5' : ''}`} />
      </button>
    </div>

    {pixelSwapFx.enabled && (
      <>
        <p className="text-xs text-gray-500">
          Hovered or clicked photos rebuild themselves as a wave of square
          pixels, revealing each photo&apos;s alternate image. Upload an
          alternate under the photo (or the avatar) — without one the effect
          reveals a restyled copy of the same photo.
        </p>

        <div>
          <label className="text-xs text-gray-600 mb-1 block">Apply to</label>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <label className="flex items-center gap-1.5 text-xs text-gray-600">
              <input type="checkbox" checked={pixelSwapFx.targets.avatar} onChange={(e) => updateEffects({ pixelSwap: { ...pixelSwapFx, targets: { ...pixelSwapFx.targets, avatar: e.target.checked } } })} />
              Profile image
            </label>
            <label className="flex items-center gap-1.5 text-xs text-gray-600">
              <input type="checkbox" checked={pixelSwapFx.targets.gallery} onChange={(e) => updateEffects({ pixelSwap: { ...pixelSwapFx, targets: { ...pixelSwapFx.targets, gallery: e.target.checked } } })} />
              Gallery photos
            </label>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-xs text-gray-600 mb-1 block">Wave pattern</label>
            <select
              value={pixelSwapFx.pattern}
              onChange={(e) => updateEffects({ pixelSwap: { ...pixelSwapFx, pattern: e.target.value as typeof pixelSwapFx.pattern } })}
              className="w-full text-sm border border-gray-300 rounded-md px-2 py-1"
            >
              <option value="pointer">From pointer</option>
              <option value="random">Random</option>
              <option value="center">From center</option>
              <option value="edges">From edges</option>
              <option value="left-to-right">Left to right</option>
              <option value="right-to-left">Right to left</option>
              <option value="top-to-bottom">Top to bottom</option>
              <option value="bottom-to-top">Bottom to top</option>
              <option value="diagonal">Diagonal</option>
              <option value="spiral">Spiral</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-gray-600 mb-1 block">Trigger</label>
            <select
              value={pixelSwapFx.trigger}
              onChange={(e) => updateEffects({ pixelSwap: { ...pixelSwapFx, trigger: e.target.value as typeof pixelSwapFx.trigger } })}
              className="w-full text-sm border border-gray-300 rounded-md px-2 py-1"
            >
              <option value="hover">Hover</option>
              <option value="click">Click</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-xs text-gray-600 mb-1 block">Pixel size: {pixelSwapFx.pixelSize} px</label>
            <input type="range" min="8" max="160" step="1" value={pixelSwapFx.pixelSize} onChange={(e) => updateEffects({ pixelSwap: { ...pixelSwapFx, pixelSize: Number(e.target.value) } })} className="w-full" />
          </div>
          <div>
            <label className="text-xs text-gray-600 mb-1 block">Pixel gap: {pixelSwapFx.gap} px</label>
            <input type="range" min="0" max="12" step="1" value={pixelSwapFx.gap} onChange={(e) => updateEffects({ pixelSwap: { ...pixelSwapFx, gap: Number(e.target.value) } })} className="w-full" />
          </div>
          <div>
            <label className="text-xs text-gray-600 mb-1 block">Corner rounding: {pixelSwapFx.pixelRadius}%</label>
            <input type="range" min="0" max="50" step="1" value={pixelSwapFx.pixelRadius} onChange={(e) => updateEffects({ pixelSwap: { ...pixelSwapFx, pixelRadius: Number(e.target.value) } })} className="w-full" />
          </div>
          <div>
            <label className="text-xs text-gray-600 mb-1 block">Pop-in size: {Math.round(pixelSwapFx.pixelScale * 100)}%</label>
            <input type="range" min="0" max="0.9" step="0.05" value={pixelSwapFx.pixelScale} onChange={(e) => updateEffects({ pixelSwap: { ...pixelSwapFx, pixelScale: Number(e.target.value) } })} className="w-full" />
          </div>
<div>
            <label className="text-xs text-gray-600 mb-1 block">Pixel spin: {pixelSwapFx.pixelSpin}°</label>
            <input type="range" min="-180" max="180" step="5" value={pixelSwapFx.pixelSpin} onChange={(e) => updateEffects({ pixelSwap: { ...pixelSwapFx, pixelSpin: Number(e.target.value) } })} className="w-full" />
          </div>
          <div>
            <label className="text-xs text-gray-600 mb-1 block">Wave time: {pixelSwapFx.duration} ms</label>
            <input type="range" min="0" max="1500" step="50" value={pixelSwapFx.duration} onChange={(e) => updateEffects({ pixelSwap: { ...pixelSwapFx, duration: Number(e.target.value) } })} className="w-full" />
          </div>
          <div>
            <label className="text-xs text-gray-600 mb-1 block">Pixel grow: {pixelSwapFx.pixelDuration} ms</label>
            <input type="range" min="60" max="1200" step="20" value={pixelSwapFx.pixelDuration} onChange={(e) => updateEffects({ pixelSwap: { ...pixelSwapFx, pixelDuration: Number(e.target.value) } })} className="w-full" />
          </div>
          <div>
            <label className="text-xs text-gray-600 mb-1 block">Scatter: {Math.round(pixelSwapFx.randomness * 100)}%</label>
            <input type="range" min="0" max="1" step="0.05" value={pixelSwapFx.randomness} onChange={(e) => updateEffects({ pixelSwap: { ...pixelSwapFx, randomness: Number(e.target.value) } })} className="w-full" />
          </div>
          <div>
            <label className="text-xs text-gray-600 mb-1 block">Bounce: {Math.round(pixelSwapFx.bounce * 100)}%</label>
            <input type="range" min="0" max="1" step="0.05" value={pixelSwapFx.bounce} onChange={(e) => updateEffects({ pixelSwap: { ...pixelSwapFx, bounce: Number(e.target.value) } })} className="w-full" />
          </div>
          <div>
            <label className="text-xs text-gray-600 mb-1 block">No alternate photo</label>
            <select
              value={pixelSwapFx.autoStyle}
              onChange={(e) => updateEffects({ pixelSwap: { ...pixelSwapFx, autoStyle: e.target.value as typeof pixelSwapFx.autoStyle } })}
              className="w-full text-sm border border-gray-300 rounded-md px-2 py-1"
            >
              <option value="grayscale">Grayscale copy</option>
              <option value="sepia">Sepia copy</option>
              <option value="invert">Inverted copy</option>
              <option value="high-contrast">High-contrast copy</option>
              <option value="off">Skip the photo</option>
            </select>
          </div>
        </div>

        <label className="flex items-center gap-2 text-xs text-gray-600">
          <input type="checkbox" checked={pixelSwapFx.intro} onChange={(e) => updateEffects({ pixelSwap: { ...pixelSwapFx, intro: e.target.checked } })} />
          Build photos in from pixels on load
        </label>
      </>
    )}
  </div>
</CollapsibleSection>

      {/* Cursor Grid Effect */}
      <CollapsibleSection title="Cursor Grid" icon={Grid3x3} defaultOpen={false}>
        <div className="space-y-3">
          {/* Enable toggle */}
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect<EffectPreviewButton effect="cursorGrid" /></span>
            <button
              onClick={() => updateEffects({ cursorGrid: { ...cursorGridFx, enabled: !cursorGridFx.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${cursorGridFx.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${cursorGridFx.enabled ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          {cursorGridFx.enabled && (
            <>
              <p className="text-xs text-gray-500">
                A fine grid is painted over the whole page: cells light up
                around the cursor and fade out again, the grid lines glow
                under the pointer, and clicks send a ring of lit cells
                outward. Leave the colors on auto to match your theme.
              </p>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Light up</label>
                  <select
                    value={cursorGridFx.highlight}
                    onChange={(e) => updateEffects({ cursorGrid: { ...cursorGridFx, highlight: e.target.value as typeof cursorGridFx.highlight } })}
                    className="w-full text-sm border border-gray-300 rounded-md px-2 py-1"
                  >
                    <option value="area">Area around the cursor</option>
                    <option value="cell">Only the cell under it</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Grid style</label>
                  <select
                    value={cursorGridFx.gridStyle}
                    onChange={(e) => updateEffects({ cursorGrid: { ...cursorGridFx, gridStyle: e.target.value as typeof cursorGridFx.gridStyle } })}
                    className="w-full text-sm border border-gray-300 rounded-md px-2 py-1"
                  >
                    <option value="lines">Solid lines</option>
                    <option value="dashed">Dashed lines</option>
                    <option value="dots">Dots</option>
                    <option value="crosses">Crosses</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Dimming toward the edge</label>
                  <select
                    value={cursorGridFx.falloff}
                    onChange={(e) => updateEffects({ cursorGrid: { ...cursorGridFx, falloff: e.target.value as typeof cursorGridFx.falloff } })}
                    className="w-full text-sm border border-gray-300 rounded-md px-2 py-1"
                  >
                    <option value="linear">Linear</option>
                    <option value="smooth">Smooth</option>
                    <option value="sharp">Sharp</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Ring speed: {cursorGridFx.pulseSpeed} px/s</label>
                  <input type="range" min="100" max="1600" step="50" value={cursorGridFx.pulseSpeed} onChange={(e) => updateEffects({ cursorGrid: { ...cursorGridFx, pulseSpeed: Number(e.target.value) } })} className="w-full" />
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Cell size: {cursorGridFx.cellSize} px</label>
                  <input type="range" min="12" max="160" step="2" value={cursorGridFx.cellSize} onChange={(e) => updateEffects({ cursorGrid: { ...cursorGridFx, cellSize: Number(e.target.value) } })} className="w-full" />
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Cursor reach: {cursorGridFx.radius} px</label>
                  <input type="range" min="20" max="500" step="10" value={cursorGridFx.radius} onChange={(e) => updateEffects({ cursorGrid: { ...cursorGridFx, radius: Number(e.target.value) } })} className="w-full" />
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Line width: {cursorGridFx.lineWidth} px</label>
                  <input type="range" min="0.25" max="4" step="0.25" value={cursorGridFx.lineWidth} onChange={(e) => updateEffects({ cursorGrid: { ...cursorGridFx, lineWidth: Number(e.target.value) } })} className="w-full" />
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Hold lit: {cursorGridFx.holdTime} ms</label>
                  <input type="range" min="0" max="2000" step="50" value={cursorGridFx.holdTime} onChange={(e) => updateEffects({ cursorGrid: { ...cursorGridFx, holdTime: Number(e.target.value) } })} className="w-full" />
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Fade time: {cursorGridFx.fadeDuration} ms</label>
                  <input type="range" min="100" max="3000" step="100" value={cursorGridFx.fadeDuration} onChange={(e) => updateEffects({ cursorGrid: { ...cursorGridFx, fadeDuration: Number(e.target.value) } })} className="w-full" />
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Grid lines: {Math.round(cursorGridFx.gridOpacity * 100)}%</label>
                  <input type="range" min="0" max="0.4" step="0.01" value={cursorGridFx.gridOpacity} onChange={(e) => updateEffects({ cursorGrid: { ...cursorGridFx, gridOpacity: Number(e.target.value) } })} className="w-full" />
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Cell fill: {Math.round(cursorGridFx.fillOpacity * 100)}%</label>
                  <input type="range" min="0" max="0.5" step="0.01" value={cursorGridFx.fillOpacity} onChange={(e) => updateEffects({ cursorGrid: { ...cursorGridFx, fillOpacity: Number(e.target.value) } })} className="w-full" />
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Line spotlight: {Math.round(cursorGridFx.spotlight * 100)}%</label>
                  <input type="range" min="0" max="1" step="0.05" value={cursorGridFx.spotlight} onChange={(e) => updateEffects({ cursorGrid: { ...cursorGridFx, spotlight: Number(e.target.value) } })} className="w-full" />
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Cell brightness: {Math.round(cursorGridFx.maxOpacity * 100)}%</label>
                  <input type="range" min="0" max="1" step="0.05" value={cursorGridFx.maxOpacity} onChange={(e) => updateEffects({ cursorGrid: { ...cursorGridFx, maxOpacity: Number(e.target.value) } })} className="w-full" />
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Ambient glow: {Math.round(cursorGridFx.ambient * 100)}%</label>
                  <input type="range" min="0" max="1" step="0.05" value={cursorGridFx.ambient} onChange={(e) => updateEffects({ cursorGrid: { ...cursorGridFx, ambient: Number(e.target.value) } })} className="w-full" />
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Edge fade: {Math.round(cursorGridFx.edgeFade * 100)}%</label>
                  <input type="range" min="0" max="0.5" step="0.05" value={cursorGridFx.edgeFade} onChange={(e) => updateEffects({ cursorGrid: { ...cursorGridFx, edgeFade: Number(e.target.value) } })} className="w-full" />
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Tile inset: {cursorGridFx.cellGap} px</label>
                  <input type="range" min="0" max="20" step="1" value={cursorGridFx.cellGap} onChange={(e) => updateEffects({ cursorGrid: { ...cursorGridFx, cellGap: Number(e.target.value) } })} className="w-full" />
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Tile radius: {cursorGridFx.cellRadius} px</label>
                  <input type="range" min="0" max="40" step="1" value={cursorGridFx.cellRadius} onChange={(e) => updateEffects({ cursorGrid: { ...cursorGridFx, cellRadius: Number(e.target.value) } })} className="w-full" />
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Lit cell color</label>
                  <input type="text" value={cursorGridFx.color} placeholder="auto" onChange={(e) => updateEffects({ cursorGrid: { ...cursorGridFx, color: e.target.value } })} className="w-full text-sm border border-gray-300 rounded-md px-2 py-1" />
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Grid line color</label>
                  <input type="text" value={cursorGridFx.gridColor} placeholder="auto" onChange={(e) => updateEffects({ cursorGrid: { ...cursorGridFx, gridColor: e.target.value } })} className="w-full text-sm border border-gray-300 rounded-md px-2 py-1" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="flex items-center gap-2 text-xs text-gray-600">
                  <input type="checkbox" checked={cursorGridFx.clickPulse} onChange={(e) => updateEffects({ cursorGrid: { ...cursorGridFx, clickPulse: e.target.checked } })} />
                  Clicks send a ring of lit cells
                </label>
                <label className="flex items-center gap-2 text-xs text-gray-600">
                  <input type="checkbox" checked={cursorGridFx.intro} onChange={(e) => updateEffects({ cursorGrid: { ...cursorGridFx, intro: e.target.checked } })} />
                  Draw the grid in from the center on load
                </label>
              </div>
            </>
          )}
        </div>
      </CollapsibleSection>

{/* Fade Content Effect */}
      <CollapsibleSection title="Fade Content" icon={CloudFog} defaultOpen={false}>
        <div className="space-y-3">
          {/* Enable toggle */}
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect<EffectPreviewButton effect="fadeContent" /></span>
            <button
              onClick={() => updateEffects({ fadeContent: { ...fadeContentFx, enabled: !fadeContentFx.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${fadeContentFx.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${fadeContentFx.enabled ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          {fadeContentFx.enabled && (
            <>
              <p className="text-xs text-gray-500">
                Sections fade into view as they are scrolled in — plain fade, out of focus,
                developing from gray, through grain, mist, or pixel blocks. The navbar and
                free-form layouts keep their normal behavior.
              </p>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Entrance</label>
                  <select
                    value={fadeContentFx.effect}
                    onChange={(e) => updateEffects({ fadeContent: { ...fadeContentFx, effect: e.target.value as typeof fadeContentFx.effect } })}
                    className="w-full text-xs border rounded px-2 py-1.5"
                  >
                    <option value="fade">Plain fade</option>
                    <option value="focus">Out of focus</option>
                    <option value="develop">Develop from gray</option>
                    <option value="dissolve">Dissolve (grain)</option>
                    <option value="mist">Mist</option>
                    <option value="pixel">Pixel blocks</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Trigger</label>
                  <select
                    value={fadeContentFx.trigger}
                    onChange={(e) => updateEffects({ fadeContent: { ...fadeContentFx, trigger: e.target.value as 'scroll' | 'mount' } })}
                    className="w-full text-xs border rounded px-2 py-1.5"
                  >
                    <option value="scroll">On scroll into view</option>
                    <option value="mount">Right away on load</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Ease</label>
                  <select
                    value={fadeContentFx.ease}
                    onChange={(e) => updateEffects({ fadeContent: { ...fadeContentFx, ease: e.target.value } })}
                    className="w-full text-xs border rounded px-2 py-1.5"
                  >
                    <option value="power2.out">Soft (power2.out)</option>
                    <option value="power3.out">Firmer (power3.out)</option>
                    <option value="power4.out">Snappy (power4.out)</option>
                    <option value="expo.out">Very snappy (expo.out)</option>
                    <option value="sine.inOut">Gentle (sine.inOut)</option>
                    <option value="back.out">Slight overshoot (back.out)</option>
                    <option value="none">Linear (none)</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Fade ease out</label>
                  <select
                    value={fadeContentFx.disappearEase}
                    onChange={(e) => updateEffects({ fadeContent: { ...fadeContentFx, disappearEase: e.target.value } })}
                    className="w-full text-xs border rounded px-2 py-1.5"
                  >
                    <option value="power2.in">Soft (power2.in)</option>
                    <option value="power3.in">Firmer (power3.in)</option>
                    <option value="expo.in">Very snappy (expo.in)</option>
                    <option value="sine.in">Gentle (sine.in)</option>
                    <option value="none">Linear (none)</option>
                  </select>
                </div>
              </div>
<div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Duration: {fadeContentFx.duration.toFixed(1)} s</label>
                  <input type="range" min="0.2" max="6" step="0.1" value={fadeContentFx.duration} onChange={(e) => updateEffects({ fadeContent: { ...fadeContentFx, duration: Number(e.target.value) } })} className="w-full" />
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Delay: {fadeContentFx.delay.toFixed(1)} s</label>
                  <input type="range" min="0" max="3" step="0.1" value={fadeContentFx.delay} onChange={(e) => updateEffects({ fadeContent: { ...fadeContentFx, delay: Number(e.target.value) } })} className="w-full" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Starting blur: {fadeContentFx.blur}px</label>
                  <input type="range" min="0" max="20" step="1" value={fadeContentFx.blur} onChange={(e) => updateEffects({ fadeContent: { ...fadeContentFx, blur: Number(e.target.value) } })} className="w-full" />
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Start opacity: {Math.round(fadeContentFx.initialOpacity * 100)}%</label>
                  <input type="range" min="0" max="1" step="0.05" value={fadeContentFx.initialOpacity} onChange={(e) => updateEffects({ fadeContent: { ...fadeContentFx, initialOpacity: Number(e.target.value) } })} className="w-full" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Fade depth: {Math.round(fadeContentFx.threshold * 100)}%</label>
                  <input type="range" min="0" max="1" step="0.05" value={fadeContentFx.threshold} onChange={(e) => updateEffects({ fadeContent: { ...fadeContentFx, threshold: Number(e.target.value) } })} className="w-full" />
                  <p className="text-[10px] text-gray-400 mt-0.5">How far into the viewport content must be before it fades in</p>
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Stagger children: {(fadeContentFx.stagger * 1000).toFixed(0)} ms</label>
                  <input type="range" min="0" max="0.5" step="0.02" value={fadeContentFx.stagger} onChange={(e) => updateEffects({ fadeContent: { ...fadeContentFx, stagger: Number(e.target.value) } })} className="w-full" />
                  {fadeContentFx.stagger > 0 && (
                    <select
                      value={fadeContentFx.staggerFrom}
                      onChange={(e) => updateEffects({ fadeContent: { ...fadeContentFx, staggerFrom: e.target.value as typeof fadeContentFx.staggerFrom } })}
                      className="w-full text-xs border rounded px-2 py-1.5 mt-1"
                    >
                      <option value="start">First child first</option>
                      <option value="end">Last child first</option>
                      <option value="center">From the middle</option>
                      <option value="edges">From the edges</option>
                      <option value="random">Random order</option>
                    </select>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Scrub to scroll: {fadeContentFx.scrub > 0 ? `${fadeContentFx.scrub.toFixed(1)}s smoothing` : 'off'}</label>
                  <input type="range" min="0" max="1" step="0.1" value={fadeContentFx.scrub} onChange={(e) => updateEffects({ fadeContent: { ...fadeContentFx, scrub: Number(e.target.value) } })} className="w-full" />
                  <p className="text-[10px] text-gray-400 mt-0.5">Above 0, the fade follows the scroll position instead of playing</p>
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Disappear after: {fadeContentFx.disappearAfter > 0 ? `${fadeContentFx.disappearAfter.toFixed(1)} s` : 'never'}</label>
                  <input type="range" min="0" max="15" step="0.5" value={fadeContentFx.disappearAfter} onChange={(e) => updateEffects({ fadeContent: { ...fadeContentFx, disappearAfter: Number(e.target.value) } })} className="w-full" />
                  {fadeContentFx.disappearAfter > 0 && (
                    <>
                      <label className="text-xs text-gray-600 mb-1 block mt-1">Fade-out length: {fadeContentFx.disappearDuration.toFixed(1)} s</label>
                      <input type="range" min="0.1" max="2" step="0.1" value={fadeContentFx.disappearDuration} onChange={(e) => updateEffects({ fadeContent: { ...fadeContentFx, disappearDuration: Number(e.target.value) } })} className="w-full" />
                    </>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-xs text-gray-600">
                  <input type="checkbox" checked={fadeContentFx.once} onChange={(e) => updateEffects({ fadeContent: { ...fadeContentFx, once: e.target.checked } })} />
                  Fade in only once (off: fade back out when scrolled back below)
                </label>
                <label className="flex items-center gap-2 text-xs text-gray-600">
                  <input type="checkbox" checked={fadeContentFx.exit} onChange={(e) => updateEffects({ fadeContent: { ...fadeContentFx, exit: e.target.checked } })} />
                  Fade out again as content scrolls off the top
                </label>
              </div>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Electric Border Effect */}
      <CollapsibleSection title="Electric Border" icon={Zap} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect<EffectPreviewButton effect="electricBorder" /></span>
            <button
              type="button"
              onClick={() => updateEffects({ electricBorder: { ...electricBorderFx, enabled: !electricBorderFx.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${electricBorderFx.enabled ? 'bg-blue-600' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${electricBorderFx.enabled ? 'left-6' : 'left-1'}`} />
            </button>
          </div>

          {electricBorderFx.enabled && (
            <>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-gray-500">Frame which photos?</label>
                <label className="flex items-center gap-2 text-xs text-gray-700">
                  <input type="checkbox" checked={electricBorderFx.targets.avatar} onChange={(e) => updateEffects({ electricBorder: { ...electricBorderFx, targets: { ...electricBorderFx.targets, avatar: e.target.checked } } })} className="rounded" />
                  Profile photo
                </label>
                <label className="flex items-center gap-2 text-xs text-gray-700">
                  <input type="checkbox" checked={electricBorderFx.targets.gallery} onChange={(e) => updateEffects({ electricBorder: { ...electricBorderFx, targets: { ...electricBorderFx.targets, gallery: e.target.checked } } })} className="rounded" />
                  Gallery photos
                </label>
                <p className="text-[10px] leading-4 text-gray-400">Each framed photo runs its own WebGL canvas — framing a whole gallery can be heavy on weaker GPUs.</p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Style</label>
                  <select value={electricBorderFx.theme} onChange={(e) => updateEffects({ electricBorder: { ...electricBorderFx, theme: e.target.value as any } })} className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm">
                    <option value="auto">Auto (match page)</option>
                    <option value="dark">Dark (glowing light)</option>
                    <option value="light">Light (ink + white core)</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Strand color</label>
                  <input type="text" value={electricBorderFx.color} placeholder="#7df9ff" onChange={(e) => updateEffects({ electricBorder: { ...electricBorderFx, color: e.target.value } })} className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm font-mono" />
                </div>
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Glow color (empty = same as strand)</label>
                <input type="text" value={electricBorderFx.glowColor} placeholder="follow strand color" onChange={(e) => updateEffects({ electricBorder: { ...electricBorderFx, glowColor: e.target.value } })} className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm font-mono" />
              </div>
              <label className="text-xs text-gray-600 mb-1 block">Speed: {electricBorderFx.speed.toFixed(2)}×</label>
              <input type="range" min="0.1" max="3" step="0.05" value={electricBorderFx.speed} onChange={(e) => updateEffects({ electricBorder: { ...electricBorderFx, speed: parseFloat(e.target.value) } })} className="w-full" />
              <label className="text-xs text-gray-600 mb-1 block">Chaos: {electricBorderFx.chaos.toFixed(2)}</label>
              <input type="range" min="0" max="2" step="0.05" value={electricBorderFx.chaos} onChange={(e) => updateEffects({ electricBorder: { ...electricBorderFx, chaos: parseFloat(e.target.value) } })} className="w-full" />
              <label className="text-xs text-gray-600 mb-1 block">Spread from edge: {electricBorderFx.spread.toFixed(2)}</label>
              <input type="range" min="0" max="2" step="0.05" value={electricBorderFx.spread} onChange={(e) => updateEffects({ electricBorder: { ...electricBorderFx, spread: parseFloat(e.target.value) } })} className="w-full" />
              <label className="text-xs text-gray-600 mb-1 block">Strand thickness: {electricBorderFx.thickness.toFixed(2)} px</label>
              <input type="range" min="0.25" max="6" step="0.05" value={electricBorderFx.thickness} onChange={(e) => updateEffects({ electricBorder: { ...electricBorderFx, thickness: parseFloat(e.target.value) } })} className="w-full" />
              <label className="text-xs text-gray-600 mb-1 block">Strands: {electricBorderFx.strands}</label>
              <input type="range" min="1" max="6" step="1" value={electricBorderFx.strands} onChange={(e) => updateEffects({ electricBorder: { ...electricBorderFx, strands: parseInt(e.target.value) } })} className="w-full" />
              <label className="text-xs text-gray-600 mb-1 block">Glow: {electricBorderFx.glow.toFixed(2)}</label>
              <input type="range" min="0" max="3" step="0.05" value={electricBorderFx.glow} onChange={(e) => updateEffects({ electricBorder: { ...electricBorderFx, glow: parseFloat(e.target.value) } })} className="w-full" />
              <label className="text-xs text-gray-600 mb-1 block">Intensity: {electricBorderFx.intensity.toFixed(2)}</label>
              <input type="range" min="0" max="3" step="0.05" value={electricBorderFx.intensity} onChange={(e) => updateEffects({ electricBorder: { ...electricBorderFx, intensity: parseFloat(e.target.value) } })} className="w-full" />
              <label className="text-xs text-gray-600 mb-1 block">Spark frequency: {electricBorderFx.arcs <= 0 ? 'off' : electricBorderFx.arcs.toFixed(1)}</label>
              <input type="range" min="0" max="3" step="0.1" value={electricBorderFx.arcs} onChange={(e) => updateEffects({ electricBorder: { ...electricBorderFx, arcs: parseFloat(e.target.value) } })} className="w-full" />
              <label className="text-xs text-gray-600 mb-1 block">Flicker: {(electricBorderFx.flicker * 100).toFixed(0)}%</label>
              <input type="range" min="0" max="1" step="0.05" value={electricBorderFx.flicker} onChange={(e) => updateEffects({ electricBorder: { ...electricBorderFx, flicker: parseFloat(e.target.value) } })} className="w-full" />
              <label className="text-xs text-gray-600 mb-1 block">Corner radius: {electricBorderFx.borderRadius < 0 ? 'match photo' : `${electricBorderFx.borderRadius} px`}</label>
              <input type="range" min="-1" max="60" step="1" value={electricBorderFx.borderRadius} onChange={(e) => updateEffects({ electricBorder: { ...electricBorderFx, borderRadius: parseInt(e.target.value) } })} className="w-full" />
              <label className="text-xs text-gray-600 mb-1 block">Border offset: {electricBorderFx.offset} px</label>
              <input type="range" min="-20" max="40" step="1" value={electricBorderFx.offset} onChange={(e) => updateEffects({ electricBorder: { ...electricBorderFx, offset: parseInt(e.target.value) } })} className="w-full" />
              {electricBorderFx.interactive && (
                <>
                  <label className="text-xs text-gray-600 mb-1 block">Cursor surge radius: {electricBorderFx.cursorRadius} px</label>
                  <input type="range" min="20" max="300" step="10" value={electricBorderFx.cursorRadius} onChange={(e) => updateEffects({ electricBorder: { ...electricBorderFx, cursorRadius: parseInt(e.target.value) } })} className="w-full" />
                </>
              )}
              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={electricBorderFx.intro} onChange={(e) => updateEffects({ electricBorder: { ...electricBorderFx, intro: e.target.checked } })} className="rounded" />
                Race the current in on load
              </label>
              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={electricBorderFx.interactive} onChange={(e) => updateEffects({ electricBorder: { ...electricBorderFx, interactive: e.target.checked } })} className="rounded" />
                Surge near the cursor (clicks send a jolt)
              </label>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Photo Orbit Effect */}
      <CollapsibleSection title="Photo Orbit" icon={Orbit} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect<EffectPreviewButton effect="orbitImages" /></span>
            <button
              type="button"
              onClick={() => updateEffects({ orbitImages: { ...orbitFx, enabled: !orbitFx.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${orbitFx.enabled ? 'bg-blue-600' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${orbitFx.enabled ? 'left-6' : 'left-1'}`} />
            </button>
          </div>
          {orbitFx.enabled && (
            <>
              <p className="text-xs text-gray-500">
                Gallery photos fly along the orbit path — around the hero avatar and/or in place of the photo grid. Add gallery photos to the hero or about section to feed the orbit.
              </p>
              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={orbitFx.targets.avatar} onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, targets: { ...orbitFx.targets, avatar: e.target.checked } } })} className="rounded" />
                Orbit around the hero avatar
              </label>
              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={orbitFx.targets.gallery} onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, targets: { ...orbitFx.targets, gallery: e.target.checked } } })} className="rounded" />
                Replace the photo grid with the orbit
              </label>
              <label className="text-xs text-gray-600 mb-1 block">Path shape</label>
              <select value={orbitFx.shape} onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, shape: e.target.value as OrbitImagesEffect['shape'] } })} className="w-full text-sm border rounded px-2 py-1.5">
                <option value="ellipse">Ellipse</option>
                <option value="circle">Circle</option>
                <option value="square">Square</option>
                <option value="rectangle">Rectangle</option>
                <option value="triangle">Triangle</option>
                <option value="star">Star</option>
                <option value="heart">Heart</option>
                <option value="infinity">Infinity</option>
                <option value="wave">Wave</option>
              </select>
              <label className="text-xs text-gray-600 mb-1 block">Lap duration: {orbitFx.duration}s</label>
              <input type="range" min="5" max="120" step="1" value={orbitFx.duration} onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, duration: Number(e.target.value) } })} className="w-full" />
              <label className="text-xs text-gray-600 mb-1 block">Photo size: {orbitFx.itemSize}</label>
              <input type="range" min="24" max="200" step="2" value={orbitFx.itemSize} onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, itemSize: Number(e.target.value) } })} className="w-full" />
              <label className="text-xs text-gray-600 mb-1 block">Photos used: {orbitFx.maxImages}</label>
              <input type="range" min="1" max="20" step="1" value={orbitFx.maxImages} onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, maxImages: Number(e.target.value) } })} className="w-full" />
              <label className="text-xs text-gray-600 mb-1 block">Depth (back/front size + pass behind): {orbitFx.depth.toFixed(2)}</label>
              <input type="range" min="0" max="1" step="0.05" value={orbitFx.depth} onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, depth: Number(e.target.value) } })} className="w-full" />
              {(orbitFx.shape === 'ellipse' || orbitFx.shape === 'rectangle' || orbitFx.shape === 'infinity' || orbitFx.shape === 'wave') && (
                <>
                  <label className="text-xs text-gray-600 mb-1 block">Width radius: {orbitFx.radiusX}</label>
                  <input type="range" min="80" max="700" step="10" value={orbitFx.radiusX} onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, radiusX: Number(e.target.value) } })} className="w-full" />
                  <label className="text-xs text-gray-600 mb-1 block">Height radius: {orbitFx.radiusY}</label>
                  <input type="range" min="30" max="500" step="10" value={orbitFx.radiusY} onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, radiusY: Number(e.target.value) } })} className="w-full" />
                </>
              )}
              {(orbitFx.shape === 'circle' || orbitFx.shape === 'square' || orbitFx.shape === 'triangle' || orbitFx.shape === 'star' || orbitFx.shape === 'heart') && (
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Path radius: {orbitFx.radius}</label>
                  <input type="range" min="40" max="500" step="10" value={orbitFx.radius} onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, radius: Number(e.target.value) } })} className="w-full" />
                </div>
              )}
              <label className="text-xs text-gray-600 mb-1 block">Path tilt: {orbitFx.rotation}°</label>
              <input type="range" min="-180" max="180" step="1" value={orbitFx.rotation} onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, rotation: Number(e.target.value) } })} className="w-full" />
              <label className="text-xs text-gray-600 mb-1 block">Photo corner radius: {orbitFx.itemSize / 2 === orbitFx.itemRadius ? 'circle' : orbitFx.itemRadius}</label>
              <input type="range" min="0" max="100" step="1" value={orbitFx.itemRadius} onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, itemRadius: Number(e.target.value) } })} className="w-full" />
              <label className="text-xs text-gray-600 mb-1 block">Shadow: {orbitFx.shadow.toFixed(2)}</label>
              <input type="range" min="0" max="1" step="0.05" value={orbitFx.shadow} onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, shadow: Number(e.target.value) } })} className="w-full" />
              <label className="text-xs text-gray-600 mb-1 block">Hover grow: {orbitFx.hoverScale.toFixed(2)}×</label>
              <input type="range" min="1" max="1.5" step="0.02" value={orbitFx.hoverScale} onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, hoverScale: Number(e.target.value) } })} className="w-full" />
              <label className="text-xs text-gray-600 mb-1 block">Speed while hovered: {(orbitFx.hoverSpeed * 100).toFixed(0)}%</label>
              <input type="range" min="0" max="1" step="0.05" value={orbitFx.hoverSpeed} onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, hoverSpeed: Number(e.target.value) } })} className="w-full" />
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Direction</label>
                  <select value={orbitFx.direction} onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, direction: e.target.value as OrbitImagesEffect['direction'] } })} className="w-full text-sm border rounded px-2 py-1.5">
                    <option value="normal">Normal</option>
                    <option value="reverse">Reverse</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Lap easing</label>
                  <select value={orbitFx.easing} onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, easing: e.target.value as OrbitImagesEffect['easing'] } })} className="w-full text-sm border rounded px-2 py-1.5">
                    <option value="linear">Linear</option>
                    <option value="easeIn">Ease in</option>
                    <option value="easeOut">Ease out</option>
                    <option value="easeInOut">Ease in-out</option>
                  </select>
                </div>
              </div>
              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={orbitFx.fill} onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, fill: e.target.checked } })} className="rounded" />
                Spread photos around the whole path (off: follow each other)
              </label>
              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={orbitFx.draggable} onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, draggable: e.target.checked } })} className="rounded" />
                Drag or swipe to spin (with fling)
              </label>
              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={orbitFx.clickToFront} onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, clickToFront: e.target.checked } })} className="rounded" />
                Clicking a photo glides it to the front
              </label>
              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={orbitFx.intro} onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, intro: e.target.checked } })} className="rounded" />
                Fan out from the front when first seen
              </label>
              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={orbitFx.paused} onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, paused: e.target.checked } })} className="rounded" />
                Paused (dragging still works)
              </label>
              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={orbitFx.showPath} onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, showPath: e.target.checked } })} className="rounded" />
                Draw the orbit line
              </label>
              {orbitFx.showPath && (
                <div className="space-y-2 pl-4 border-l-2 border-gray-200">
                  <label className="text-xs text-gray-600 mb-1 block">Line color</label>
                  <input type="text" value={orbitFx.pathColor} placeholder="rgba(128,128,128,0.35)" onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, pathColor: e.target.value } })} className="w-full text-sm border rounded px-2 py-1.5" />
                  <label className="text-xs text-gray-600 mb-1 block">Line width: {orbitFx.pathWidth} px</label>
                  <input type="range" min="0" max="10" step="0.5" value={orbitFx.pathWidth} onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, pathWidth: Number(e.target.value) } })} className="w-full" />
                  <label className="text-xs text-gray-600 mb-1 block">Dash length: {orbitFx.pathDash === 0 ? 'solid' : `${orbitFx.pathDash} px`}</label>
                  <input type="range" min="0" max="40" step="1" value={orbitFx.pathDash} onChange={(e) => updateEffects({ orbitImages: { ...orbitFx, pathDash: Number(e.target.value) } })} className="w-full" />
                </div>
              )}
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Circular Carousel */}
      <CollapsibleSection title="Circular Carousel" icon={CircleDashed} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect</span>
            <button
              type="button"
              onClick={() => updateEffects({ circularCarousel: { ...circularFx, enabled: !circularFx.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${circularFx.enabled ? 'bg-blue-600' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${circularFx.enabled ? 'left-6' : 'left-1'}`} />
            </button>
          </div>
          {circularFx.enabled && (
            <>
              <p className="text-xs text-gray-500">
                Gallery photos become a ring of 3D cards that replaces the photo
                grid in hero, about and portfolio sections — it drifts or steps
                on its own, can be grabbed and thrown, snaps to the front card,
                and clicking a card opens the photo. Needs at least two gallery
                photos. Takes priority over Photo Orbit&apos;s grid replacement;
                Photo Orbit can still orbit the hero avatar alongside it.
              </p>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Ring shape</label>
                <select
                  value={circularFx.preset}
                  onChange={(e) => updateEffects({ circularCarousel: { ...circularFx, preset: e.target.value as CarouselPreset } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="cylinder">Cylinder — cards face outward, curved</option>
                  <option value="orbit">Orbit — every card faces you</option>
                  <option value="wheel">Wheel — spins top to bottom</option>
                  <option value="panorama">Panorama — camera inside the ring</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Entrance</label>
                <select
                  value={circularFx.intro}
                  onChange={(e) => updateEffects({ circularCarousel: { ...circularFx, intro: e.target.value as CarouselIntro } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="rise">Rise — cards slide in from the edge, one by one</option>
                  <option value="assemble">Assemble — glide in from a wider ring</option>
                  <option value="spin">Spin — lands a fast turn</option>
                  <option value="none">None</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Ring height: {circularFx.height} px</label>
                <input type="range" min="260" max="720" step="20" value={circularFx.height} onChange={(e) => updateEffects({ circularCarousel: { ...circularFx, height: parseInt(e.target.value, 10) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Card width: {circularFx.cardWidth} px</label>
                <input type="range" min="120" max="320" step="10" value={circularFx.cardWidth} onChange={(e) => updateEffects({ circularCarousel: { ...circularFx, cardWidth: parseInt(e.target.value, 10) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Card shape (width ÷ height): {circularFx.aspectRatio.toFixed(2)}</label>
                <input type="range" min="0.6" max="1.8" step="0.05" value={circularFx.aspectRatio} onChange={(e) => updateEffects({ circularCarousel: { ...circularFx, aspectRatio: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Gap between cards: {circularFx.gap} px</label>
                <input type="range" min="0" max="80" step="2" value={circularFx.gap} onChange={(e) => updateEffects({ circularCarousel: { ...circularFx, gap: parseInt(e.target.value, 10) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Photos on the ring: {circularFx.maxImages}</label>
                <input type="range" min="2" max="16" step="1" value={circularFx.maxImages} onChange={(e) => updateEffects({ circularCarousel: { ...circularFx, maxImages: parseInt(e.target.value, 10) } })} className="w-full" />
              </div>
<div>
                <label className="text-xs text-gray-600 mb-1 block">Motion</label>
                <select
                  value={circularFx.autoplay}
                  onChange={(e) => updateEffects({ circularCarousel: { ...circularFx, autoplay: e.target.value as CarouselAutoplay } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="drift">Drift — turns continuously</option>
                  <option value="step">Step — one card at a time</option>
                  <option value="off">Off — only moves when you do</option>
                </select>
              </div>

              {circularFx.autoplay === 'drift' && (
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Drift speed: {circularFx.speed}°/s</label>
                  <input type="range" min="2" max="60" step="1" value={circularFx.speed} onChange={(e) => updateEffects({ circularCarousel: { ...circularFx, speed: parseInt(e.target.value, 10) } })} className="w-full" />
                </div>
              )}

              {circularFx.autoplay === 'step' && (
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Seconds per card: {circularFx.interval}s</label>
                  <input type="range" min="1" max="10" step="0.5" value={circularFx.interval} onChange={(e) => updateEffects({ circularCarousel: { ...circularFx, interval: parseFloat(e.target.value) } })} className="w-full" />
                </div>
              )}

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Direction (front cards travel)</label>
                <select
                  value={circularFx.direction}
                  onChange={(e) => updateEffects({ circularCarousel: { ...circularFx, direction: e.target.value as 'left' | 'right' } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="left">Left — on the wheel, up</option>
                  <option value="right">Right — on the wheel, down</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Throw glide: {Math.round(circularFx.momentum * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={circularFx.momentum} onChange={(e) => updateEffects({ circularCarousel: { ...circularFx, momentum: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Camera lean toward pointer: {Math.round(circularFx.parallax * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={circularFx.parallax} onChange={(e) => updateEffects({ circularCarousel: { ...circularFx, parallax: parseFloat(e.target.value) } })} className="w-full" />
              </div>
<div>
                <label className="text-xs text-gray-600 mb-1 block">Ring swell when fast: {Math.round(circularFx.stretch * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={circularFx.stretch} onChange={(e) => updateEffects({ circularCarousel: { ...circularFx, stretch: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Depth fade: {Math.round(circularFx.depthFade * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={circularFx.depthFade} onChange={(e) => updateEffects({ circularCarousel: { ...circularFx, depthFade: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Fade colour (empty = match page background)</label>
                <input
                  type="text"
                  value={circularFx.fadeColor}
                  onChange={(e) => updateEffects({ circularCarousel: { ...circularFx, fadeColor: e.target.value.trim() } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                  placeholder="Match the page background"
                />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Inner shade (card backs): {Math.round(circularFx.innerShade * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={circularFx.innerShade} onChange={(e) => updateEffects({ circularCarousel: { ...circularFx, innerShade: parseFloat(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Card corner radius: {circularFx.cornerRadius} px</label>
                <input type="range" min="0" max="40" step="1" value={circularFx.cornerRadius} onChange={(e) => updateEffects({ circularCarousel: { ...circularFx, cornerRadius: parseInt(e.target.value, 10) } })} className="w-full" />
              </div>

              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={circularFx.captions} onChange={(e) => updateEffects({ circularCarousel: { ...circularFx, captions: e.target.checked } })} className="rounded" />
                Captions (front photo&apos;s caption + position)
              </label>
              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={circularFx.draggable} onChange={(e) => updateEffects({ circularCarousel: { ...circularFx, draggable: e.target.checked } })} className="rounded" />
                Drag, flick and horizontal scroll
              </label>
              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={circularFx.snap} onChange={(e) => updateEffects({ circularCarousel: { ...circularFx, snap: e.target.checked } })} className="rounded" />
                Snap onto a card at rest
              </label>
              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={circularFx.pauseOnHover} onChange={(e) => updateEffects({ circularCarousel: { ...circularFx, pauseOnHover: e.target.checked } })} className="rounded" />
                Pause while the pointer hovers
              </label>
              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={circularFx.focusOnClick} onChange={(e) => updateEffects({ circularCarousel: { ...circularFx, focusOnClick: e.target.checked } })} className="rounded" />
                Clicking a card turns it to the front
              </label>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Flex Carousel Effect */}
      <CollapsibleSection title="Flex Carousel" icon={Waves} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect</span>
            <button
              type="button"
              onClick={() => updateEffects({ flexCarousel: { ...flexFx, enabled: !flexFx.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${flexFx.enabled ? 'bg-blue-600' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${flexFx.enabled ? 'left-6' : 'left-1'}`} />
            </button>
          </div>
          {flexFx.enabled && (
            <>
              <p className="text-xs text-gray-500">
                Gallery photos form a looping row that bends, curls and splits
                into rainbow light where it passes an invisible glass lens
                (WebGL 2) — it replaces the photo grid in hero, about and
                portfolio sections. Drag, flick, scroll or arrow keys move the
                row; clicking the centered card opens the photo. Needs at least
                two gallery photos. If Circular Carousel is also on, it keeps
                the grid; Photo Orbit still works on the avatar alongside.
              </p>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Lens shape</label>
                <select
                  value={flexFx.preset}
                  onChange={(e) => updateEffects({ flexCarousel: { ...flexFx, preset: e.target.value as FlexPreset } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="liquid">Liquid — tall tilted glass, strong bend</option>
                  <option value="ribbon">Ribbon — round lens straight across</option>
                  <option value="vortex">Vortex — tight kink, heavy dispersion</option>
                  <option value="arch">Arch — gentle rise on both ends</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Entrance</label>
                <select
                  value={flexFx.intro}
                  onChange={(e) => updateEffects({ flexCarousel: { ...flexFx, intro: e.target.value as FlexIntro } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="rise">Rise — cards lift in from below</option>
                  <option value="bloom">Bloom — fade in while the bend forms</option>
                  <option value="spin">Spin — lands with a fast flick</option>
                  <option value="deal">Deal — spread out from the middle</option>
                  <option value="none">None</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Card shape</label>
                <select
                  value={flexFx.fit}
                  onChange={(e) => updateEffects({ flexCarousel: { ...flexFx, fit: e.target.value as FlexFit } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="natural">Natural — each photo uncropped</option>
                  <option value="portrait">Portrait — all cropped 3:4</option>
                  <option value="square">Square — all cropped 1:1</option>
                  <option value="landscape">Landscape — all cropped 4:3</option>
                </select>
              </div>

<div>
                <label className="text-xs text-gray-600 mb-1 block">Stage height: {flexFx.height}px</label>
                <input type="range" min="260" max="720" step="20" value={flexFx.height} onChange={(e) => updateEffects({ flexCarousel: { ...flexFx, height: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Card height: {Math.round(flexFx.cardHeight * 100)}% of stage</label>
                <input type="range" min="0.2" max="0.9" step="0.05" value={flexFx.cardHeight} onChange={(e) => updateEffects({ flexCarousel: { ...flexFx, cardHeight: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Gap between cards: {flexFx.gap}px</label>
                <input type="range" min="0" max="48" step="2" value={flexFx.gap} onChange={(e) => updateEffects({ flexCarousel: { ...flexFx, gap: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Corner radius: {flexFx.radius}px</label>
                <input type="range" min="0" max="40" step="1" value={flexFx.radius} onChange={(e) => updateEffects({ flexCarousel: { ...flexFx, radius: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Squeeze while moving: {Math.round(flexFx.squeeze * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={flexFx.squeeze} onChange={(e) => updateEffects({ flexCarousel: { ...flexFx, squeeze: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Photos in the row: {flexFx.maxImages}</label>
                <input type="range" min="2" max="24" step="1" value={flexFx.maxImages} onChange={(e) => updateEffects({ flexCarousel: { ...flexFx, maxImages: Number(e.target.value) } })} className="w-full" />
              </div>

              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={flexFx.autoplay} onChange={(e) => updateEffects({ flexCarousel: { ...flexFx, autoplay: e.target.checked } })} className="rounded" />
                Autoplay — step one card at a time
              </label>
              {flexFx.autoplay && (
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Seconds between steps: {flexFx.interval}</label>
                  <input type="range" min="1" max="10" step="0.5" value={flexFx.interval} onChange={(e) => updateEffects({ flexCarousel: { ...flexFx, interval: Number(e.target.value) } })} className="w-full" />
                </div>
              )}
              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={flexFx.followCursor} onChange={(e) => updateEffects({ flexCarousel: { ...flexFx, followCursor: e.target.checked } })} className="rounded" />
                Lens drifts after the cursor like a loupe
              </label>
<label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={flexFx.advancedLens} onChange={(e) => updateEffects({ flexCarousel: { ...flexFx, advancedLens: e.target.checked } })} className="rounded" />
                Advanced lens — override the preset&apos;s glass
              </label>
              {flexFx.advancedLens && (
                <>
                  <div>
                    <label className="text-xs text-gray-600 mb-1 block">Bend at the lens edge: {Math.round(flexFx.bend * 100)}%</label>
                    <input type="range" min="0" max="1" step="0.02" value={flexFx.bend} onChange={(e) => updateEffects({ flexCarousel: { ...flexFx, bend: Number(e.target.value) } })} className="w-full" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-600 mb-1 block">Lens tilt: {flexFx.tilt}°</label>
                    <input type="range" min="0" max="90" step="1" value={flexFx.tilt} onChange={(e) => updateEffects({ flexCarousel: { ...flexFx, tilt: Number(e.target.value) } })} className="w-full" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-600 mb-1 block">Edge width: {Math.round(flexFx.reach * 100)}%</label>
                    <input type="range" min="0.05" max="1" step="0.05" value={flexFx.reach} onChange={(e) => updateEffects({ flexCarousel: { ...flexFx, reach: Number(e.target.value) } })} className="w-full" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-600 mb-1 block">Rainbow dispersion: {Math.round(flexFx.dispersion * 100)}%</label>
                    <input type="range" min="0" max="1.5" step="0.05" value={flexFx.dispersion} onChange={(e) => updateEffects({ flexCarousel: { ...flexFx, dispersion: Number(e.target.value) } })} className="w-full" />
                  </div>
                </>
              )}

              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={flexFx.focusOnClick} onChange={(e) => updateEffects({ flexCarousel: { ...flexFx, focusOnClick: e.target.checked } })} className="rounded" />
                Click centers and opens the card (Esc closes)
              </label>
              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={flexFx.captions} onChange={(e) => updateEffects({ flexCarousel: { ...flexFx, captions: e.target.checked } })} className="rounded" />
                Captions — centered title + rolling counter
              </label>
              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={flexFx.captureWheel} onChange={(e) => updateEffects({ flexCarousel: { ...flexFx, captureWheel: e.target.checked } })} className="rounded" />
                Vertical mouse wheel scrolls the row
              </label>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Infinite Spiral Effect */}
      <CollapsibleSection title="Infinite Spiral" icon={Dna} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect</span>
            <button
              type="button"
              onClick={() => updateEffects({ infiniteSpiral: { ...spiralFx, enabled: !spiralFx.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${spiralFx.enabled ? 'bg-blue-600' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${spiralFx.enabled ? 'left-6' : 'left-1'}`} />
            </button>
          </div>
          {spiralFx.enabled && (
            <>
              <p className="text-xs text-gray-500">
                Gallery photos travel endlessly around a vertical 3D helix —
                cards scale up in the center and blur and fade toward the
                edges. It replaces the photo grid in hero, about and portfolio
                sections; clicking a card opens the photo. Needs at least two
                gallery photos. Circular Carousel and Flex Carousel take
                priority over it if they are also on; Photo Orbit still works
                on the avatar alongside.
              </p>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Motion</label>
                <select
                  value={spiralFx.animationMode}
                  onChange={(e) => updateEffects({ infiniteSpiral: { ...spiralFx, animationMode: e.target.value as SpiralAnimationMode } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="auto">Auto — travels on its own</option>
                  <option value="drag">Drag — move it by dragging</option>
                  <option value="scroll">Scroll — page scrolling drives it</option>
                  <option value="all">All — auto, drag and scroll</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Direction</label>
                <select
                  value={spiralFx.direction}
                  onChange={(e) => updateEffects({ infiniteSpiral: { ...spiralFx, direction: e.target.value as SpiralDirection } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="up">Up — cards rise through the center</option>
                  <option value="down">Down — cards sink through the center</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Speed: {spiralFx.speed} cards/sec</label>
                <input type="range" min="0.1" max="2" step="0.05" value={spiralFx.speed} onChange={(e) => updateEffects({ infiniteSpiral: { ...spiralFx, speed: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Spiral depth radius: {spiralFx.radius}px</label>
                <input type="range" min="60" max="400" step="10" value={spiralFx.radius} onChange={(e) => updateEffects({ infiniteSpiral: { ...spiralFx, radius: Number(e.target.value) } })} className="w-full" />
              </div>
<div>
                <label className="text-xs text-gray-600 mb-1 block">Card width: {spiralFx.cardWidth}px</label>
                <input type="range" min="60" max="260" step="5" value={spiralFx.cardWidth} onChange={(e) => updateEffects({ infiniteSpiral: { ...spiralFx, cardWidth: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Card height: {spiralFx.cardHeight}px</label>
                <input type="range" min="60" max="320" step="5" value={spiralFx.cardHeight} onChange={(e) => updateEffects({ infiniteSpiral: { ...spiralFx, cardHeight: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Spacing between cards: {spiralFx.verticalSpacing}px</label>
                <input type="range" min="10" max="160" step="5" value={spiralFx.verticalSpacing} onChange={(e) => updateEffects({ infiniteSpiral: { ...spiralFx, verticalSpacing: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Stage height: {spiralFx.height}px</label>
                <input type="range" min="320" max="800" step="20" value={spiralFx.height} onChange={(e) => updateEffects({ infiniteSpiral: { ...spiralFx, height: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Photos in the spiral: {spiralFx.maxImages}</label>
                <input type="range" min="2" max="24" step="1" value={spiralFx.maxImages} onChange={(e) => updateEffects({ infiniteSpiral: { ...spiralFx, maxImages: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Cards per turn: {spiralFx.cardsPerTurn}</label>
                <input type="range" min="3" max="12" step="1" value={spiralFx.cardsPerTurn} onChange={(e) => updateEffects({ infiniteSpiral: { ...spiralFx, cardsPerTurn: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Perspective: {spiralFx.perspective}px</label>
                <input type="range" min="400" max="2000" step="50" value={spiralFx.perspective} onChange={(e) => updateEffects({ infiniteSpiral: { ...spiralFx, perspective: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Angular offset: {spiralFx.rotation}°</label>
                <input type="range" min="0" max="360" step="5" value={spiralFx.rotation} onChange={(e) => updateEffects({ infiniteSpiral: { ...spiralFx, rotation: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Card tilt: {spiralFx.cardTilt}°</label>
                <input type="range" min="-45" max="45" step="1" value={spiralFx.cardTilt} onChange={(e) => updateEffects({ infiniteSpiral: { ...spiralFx, cardTilt: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Corner radius: {spiralFx.cardRadius}px</label>
                <input type="range" min="0" max="40" step="1" value={spiralFx.cardRadius} onChange={(e) => updateEffects({ infiniteSpiral: { ...spiralFx, cardRadius: Number(e.target.value) } })} className="w-full" />
              </div>
<div>
                <label className="text-xs text-gray-600 mb-1 block">Center scale: {spiralFx.centerScale}×</label>
                <input type="range" min="1" max="2" step="0.05" value={spiralFx.centerScale} onChange={(e) => updateEffects({ infiniteSpiral: { ...spiralFx, centerScale: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Edge fade zone: {Math.round(spiralFx.edgeFade * 100)}%</label>
                <input type="range" min="0" max="0.9" step="0.05" value={spiralFx.edgeFade} onChange={(e) => updateEffects({ infiniteSpiral: { ...spiralFx, edgeFade: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Edge blur: {spiralFx.edgeBlur}px</label>
                <input type="range" min="0" max="16" step="1" value={spiralFx.edgeBlur} onChange={(e) => updateEffects({ infiniteSpiral: { ...spiralFx, edgeBlur: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Grayscale: {Math.round(spiralFx.grayscale * 100)}%</label>
                <input type="range" min="0" max="1" step="0.05" value={spiralFx.grayscale} onChange={(e) => updateEffects({ infiniteSpiral: { ...spiralFx, grayscale: Number(e.target.value) } })} className="w-full" />
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Photo crop</label>
                <select
                  value={spiralFx.imageFit}
                  onChange={(e) => updateEffects({ infiniteSpiral: { ...spiralFx, imageFit: e.target.value as SpiralImageFit } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="cover">Cover — fill the card, crop edges</option>
                  <option value="contain">Contain — show the whole photo</option>
                </select>
              </div>

              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={spiralFx.pauseOnHover} onChange={(e) => updateEffects({ infiniteSpiral: { ...spiralFx, pauseOnHover: e.target.checked } })} className="rounded" />
                Ease to a stop while the pointer hovers
              </label>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Depth Carousel Effect */}
      <CollapsibleSection title="Depth Carousel" icon={Layers} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect</span>
            <button
              type="button"
              onClick={() => updateEffects({ depthCarousel: { ...depthFx, enabled: !depthFx.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${depthFx.enabled ? 'bg-blue-600' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${depthFx.enabled ? 'left-6' : 'left-1'}`} />
            </button>
          </div>
          {depthFx.enabled && (
            <>
              <p className="text-xs text-gray-500">
                Gallery photos stack along a perspective depth rail — the
                focused card sits in front while the rest fan out sideways,
                darkening and blurring into the distance. Navigate with the
                arrows, dots, drag, mouse wheel or arrow keys. It replaces the
                photo grid in hero, about and portfolio sections; clicking a
                card focuses it, clicking the front card again opens the photo.
                Needs at least two gallery photos. Circular, Flex and Infinite
                Spiral take priority over it if they are also on. Note: the
                mouse wheel is captured over the stage to swipe cards.
              </p>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Card width: {depthFx.cardWidth}px</label>
                <input type="range" min="140" max="420" step="10" value={depthFx.cardWidth} onChange={(e) => updateEffects({ depthCarousel: { ...depthFx, cardWidth: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Card height: {depthFx.cardHeight}px</label>
                <input type="range" min="160" max="520" step="10" value={depthFx.cardHeight} onChange={(e) => updateEffects({ depthCarousel: { ...depthFx, cardHeight: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Corner radius: {depthFx.radius}px</label>
                <input type="range" min="0" max="40" step="1" value={depthFx.radius} onChange={(e) => updateEffects({ depthCarousel: { ...depthFx, radius: Number(e.target.value) } })} className="w-full" />
              </div>
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs text-gray-600">Depth shade color</label>
                <input type="color" value={depthFx.tint} onChange={(e) => updateEffects({ depthCarousel: { ...depthFx, tint: e.target.value } })} className="h-7 w-14 border border-gray-300 rounded cursor-pointer bg-white" />
              </div>
<div>
                <label className="text-xs text-gray-600 mb-1 block">Depth between cards: {depthFx.depth}px</label>
                <input type="range" min="80" max="420" step="10" value={depthFx.depth} onChange={(e) => updateEffects({ depthCarousel: { ...depthFx, depth: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Sideways fan per card: {depthFx.spread}px</label>
                <input type="range" min="-240" max="240" step="5" value={depthFx.spread} onChange={(e) => updateEffects({ depthCarousel: { ...depthFx, spread: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Card tilt: {depthFx.tilt}°</label>
                <input type="range" min="0" max="45" step="1" value={depthFx.tilt} onChange={(e) => updateEffects({ depthCarousel: { ...depthFx, tilt: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Fan direction</label>
                <select
                  value={depthFx.tiltDirection}
                  onChange={(e) => updateEffects({ depthCarousel: { ...depthFx, tiltDirection: e.target.value as DepthTiltDirection } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="right">Right — stack fans to the right</option>
                  <option value="left">Left — stack fans to the left</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Perspective: {depthFx.perspective}px</label>
                <input type="range" min="600" max="2400" step="50" value={depthFx.perspective} onChange={(e) => updateEffects({ depthCarousel: { ...depthFx, perspective: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Visible depth: {depthFx.visibleCards} cards</label>
                <input type="range" min="2" max="8" step="1" value={depthFx.visibleCards} onChange={(e) => updateEffects({ depthCarousel: { ...depthFx, visibleCards: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Darkening per card: {depthFx.falloff}</label>
                <input type="range" min="0" max="0.6" step="0.02" value={depthFx.falloff} onChange={(e) => updateEffects({ depthCarousel: { ...depthFx, falloff: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Distance blur: {depthFx.blur}px</label>
                <input type="range" min="0" max="16" step="1" value={depthFx.blur} onChange={(e) => updateEffects({ depthCarousel: { ...depthFx, blur: Number(e.target.value) } })} className="w-full" />
              </div>
<div>
                <label className="text-xs text-gray-600 mb-1 block">Transition time: {depthFx.duration} ms</label>
                <input type="range" min="200" max="1600" step="50" value={depthFx.duration} onChange={(e) => updateEffects({ depthCarousel: { ...depthFx, duration: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Transition easing</label>
                <select
                  value={depthFx.ease}
                  onChange={(e) => updateEffects({ depthCarousel: { ...depthFx, ease: e.target.value } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="power1.out">Gentle (power1.out)</option>
                  <option value="power2.out">Smooth (power2.out)</option>
                  <option value="power3.out">Snappy (power3.out)</option>
                  <option value="power4.out">Very snappy (power4.out)</option>
                  <option value="expo.out">Exponential (expo.out)</option>
                  <option value="back.out(1.7)">Overshoot (back.out)</option>
                  <option value="elastic.out(1, 0.3)">Elastic (elastic.out)</option>
                  <option value="sine.inOut">Even (sine.inOut)</option>
                  <option value="none">Linear (none)</option>
                </select>
              </div>

              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={depthFx.autoplay} onChange={(e) => updateEffects({ depthCarousel: { ...depthFx, autoplay: e.target.checked } })} className="rounded" />
                Auto-advance (pauses on hover)
              </label>
              {depthFx.autoplay && (
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Auto-advance every: {(depthFx.autoplayDelay / 1000).toFixed(1)} s</label>
                  <input type="range" min="800" max="8000" step="200" value={depthFx.autoplayDelay} onChange={(e) => updateEffects({ depthCarousel: { ...depthFx, autoplayDelay: Number(e.target.value) } })} className="w-full" />
                </div>
              )}
              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={depthFx.loop} onChange={(e) => updateEffects({ depthCarousel: { ...depthFx, loop: e.target.checked } })} className="rounded" />
                Loop from last card back to first
              </label>
              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={depthFx.showControls} onChange={(e) => updateEffects({ depthCarousel: { ...depthFx, showControls: e.target.checked } })} className="rounded" />
                Show previous / next arrows
              </label>
              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={depthFx.showIndicators} onChange={(e) => updateEffects({ depthCarousel: { ...depthFx, showIndicators: e.target.checked } })} className="rounded" />
                Show dot indicators
              </label>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Photos in the stack: {depthFx.maxImages}</label>
                <input type="range" min="2" max="24" step="1" value={depthFx.maxImages} onChange={(e) => updateEffects({ depthCarousel: { ...depthFx, maxImages: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Stage height: {depthFx.height}px</label>
                <input type="range" min="320" max="800" step="20" value={depthFx.height} onChange={(e) => updateEffects({ depthCarousel: { ...depthFx, height: Number(e.target.value) } })} className="w-full" />
              </div>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Accordion Gallery Effect */}
      <CollapsibleSection title="Accordion Gallery" icon={Columns3} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect</span>
            <button
              type="button"
              onClick={() => updateEffects({ accordionGallery: { ...accordFx, enabled: !accordFx.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${accordFx.enabled ? 'bg-blue-600' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${accordFx.enabled ? 'left-6' : 'left-1'}`} />
            </button>
          </div>
          {accordFx.enabled && (
            <>
              <p className="text-xs text-gray-500">
                Gallery photos sit in a row (or column) of panels that expand
                like an accordion — the open panel glides wider, tilts flat,
                regains its color and reveals its caption while the collapsed
                ones stay tilted, dimmed and gray. It replaces the photo grid
                in hero, about and portfolio sections; clicking a panel opens
                it, clicking the open panel again opens the photo. Photo
                captions become the panel labels. Needs at least two gallery
                photos. The other carousel effects take priority over it if
                they are also on. On narrow screens it stacks vertically.
              </p>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Layout</label>
                <select
                  value={accordFx.orientation}
                  onChange={(e) => updateEffects({ accordionGallery: { ...accordFx, orientation: e.target.value as AccordionOrientation } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="horizontal">Horizontal — panels side by side</option>
                  <option value="vertical">Vertical — panels stacked</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Expand on</label>
                <select
                  value={accordFx.trigger}
                  onChange={(e) => updateEffects({ accordionGallery: { ...accordFx, trigger: e.target.value as AccordionTrigger } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="hover">Hover — pointer devices follow the mouse</option>
                  <option value="click">Click — panels expand when tapped</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Open panel share: {Math.round(accordFx.expandRatio * 100)}%</label>
                <input type="range" min="0.2" max="0.9" step="0.02" value={accordFx.expandRatio} onChange={(e) => updateEffects({ accordionGallery: { ...accordFx, expandRatio: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Open on load: panel {Math.min(accordFx.defaultIndex, Math.max(accordFx.maxImages - 1, 1)) + 1}</label>
                <input type="range" min="0" max="7" step="1" value={accordFx.defaultIndex} onChange={(e) => updateEffects({ accordionGallery: { ...accordFx, defaultIndex: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Photos in the accordion: {accordFx.maxImages}</label>
                <input type="range" min="2" max="8" step="1" value={accordFx.maxImages} onChange={(e) => updateEffects({ accordionGallery: { ...accordFx, maxImages: Number(e.target.value) } })} className="w-full" />
              </div>
<div>
                <label className="text-xs text-gray-600 mb-1 block">Row height: {accordFx.height}px</label>
                <input type="range" min="280" max="720" step="20" value={accordFx.height} onChange={(e) => updateEffects({ accordionGallery: { ...accordFx, height: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Gap between panels: {accordFx.gap}px</label>
                <input type="range" min="0" max="40" step="2" value={accordFx.gap} onChange={(e) => updateEffects({ accordionGallery: { ...accordFx, gap: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Corner radius: {accordFx.radius}px</label>
                <input type="range" min="0" max="40" step="1" value={accordFx.radius} onChange={(e) => updateEffects({ accordionGallery: { ...accordFx, radius: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Transition time: {accordFx.duration.toFixed(2)} s</label>
                <input type="range" min="0.15" max="1.5" step="0.05" value={accordFx.duration} onChange={(e) => updateEffects({ accordionGallery: { ...accordFx, duration: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Transition easing</label>
                <select
                  value={accordFx.ease}
                  onChange={(e) => updateEffects({ accordionGallery: { ...accordFx, ease: e.target.value } })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="power1.out">Gentle (power1.out)</option>
                  <option value="power2.out">Smooth (power2.out)</option>
                  <option value="power3.out">Snappy (power3.out)</option>
                  <option value="power4.out">Very snappy (power4.out)</option>
                  <option value="expo.out">Exponential (expo.out)</option>
                  <option value="back.out(1.7)">Overshoot (back.out)</option>
                  <option value="elastic.out(1, 0.3)">Elastic (elastic.out)</option>
                  <option value="sine.inOut">Even (sine.inOut)</option>
                  <option value="none">Linear (none)</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Image drift (parallax): {accordFx.parallax}</label>
                <input type="range" min="0" max="1.5" step="0.05" value={accordFx.parallax} onChange={(e) => updateEffects({ accordionGallery: { ...accordFx, parallax: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Collapsed tilt: {accordFx.tilt}°</label>
                <input type="range" min="0" max="25" step="1" value={accordFx.tilt} onChange={(e) => updateEffects({ accordionGallery: { ...accordFx, tilt: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Caption reveal stagger: {accordFx.stagger.toFixed(2)} s</label>
                <input type="range" min="0" max="0.3" step="0.01" value={accordFx.stagger} onChange={(e) => updateEffects({ accordionGallery: { ...accordFx, stagger: Number(e.target.value) } })} className="w-full" />
              </div>

              <div className="flex items-center justify-between gap-2">
                <label className="text-xs text-gray-600">Accent color</label>
                <input type="color" value={accordFx.accentColor} onChange={(e) => updateEffects({ accordionGallery: { ...accordFx, accentColor: e.target.value } })} className="h-7 w-14 border border-gray-300 rounded cursor-pointer bg-white" />
              </div>
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs text-gray-600">Overlay / dim color</label>
                <input type="color" value={accordFx.overlayColor} onChange={(e) => updateEffects({ accordionGallery: { ...accordFx, overlayColor: e.target.value } })} className="h-7 w-14 border border-gray-300 rounded cursor-pointer bg-white" />
              </div>
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs text-gray-600">Caption color</label>
                <input type="color" value={accordFx.textColor} onChange={(e) => updateEffects({ accordionGallery: { ...accordFx, textColor: e.target.value } })} className="h-7 w-14 border border-gray-300 rounded cursor-pointer bg-white" />
              </div>

              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={accordFx.showLabels} onChange={(e) => updateEffects({ accordionGallery: { ...accordFx, showLabels: e.target.checked } })} className="rounded" />
                Reveal photo captions on the open panel
              </label>
              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={accordFx.grayscale} onChange={(e) => updateEffects({ accordionGallery: { ...accordFx, grayscale: e.target.checked } })} className="rounded" />
                Grayscale collapsed panels, color on the open one
              </label>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Scroll Stack Effect */}
      <CollapsibleSection title="Scroll Stack" icon={Layers2} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect</span>
            <button
              type="button"
              onClick={() => updateEffects({ scrollStack: { ...stackFx, enabled: !stackFx.enabled } })}
              className={`relative w-11 h-6 rounded-full transition-colors ${stackFx.enabled ? 'bg-blue-600' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${stackFx.enabled ? 'left-6' : 'left-1'}`} />
            </button>
          </div>
          {stackFx.enabled && (
            <>
              <p className="text-xs text-gray-500">
                Gallery photos ride on cards that scroll up and pin into a
                pile — each buried card shrinks, darkens, blurs and leans back
                as the next one lands on top, then the finished pile holds
                before scrolling away. It replaces the photo grid in hero,
                about and portfolio sections with its own scroll area; the
                mouse wheel glides inside it and hands back to the page when
                the pile is done. Clicking a card opens the photo, captions
                show on the cards. Needs at least two gallery photos. The
                other carousel effects take priority over it if they are also
                on.
              </p>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Photo cards: {stackFx.maxImages}</label>
                <input type="range" min="2" max="8" step="1" value={stackFx.maxImages} onChange={(e) => updateEffects({ scrollStack: { ...stackFx, maxImages: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Scroll area height: {stackFx.stageHeight}px</label>
                <input type="range" min="320" max="720" step="20" value={stackFx.stageHeight} onChange={(e) => updateEffects({ scrollStack: { ...stackFx, stageHeight: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Card height: {stackFx.cardHeight}px</label>
                <input type="range" min="180" max="480" step="10" value={stackFx.cardHeight} onChange={(e) => updateEffects({ scrollStack: { ...stackFx, cardHeight: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Card corner radius: {stackFx.cardRadius}px</label>
                <input type="range" min="0" max="40" step="1" value={stackFx.cardRadius} onChange={(e) => updateEffects({ scrollStack: { ...stackFx, cardRadius: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Scrolling between cards: {stackFx.itemDistance}px</label>
                <input type="range" min="40" max="400" step="10" value={stackFx.itemDistance} onChange={(e) => updateEffects({ scrollStack: { ...stackFx, itemDistance: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Stack offset: {stackFx.itemStackDistance}px</label>
                <input type="range" min="0" max="80" step="2" value={stackFx.itemStackDistance} onChange={(e) => updateEffects({ scrollStack: { ...stackFx, itemStackDistance: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Pile position from top: {stackFx.stackPosition}%</label>
                <input type="range" min="0" max="40" step="1" value={stackFx.stackPosition} onChange={(e) => updateEffects({ scrollStack: { ...stackFx, stackPosition: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Shrink per buried card: {(stackFx.itemScale * 100).toFixed(1)}%</label>
                <input type="range" min="0" max="0.15" step="0.005" value={stackFx.itemScale} onChange={(e) => updateEffects({ scrollStack: { ...stackFx, itemScale: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Smallest buried card: {(stackFx.baseScale * 100).toFixed(0)}%</label>
                <input type="range" min="0.5" max="1" step="0.01" value={stackFx.baseScale} onChange={(e) => updateEffects({ scrollStack: { ...stackFx, baseScale: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Darkening per buried card: {Math.round(stackFx.dimAmount * 100)}%</label>
                <input type="range" min="0" max="0.6" step="0.02" value={stackFx.dimAmount} onChange={(e) => updateEffects({ scrollStack: { ...stackFx, dimAmount: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Blur per buried card: {stackFx.blurAmount.toFixed(1)}px</label>
                <input type="range" min="0" max="12" step="0.5" value={stackFx.blurAmount} onChange={(e) => updateEffects({ scrollStack: { ...stackFx, blurAmount: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Backward lean: {stackFx.tiltAmount}°</label>
                <input type="range" min="0" max="20" step="1" value={stackFx.tiltAmount} onChange={(e) => updateEffects({ scrollStack: { ...stackFx, tiltAmount: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Loose-pile rotation: {stackFx.rotationAmount.toFixed(1)}°</label>
                <input type="range" min="0" max="10" step="0.5" value={stackFx.rotationAmount} onChange={(e) => updateEffects({ scrollStack: { ...stackFx, rotationAmount: Number(e.target.value) } })} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Hold the finished pile: {stackFx.holdDistance}px</label>
                <input type="range" min="0" max="600" step="20" value={stackFx.holdDistance} onChange={(e) => updateEffects({ scrollStack: { ...stackFx, holdDistance: Number(e.target.value) } })} className="w-full" />
              </div>
              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={stackFx.smoothScroll} onChange={(e) => updateEffects({ scrollStack: { ...stackFx, smoothScroll: e.target.checked } })} className="rounded" />
                Glide wheel scrolling smoothly
              </label>
              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input type="checkbox" checked={stackFx.snap} onChange={(e) => updateEffects({ scrollStack: { ...stackFx, snap: e.target.checked } })} className="rounded" />
                Snap the nearest card onto the pile when scrolling stops
              </label>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* Button Press Effect */}
      <CollapsibleSection title="Button Press" icon={Hand} defaultOpen={false}>
        <div className="space-y-3">
          {/* Enable toggle */}
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect<EffectPreviewButton effect="buttonPress" /></span>
            <button
              onClick={() => updateMotion({ buttonPress: !buttonPress })}
              className={`relative w-11 h-6 rounded-full transition-colors ${buttonPress ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${buttonPress ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          <p className="text-xs text-gray-500">
            Every button and CTA on the site springs down slightly while pressed, then
            bounces back. Applies in the preview and on the published site, and is
            skipped for visitors who prefer reduced motion.
          </p>
        </div>
      </CollapsibleSection>

      {/* Double-Tap Heart Effect */}
      <CollapsibleSection title="Double-Tap Heart" icon={Heart} defaultOpen={false}>
        <div className="space-y-3">
          {/* Enable toggle */}
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect<EffectPreviewButton effect="doubleTapHeart" /></span>
            <button
              onClick={() => updateMotion({ doubleTapHeart: !doubleTapHeart })}
              className={`relative w-11 h-6 rounded-full transition-colors ${doubleTapHeart ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${doubleTapHeart ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          <p className="text-xs text-gray-500">
            Double-tap (or double-click) a gallery or project photo to make a heart burst out of it
            and like it. Each photo shows a like button and count. A single click waits a fraction
            of a second so a double tap doesn't also open the photo. Preview only; not included in
            the published site.
          </p>

          {doubleTapHeart && (
            <div>
              <label className="text-xs text-gray-600 mb-1 block">Starting like count</label>
              <input
                type="number"
                min={0}
                value={portfolio.motion?.doubleTapLikeBase ?? 0}
                onChange={(e) => updateMotion({ doubleTapLikeBase: Math.max(0, parseInt(e.target.value) || 0) })}
                className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
              />
              <p className="text-xs text-gray-500 mt-1">
                The count starts here and goes up by one when a visitor likes a photo. Likes are not shared between visitors.
              </p>
            </div>
          )}
        </div>
      </CollapsibleSection>

      {/* Full-screen photo browsing (hero and About galleries) */}
      <CollapsibleSection title="Full-Screen Photo Browse" icon={Images} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Full-screen browsing<EffectPreviewButton effect="browseLightbox" /></span>
          </div>
          <p className="text-xs text-gray-500">
            The gallery then shows the first photo full screen instead of the grid; the visitor scrolls, swipes or uses the arrow keys to glide vertically to the next photo. Turn it on per gallery below.
          </p>
          {galleryTargets.length === 0 && (
            <p className="text-xs text-gray-500">Add a Hero or About section with a gallery to use this.</p>
          )}
          {galleryTargets.map(({ label, section }) => (
            <div key={section.id} className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-medium text-gray-700">{label} gallery</span>
              <button
                onClick={() => updateSection(section.id, { galleryBrowseLightbox: !section.galleryBrowseLightbox } as Partial<PortfolioSection>)}
                aria-pressed={!!section.galleryBrowseLightbox}
                className={`relative w-11 h-6 rounded-full transition-colors ${section.galleryBrowseLightbox ? 'bg-blue-500' : 'bg-gray-300'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${section.galleryBrowseLightbox ? 'translate-x-5' : ''}`} />
              </button>
            </div>
          ))}
        </div>
      </CollapsibleSection>

      {/* Typing Animation (hero title and subtitle) */}
      {/* Slideshow gallery (hero and About galleries) */}
      <CollapsibleSection title="Slideshow Gallery" icon={Images} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Show as slideshow<EffectPreviewButton effect="slideshow" /></span>
          </div>
          <p className="text-xs text-gray-500">
            The gallery shows one photo at a time, starting with the first. Next slides the new photo in from the right, Previous from the left; horizontal swipe, sideways scroll and Arrow Left/Right all navigate. The show wraps around at either end. Turn it on per gallery below.
          </p>
          {galleryTargets.length === 0 && (
            <p className="text-xs text-gray-500">Add a Hero or About section with a gallery to use this.</p>
          )}
          {galleryTargets.map(({ label, section }) => (
            <div key={section.id} className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-medium text-gray-700">{label} gallery</span>
              <button
                onClick={() => updateSection(section.id, { gallerySlideshow: !section.gallerySlideshow, galleryCoverflow: false, galleryStaggerReveal: false, galleryExpandCards: false, galleryTiltedCards: false, galleryFlyingPosters: false, galleryCardSwap: false, galleryElasticScrubber: false, galleryInfiniteMenu: false, galleryBounceCards: false, galleryFlipCards: false } as Partial<PortfolioSection>)}
                aria-pressed={!!section.gallerySlideshow}
                className={`relative w-11 h-6 rounded-full transition-colors ${section.gallerySlideshow ? 'bg-blue-500' : 'bg-gray-300'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${section.gallerySlideshow ? 'translate-x-5' : ''}`} />
              </button>
            </div>
          ))}
        </div>
      </CollapsibleSection>

      {/* Coverflow gallery (hero and About galleries) */}
      <CollapsibleSection title="Coverflow Gallery" icon={Images} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Show as coverflow<EffectPreviewButton effect="coverflow" /></span>
          </div>
          <p className="text-xs text-gray-500">
            The gallery shows one large photo in front, with the others turning away on either side. Customers use the arrows or keys, or click a side photo to move along, and click the front photo to open it. Turn it on per gallery below.
          </p>
          {galleryTargets.length === 0 && (
            <p className="text-xs text-gray-500">Add a Hero or About section with a gallery to use this.</p>
          )}
          {galleryTargets.map(({ label, section }) => (
            <div key={section.id} className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-medium text-gray-700">{label} gallery</span>
              <button
                onClick={() => updateSection(section.id, { galleryCoverflow: !section.galleryCoverflow, gallerySlideshow: false, galleryStaggerReveal: false, galleryExpandCards: false, galleryTiltedCards: false, galleryFlyingPosters: false, galleryCardSwap: false, galleryElasticScrubber: false, galleryInfiniteMenu: false, galleryBounceCards: false, galleryFlipCards: false } as Partial<PortfolioSection>)}
                aria-pressed={!!section.galleryCoverflow}
                className={`relative w-11 h-6 rounded-full transition-colors ${section.galleryCoverflow ? 'bg-blue-500' : 'bg-gray-300'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${section.galleryCoverflow ? 'translate-x-5' : ''}`} />
              </button>
            </div>
          ))}
        </div>
      </CollapsibleSection>

      {/* Stagger reveal gallery (hero and About galleries) */}
      <CollapsibleSection title="Stagger Reveal Gallery" icon={Images} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Stagger reveal<EffectPreviewButton effect="staggerReveal" /></span>
          </div>
          <p className="text-xs text-gray-500">
            The photos start hidden and pop in one by one in a random order with a springy bounce, as the gallery scrolls into view. Clicking a photo still opens it full screen. Turn it on per gallery below.
          </p>
          {galleryTargets.length === 0 && (
            <p className="text-xs text-gray-500">Add a Hero or About section with a gallery to use this.</p>
          )}
          {galleryTargets.map(({ label, section }) => (
            <div key={section.id} className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-medium text-gray-700">{label} gallery</span>
              <button
                onClick={() => updateSection(section.id, { galleryStaggerReveal: !section.galleryStaggerReveal, galleryCoverflow: false, gallerySlideshow: false, galleryExpandCards: false, galleryTiltedCards: false, galleryFlyingPosters: false, galleryCardSwap: false, galleryElasticScrubber: false, galleryInfiniteMenu: false, galleryBounceCards: false, galleryFlipCards: false } as Partial<PortfolioSection>)}
                aria-pressed={!!section.galleryStaggerReveal}
                className={`relative w-11 h-6 rounded-full transition-colors ${section.galleryStaggerReveal ? 'bg-blue-500' : 'bg-gray-300'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${section.galleryStaggerReveal ? 'translate-x-5' : ''}`} />
              </button>
            </div>
          ))}
        </div>
      </CollapsibleSection>

      {/* Expanding card gallery (hero and About galleries) */}
      <CollapsibleSection title="Expanding Card Gallery" icon={Images} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Expand photos into cards<EffectPreviewButton effect="expandCards" /></span>
          </div>
          <p className="text-xs text-gray-500">
            Each photo is a card in the grid. Clicking one grows it into a large centred card over a dark overlay. Clicking the overlay, the card or pressing Escape shrinks it back into its place. Turn it on per gallery below.
          </p>
          {galleryTargets.length === 0 && (
            <p className="text-xs text-gray-500">Add a Hero or About section with a gallery to use this.</p>
          )}
          {galleryTargets.map(({ label, section }) => (
            <div key={section.id} className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-medium text-gray-700">{label} gallery</span>
              <button
                onClick={() => updateSection(section.id, { galleryExpandCards: !section.galleryExpandCards, galleryCoverflow: false, gallerySlideshow: false, galleryStaggerReveal: false, galleryTiltedCards: false, galleryFlyingPosters: false, galleryCardSwap: false, galleryElasticScrubber: false, galleryInfiniteMenu: false, galleryBounceCards: false, galleryFlipCards: false } as Partial<PortfolioSection>)}
                aria-pressed={!!section.galleryExpandCards}
                className={`relative w-11 h-6 rounded-full transition-colors ${section.galleryExpandCards ? 'bg-blue-500' : 'bg-gray-300'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${section.galleryExpandCards ? 'translate-x-5' : ''}`} />
              </button>
            </div>
          ))}
        </div>
      </CollapsibleSection>

      {/* Tilted card gallery (hero and About galleries) */}
      <CollapsibleSection title="Tilted Card Gallery" icon={Images} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Photos as tilting 3D cards<EffectPreviewButton effect="tiltedCards" /></span>
          </div>
          <p className="text-xs text-gray-500">
            Each photo becomes a card that tilts toward the cursor with a moving glare, a shifting shadow and a caption tag that swings after the pointer. The cards rise and settle into place as the gallery scrolls into view, and clicking a photo opens it full screen. Turn it on per gallery below.
          </p>
          {galleryTargets.length === 0 && (
            <p className="text-xs text-gray-500">Add a Hero or About section with a gallery to use this.</p>
          )}
          {galleryTargets.map(({ label, section }) => (
            <div key={section.id} className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-medium text-gray-700">{label} gallery</span>
              <button
                onClick={() => updateSection(section.id, { galleryTiltedCards: !section.galleryTiltedCards, galleryCoverflow: false, gallerySlideshow: false, galleryStaggerReveal: false, galleryExpandCards: false, galleryFlyingPosters: false, galleryCardSwap: false, galleryElasticScrubber: false, galleryInfiniteMenu: false, galleryBounceCards: false, galleryFlipCards: false } as Partial<PortfolioSection>)}
                aria-pressed={!!section.galleryTiltedCards}
                className={`relative w-11 h-6 rounded-full transition-colors ${section.galleryTiltedCards ? 'bg-blue-500' : 'bg-gray-300'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${section.galleryTiltedCards ? 'translate-x-5' : ''}`} />
              </button>
            </div>
          ))}
        </div>
      </CollapsibleSection>

      {/* Flying posters gallery (hero and About galleries) */}
      <CollapsibleSection title="Flying Posters Gallery" icon={Plane} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Photos flying past the camera<EffectPreviewButton effect="flyingPosters" /></span>
          </div>
          <p className="text-xs text-gray-500">
            The gallery becomes a 3D wall of posters that fly past the camera, twisting as they cross the view. The wall drifts on its own, speeds up with the page scroll and can be dragged by hand. Clicking a poster opens it full screen. Needs WebGL2; older browsers keep the plain grid. Turn it on per gallery below.
          </p>
          {galleryTargets.length === 0 && (
            <p className="text-xs text-gray-500">Add a Hero or About section with a gallery to use this.</p>
          )}
          {galleryTargets.map(({ label, section }) => (
            <div key={section.id} className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-medium text-gray-700">{label} gallery</span>
              <button
                onClick={() => updateSection(section.id, { galleryFlyingPosters: !section.galleryFlyingPosters, galleryCardSwap: false, galleryCoverflow: false, gallerySlideshow: false, galleryStaggerReveal: false, galleryExpandCards: false, galleryTiltedCards: false, galleryElasticScrubber: false, galleryInfiniteMenu: false, galleryBounceCards: false, galleryFlipCards: false } as Partial<PortfolioSection>)}
                aria-pressed={!!section.galleryFlyingPosters}
                className={`relative w-11 h-6 rounded-full transition-colors ${section.galleryFlyingPosters ? 'bg-blue-500' : 'bg-gray-300'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${section.galleryFlyingPosters ? 'translate-x-5' : ''}`} />
              </button>
            </div>
          ))}
        </div>
      </CollapsibleSection>

      {/* Card swap gallery (hero and About galleries) */}
      <CollapsibleSection title="Card Swap Gallery" icon={Layers3} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Photos as a swipeable 3D deck<EffectPreviewButton effect="cardSwap" /></span>
          </div>
          <p className="text-xs text-gray-500">
            The photos become a physical card deck. Drag or fling the front card away, click a card behind to fan the stack to it, or let the deck deal itself on a timer (paused while hovered). Arrow keys also work, and clicking a card opens it full screen. Turn it on per gallery below.
          </p>
          {galleryTargets.length === 0 && (
            <p className="text-xs text-gray-500">Add a Hero or About section with a gallery to use this.</p>
          )}
          {galleryTargets.map(({ label, section }) => (
            <div key={section.id} className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-medium text-gray-700">{label} gallery</span>
              <button
                onClick={() => updateSection(section.id, { galleryCardSwap: !section.galleryCardSwap, galleryFlyingPosters: false, galleryCoverflow: false, gallerySlideshow: false, galleryStaggerReveal: false, galleryExpandCards: false, galleryTiltedCards: false, galleryElasticScrubber: false, galleryInfiniteMenu: false, galleryBounceCards: false, galleryFlipCards: false } as Partial<PortfolioSection>)}
                aria-pressed={!!section.galleryCardSwap}
                className={`relative w-11 h-6 rounded-full transition-colors ${section.galleryCardSwap ? 'bg-blue-500' : 'bg-gray-300'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${section.galleryCardSwap ? 'translate-x-5' : ''}`} />
              </button>
            </div>
          ))}
        </div>
      </CollapsibleSection>

      {/* Elastic scrubber gallery (hero and About galleries) */}
      <CollapsibleSection title="Elastic Scrubber Gallery" icon={Move} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Photos on an elastic scrub rail<EffectPreviewButton effect="elasticScrubber" /></span>
          </div>
          <p className="text-xs text-gray-500">
            The gallery shows one large photo with a springy slider rail underneath. Drag the rail to scrub through the photos - the track stretches when you pull past an end and wobbles back with a spring. The bubble shows the position, arrow keys work while the rail is focused, and clicking the photo opens it full screen. Turn it on per gallery below.
          </p>
          {galleryTargets.length === 0 && (
            <p className="text-xs text-gray-500">Add a Hero or About section with a gallery to use this.</p>
          )}
          {galleryTargets.map(({ label, section }) => (
            <div key={section.id} className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-medium text-gray-700">{label} gallery</span>
              <button
                onClick={() => updateSection(section.id, { galleryElasticScrubber: !section.galleryElasticScrubber, galleryFlipCards: false, galleryInfiniteMenu: false, galleryBounceCards: false, galleryCardSwap: false, galleryFlyingPosters: false, galleryCoverflow: false, gallerySlideshow: false, galleryStaggerReveal: false, galleryExpandCards: false, galleryTiltedCards: false } as Partial<PortfolioSection>)}
                aria-pressed={!!section.galleryElasticScrubber}
                className={`relative w-11 h-6 rounded-full transition-colors ${section.galleryElasticScrubber ? 'bg-blue-500' : 'bg-gray-300'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${section.galleryElasticScrubber ? 'translate-x-5' : ''}`} />
              </button>
            </div>
          ))}
        </div>
      </CollapsibleSection>

      {/* Photo sphere gallery (hero and About galleries) */}
      <CollapsibleSection title="Photo Sphere Gallery" icon={Orbit} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Photos on a spinning 3D sphere<EffectPreviewButton effect="infiniteMenu" /></span>
          </div>
          <p className="text-xs text-gray-500">
            The photos become a sphere of tiles you can grab and fling: it spins with inertia, the tiles stretch with fast motion, and the tile that settles in front shows its caption beside it. It steps to the next photo on its own (paused while hovered), arrow keys move around the sphere, and clicking the front tile opens it full screen. Turn it on per gallery below.
          </p>
          {galleryTargets.length === 0 && (
            <p className="text-xs text-gray-500">Add a Hero or About section with a gallery to use this.</p>
          )}
          {galleryTargets.map(({ label, section }) => (
            <div key={section.id} className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-medium text-gray-700">{label} gallery</span>
              <button
                onClick={() => updateSection(section.id, { galleryInfiniteMenu: !section.galleryInfiniteMenu, galleryFlipCards: false, galleryBounceCards: false, galleryElasticScrubber: false, galleryCardSwap: false, galleryFlyingPosters: false, galleryCoverflow: false, gallerySlideshow: false, galleryStaggerReveal: false, galleryExpandCards: false, galleryTiltedCards: false } as Partial<PortfolioSection>)}
                aria-pressed={!!section.galleryInfiniteMenu}
                className={`relative w-11 h-6 rounded-full transition-colors ${section.galleryInfiniteMenu ? 'bg-blue-500' : 'bg-gray-300'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${section.galleryInfiniteMenu ? 'translate-x-5' : ''}`} />
              </button>
            </div>
          ))}
        </div>
      </CollapsibleSection>

      {/* Bouncing card fan gallery (hero and About galleries) */}
      <CollapsibleSection title="Bouncing Card Fan" icon={Layers3} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Photos as a fan of bouncing cards<EffectPreviewButton effect="bounceCards" /></span>
          </div>
          <p className="text-xs text-gray-500">
            The photos become a loose pile of tilted cards that pop in one after another with a springy overshoot. Hovering (or tabbing to) a card straightens it, lifts it to the front and pushes the neighbors aside, and clicking opens it full screen. The fan shows up to eight photos, most recent first. Turn it on per gallery below.
          </p>
          {galleryTargets.length === 0 && (
            <p className="text-xs text-gray-500">Add a Hero or About section with a gallery to use this.</p>
          )}
          {galleryTargets.map(({ label, section }) => (
            <div key={section.id} className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-medium text-gray-700">{label} gallery</span>
              <button
                onClick={() => updateSection(section.id, { galleryBounceCards: !section.galleryBounceCards, galleryFlipCards: false, galleryInfiniteMenu: false, galleryElasticScrubber: false, galleryCardSwap: false, galleryFlyingPosters: false, galleryCoverflow: false, gallerySlideshow: false, galleryStaggerReveal: false, galleryExpandCards: false, galleryTiltedCards: false } as Partial<PortfolioSection>)}
                aria-pressed={!!section.galleryBounceCards}
                className={`relative w-11 h-6 rounded-full transition-colors ${section.galleryBounceCards ? 'bg-blue-500' : 'bg-gray-300'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${section.galleryBounceCards ? 'translate-x-5' : ''}`} />
              </button>
            </div>
          ))}
        </div>
      </CollapsibleSection>

      {/* Flip-card gallery (hero and About galleries) */}
      <CollapsibleSection title="Flip-Card Gallery" icon={FlipVertical2} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Photos on flip cards<EffectPreviewButton effect="flipCards" /></span>
          </div>
          <p className="text-xs text-gray-500">
            Every photo sits on the front of a card: clicking (or dragging, flicking, or pressing Enter) flips it over to a dark panel showing its caption, and a button on that panel opens the photo full screen. The cards lean toward the cursor with a moving sheen, and reduced motion swaps the flip for a plain cross-fade. Turn it on per gallery below.
          </p>
          {galleryTargets.length === 0 && (
            <p className="text-xs text-gray-500">Add a Hero or About section with a gallery to use this.</p>
          )}
          {galleryTargets.map(({ label, section }) => (
            <div key={section.id} className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-medium text-gray-700">{label} gallery</span>
              <button
                onClick={() => updateSection(section.id, { galleryFlipCards: !section.galleryFlipCards, galleryBounceCards: false, galleryInfiniteMenu: false, galleryElasticScrubber: false, galleryCardSwap: false, galleryFlyingPosters: false, galleryCoverflow: false, gallerySlideshow: false, galleryStaggerReveal: false, galleryExpandCards: false, galleryTiltedCards: false } as Partial<PortfolioSection>)}
                aria-pressed={!!section.galleryFlipCards}
                className={`relative w-11 h-6 rounded-full transition-colors ${section.galleryFlipCards ? 'bg-blue-500' : 'bg-gray-300'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${section.galleryFlipCards ? 'translate-x-5' : ''}`} />
              </button>
            </div>
          ))}
        </div>
      </CollapsibleSection>

      {/* Sloshing gauges (Stats section) */}
      <CollapsibleSection title="Sloshing Stat Gauges" icon={Droplets} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Stats as liquid gauges<EffectPreviewButton effect="statsGauge" /></span>
            <button
              onClick={() => statsSection && updateSection(statsSection.id, { statsGauges: !statsSection.statsGauges, statsDials: false } as Partial<PortfolioSection>)}
              aria-pressed={!!statsSection?.statsGauges}
              disabled={!statsSection}
              className={`relative w-11 h-6 rounded-full transition-colors ${statsSection?.statsGauges ? 'bg-blue-500' : 'bg-gray-300'} ${statsSection ? '' : 'opacity-50'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${statsSection?.statsGauges ? 'translate-x-5' : ''}`} />
            </button>
          </div>
          <p className="text-xs text-gray-500">
            Each stat becomes a small glass tank that sloshes its liquid up to the stat&apos;s fill when the row scrolls into view - the surface leans with the speed and the fill overshoots and settles like a real drink. Stats inside 0-100 fill to their own number; once one stat is larger, all tanks fill relative to the biggest one. The exact number and label stay under each tank. Needs a Stats section.
          </p>
          {!statsSection && (
            <p className="text-xs text-gray-500">Add a Stats section to use this.</p>
          )}
          {statsSection && (statsSection.stats?.length ?? 0) === 0 && (
            <p className="text-xs text-gray-500">Add at least one stat to the Stats section to see this.</p>
          )}
        </div>
      </CollapsibleSection>

      {/* Comet dials (Stats section) */}
      <CollapsibleSection title="Comet Dial Stats" icon={Gauge} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Stats as comet dials<EffectPreviewButton effect="statsDial" /></span>
            <button
              onClick={() => statsSection && updateSection(statsSection.id, { statsDials: !statsSection.statsDials, statsGauges: false } as Partial<PortfolioSection>)}
              aria-pressed={!!statsSection?.statsDials}
              disabled={!statsSection}
              className={`relative w-11 h-6 rounded-full transition-colors ${statsSection?.statsDials ? 'bg-blue-500' : 'bg-gray-300'} ${statsSection ? '' : 'opacity-50'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${statsSection?.statsDials ? 'translate-x-5' : ''}`} />
            </button>
          </div>
          <p className="text-xs text-gray-500">
            Each stat becomes a circular dial whose lit arc races to the stat&apos;s share of the row when it scrolls into view, trailing a comet that grows with speed. The dials stay playable in the preview - drag, flick or use the keyboard - but the real stat values never change: editing the stats snaps every dial back. The exact number and suffix sit in the middle of each dial. Replaces the liquid gauges; needs a Stats section.
          </p>
          {!statsSection && (
            <p className="text-xs text-gray-500">Add a Stats section to use this.</p>
          )}
          {statsSection && (statsSection.stats?.length ?? 0) === 0 && (
            <p className="text-xs text-gray-500">Add at least one stat to the Stats section to see this.</p>
          )}
        </div>
      </CollapsibleSection>

      {/* Line spiral hero background */}
      <CollapsibleSection title="Line Spiral Background" icon={Disc3} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Hero line-spiral tunnel<EffectPreviewButton effect="lineSpiral" /></span>
            <button
              onClick={() => hero && updateSection(hero.id, { heroLineSpiral: !hero.heroLineSpiral, heroNeonGlyphs: false, heroHoloMosaic: false, heroGradientAscii: false, heroFluxLines: false, heroAeroShards: false, heroSilk: false } as Partial<PortfolioSection>)}
              aria-pressed={!!hero?.heroLineSpiral}
              disabled={!hero}
              className={`relative w-11 h-6 rounded-full transition-colors ${hero?.heroLineSpiral ? 'bg-blue-500' : 'bg-gray-300'} ${hero ? '' : 'opacity-50'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${hero?.heroLineSpiral ? 'translate-x-5' : ''}`} />
            </button>
          </div>
          <p className="text-xs text-gray-500">
            A tunnel of winding, glowing lines rushes toward the viewer behind the hero, streaking with light and colored by the site palette. Lines brighten and bend in the cursor&apos;s wake, and clicking the hero sends a wave of light out of the tunnel. Painted above the hero background but below every section; on light themes the lines draw as ink. Needs WebGL2 - without it the plain background stays.
          </p>
          {!hero && (
            <p className="text-xs text-gray-500">Add a Hero section to use this.</p>
          )}
        </div>
      </CollapsibleSection>

      {/* Neon glyphs hero background */}
      <CollapsibleSection title="Neon Glyphs Background" icon={Binary} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Hero neon glyph planes<EffectPreviewButton effect="neonGlyphs" /></span>
            <button
              onClick={() => hero && updateSection(hero.id, { heroNeonGlyphs: !hero.heroNeonGlyphs, heroLineSpiral: false, heroHoloMosaic: false, heroGradientAscii: false, heroFluxLines: false, heroAeroShards: false, heroSilk: false } as Partial<PortfolioSection>)}
              aria-pressed={!!hero?.heroNeonGlyphs}
              disabled={!hero}
              className={`relative w-11 h-6 rounded-full transition-colors ${hero?.heroNeonGlyphs ? 'bg-blue-500' : 'bg-gray-300'} ${hero ? '' : 'opacity-50'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${hero?.heroNeonGlyphs ? 'translate-x-5' : ''}`} />
            </button>
          </div>
          <p className="text-xs text-gray-500">
            Tilted planes of glowing glyphs sway in perspective behind the hero, drifting, flickering and scrambling their characters in the site palette. The cursor wakes the glyphs around it, and clicks send rings of bright scrambling glyphs outward. Replaces the line-spiral tunnel; painted below every section. Needs WebGL2 - without it the plain background stays.
          </p>
          {!hero && (
            <p className="text-xs text-gray-500">Add a Hero section to use this.</p>
          )}
        </div>
      </CollapsibleSection>

      {/* Holo mosaic hero background */}
      <CollapsibleSection title="Holo Mosaic Background" icon={Grid2x2} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Hero holographic tiles<EffectPreviewButton effect="holoMosaic" /></span>
            <button
              onClick={() => hero && updateSection(hero.id, { heroHoloMosaic: !hero.heroHoloMosaic, heroLineSpiral: false, heroNeonGlyphs: false, heroGradientAscii: false, heroFluxLines: false, heroAeroShards: false, heroSilk: false } as Partial<PortfolioSection>)}
              aria-pressed={!!hero?.heroHoloMosaic}
              disabled={!hero}
              className={`relative w-11 h-6 rounded-full transition-colors ${hero?.heroHoloMosaic ? 'bg-blue-500' : 'bg-gray-300'} ${hero ? '' : 'opacity-50'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${hero?.heroHoloMosaic ? 'translate-x-5' : ''}`} />
            </button>
          </div>
          <p className="text-xs text-gray-500">
            A wall of holographic tiles diffracts a drifting light into spectral color bands behind the hero; each tile is etched differently, glitters, and tilts toward the cursor, while a click sends a wave of flipping tiles outward. The tile base follows the page background, so the seams show the page through. Replaces the spiral tunnel or the glyph planes; painted below every section. Needs WebGL2 - without it the plain background stays.
          </p>
          {!hero && (
            <p className="text-xs text-gray-500">Add a Hero section to use this.</p>
          )}
        </div>
      </CollapsibleSection>

      {/* Gradient ASCII hero background */}
      <CollapsibleSection title="Gradient ASCII Background" icon={Type} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Hero ASCII light field<EffectPreviewButton effect="gradientAscii" /></span>
            <button
              onClick={() => hero && updateSection(hero.id, { heroGradientAscii: !hero.heroGradientAscii, heroLineSpiral: false, heroNeonGlyphs: false, heroHoloMosaic: false, heroFluxLines: false, heroAeroShards: false, heroSilk: false } as Partial<PortfolioSection>)}
              aria-pressed={!!hero?.heroGradientAscii}
              disabled={!hero}
              className={`relative w-11 h-6 rounded-full transition-colors ${hero?.heroGradientAscii ? 'bg-blue-500' : 'bg-gray-300'} ${hero ? '' : 'opacity-50'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${hero?.heroGradientAscii ? 'translate-x-5' : ''}`} />
            </button>
          </div>
          <p className="text-xs text-gray-500">
            A field of ASCII characters samples a gradient of colored light glowing over the horizon behind the hero; brighter areas fill with denser characters, they flicker and decode as the light fades in, the cursor scrambles them, and a click sends rings of scramble outward. The light follows the site palette. Replaces the spiral tunnel, the glyph planes or the holographic tiles; painted below every section. Needs WebGL2 - without it the plain background stays.
          </p>
          {!hero && (
            <p className="text-xs text-gray-500">Add a Hero section to use this.</p>
          )}
        </div>
      </CollapsibleSection>

      {/* Flux lines hero background */}
      <CollapsibleSection title="Flux Lines Background" icon={Waves} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Hero flux lines<EffectPreviewButton effect="fluxLines" /></span>
            <button
              onClick={() => hero && updateSection(hero.id, { heroFluxLines: !hero.heroFluxLines, heroLineSpiral: false, heroNeonGlyphs: false, heroHoloMosaic: false, heroGradientAscii: false, heroAeroShards: false, heroSilk: false } as Partial<PortfolioSection>)}
              aria-pressed={!!hero?.heroFluxLines}
              disabled={!hero}
              className={`relative w-11 h-6 rounded-full transition-colors ${hero?.heroFluxLines ? 'bg-blue-500' : 'bg-gray-300'} ${hero ? '' : 'opacity-50'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${hero?.heroFluxLines ? 'translate-x-5' : ''}`} />
            </button>
          </div>
          <p className="text-xs text-gray-500">
            A fluid field of glowing lines churned by layered noise drifts behind the hero; the strokes blend the site palette along their length and break up into shimmering strands, the cursor acts as a magnet that peels them back and curls them around itself, and a click stirs the fluid into a swirl. Drawn over the page background, so it floats above whatever the hero wears. Replaces the other hero backgrounds; painted below every section. Needs WebGL2 - without it the plain background stays.
          </p>
          {!hero && (
            <p className="text-xs text-gray-500">Add a Hero section to use this.</p>
          )}
        </div>
      </CollapsibleSection>

      {/* Aero shards hero background */}
      <CollapsibleSection title="Aero Shards Background" icon={Diamond} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Hero aero shards<EffectPreviewButton effect="aeroShards" /></span>
            <button
              onClick={() => hero && updateSection(hero.id, { heroAeroShards: !hero.heroAeroShards, heroLineSpiral: false, heroNeonGlyphs: false, heroHoloMosaic: false, heroGradientAscii: false, heroFluxLines: false, heroSilk: false } as Partial<PortfolioSection>)}
              aria-pressed={!!hero?.heroAeroShards}
              disabled={!hero}
              className={`relative w-11 h-6 rounded-full transition-colors ${hero?.heroAeroShards ? 'bg-blue-500' : 'bg-gray-300'} ${hero ? '' : 'opacity-50'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${hero?.heroAeroShards ? 'translate-x-5' : ''}`} />
            </button>
          </div>
          <p className="text-xs text-gray-500">
            Ribbons of glassy shards flow across the hero like silk in a wind, catching light along their bevelled edges and drifting past blinking survey markers at five depths; the colors follow the site palette. The cursor parts the shards and leans the camera, clicks send rings of light that flip the shards they cross, and pressing and holding gathers nearby shards into a swirl that scatters back on release. Replaces the other hero backgrounds; painted below every section. Needs WebGPU - without it the plain background stays.
          </p>
          {!hero && (
            <p className="text-xs text-gray-500">Add a Hero section to use this.</p>
          )}
        </div>
      </CollapsibleSection>

      <CollapsibleSection title="Silk Background" icon={Waves} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Hero silk<EffectPreviewButton effect="silk" /></span>
            <button
              onClick={() => hero && updateSection(hero.id, { heroSilk: !hero.heroSilk, heroLineSpiral: false, heroNeonGlyphs: false, heroHoloMosaic: false, heroGradientAscii: false, heroFluxLines: false, heroAeroShards: false } as Partial<PortfolioSection>)}
              aria-label="Toggle hero silk background"
              aria-pressed={!!hero?.heroSilk}
              disabled={!hero}
              className={`relative w-11 h-6 rounded-full transition-colors ${hero?.heroSilk ? 'bg-blue-500' : 'bg-gray-300'} ${hero ? '' : 'opacity-50'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${hero?.heroSilk ? 'translate-x-5' : ''}`} />
            </button>
          </div>
          <p className="text-xs text-gray-500">Flowing, glossy silk follows the site palette. The folds respond to the pointer and clicks send ripples across the fabric. Replaces the other hero backgrounds and requires WebGL2.</p>
          {!hero && <p className="text-xs text-gray-500">Add a Hero section to use this.</p>}
        </div>
      </CollapsibleSection>

      {/* Glass social icons (social / contact / footer rows) */}
      <CollapsibleSection title="Glass Social Icons" icon={Sparkles} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Social rows as liquid-glass tiles<EffectPreviewButton effect="glassIcons" /></span>
          </div>
          <p className="text-xs text-gray-500">
            Each social icon row becomes a line of glass tiles that refract and frost whatever sits behind them, with a tilted brand-colour plate under every tile. Tiles tilt under the cursor, press down on hover, and open the profile when clicked. Turn it on per row below.
          </p>
          {socialForGlass.length === 0 && (
            <p className="text-xs text-gray-500">Add links to the Social or Contact section (or enable the Follow-Me row of the footer) to use this.</p>
          )}
          {socialForGlass.map(({ label, section, enabled }) => (
            <div key={section.id} className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-medium text-gray-700">{label} row</span>
              <button
                onClick={() => updateSection(section.id, { socialGlassIcons: !enabled } as Partial<PortfolioSection>)}
                aria-pressed={enabled}
                className={`relative w-11 h-6 rounded-full transition-colors ${enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${enabled ? 'translate-x-5' : ''}`} />
              </button>
            </div>
          ))}
        </div>
      </CollapsibleSection>

      {/* Lanyard portrait (About section image) */}
      <CollapsibleSection title="Lanyard Portrait" icon={Images} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Portrait as hanging ID badge<EffectPreviewButton effect="lanyard" /></span>
            <button
              onClick={() => about && updateSection(about.id, { lanyardImage: !about.lanyardImage, profileCardImage: false, paperCrumpleImage: false } as Partial<PortfolioSection>)}
              aria-pressed={!!about?.lanyardImage}
              disabled={!about}
              className={`relative w-11 h-6 rounded-full transition-colors ${about?.lanyardImage ? 'bg-blue-500' : 'bg-gray-300'} ${about ? '' : 'opacity-50'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${about?.lanyardImage ? 'translate-x-5' : ''}`} />
            </button>
          </div>
          <p className="text-xs text-gray-500">
            The About portrait is printed on an ID badge that hangs from a strap, sways on a gentle breeze, and can be dragged, stretched, thrown, or clicked to flip over. Needs an About section with a portrait image.
          </p>
          {about && !about.imageUrl && (
            <p className="text-xs text-gray-500">Add a portrait image to the About section to see this.</p>
          )}
        </div>
      </CollapsibleSection>

      {/* Profile card (About section image) */}
      <CollapsibleSection title="Holo Profile Card" icon={Images} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Portrait as holographic card<EffectPreviewButton effect="profileCard" /></span>
            <button
              onClick={() => about && updateSection(about.id, { profileCardImage: !about.profileCardImage, lanyardImage: false, paperCrumpleImage: false } as Partial<PortfolioSection>)}
              aria-pressed={!!about?.profileCardImage}
              disabled={!about}
              className={`relative w-11 h-6 rounded-full transition-colors ${about?.profileCardImage ? 'bg-blue-500' : 'bg-gray-300'} ${about ? '' : 'opacity-50'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${about?.profileCardImage ? 'translate-x-5' : ''}`} />
            </button>
          </div>
          <p className="text-xs text-gray-500">
            The About portrait becomes a holographic trading-style card: it tilts toward the cursor with parallax, a moving glare and a rainbow foil that lights up as you hover. The footer shows the availability status and the CTA button of the section as a contact button. Needs an About section with a portrait image.
          </p>
          {about && !about.imageUrl && (
            <p className="text-xs text-gray-500">Add a portrait image to the About section to see this.</p>
          )}
        </div>
      </CollapsibleSection>

      {/* Paper crumple portrait (About section image) */}
      <CollapsibleSection title="Paper Crumple Portrait" icon={StickyNote} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Portrait on crumplable paper<EffectPreviewButton effect="paperCrumple" /></span>
            <button
              onClick={() => about && updateSection(about.id, { paperCrumpleImage: !about.paperCrumpleImage, lanyardImage: false, profileCardImage: false } as Partial<PortfolioSection>)}
              aria-pressed={!!about?.paperCrumpleImage}
              disabled={!about}
              className={`relative w-11 h-6 rounded-full transition-colors ${about?.paperCrumpleImage ? 'bg-blue-500' : 'bg-gray-300'} ${about ? '' : 'opacity-50'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${about?.paperCrumpleImage ? 'translate-x-5' : ''}`} />
            </button>
          </div>
          <p className="text-xs text-gray-500">
            The About portrait is printed on a sheet of paper: press and hold it to crumple it into a wad, drag the wad around while holding, then let go and the sheet springs back flat. Escape resets it; Space/Enter and the arrow keys work the same without a mouse. If WebGL is unavailable the plain photo is shown instead. Needs an About section with a portrait image.
          </p>
          {about && !about.imageUrl && (
            <p className="text-xs text-gray-500">Add a portrait image to the About section to see this.</p>
          )}
        </div>
      </CollapsibleSection>

      {/* Nav Bar: the builder's top bar collapses while the Preview is scrolled */}
      <CollapsibleSection title="Nav Bar" icon={PanelTop} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Hide top bar on scroll<EffectPreviewButton effect="builderBarHide" /></span>
            <button
              onClick={() => updateMotion({ builderBarHideOnScroll: !(portfolio.motion?.builderBarHideOnScroll === true) })}
              className={`relative w-11 h-6 rounded-full transition-colors ${portfolio.motion?.builderBarHideOnScroll ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${portfolio.motion?.builderBarHideOnScroll ? 'translate-x-5' : ''}`} />
            </button>
          </div>
          <p className="text-xs text-gray-500">
            In Preview, the top bar with Save, Publish and the search collapses as the page is scrolled down, and returns as soon as it scrolls up. Editing is unchanged.
          </p>
        </div>
      </CollapsibleSection>

      {/* Dock — a new navbar category: a macOS-style magnifying dock replaces the top bar */}
      <CollapsibleSection title="Dock" icon={Dock} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Dock replaces the nav bar<EffectPreviewButton effect="dock" /></span>
            <button
              onClick={() => updateNavbar({ variant: dockNav ? 'bar' : 'dock' })}
              aria-pressed={dockNav}
              className={`relative w-11 h-6 rounded-full transition-colors ${dockNav ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${dockNav ? 'translate-x-5' : ''}`} />
            </button>
          </div>
          {dockNav && (
            <div className="space-y-3 pt-3 border-t border-gray-200">
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Edge of the screen</label>
                <select
                  value={dockCfg.position ?? 'bottom'}
                  onChange={(e) => setDock({ position: e.target.value as DockNavbarConfig['position'] })}
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                >
                  <option value="bottom">Bottom</option>
                  <option value="top">Top</option>
                  <option value="left">Left</option>
                  <option value="right">Right</option>
                </select>
              </div>
              <div>
                <span className="text-xs text-gray-600 block">Icon size: {dockBase} px</span>
                <input
                  type="range"
                  min={32}
                  max={72}
                  step={2}
                  value={dockBase}
                  onChange={(e) => setDock({ baseItemSize: Number(e.target.value) })}
                  className="w-full mt-1"
                />
              </div>
              <div>
                <span className="text-xs text-gray-600 block">Magnified size: {dockPeak} px</span>
                <input
                  type="range"
                  min={40}
                  max={120}
                  step={2}
                  value={dockPeak}
                  onChange={(e) => setDock({ magnification: Number(e.target.value) })}
                  className="w-full mt-1"
                />
                <p className="text-xs text-gray-500 mt-0.5">Icons near the pointer swell up to this size.</p>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Auto-hide</span>
                <button
                  onClick={() => setDock({ autoHide: !(dockCfg.autoHide === true) })}
                  aria-pressed={dockCfg.autoHide === true}
                  className={`relative w-11 h-6 rounded-full transition-colors ${dockCfg.autoHide === true ? 'bg-blue-500' : 'bg-gray-300'}`}
                >
                  <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${dockCfg.autoHide === true ? 'translate-x-5' : ''}`} />
                </button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Bounce on click</span>
                <button
                  onClick={() => setDock({ bounce: dockCfg.bounce === false })}
                  aria-pressed={dockCfg.bounce !== false}
                  className={`relative w-11 h-6 rounded-full transition-colors ${dockCfg.bounce !== false ? 'bg-blue-500' : 'bg-gray-300'}`}
                >
                  <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${dockCfg.bounce !== false ? 'translate-x-5' : ''}`} />
                </button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Name tooltips</span>
                <button
                  onClick={() => setDock({ showLabels: !(dockCfg.showLabels !== false) })}
                  aria-pressed={dockCfg.showLabels !== false}
                  className={`relative w-11 h-6 rounded-full transition-colors ${dockCfg.showLabels !== false ? 'bg-blue-500' : 'bg-gray-300'}`}
                >
                  <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${dockCfg.showLabels !== false ? 'translate-x-5' : ''}`} />
                </button>
              </div>
            </div>
          )}
          <p className="text-xs text-gray-500">
            A macOS-style dock of section icons pinned to the chosen edge of the page. Icons magnify under the pointer, hop when clicked and show name tooltips; the section in view gets an open-app dot. The nav-bar CTA and dark-mode toggle join as icons. Turning it off restores the plain bar. Preview only — the published site still exports the standard nav bar.
          </p>
        </div>
      </CollapsibleSection>

      {/* Header Hide on Scroll Effect */}
      <CollapsibleSection title="Header Hide on Scroll" icon={PanelTop} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">Enable Effect<EffectPreviewButton effect="headerHideOnScroll" /></span>
            <button
              onClick={() => updateMotion({ headerHideOnScroll: !headerHideOnScroll })}
              className={`relative w-11 h-6 rounded-full transition-colors ${headerHideOnScroll ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${headerHideOnScroll ? 'translate-x-5' : ''}`} />
            </button>
          </div>
          <p className="text-xs text-gray-500">
            The site's navigation bar slides out of view as the visitor scrolls down, and slides back as soon as they scroll up. Applies in the preview.
          </p>
        </div>
      </CollapsibleSection>

      <CollapsibleSection title="Character Fade Reveal" icon={Wand2} defaultOpen={false}>
        {hero ? (
          renderRevealControls(
            'charFadeReveal',
            'Text appears character by character with a soft fade the first time it scrolls into view. Pick which hero texts animate.',
            'characters',
            { min: 5, max: 80, step: 5 },
            { min: 100, max: 800, step: 50 },
          )
        ) : (
          <p className="text-xs text-gray-500">
            Add a Hero section to this page to use the character reveal.
          </p>
        )}
      </CollapsibleSection>

      <CollapsibleSection title="Word Blur Reveal" icon={Sparkles} defaultOpen={false}>
        {hero ? (
          renderRevealControls(
            'wordBlurReveal',
            'Words come out of a blur one by one the first time the text scrolls into view. Pick which hero texts animate.',
            'words',
            { min: 20, max: 300, step: 10 },
            { min: 200, max: 1500, step: 50 },
          )
        ) : (
          <p className="text-xs text-gray-500">
            Add a Hero section to this page to use the word blur reveal.
          </p>
        )}
      </CollapsibleSection>

      <CollapsibleSection title="Word Slide Reveal" icon={Move} defaultOpen={false}>
        {hero ? (
          renderRevealControls(
            'wordSlideReveal',
            'Words slide up into place one by one the first time the text scrolls into view. Pick which hero texts animate.',
            'words',
            { min: 20, max: 250, step: 10 },
            { min: 200, max: 1200, step: 50 },
          )
        ) : (
          <p className="text-xs text-gray-500">
            Add a Hero section to this page to use the word slide reveal.
          </p>
        )}
      </CollapsibleSection>

      <CollapsibleSection title="Character Flip Reveal" icon={RotateCcw} defaultOpen={false}>
        {hero ? (
          renderRevealControls(
            'charFlipReveal',
            'Characters flip upright into place one by one the first time the text scrolls into view. Pick which hero texts animate.',
            'characters',
            { min: 5, max: 80, step: 5 },
            { min: 100, max: 800, step: 50 },
          )
        ) : (
          <p className="text-xs text-gray-500">
            Add a Hero section to this page to use the character flip reveal.
          </p>
        )}
      </CollapsibleSection>

      <CollapsibleSection title="Line Slide Reveal" icon={AlignLeft} defaultOpen={false}>
        {hero ? (
          renderRevealControls(
            'lineSlideReveal',
            'Whole lines slide up into place one after another the first time the text scrolls into view — most striking on multi-line texts like the Bio. Lines adapt automatically when the text wraps differently at other widths.',
            'lines',
            { min: 50, max: 500, step: 25 },
            { min: 150, max: 1000, step: 50 },
          )
        ) : (
          <p className="text-xs text-gray-500">
            Add a Hero section to this page to use the line slide reveal.
          </p>
        )}
      </CollapsibleSection>

      <CollapsibleSection title="Blur Pulse Reveal" icon={Repeat} defaultOpen={false}>
        {hero ? (
          renderRevealControls(
            'charBlurPulse',
            'Characters blink in from a dark blur one by one, hold, then blur out and repeat on a loop — the TextEffectWithExit pattern. The delay slider sets how long the text holds in each state.',
            'characters',
            { min: 5, max: 80, step: 5 },
            { min: 150, max: 800, step: 50 },
            { delay: 'Pause between pulses' },
          )
        ) : (
          <p className="text-xs text-gray-500">
            Add a Hero section to this page to use the blur pulse reveal.
          </p>
        )}
      </CollapsibleSection>

      <CollapsibleSection title="Speed Blur Reveal" icon={Gauge} defaultOpen={false}>
        {hero ? (
          renderRevealControls(
            'wordSpeedBlurReveal',
            'Words fade in from a blur on a fixed time budget: the reveal speed sets how long the whole text takes regardless of its length (per-word spacing is derived from it), while the segment speed controls how long each word\u2019s own animation lasts.',
            'words',
            { min: 300, max: 4000, step: 100 },
            { min: 100, max: 800, step: 50 },
            { stagger: 'Reveal speed (total)', duration: 'Segment speed' },
          )
        ) : (
          <p className="text-xs text-gray-500">
            Add a Hero section to this page to use the speed blur reveal.
          </p>
        )}
      </CollapsibleSection>

      <CollapsibleSection title="Character Roll Reveal" icon={FlipVertical2} defaultOpen={false}>
        {hero ? (
          renderRevealControls(
            'charRollReveal',
            'Characters roll upright in 3D (like a rotating drum showing the next face) one after another when the text scrolls into view. Choose how each character settles as it lands.',
            'characters',
            { min: 10, max: 100, step: 5 },
            { min: 200, max: 1200, step: 50 },
            undefined,
            <div>
              <span className="text-xs text-gray-600 block">Roll feel</span>
              <select
                className="w-full mt-1 px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                value={revealStyles('charRollReveal')[0]?.animationEase ?? 'bounce'}
                onChange={(e) => setRevealSpeed('charRollReveal', { animationEase: e.target.value as 'bounce' | 'smooth' | 'snappy' })}
              >
                <option value="bounce">Bouncy — overshoots and settles (default)</option>
                <option value="smooth">Smooth — constant ease-out, no overshoot</option>
                <option value="snappy">Snappy — quick back-out curve</option>
              </select>
            </div>,
          )
        ) : (
          <p className="text-xs text-gray-500">
            Add a Hero section to this page to use the character roll reveal.
          </p>
        )}
      </CollapsibleSection>

      <CollapsibleSection title="Scramble Decode Reveal" icon={Shuffle} defaultOpen={false}>
        {hero ? (
          renderRevealControls(
            'textScrambleReveal',
            'The text decodes out of a field of random symbols, resolving character by character from left to right the first time it scrolls into view — like a screen being hacked into place.',
            'characters',
            { min: 5, max: 60, step: 1 },
            { min: 300, max: 3000, step: 100 },
            { stagger: 'Decode speed (per character)', duration: 'Total decode time (minimum)' },
            <div>
              <span className="text-xs text-gray-600 block">Scramble characters</span>
              <select
                className="w-full mt-1 px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900"
                value={revealStyles('textScrambleReveal')[0]?.animationCharacterSet ?? 'symbols'}
                onChange={(e) => setRevealSpeed('textScrambleReveal', { animationCharacterSet: e.target.value as 'symbols' | 'binary' | 'blocks' | 'dots' | 'matrix' })}
              >
                <option value="symbols">Symbols — punctuation &amp; brackets (default)</option>
                <option value="binary">Binary — 0 and 1</option>
                <option value="blocks">Block shades — ░ ▒ ▓ █</option>
                <option value="dots">Dots — terminal progress style</option>
                <option value="matrix">Katakana — matrix style</option>
              </select>
            </div>,
          )
        ) : (
          <p className="text-xs text-gray-500">
            Add a Hero section to this page to use the scramble decode reveal.
          </p>
        )}
      </CollapsibleSection>

      <CollapsibleSection title="Text Shimmer Sweep" icon={Sparkles} defaultOpen={false}>
        {hero ? (
          renderRevealControls(
            'textShimmer',
            'A glossy highlight sweeps across the text on a loop, once the text scrolls into view — the text keeps its own color, the highlight passes through it. Great for status-like lines such as subtitles.',
            'text',
            { min: 0, max: 2000, step: 100 },
            { min: 300, max: 4000, step: 100 },
            { stagger: 'Pause between sweeps', duration: 'Sweep duration', delay: 'First sweep after' },
            <div>
              <span className="text-xs text-gray-600 block">Highlight color</span>
              <div className="mt-1 flex items-center gap-2">
                <div className="w-10 h-10 rounded border border-gray-300 overflow-hidden" style={{ backgroundColor: revealStyles('textShimmer')[0]?.animationShimmerColor || '#ffffff' }}>
                  <input
                    type="color"
                    value={revealStyles('textShimmer')[0]?.animationShimmerColor || '#ffffff'}
                    onChange={(e) => setRevealSpeed('textShimmer', { animationShimmerColor: e.target.value })}
                    className="w-full h-full opacity-0 cursor-pointer"
                  />
                </div>
                <input
                  type="text"
                  value={revealStyles('textShimmer')[0]?.animationShimmerColor || '#ffffff'}
                  onChange={(e) => setRevealSpeed('textShimmer', { animationShimmerColor: e.target.value })}
                  className="flex-1 px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-black"
                  placeholder="#ffffff"
                />
              </div>
            </div>,
          )
        ) : (
          <p className="text-xs text-gray-500">
            Add a Hero section to this page to use the text shimmer sweep.
          </p>
        )}
      </CollapsibleSection>

      <CollapsibleSection title="Shimmer Wave" icon={Waves} defaultOpen={false}>
        {hero ? (
          renderRevealControls(
            'textShimmerWave',
            'Each character briefly brightens to the highlight color in turn, so a wave of light travels through the text over and over. The text rests in its own color between waves.',
            'text',
            { min: 100, max: 900, step: 50 },
            { min: 400, max: 4000, step: 100 },
            { stagger: 'Wave spread (share of the cycle spent traveling)', duration: 'Wave cycle time', delay: 'First wave after' },
            <div>
              <span className="text-xs text-gray-600 block">Highlight color</span>
              <div className="mt-1 flex items-center gap-2">
                <div className="w-10 h-10 rounded border border-gray-300 overflow-hidden" style={{ backgroundColor: revealStyles('textShimmerWave')[0]?.animationShimmerColor || '#ffffff' }}>
                  <input
                    type="color"
                    value={revealStyles('textShimmerWave')[0]?.animationShimmerColor || '#ffffff'}
                    onChange={(e) => setRevealSpeed('textShimmerWave', { animationShimmerColor: e.target.value })}
                    className="w-full h-full opacity-0 cursor-pointer"
                  />
                </div>
                <input
                  type="text"
                  value={revealStyles('textShimmerWave')[0]?.animationShimmerColor || '#ffffff'}
                  onChange={(e) => setRevealSpeed('textShimmerWave', { animationShimmerColor: e.target.value })}
                  className="flex-1 px-2 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-black"
                  placeholder="#ffffff"
                />
              </div>
            </div>,
          )
        ) : (
          <p className="text-xs text-gray-500">
            Add a Hero section to this page to use the shimmer wave.
          </p>
        )}
      </CollapsibleSection>

      <CollapsibleSection title="Typing Animation" icon={Type} defaultOpen={false}>
        {hero ? (
          <div className="space-y-4">
            <p className="text-xs text-gray-500">
              The hero title and subtitle type and delete a list of words, one after another. Applies to the hero section on this page.
            </p>
            <TypingWordsField
              label="Title"
              name={`title-typing-${hero.id}`}
              words={hero.typingWords || []}
              fallback={(hero.title || '').trim() || 'Designer'}
              placeholder="Designer, Developer, Creator"
              hint="Enter words separated by commas. They type and delete in the title position. Remove every word to go back to the static title."
              onChange={(words) => updateSection(hero.id, { typingWords: words } as Partial<PortfolioSection>)}
            />
            <TypingWordsField
              label="Subtitle"
              name={`subtitle-typing-${hero.id}`}
              words={hero.subtitleTypingWords || []}
              fallback={(hero.subtitle || '').trim() || 'Creating Visual Stories'}
              placeholder="Creating Visual Stories, Designing Brands"
              hint="Enter words separated by commas. They type and delete in the subtitle position. Remove every word to go back to the static subtitle."
              onChange={(words) => updateSection(hero.id, { subtitleTypingWords: words } as Partial<PortfolioSection>)}
            />
          </div>
        ) : (
          <p className="text-xs text-gray-500">
            Add a Hero section to this page to use the typing animation.
          </p>
        )}
      </CollapsibleSection>
    </div>
  );
}
