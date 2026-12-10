'use client';

import React from 'react';
import { createPortal } from 'react-dom';
import { getActiveEffects } from './activeEffects';
import { MousePointerClick, Droplet, Hand, Heart, Type, Images, PanelTop, Wand2, Sparkles, Move, RotateCcw, AlignLeft, Repeat, Gauge, FlipVertical2, Shuffle, Waves } from 'lucide-react';
import { DEFAULT_MODEL_BACKGROUND, DEFAULT_FOLDER, DEFAULT_STAGGERED_MENU, DEFAULT_CHROMA_GRID, DEFAULT_MASONRY, DEFAULT_GLASS_SURFACE, DEFAULT_PILL_NAV, DEFAULT_CARD_NAV, DEFAULT_PHOTO_STACK, DEFAULT_MAGIC_BENTO, DEFAULT_HOLO_CARD, DEFAULT_CIRCULAR_CAROUSEL, DEFAULT_FLEX_CAROUSEL, DEFAULT_DEPTH_CAROUSEL, DEFAULT_ACCORDION_GALLERY, DEFAULT_SCROLL_STACK, DEFAULT_MORPH_SLIDER, DEFAULT_DRIFT_WALL, DEFAULT_SPECULAR_BUTTON, DEFAULT_RIPPLE_DISTORTION, DEFAULT_SCROLL_EXPAND, DEFAULT_ELASTIC_MESH, DEFAULT_SWARM_CURSOR, DEFAULT_PIXEL_SWAP, DEFAULT_ANIMATED_CONTENT, DEFAULT_FADE_CONTENT, DEFAULT_PIXEL_TRANSITION, DEFAULT_ELECTRIC_TEXT, DEFAULT_LOGO_LOOP, DEFAULT_ORBIT_IMAGES, DEFAULT_GHOST_CURSOR, DEFAULT_GRADUAL_BLUR, DEFAULT_SHAPE_BLUR, DEFAULT_SPLASH_CURSOR, DEFAULT_STAR_BORDER } from '@/lib/types';
import { usePortfolioStore } from '@/lib/store';
import type { AboutSection, HeroSection, PortfolioSection, TextStyleSettings } from '@/lib/types';
import { CollapsibleSection } from './CollapsibleSection';
import { AnchorLinkInput } from './AnchorLinkInput';
import { CommaListInput } from './CommaListInput';
import { ImageUploader } from './ImageUploader';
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

function isLightBackground(color: string): boolean {
  const match = /^#?([0-9a-f]{6})$/i.exec(color.trim());
  if (!match) return false;
  const value = parseInt(match[1], 16);
  return 0.299 * ((value >> 16) & 255) + 0.587 * ((value >> 8) & 255) + 0.114 * (value & 255) > 160;
}

export function EffectsPanel() {
  const { portfolio, updateEffects: applyEffects, updateMotion: applyMotion, updateSection: applySection } = usePortfolioStore();
  const [pending, setPending] = React.useState<{ name: string; active: ReturnType<typeof getActiveEffects>; required: string[]; apply: () => void } | null>(null);
  const [selected, setSelected] = React.useState<string[]>([]);
  const requestUpdate = (next: typeof portfolio, apply: () => void) => {
    const before = getActiveEffects(portfolio);
    const previousIds = new Set(before.map(effect => effect.id));
    const added = getActiveEffects(next).filter(effect => !previousIds.has(effect.id));
    if (!added.length || !before.length) { apply(); return; }
    const nextIds = new Set(getActiveEffects(next).map(effect => effect.id));
    const required = before.filter(effect => !nextIds.has(effect.id)).map(effect => effect.id);
    setSelected(required);
    setPending({ name: added.map(effect => effect.label).join(', '), active: before, required, apply });
  };
  const galleryLayouts = ['decayCard', 'orbitImages', 'circularCarousel', 'flexCarousel', 'depthCarousel', 'accordionGallery', 'scrollStack', 'morphSlider', 'driftWall', 'photoStack', 'masonry', 'chromaGrid', 'infiniteSpiral'] as const;
  const updateEffects: typeof applyEffects = updates => {
    const layouts = galleryLayouts;
    const newlyEnabled = layouts.find(key => updates[key]?.enabled && !portfolio.effects?.[key]?.enabled);
    if (newlyEnabled) {
      updates = { ...updates };
      for (const key of layouts) if (key !== newlyEnabled && portfolio.effects?.[key]?.enabled) (updates as any)[key] = { ...portfolio.effects[key], enabled: false };
    }
    const navEffects = ['cardNav', 'pillNav', 'staggeredMenu'] as const;
    const selectedNav = navEffects.find(key => updates[key]?.enabled && !portfolio.effects?.[key]?.enabled);
    if (selectedNav) {
      updates = { ...updates };
      for (const key of navEffects) if (key !== selectedNav && portfolio.effects?.[key]?.enabled) (updates as any)[key] = { ...portfolio.effects[key], enabled: false };
    }
    if (updates.mouseColorShift?.enabled && portfolio.effects?.ghostFibers?.enabled) updates = { ...updates, ghostFibers: { ...portfolio.effects.ghostFibers, enabled: false } };
    if (updates.mouseColorShift?.enabled && portfolio.effects?.sideRays?.enabled) updates = { ...updates, sideRays: { ...portfolio.effects.sideRays, enabled: false } };
    if (updates.mouseColorShift?.enabled && portfolio.effects?.lightRays?.enabled) updates = { ...updates, lightRays: { ...portfolio.effects.lightRays, enabled: false } };
    if (updates.mouseColorShift?.enabled && portfolio.effects?.galaxy?.enabled) updates = { ...updates, galaxy: { ...portfolio.effects.galaxy, enabled: false } };
    if (updates.mouseColorShift?.enabled && portfolio.effects?.hyperspeed?.enabled) updates = { ...updates, hyperspeed: { ...portfolio.effects.hyperspeed, enabled: false } };
    if (updates.mouseColorShift?.enabled && portfolio.effects?.noiseBackground?.enabled) updates = { ...updates, noiseBackground: { ...portfolio.effects.noiseBackground, enabled: false } };
    if (updates.mouseColorShift?.enabled && portfolio.effects?.wavyBackground?.enabled) updates = { ...updates, wavyBackground: { ...portfolio.effects.wavyBackground, enabled: false } };
    if (updates.mouseColorShift?.enabled && portfolio.effects?.vortex?.enabled) updates = { ...updates, vortex: { ...portfolio.effects.vortex, enabled: false } };
    const nextEffects = { ...portfolio.effects, ...updates } as typeof portfolio.effects;
    if (nextEffects) {
      const cursors = ['swarmCursor', 'targetCursor', 'ghostCursor', 'splashCursor', 'blobCursor'] as const;
      const enabledCursor = cursors.find(key => updates[key]?.enabled === true);
      if (enabledCursor) for (const key of cursors) if (key !== enabledCursor && nextEffects[key]) nextEffects[key] = { ...nextEffects[key], enabled: false } as never;
      if (updates.rippleDistortion?.enabled && nextEffects.scrollExpand) nextEffects.scrollExpand = { ...nextEffects.scrollExpand, enabled: false };
      if (updates.scrollExpand?.enabled && nextEffects.rippleDistortion) nextEffects.rippleDistortion = { ...nextEffects.rippleDistortion, enabled: false };
    }
    const galleryFlags = (newlyEnabled === 'masonry' || newlyEnabled === 'chromaGrid') ? { galleryBounceCards: false, galleryInfiniteMenu: false, galleryCardSwap: false, galleryTiltedCards: false, galleryBrowseLightbox: false, galleryCoverflow: false, gallerySlideshow: false, galleryExpandCards: false, galleryStaggerReveal: false } : { galleryTiltedCards: false, galleryCardSwap: false, galleryInfiniteMenu: false, galleryBounceCards: false };
    const affected = newlyEnabled ? portfolio.sections.filter(section => (section.type === 'hero' || section.type === 'about') && Object.keys(galleryFlags).some(key => (section as unknown as Record<string, unknown>)[key] === true)) : [];
    const glyphHero = updates.mouseColorShift?.enabled ? portfolio.sections.find(section => section.type === 'hero' && (section.heroNeonGlyphs || section.heroSilk || section.heroAntigravity || section.heroAurora || section.heroParticles)) : undefined;
    const sections = portfolio.sections.map(section => ({ ...section, ...(affected.some(item => item.id === section.id) ? galleryFlags : {}), ...(section.id === glyphHero?.id ? { heroNeonGlyphs: false, heroSilk: false, heroAntigravity: false, heroAurora: false, heroParticles: false } : {}) } as PortfolioSection));
    requestUpdate({ ...portfolio, effects: nextEffects, sections }, () => {
      applyEffects(updates);
      affected.forEach(section => applySection(section.id, galleryFlags as Partial<PortfolioSection>));
      if (glyphHero) applySection(glyphHero.id, { heroNeonGlyphs: false, heroSilk: false, heroAntigravity: false, heroAurora: false, heroParticles: false } as Partial<PortfolioSection>);
    });
  };
  const updateMotion: typeof applyMotion = updates => requestUpdate({ ...portfolio, motion: { ...portfolio.motion, ...updates } }, () => applyMotion(updates));
  const updateSection: typeof applySection = (id, updates) => {
    const target = portfolio.sections.find(section => section.id === id);
    const flags = updates as Partial<HeroSection>;
    if (target && (target.type === 'hero' || target.type === 'about') && target.galleryCardSwap && (flags.galleryBrowseLightbox || flags.galleryCoverflow || flags.gallerySlideshow || flags.galleryExpandCards || flags.galleryStaggerReveal || flags.galleryTiltedCards)) updates = { ...updates, galleryCardSwap: false } as Partial<PortfolioSection>;
    if (target && (target.type === 'hero' || target.type === 'about') && target.galleryTiltedCards && (flags.galleryBrowseLightbox || flags.galleryCoverflow || flags.gallerySlideshow || flags.galleryExpandCards || flags.galleryStaggerReveal)) {
      updates = { ...updates, galleryTiltedCards: false } as Partial<PortfolioSection>;
    }
    if (target && (target.type === 'hero' || target.type === 'about') && target.galleryInfiniteMenu && (flags.galleryBrowseLightbox || flags.galleryCoverflow || flags.gallerySlideshow || flags.galleryExpandCards || flags.galleryStaggerReveal || flags.galleryTiltedCards)) updates = { ...updates, galleryInfiniteMenu: false } as Partial<PortfolioSection>;
    if (target && (target.type === 'hero' || target.type === 'about') && target.galleryBounceCards && (flags.galleryBrowseLightbox || flags.galleryCoverflow || flags.gallerySlideshow || flags.galleryExpandCards || flags.galleryStaggerReveal || flags.galleryTiltedCards)) updates = { ...updates, galleryBounceCards: false } as Partial<PortfolioSection>;
    const replacesGallery = flags.galleryBrowseLightbox || flags.galleryCoverflow || flags.gallerySlideshow || flags.galleryExpandCards || flags.galleryStaggerReveal;
    const replacesDecay = !!(portfolio.effects?.decayCard?.enabled && replacesGallery);
    const replacesMasonry = !!(portfolio.effects?.masonry?.enabled && replacesGallery);
    const replacesChroma = !!(portfolio.effects?.chromaGrid?.enabled && replacesGallery);
    const masonryUpdate = { ...(replacesDecay ? { decayCard: { enabled: false } } : {}), ...(replacesMasonry ? { masonry: { ...portfolio.effects!.masonry!, enabled: false } } : {}), ...(replacesChroma ? { chromaGrid: { ...portfolio.effects!.chromaGrid!, enabled: false } } : {}) };
    const nextEffects = { ...portfolio.effects, ...masonryUpdate } as typeof portfolio.effects;
    requestUpdate({ ...portfolio, effects: nextEffects, sections: portfolio.sections.map(section => section.id === id ? { ...section, ...updates } as PortfolioSection : section) }, () => { if (replacesDecay || replacesMasonry || replacesChroma) applyEffects(masonryUpdate); applySection(id, updates); });
  };
  const toggleTiltedGallery = (section: HeroSection | AboutSection, enabled: boolean) => {
    const changes = enabled ? { galleryTiltedCards: true, galleryCardSwap: false, galleryInfiniteMenu: false, galleryBounceCards: false, galleryBrowseLightbox: false, galleryCoverflow: false, gallerySlideshow: false, galleryExpandCards: false, galleryStaggerReveal: false } : { galleryTiltedCards: false };
    const disabledLayouts: Partial<NonNullable<typeof portfolio.effects>> = {};
    if (enabled) for (const key of galleryLayouts) {
      const current = portfolio.effects?.[key];
      if (current?.enabled) (disabledLayouts as any)[key] = { ...current, enabled: false };
    }
    const nextEffects = { ...portfolio.effects, ...disabledLayouts } as typeof portfolio.effects;
    const sections = portfolio.sections.map(item => item.id === section.id ? { ...item, ...changes } as PortfolioSection : item);
    requestUpdate({ ...portfolio, effects: nextEffects, sections }, () => {
      if (Object.keys(disabledLayouts).length) applyEffects(disabledLayouts);
      applySection(section.id, changes as Partial<PortfolioSection>);
    });
  };
  const toggleCardSwap = (section: HeroSection | AboutSection, enabled: boolean, kind: 'galleryCardSwap' | 'galleryInfiniteMenu' | 'galleryBounceCards' = 'galleryCardSwap') => {
    const changes = enabled ? { galleryCardSwap: kind === 'galleryCardSwap', galleryTiltedCards: false, galleryBrowseLightbox: false, galleryCoverflow: false, gallerySlideshow: false, galleryExpandCards: false, galleryStaggerReveal: false, galleryFlyingPosters: false, galleryElasticScrubber: false, galleryInfiniteMenu: kind === 'galleryInfiniteMenu', galleryBounceCards: kind === 'galleryBounceCards', galleryFlipCards: false } : { [kind]: false };
    const disabledLayouts: Partial<NonNullable<typeof portfolio.effects>> = {};
    if (enabled) for (const key of galleryLayouts) { const current = portfolio.effects?.[key]; if (current?.enabled) (disabledLayouts as any)[key] = { ...current, enabled: false }; }
    const nextEffects = { ...portfolio.effects, ...disabledLayouts } as typeof portfolio.effects;
    const sections = portfolio.sections.map(item => item.id === section.id ? { ...item, ...changes } as PortfolioSection : item);
    requestUpdate({ ...portfolio, effects: nextEffects, sections }, () => { if (Object.keys(disabledLayouts).length) applyEffects(disabledLayouts); applySection(section.id, changes as Partial<PortfolioSection>); });
  };
  const toggleGlyphBackground = (kind: 'neon' | 'fibers' | 'antigravity' | 'silk' | 'sideRays' | 'lightRays' | 'aurora' | 'particles' | 'galaxy' | 'hyperspeed' | 'vortex' | 'wavyBackground' | 'noiseBackground', enabled: boolean) => {
    const heroSection = portfolio.sections.find(section => section.type === 'hero') as HeroSection | undefined;
    if (!heroSection) return;
    const cleared = enabled ? { heroLineSpiral: false, heroNeonGlyphs: false, heroHoloMosaic: false, heroGradientAscii: false, heroFluxLines: false, heroAeroShards: false, heroSilk: false, heroLightfall: false, heroAntigravity: false, heroAurora: false, heroParticles: false, heroLightning: false, backgroundMode: 'single' as const } : {};
    const sectionChanges = kind === 'neon' ? { ...cleared, heroNeonGlyphs: enabled } : kind === 'antigravity' ? { ...cleared, heroAntigravity: enabled } : kind === 'silk' ? { ...cleared, heroSilk: enabled } : kind === 'aurora' ? { ...cleared, heroAurora: enabled } : kind === 'particles' ? { ...cleared, heroParticles: enabled } : cleared;
    const sideRaysChange = kind === 'sideRays' ? { sideRays: { color1: portfolio.effects?.sideRays?.color1 || '#ffc46b', color2: portfolio.effects?.sideRays?.color2 || '#96c8ff', enabled } } : enabled && portfolio.effects?.sideRays?.enabled ? { sideRays: { ...portfolio.effects.sideRays, enabled: false } } : {};
    const lightRaysChange = kind === 'lightRays' ? { lightRays: { color: portfolio.effects?.lightRays?.color || '#ffffff', origin: portfolio.effects?.lightRays?.origin || 'top-center' as const, enabled } } : enabled && portfolio.effects?.lightRays?.enabled ? { lightRays: { ...portfolio.effects.lightRays, enabled: false } } : {};
    const galaxyChange = kind === 'galaxy' ? { galaxy: { color: portfolio.effects?.galaxy?.color || '#cbb4f5', enabled } } : enabled && portfolio.effects?.galaxy?.enabled ? { galaxy: { ...portfolio.effects.galaxy, enabled: false } } : {};
    const hyperspeedChange = kind === 'hyperspeed' ? { hyperspeed: { color: portfolio.effects?.hyperspeed?.color || '#d856bf', enabled } } : enabled && portfolio.effects?.hyperspeed?.enabled ? { hyperspeed: { ...portfolio.effects.hyperspeed, enabled: false } } : {};
    const vortexChange = kind === 'vortex' ? { vortex: { speed: portfolio.effects?.vortex?.speed ?? 1, enabled } } : enabled && portfolio.effects?.vortex?.enabled ? { vortex: { ...portfolio.effects.vortex, enabled: false } } : {};
    const wavyChange = kind === 'wavyBackground' ? { wavyBackground: { speed: portfolio.effects?.wavyBackground?.speed ?? 'slow' as const, enabled } } : enabled && portfolio.effects?.wavyBackground?.enabled ? { wavyBackground: { ...portfolio.effects.wavyBackground, enabled: false } } : {};
    const noiseChange = kind === 'noiseBackground' ? { noiseBackground: { speed: portfolio.effects?.noiseBackground?.speed ?? 1, grain: portfolio.effects?.noiseBackground?.grain ?? 0.35, enabled } } : enabled && portfolio.effects?.noiseBackground?.enabled ? { noiseBackground: { ...portfolio.effects.noiseBackground, enabled: false } } : {};
    const effectChanges = { ...noiseChange, ...wavyChange, ...vortexChange, ...hyperspeedChange, ...galaxyChange, ...lightRaysChange, ...sideRaysChange, ...(enabled && portfolio.effects?.mouseColorShift?.enabled ? { mouseColorShift: { ...portfolio.effects.mouseColorShift, enabled: false } } : {}), ...(kind === 'fibers' ? { ghostFibers: { color: portfolio.effects?.ghostFibers?.color || '#8b5cf6', enabled } } : enabled && portfolio.effects?.ghostFibers?.enabled ? { ghostFibers: { ...portfolio.effects.ghostFibers, enabled: false } } : {}) };
    const nextEffects = { ...portfolio.effects, ...effectChanges } as typeof portfolio.effects;
    const sections = portfolio.sections.map(section => section.id === heroSection.id ? { ...section, ...sectionChanges } as PortfolioSection : section);
    requestUpdate({ ...portfolio, effects: nextEffects, sections }, () => { if (Object.keys(effectChanges).length) applyEffects(effectChanges); if (Object.keys(sectionChanges).length) applySection(heroSection.id, sectionChanges); });
  };
  const buttonPress = portfolio.motion?.buttonPress === true;
  const doubleTapHeart = portfolio.motion?.doubleTapHeart === true;
  const headerHideOnScroll = portfolio.motion?.headerHideOnScroll === true;
  const hero = portfolio.sections.find((s) => s.type === 'hero') as HeroSection | undefined;
  const about = portfolio.sections.find((s) => s.type === 'about') as AboutSection | undefined;
  const galleryTargets: { label: string; section: HeroSection | AboutSection }[] = [];
  if (hero) galleryTargets.push({ label: 'Hero', section: hero });
  if (about) galleryTargets.push({ label: 'About', section: about });
  const effects = portfolio.effects || {
    mouseColorShift: { enabled: false, startColor: '#3b82f6', endColor: '#8b5cf6', intensity: 30 },
    splashButton: { enabled: false, text: 'Click Me!', link: '#contact', color: '#3b82f6', position: 'bottom-center' as const },
    colorRibbon: { enabled: false, color: '#8b5cf6', intensity: 40 },
  };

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
  type TextRevealMode = 'charFadeReveal' | 'wordBlurReveal' | 'wordSlideReveal' | 'charFlipReveal' | 'lineSlideReveal' | 'charBlurPulse' | 'wordSpeedBlurReveal' | 'charRollReveal' | 'textScrambleReveal' | 'textShimmerWave' | 'splitFlapText' | 'warpText' | 'strokeText' | 'foldText' | 'echoText' | 'fuzzyText' | 'trueFocus' | 'scrambledText' | 'rotatingText' | 'morphingText' | 'letterMorph';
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
    textShimmerWave: { stagger: 0.6, duration: 1.2 },
    splitFlapText: { stagger: 0.06, duration: 0.12 },
    warpText: { stagger: 0, duration: 1 },
    strokeText: { stagger: 0.05, duration: 1.6 },
    foldText: { stagger: 0, duration: 1 },
    echoText: { stagger: 0, duration: 1 },
    fuzzyText: { stagger: 0, duration: 1 },
    trueFocus: { stagger: 0, duration: 1 },
    scrambledText: { stagger: 0, duration: 1 },
    rotatingText: { stagger: 0, duration: 1 },
    morphingText: { stagger: 0, duration: 1.5 },
    letterMorph: { stagger: 0, duration: 1.2 },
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
      {pending && createPortal(
        <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/50 p-4" onClick={() => setPending(null)}>
          <div role="dialog" aria-modal="true" aria-labelledby="active-effects-title" aria-describedby="active-effects-description" className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl" onClick={event => event.stopPropagation()} onKeyDown={event => { if (event.key === 'Escape') setPending(null); }}>
            <h2 id="active-effects-title" className="text-lg font-semibold text-gray-900">Other effects are active</h2>
            <p id="active-effects-description" className="mt-2 text-sm text-gray-600">You are enabling {pending.name}. Select active effects to turn off, or keep them active. Effects marked as replaced cannot be used in the same location.</p>
            <div className="mt-4 flex gap-3 text-sm"><button type="button" className="text-blue-700 underline" onClick={() => setSelected(pending.active.map(effect => effect.id))}>Select all</button><button type="button" className="text-blue-700 underline" onClick={() => setSelected(pending.required)}>Clear selection</button></div>
            <div className="mt-3 max-h-64 space-y-2 overflow-y-auto">{pending.active.map(effect => <label key={effect.id} className="flex items-center gap-2 text-sm text-gray-800"><input type="checkbox" checked={selected.includes(effect.id)} disabled={pending.required.includes(effect.id)} onChange={event => setSelected(current => event.target.checked ? [...current, effect.id] : current.filter(id => id !== effect.id))} />{effect.label}{pending.required.includes(effect.id) && <span className="text-xs text-gray-500">(replaced)</span>}</label>)}</div>
            <div className="mt-5 flex justify-end gap-2"><button type="button" autoFocus className="rounded-lg border border-gray-300 px-3 py-2 text-sm" onClick={() => setPending(null)}>Cancel</button><button type="button" className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white" onClick={() => { pending.apply(); pending.active.filter(effect => selected.includes(effect.id)).forEach(effect => effect.disable()); setPending(null); }}>Enable effect</button></div>
          </div>
        </div>, document.body
      )}
      <button type="button" disabled={getActiveEffects(portfolio).length === 0} onClick={() => getActiveEffects(usePortfolioStore.getState().portfolio).forEach(effect => effect.disable())} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50">Turn off all effects</button>
      <CollapsibleSection title="Background Effects" defaultOpen={false} headerClassName="bg-[#AEEED3] hover:bg-[#97e3c3]">
        <div className="space-y-3">
      <CollapsibleSection title="Noise Background" defaultOpen={false}>
        <EffectPreviewButton effect="noiseBackground" />
        {hero ? <><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.noiseBackground?.enabled === true} onChange={event => toggleGlyphBackground('noiseBackground', event.target.checked)} /> Enable background</label><p className="text-xs text-gray-500">A soft grain and drifting colors use your theme. Enabling this switches a background sequence to a single background.</p>{effects.noiseBackground?.enabled && <><label className="block text-sm">Grain: {Math.round(effects.noiseBackground.grain * 100)}%<input type="range" className="w-full" min="0" max="1" step="0.05" value={effects.noiseBackground.grain} onChange={event => updateEffects({ noiseBackground: { ...effects.noiseBackground!, grain: Number(event.target.value) } })} /></label><label className="block text-sm">Speed: {effects.noiseBackground.speed.toFixed(1)}<input type="range" className="w-full" min="0.2" max="2" step="0.1" value={effects.noiseBackground.speed} onChange={event => updateEffects({ noiseBackground: { ...effects.noiseBackground!, speed: Number(event.target.value) } })} /></label></>}</> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="Wavy Background" defaultOpen={false}>
        <EffectPreviewButton effect="wavyBackground" />
        {hero ? <><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.wavyBackground?.enabled === true} onChange={event => toggleGlyphBackground('wavyBackground', event.target.checked)} /> Enable background</label><p className="text-xs text-gray-500">Flowing ribbons use your theme colors. Enabling this switches a background sequence to a single background.</p>{effects.wavyBackground?.enabled && <label className="block text-sm">Speed <select value={effects.wavyBackground.speed} onChange={event => updateEffects({ wavyBackground: { ...effects.wavyBackground!, speed: event.target.value as 'slow' | 'fast' } })} className="ml-2 rounded border border-gray-300 p-1"><option value="slow">Slow</option><option value="fast">Fast</option></select></label>}</> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="Vortex" defaultOpen={false}>
        <EffectPreviewButton effect="vortex" />
        {hero ? <><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.vortex?.enabled === true} onChange={event => toggleGlyphBackground('vortex', event.target.checked)} /> Enable background</label><p className="text-xs text-gray-500">Particles spiral in your theme colors. Enabling this switches a background sequence to a single background.</p>{effects.vortex?.enabled && <label className="block text-sm">Speed: {effects.vortex.speed.toFixed(1)}<input type="range" className="w-full" min="0.2" max="2" step="0.1" value={effects.vortex.speed} onChange={event => updateEffects({ vortex: { ...effects.vortex!, speed: Number(event.target.value) } })} /></label>}</> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="Hyperspeed" defaultOpen={false}>
        <EffectPreviewButton effect="hyperspeed" />
        {hero ? <><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.hyperspeed?.enabled === true} onChange={event => toggleGlyphBackground('hyperspeed', event.target.checked)} /> Enable background</label><p className="text-xs text-gray-500">Animated light trails flow behind your content. Enabling this switches a background sequence to a single background.</p>{effects.hyperspeed?.enabled && <label className="flex items-center gap-2 text-sm">Trail color<input type="color" value={effects.hyperspeed.color} onChange={event => updateEffects({ hyperspeed: { ...effects.hyperspeed!, color: event.target.value } })} /></label>}</> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="Galaxy" defaultOpen={false}>
        <EffectPreviewButton effect="galaxy" />
        {hero ? <><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.galaxy?.enabled === true} onChange={event => toggleGlyphBackground('galaxy', event.target.checked)} /> Enable background</label><p className="text-xs text-gray-500">A moving starfield fills the background. Enabling this switches a background sequence to a single background.</p>{effects.galaxy?.enabled && <label className="flex items-center gap-2 text-sm">Star color<input type="color" value={effects.galaxy.color} onChange={event => updateEffects({ galaxy: { ...effects.galaxy!, color: event.target.value } })} /></label>}</> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="Particles" defaultOpen={false}>
        <EffectPreviewButton effect="particles" />
        {hero ? <><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={hero.heroParticles === true} onChange={event => toggleGlyphBackground('particles', event.target.checked)} /> Enable background</label><p className="text-xs text-gray-500">Floating particles use your theme colors. Enabling this switches a background sequence to a single background.</p></> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="Aurora" defaultOpen={false}>
        <EffectPreviewButton effect="aurora" />
        {hero ? <><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={hero.heroAurora === true} onChange={event => toggleGlyphBackground('aurora', event.target.checked)} /> Enable background</label><p className="text-xs text-gray-500">Flowing aurora light uses your theme colors. Enabling this switches a background sequence to a single background.</p></> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="Light Rays" defaultOpen={false}>
        <EffectPreviewButton effect="lightRays" />
        {hero ? <><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.lightRays?.enabled === true} onChange={event => toggleGlyphBackground('lightRays', event.target.checked)} /> Enable background</label><p className="text-xs text-gray-500">Animated shafts of light shine behind your content. Enabling this switches a background sequence to a single background.</p>{effects.lightRays?.enabled && <div className="space-y-2"><label className="flex items-center gap-2 text-sm">Color<input type="color" value={effects.lightRays.color} onChange={event => updateEffects({ lightRays: { ...effects.lightRays!, color: event.target.value } })} /></label><label className="block text-sm">Light origin<select className="mt-1 w-full rounded border p-2" value={effects.lightRays.origin} onChange={event => updateEffects({ lightRays: { ...effects.lightRays!, origin: event.target.value as NonNullable<typeof effects.lightRays>['origin'] } })}>{['top-center', 'top-left', 'top-right', 'left', 'right', 'bottom-center', 'bottom-left', 'bottom-right'].map(origin => <option key={origin} value={origin}>{origin.replace('-', ' ')}</option>)}</select></label></div>}</> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="Side Rays" defaultOpen={false}>
        <EffectPreviewButton effect="sideRays" />
        {hero ? <><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.sideRays?.enabled === true} onChange={event => toggleGlyphBackground('sideRays', event.target.checked)} /> Enable background</label><p className="text-xs text-gray-500">Rays shine in from the side of your page. Enabling this switches a background sequence to a single background.</p>{effects.sideRays?.enabled && <div className="space-y-2"><label className="flex items-center gap-2 text-sm">First color<input type="color" value={effects.sideRays.color1} onChange={event => updateEffects({ sideRays: { ...effects.sideRays!, color1: event.target.value } })} /></label><label className="flex items-center gap-2 text-sm">Second color<input type="color" value={effects.sideRays.color2} onChange={event => updateEffects({ sideRays: { ...effects.sideRays!, color2: event.target.value } })} /></label></div>}</> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="Antigravity" defaultOpen={false}>
        <EffectPreviewButton effect="antigravity" />
        {hero ? <><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={hero.heroAntigravity === true} onChange={event => toggleGlyphBackground('antigravity', event.target.checked)} /> Enable background</label><p className="text-xs text-gray-500">Particles form a moving ring in your theme colors. Enabling this switches a background sequence to a single background.</p></> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="Silk" defaultOpen={false}>
        <EffectPreviewButton effect="silk" />
        {hero ? <><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={hero.heroSilk === true} onChange={event => toggleGlyphBackground('silk', event.target.checked)} /> Enable background</label><p className="text-xs text-gray-500">Flowing silk uses your theme&apos;s primary color. Enabling this switches a background sequence to a single background.</p></> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="Neon Glyphs" defaultOpen={false}>
        <EffectPreviewButton effect="neonGlyphs" />
        {hero ? <><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={hero.heroNeonGlyphs === true} onChange={event => toggleGlyphBackground('neon', event.target.checked)} /> Enable background</label><p className="text-xs text-gray-500">Animated glyphs use your theme colors. Enabling this switches a background sequence to a single background.</p></> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="Ghost Fibers" defaultOpen={false}>
        <EffectPreviewButton effect="ghostFibers" />
        {hero ? <><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.ghostFibers?.enabled === true} onChange={event => toggleGlyphBackground('fibers', event.target.checked)} /> Enable background</label><p className="text-xs text-gray-500">Glowing fibers move behind your content. Enabling this switches a background sequence to a single background.</p>{effects.ghostFibers?.enabled && <label className="flex items-center gap-2 text-sm">Color<input type="color" value={effects.ghostFibers.color} onChange={event => updateEffects({ ghostFibers: { ...effects.ghostFibers!, color: event.target.value } })} /></label>}</> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="Model Viewer" defaultOpen={false}>
        <EffectPreviewButton effect="modelBackground" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.modelBackground?.enabled === true} onChange={event => updateEffects({ modelBackground: { ...DEFAULT_MODEL_BACKGROUND, ...effects.modelBackground, enabled: event.target.checked } })} /> Enable effect</label>
        <p className="text-xs text-gray-500">Add a URL to a GLB, GLTF, FBX, or OBJ model. The model rotates behind your page content.</p>
        {effects.modelBackground?.enabled && <div className="space-y-2"><label className="block text-sm">Model URL<input className="mt-1 w-full rounded-lg border border-gray-300 p-2" type="url" value={effects.modelBackground.url} placeholder="https://example.com/model.glb" onChange={event => updateEffects({ modelBackground: { ...DEFAULT_MODEL_BACKGROUND, ...effects.modelBackground, url: event.target.value } })} /></label><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.modelBackground.autoRotate} onChange={event => updateEffects({ modelBackground: { ...DEFAULT_MODEL_BACKGROUND, ...effects.modelBackground, autoRotate: event.target.checked } })} /> Rotate automatically</label></div>}
      </CollapsibleSection>
      <CollapsibleSection title="Crystalized Ball" defaultOpen={false}>
        <EffectPreviewButton effect="crystalizedBall" />
        {hero ? <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={hero.heroCrystalizedBall === true} onChange={(e) => updateSection(hero.id, { heroCrystalizedBall: e.target.checked })} /> Enable background</label> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
        <p className="text-xs text-gray-500">The ball spans 70% of the shorter side of the background.</p>
      </CollapsibleSection>
      <CollapsibleSection title="Dither Veil" defaultOpen={false}>
        <EffectPreviewButton effect="ditherVeil" />
        {hero ? <div className="space-y-3"><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={hero.ditherVeilBackground?.enabled === true} onChange={(e) => updateSection(hero.id, { ditherVeilBackground: { ...hero.ditherVeilBackground, src: e.target.checked ? '' : (hero.ditherVeilBackground?.src || ''), enabled: e.target.checked } })} /> Enable background</label>{hero.ditherVeilBackground?.enabled && <><p className="text-xs text-gray-500">Choose a background image for Dither Veil to reveal through the dithering.</p><ImageUploader value={hero.ditherVeilBackground.src} onChange={(src) => updateSection(hero.id, { ditherVeilBackground: { ...hero.ditherVeilBackground!, src } })} /></>}</div> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="Ripple Distortion" defaultOpen={false}>
        <EffectPreviewButton effect="rippleDistortion" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.rippleDistortion?.enabled === true} onChange={(e) => updateEffects({ rippleDistortion: { ...DEFAULT_RIPPLE_DISTORTION, ...effects.rippleDistortion, enabled: e.target.checked } })} /> Enable effect</label>
        <p className="text-xs text-gray-500">Requires a single page-wide hero image without parallax or Mouse Color Shift. Ripple Distortion and Scroll Expand cannot be enabled together.</p>
        {effects.rippleDistortion?.enabled && <label className="block text-sm">Strength: {effects.rippleDistortion.strength}%<input className="w-full" type="range" min="0" max="100" value={effects.rippleDistortion.strength} onChange={(e) => updateEffects({ rippleDistortion: { ...DEFAULT_RIPPLE_DISTORTION, ...effects.rippleDistortion, strength: Number(e.target.value) } })} /></label>}
      </CollapsibleSection>
      <CollapsibleSection title="Scroll Expand" defaultOpen={false}>
        <EffectPreviewButton effect="scrollExpand" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.scrollExpand?.enabled === true} onChange={(e) => updateEffects({ scrollExpand: { ...DEFAULT_SCROLL_EXPAND, ...effects.scrollExpand, enabled: e.target.checked } })} /> Enable effect</label>
        <p className="text-xs text-gray-500">Requires a single page-wide hero image without parallax or Mouse Color Shift. Shown in preview mode. Turning it on switches off Ripple Distortion.</p>
        {effects.scrollExpand?.enabled && <label className="block text-sm">Starting width: {effects.scrollExpand.startWidth}%<input className="w-full" type="range" min="20" max="90" value={effects.scrollExpand.startWidth} onChange={(e) => updateEffects({ scrollExpand: { ...DEFAULT_SCROLL_EXPAND, ...effects.scrollExpand, startWidth: Number(e.target.value) } })} /></label>}
      </CollapsibleSection>
      <CollapsibleSection title="Masked Heading" defaultOpen={false}>
        <EffectPreviewButton effect="maskedHeading" />
        {hero ? <div className="space-y-3">
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={hero.maskedHeadingBackground?.enabled === true} onChange={(e) => updateSection(hero.id, { maskedHeadingBackground: { text: 'Your story', src: '', mediaType: 'image', ...hero.maskedHeadingBackground, enabled: e.target.checked } })} /> Enable background</label>
          {hero.maskedHeadingBackground?.enabled && <>
            <label className="block text-sm">Text<input className="mt-1 w-full rounded-lg border border-gray-300 px-2 py-1.5" value={hero.maskedHeadingBackground.text} onChange={(e) => updateSection(hero.id, { maskedHeadingBackground: { ...hero.maskedHeadingBackground!, text: e.target.value } })} /></label>
            <label className="block text-sm">Media type<select className="mt-1 w-full rounded-lg border border-gray-300 px-2 py-1.5" value={hero.maskedHeadingBackground.mediaType} onChange={(e) => updateSection(hero.id, { maskedHeadingBackground: { ...hero.maskedHeadingBackground!, mediaType: e.target.value as 'image' | 'video', src: '' } })}><option value="image">Image</option><option value="video">Video URL</option></select></label>
            {hero.maskedHeadingBackground.mediaType === 'image' ? <ImageUploader value={hero.maskedHeadingBackground.src} onChange={(src) => updateSection(hero.id, { maskedHeadingBackground: { ...hero.maskedHeadingBackground!, src } })} /> : <label className="block text-sm">Video URL<input className="mt-1 w-full rounded-lg border border-gray-300 px-2 py-1.5" value={hero.maskedHeadingBackground.src} onChange={(e) => updateSection(hero.id, { maskedHeadingBackground: { ...hero.maskedHeadingBackground!, src: e.target.value } })} /></label>}
          </>}
        </div> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="Particle Text" defaultOpen={false}>
        <EffectPreviewButton effect="particleText" />
        {hero ? <div className="space-y-3">
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={hero.particleTextBackground?.enabled === true} onChange={(e) => updateSection(hero.id, { particleTextBackground: { text: 'Your story', ...hero.particleTextBackground, enabled: e.target.checked } })} /> Enable background</label>
          {hero.particleTextBackground?.enabled && <label className="block text-sm">Text<input className="mt-1 w-full rounded-lg border border-gray-300 px-2 py-1.5" value={hero.particleTextBackground.text} onChange={(e) => updateSection(hero.id, { particleTextBackground: { ...hero.particleTextBackground!, text: e.target.value } })} /></label>}
        </div> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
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
            The site&apos;s navigation bar slides out of view as the visitor scrolls down, and slides back as soon as they scroll up. Applies in the preview.
          </p>
        </div>
      </CollapsibleSection>
        </div>
      </CollapsibleSection>

      <CollapsibleSection title="Button Effects" defaultOpen={false} headerClassName="bg-[#AEEED3] hover:bg-[#97e3c3]">
        <div className="space-y-3">
      <CollapsibleSection title="Specular Button" defaultOpen={false}>
        <EffectPreviewButton effect="specularButton" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.specularButton?.enabled === true} onChange={event => updateEffects({ specularButton: { ...DEFAULT_SPECULAR_BUTTON, ...effects.specularButton, enabled: event.target.checked } })} /> Enable effect</label>
        {effects.specularButton?.enabled && <div className="space-y-2"><label className="block text-sm">Button text<input className="w-full rounded border p-2" value={effects.specularButton.text} onChange={event => updateEffects({ specularButton: { ...DEFAULT_SPECULAR_BUTTON, ...effects.specularButton, text: event.target.value } })} /></label><label className="block text-sm">Link<AnchorLinkInput value={effects.specularButton.link} onChange={link => updateEffects({ specularButton: { ...DEFAULT_SPECULAR_BUTTON, ...effects.specularButton, link } })} /></label><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.specularButton.autoAnimate} onChange={event => updateEffects({ specularButton: { ...DEFAULT_SPECULAR_BUTTON, ...effects.specularButton, autoAnimate: event.target.checked } })} /> Animate when idle</label></div>}
      </CollapsibleSection>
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
      <CollapsibleSection title="Bouncing Button" icon={Hand} defaultOpen={false}>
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
        </div>
      </CollapsibleSection>

      <CollapsibleSection title="Photo Gallery Effects" defaultOpen={false} headerClassName="bg-[#AEEED3] hover:bg-[#97e3c3]">
        <div className="space-y-3">
      <CollapsibleSection title="Chroma Grid" defaultOpen={false}>
        <EffectPreviewButton effect="chromaGrid" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.chromaGrid?.enabled === true} onChange={event => updateEffects({ chromaGrid: { ...DEFAULT_CHROMA_GRID, ...effects.chromaGrid, enabled: event.target.checked } })} /> Enable effect</label>
        <p className="text-xs text-gray-500">Reveals color as the pointer moves over Hero and About gallery photos. Click a photo to view it full size.</p>
        {effects.chromaGrid?.enabled && <div className="space-y-2"><label className="block text-sm">Reveal style<select className="mt-1 w-full rounded-lg border border-gray-300 p-2" value={effects.chromaGrid.reveal} onChange={event => updateEffects({ chromaGrid: { ...DEFAULT_CHROMA_GRID, ...effects.chromaGrid, reveal: event.target.value as 'spotlight' | 'card' } })}><option value="spotlight">Spotlight</option><option value="card">Whole card</option></select></label><label className="flex items-center gap-2 text-sm">Accent color<input type="color" value={effects.chromaGrid.accentColor} onChange={event => updateEffects({ chromaGrid: { ...DEFAULT_CHROMA_GRID, ...effects.chromaGrid, accentColor: event.target.value } })} /></label></div>}
      </CollapsibleSection>
      <CollapsibleSection title="Masonry" defaultOpen={false}>
        <EffectPreviewButton effect="masonry" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.masonry?.enabled === true} onChange={event => updateEffects({ masonry: { ...DEFAULT_MASONRY, ...effects.masonry, enabled: event.target.checked } })} /> Enable effect</label>
        <p className="text-xs text-gray-500">Arranges Hero and About gallery photos in a responsive grid. Click a photo to view it full size.</p>
        {effects.masonry?.enabled && <div className="space-y-2"><label className="block text-sm">Hover effect<select className="mt-1 w-full rounded-lg border border-gray-300 p-2" value={effects.masonry.hoverEffect} onChange={event => updateEffects({ masonry: { ...DEFAULT_MASONRY, ...effects.masonry, hoverEffect: event.target.value as typeof DEFAULT_MASONRY.hoverEffect } })}><option value="zoom">Zoom</option><option value="lift">Lift</option><option value="tilt">Tilt</option><option value="none">None</option></select></label><label className="block text-sm">Captions<select className="mt-1 w-full rounded-lg border border-gray-300 p-2" value={effects.masonry.captions} onChange={event => updateEffects({ masonry: { ...DEFAULT_MASONRY, ...effects.masonry, captions: event.target.value as typeof DEFAULT_MASONRY.captions } })}><option value="hover">On hover</option><option value="always">Always</option><option value="none">None</option></select></label></div>}
      </CollapsibleSection>
      <CollapsibleSection title="Decay Card" defaultOpen={false}>
        <EffectPreviewButton effect="decayCard" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.decayCard?.enabled === true} onChange={event => updateEffects({ decayCard: { enabled: event.target.checked } })} /> Enable effect</label>
        <p className="text-xs text-gray-500">Photos in your galleries distort as the pointer moves over them.</p>
      </CollapsibleSection>
      <CollapsibleSection title="Infinite Menu" defaultOpen={false}>
        <EffectPreviewButton effect="infiniteMenu" />
        <p className="text-xs text-gray-500">Drag a rotating sphere of gallery photos. Choose a Hero or About gallery.</p>
        {galleryTargets.length === 0 && <p className="text-xs text-gray-500">Add a Hero or About section with gallery photos to use this effect.</p>}
        {galleryTargets.map(({ label, section }) => <label key={section.id} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={section.galleryInfiniteMenu === true} onChange={event => toggleCardSwap(section, event.target.checked, 'galleryInfiniteMenu')} /> {label} gallery</label>)}
      </CollapsibleSection>
      <CollapsibleSection title="Bounce Cards" defaultOpen={false}>
        <EffectPreviewButton effect="bounceCards" />
        <p className="text-xs text-gray-500">Displays gallery photos as a bouncing fan of cards. Hover over a card to spread the others apart.</p>
        {galleryTargets.length === 0 && <p className="text-xs text-gray-500">Add a Hero or About section with gallery photos to use this effect.</p>}
        {galleryTargets.map(({ label, section }) => <label key={section.id} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={section.galleryBounceCards === true} onChange={event => toggleCardSwap(section, event.target.checked, 'galleryBounceCards')} /> {label} gallery</label>)}
      </CollapsibleSection>
      <CollapsibleSection title="Card Swap" defaultOpen={false}>
        <EffectPreviewButton effect="cardSwap" />
        <p className="text-xs text-gray-500">Drag or click through a stack of gallery photos. Choose a Hero or About gallery.</p>
        {galleryTargets.length === 0 && <p className="text-xs text-gray-500">Add a Hero or About section with gallery photos to use this effect.</p>}
        {galleryTargets.map(({ label, section }) => <label key={section.id} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={section.galleryCardSwap === true} onChange={event => toggleCardSwap(section, event.target.checked)} /> {label} gallery</label>)}
      </CollapsibleSection>
      <CollapsibleSection title="Tilted Card" defaultOpen={false}>
        <EffectPreviewButton effect="tiltedCards" />
        <p className="text-xs text-gray-500">Photos tilt and catch the light as the pointer moves. Choose which gallery uses this effect.</p>
        {galleryTargets.length === 0 && <p className="text-xs text-gray-500">Add a Hero or About section with a gallery to use this effect.</p>}
        {galleryTargets.map(({ label, section }) => <label key={section.id} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={section.galleryTiltedCards === true} onChange={event => toggleTiltedGallery(section, event.target.checked)} /> {label} gallery</label>)}
      </CollapsibleSection>
      <CollapsibleSection title="Photo Stack" defaultOpen={false}>
        <EffectPreviewButton effect="photoStack" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.photoStack?.enabled === true} onChange={event => updateEffects({ photoStack: { ...DEFAULT_PHOTO_STACK, ...effects.photoStack, enabled: event.target.checked } })} /> Enable effect</label>
        <p className="text-xs text-gray-500">Drag or click through your Hero or About gallery photos. Add at least two photos.</p>
        {effects.photoStack?.enabled && <label className="block text-sm">Layout<select className="w-full rounded border p-2" value={effects.photoStack.layout} onChange={event => updateEffects({ photoStack: { ...DEFAULT_PHOTO_STACK, ...effects.photoStack, layout: event.target.value as typeof DEFAULT_PHOTO_STACK.layout } })}>{['fan', 'cascade', 'deck', 'pile'].map(layout => <option key={layout} value={layout}>{layout}</option>)}</select></label>}
      </CollapsibleSection>
      <CollapsibleSection title="Holo Card" defaultOpen={false}>
        <EffectPreviewButton effect="holoCard" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.holoCard?.enabled === true} onChange={event => updateEffects({ holoCard: { ...DEFAULT_HOLO_CARD, ...effects.holoCard, gallery: true, enabled: event.target.checked } })} /> Enable effect</label>
        <p className="text-xs text-gray-500">Adds a holographic finish to gallery grid photos.</p>
      </CollapsibleSection>
      <CollapsibleSection title="Circular Carousel" defaultOpen={false}>
        <EffectPreviewButton effect="circularCarousel" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.circularCarousel?.enabled === true} onChange={event => updateEffects({ circularCarousel: { ...DEFAULT_CIRCULAR_CAROUSEL, ...effects.circularCarousel, enabled: event.target.checked } })} /> Enable effect</label>
        <p className="text-xs text-gray-500">Uses photos from the Hero or About gallery; add at least two photos.</p>
      </CollapsibleSection>
      <CollapsibleSection title="Flex Carousel" defaultOpen={false}>
        <EffectPreviewButton effect="flexCarousel" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.flexCarousel?.enabled === true} onChange={event => updateEffects({ flexCarousel: { ...DEFAULT_FLEX_CAROUSEL, ...effects.flexCarousel, enabled: event.target.checked } })} /> Enable effect</label>
        <p className="text-xs text-gray-500">Uses photos from the Hero or About gallery; add at least two photos.</p>
      </CollapsibleSection>
      <CollapsibleSection title="Depth Carousel" defaultOpen={false}>
        <EffectPreviewButton effect="depthCarousel" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.depthCarousel?.enabled === true} onChange={event => updateEffects({ depthCarousel: { ...DEFAULT_DEPTH_CAROUSEL, ...effects.depthCarousel, enabled: event.target.checked } })} /> Enable effect</label>
        <p className="text-xs text-gray-500">Uses photos from the Hero or About gallery; add at least two photos.</p>
      </CollapsibleSection>
      <CollapsibleSection title="Accordion Gallery" defaultOpen={false}>
        <EffectPreviewButton effect="accordionGallery" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.accordionGallery?.enabled === true} onChange={event => updateEffects({ accordionGallery: { ...DEFAULT_ACCORDION_GALLERY, ...effects.accordionGallery, enabled: event.target.checked } })} /> Enable effect</label>
        <p className="text-xs text-gray-500">Uses photos from the Hero or About gallery; add at least two photos.</p>
      </CollapsibleSection>
      <CollapsibleSection title="Scroll Stack" defaultOpen={false}>
        <EffectPreviewButton effect="scrollStack" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.scrollStack?.enabled === true} onChange={event => updateEffects({ scrollStack: { ...DEFAULT_SCROLL_STACK, ...effects.scrollStack, enabled: event.target.checked } })} /> Enable effect</label>
        <p className="text-xs text-gray-500">Uses photos from the Hero or About gallery; add at least two photos.</p>
      </CollapsibleSection>
      <CollapsibleSection title="Morph Slider" defaultOpen={false}>
        <EffectPreviewButton effect="morphSlider" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.morphSlider?.enabled === true} onChange={event => updateEffects({ morphSlider: { ...DEFAULT_MORPH_SLIDER, ...effects.morphSlider, enabled: event.target.checked } })} /> Enable effect</label>
        <p className="text-xs text-gray-500">Uses photos from the Hero or About gallery; add at least two photos.</p>
      </CollapsibleSection>
      <CollapsibleSection title="Drift Wall" defaultOpen={false}>
        <EffectPreviewButton effect="driftWall" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.driftWall?.enabled === true} onChange={event => updateEffects({ driftWall: { ...DEFAULT_DRIFT_WALL, ...effects.driftWall, enabled: event.target.checked } })} /> Enable effect</label>
        <p className="text-xs text-gray-500">Uses photos from the Hero or About gallery; add at least two photos.</p>
      </CollapsibleSection>
      <CollapsibleSection title="Pixel Swap" defaultOpen={false}>
        <EffectPreviewButton effect="pixelSwap" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.pixelSwap?.enabled === true} onChange={event => updateEffects({ pixelSwap: { ...DEFAULT_PIXEL_SWAP, ...effects.pixelSwap, targets: { ...DEFAULT_PIXEL_SWAP.targets, ...effects.pixelSwap?.targets, gallery: true, avatar: false }, enabled: event.target.checked } })} /> Enable effect</label>
        <p className="text-xs text-gray-500">Hover over gallery photos to reveal a swap photo. Add a swap photo in the gallery settings, or use a color filter.</p>
        {effects.pixelSwap?.enabled && <div className="space-y-2">
          <label className="block text-sm">When no swap photo is set<select className="mt-1 w-full rounded-lg border border-gray-300 p-2" value={effects.pixelSwap.autoStyle} onChange={event => updateEffects({ pixelSwap: { ...DEFAULT_PIXEL_SWAP, ...effects.pixelSwap, autoStyle: event.target.value as 'off' | 'grayscale' | 'sepia' | 'invert' | 'high-contrast' } })}><option value="grayscale">Grayscale</option><option value="sepia">Sepia</option><option value="invert">Invert</option><option value="high-contrast">High contrast</option><option value="off">No effect</option></select></label>
          <label className="block text-sm">Trigger<select className="mt-1 w-full rounded-lg border border-gray-300 p-2" value={effects.pixelSwap.trigger} onChange={event => updateEffects({ pixelSwap: { ...DEFAULT_PIXEL_SWAP, ...effects.pixelSwap, trigger: event.target.value as 'hover' | 'click' } })}><option value="hover">Hover</option><option value="click">Click</option></select></label>
        </div>}
      </CollapsibleSection>
      <CollapsibleSection title="Orbit Images" defaultOpen={false}>
        <EffectPreviewButton effect="orbitImages" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.orbitImages?.enabled === true} onChange={event => updateEffects({ orbitImages: { ...DEFAULT_ORBIT_IMAGES, ...effects.orbitImages, targets: { ...DEFAULT_ORBIT_IMAGES.targets, ...effects.orbitImages?.targets, gallery: true, avatar: false }, enabled: event.target.checked } })} /> Enable effect</label>
        <p className="text-xs text-gray-500">Gallery photos move around an orbit. Add photos to the Hero or About gallery.</p>
        {effects.orbitImages?.enabled && <label className="block text-sm">Shape<select className="mt-1 w-full rounded-lg border border-gray-300 p-2" value={effects.orbitImages.shape} onChange={event => updateEffects({ orbitImages: { ...DEFAULT_ORBIT_IMAGES, ...effects.orbitImages, shape: event.target.value as typeof DEFAULT_ORBIT_IMAGES.shape } })}>{['ellipse','circle','square','rectangle','triangle','star','heart','infinity','wave'].map(shape => <option key={shape} value={shape}>{shape}</option>)}</select></label>}
      </CollapsibleSection>
      <CollapsibleSection title="Pixel Transition" defaultOpen={false}>
        <EffectPreviewButton effect="pixelTransition" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.pixelTransition?.enabled === true} onChange={event => updateEffects({ pixelTransition: { ...DEFAULT_PIXEL_TRANSITION, ...effects.pixelTransition, enabled: event.target.checked } })} /> Enable effect</label>
        <p className="text-xs text-gray-500">Reveals each gallery photo&apos;s swap image, or a grayscale version when none is set. Takes precedence over Pixel Swap on the same photo.</p>
        {effects.pixelTransition?.enabled && <div className="space-y-2"><label className="flex items-center gap-2 text-sm">Pixel color<input type="color" value={effects.pixelTransition.color} onChange={event => updateEffects({ pixelTransition: { ...DEFAULT_PIXEL_TRANSITION, ...effects.pixelTransition, color: event.target.value } })} /></label><label className="block text-sm">Trigger<select className="mt-1 w-full rounded-lg border border-gray-300 p-2" value={effects.pixelTransition.trigger} onChange={event => updateEffects({ pixelTransition: { ...DEFAULT_PIXEL_TRANSITION, ...effects.pixelTransition, trigger: event.target.value as 'hover' | 'click' } })}><option value="hover">Hover</option><option value="click">Click</option></select></label></div>}
      </CollapsibleSection>
      <CollapsibleSection title="Shape Blur" defaultOpen={false}>
        <EffectPreviewButton effect="shapeBlur" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.shapeBlur?.enabled === true} onChange={event => updateEffects({ shapeBlur: { ...DEFAULT_SHAPE_BLUR, ...effects.shapeBlur, enabled: event.target.checked } })} /> Enable effect</label>
        <p className="text-xs text-gray-500">Adds a pointer-reactive blurred shape over gallery photos.</p>
        {effects.shapeBlur?.enabled && <div className="space-y-2"><label className="flex items-center gap-2 text-sm">Color<input type="color" value={effects.shapeBlur.color} onChange={event => updateEffects({ shapeBlur: { ...DEFAULT_SHAPE_BLUR, ...effects.shapeBlur, color: event.target.value } })} /></label><label className="block text-sm">Shape<select className="mt-1 w-full rounded-lg border border-gray-300 p-2" value={effects.shapeBlur.shape} onChange={event => updateEffects({ shapeBlur: { ...DEFAULT_SHAPE_BLUR, ...effects.shapeBlur, shape: event.target.value as 'rect' | 'circle' | 'polygon' | 'star' } })}><option value="rect">Rectangle</option><option value="circle">Circle</option><option value="polygon">Polygon</option><option value="star">Star</option></select></label></div>}
      </CollapsibleSection>
      <CollapsibleSection title="Gradual Blur" defaultOpen={false}>
        <EffectPreviewButton effect="gradualBlur" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.gradualBlur?.enabled === true} onChange={event => updateEffects({ gradualBlur: { ...DEFAULT_GRADUAL_BLUR, ...effects.gradualBlur, enabled: event.target.checked } })} /> Enable effect</label>
        <p className="text-xs text-gray-500">Adds a gradual blur to the edge of the page while scrolling in preview mode.</p>
        {effects.gradualBlur?.enabled && <label className="block text-sm">Edge<select className="mt-1 w-full rounded-lg border border-gray-300 p-2" value={effects.gradualBlur.position} onChange={event => updateEffects({ gradualBlur: { ...DEFAULT_GRADUAL_BLUR, ...effects.gradualBlur, position: event.target.value as 'top' | 'bottom' | 'left' | 'right' } })}><option value="bottom">Bottom</option><option value="top">Top</option><option value="left">Left</option><option value="right">Right</option></select></label>}
      </CollapsibleSection>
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
            of a second so a double tap doesn&apos;t also open the photo. Preview only; not included in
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
                onClick={() => updateSection(section.id, { gallerySlideshow: !section.gallerySlideshow, galleryCoverflow: false, galleryStaggerReveal: false, galleryExpandCards: false } as Partial<PortfolioSection>)}
                aria-pressed={!!section.gallerySlideshow}
                className={`relative w-11 h-6 rounded-full transition-colors ${section.gallerySlideshow ? 'bg-blue-500' : 'bg-gray-300'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${section.gallerySlideshow ? 'translate-x-5' : ''}`} />
              </button>
            </div>
          ))}
        </div>
      </CollapsibleSection>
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
                onClick={() => updateSection(section.id, { galleryCoverflow: !section.galleryCoverflow, gallerySlideshow: false, galleryStaggerReveal: false, galleryExpandCards: false } as Partial<PortfolioSection>)}
                aria-pressed={!!section.galleryCoverflow}
                className={`relative w-11 h-6 rounded-full transition-colors ${section.galleryCoverflow ? 'bg-blue-500' : 'bg-gray-300'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${section.galleryCoverflow ? 'translate-x-5' : ''}`} />
              </button>
            </div>
          ))}
        </div>
      </CollapsibleSection>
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
                onClick={() => updateSection(section.id, { galleryStaggerReveal: !section.galleryStaggerReveal, galleryCoverflow: false, gallerySlideshow: false, galleryExpandCards: false } as Partial<PortfolioSection>)}
                aria-pressed={!!section.galleryStaggerReveal}
                className={`relative w-11 h-6 rounded-full transition-colors ${section.galleryStaggerReveal ? 'bg-blue-500' : 'bg-gray-300'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${section.galleryStaggerReveal ? 'translate-x-5' : ''}`} />
              </button>
            </div>
          ))}
        </div>
      </CollapsibleSection>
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
                onClick={() => updateSection(section.id, { galleryExpandCards: !section.galleryExpandCards, galleryCoverflow: false, gallerySlideshow: false, galleryStaggerReveal: false } as Partial<PortfolioSection>)}
                aria-pressed={!!section.galleryExpandCards}
                className={`relative w-11 h-6 rounded-full transition-colors ${section.galleryExpandCards ? 'bg-blue-500' : 'bg-gray-300'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${section.galleryExpandCards ? 'translate-x-5' : ''}`} />
              </button>
            </div>
          ))}
        </div>
      </CollapsibleSection>
        </div>
      </CollapsibleSection>

      <CollapsibleSection title="Content Effects" defaultOpen={false} headerClassName="bg-[#AEEED3] hover:bg-[#97e3c3]">
        <div className="space-y-3">
          <CollapsibleSection title="Hover Video Player" defaultOpen={false}>
            <EffectPreviewButton effect="hoverVideoPlayer" />
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.hoverVideoPlayer?.enabled === true} onChange={event => updateEffects({ hoverVideoPlayer: { enabled: event.target.checked } })} /> Enable effect</label>
            <p className="text-xs text-gray-500">Uploaded videos in the Hero gallery play when hovered; touch to play on mobile. YouTube and Vimeo videos keep their existing players.</p>
          </CollapsibleSection>
          <CollapsibleSection title="Halo Input" defaultOpen={false}>
            <EffectPreviewButton effect="haloInput" />
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.haloInput?.enabled === true} onChange={event => updateEffects({ haloInput: { enabled: event.target.checked } })} /> Enable effect</label>
            <p className="text-xs text-gray-500">Adds a frosted rim and focus glow to fields in Contact forms. Add a Contact section and enable its form to see it.</p>
          </CollapsibleSection>
          <CollapsibleSection title="Glass Icons" defaultOpen={false}>
            <EffectPreviewButton effect="glassIcons" />
            <p className="text-xs text-gray-500">Displays social links as glass icons. Add social links to a Contact, Social, or Footer section.</p>
            {portfolio.sections.filter(section => section.type === 'contact' || section.type === 'social' || section.type === 'footer').map(section => <label key={section.id} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={section.socialGlassIcons === true} onChange={event => updateSection(section.id, { socialGlassIcons: event.target.checked } as Partial<PortfolioSection>)} /> {section.type === 'contact' ? 'Contact' : section.type === 'social' ? 'Social' : 'Footer'} section</label>)}
          </CollapsibleSection>
          <CollapsibleSection title="Lanyard" defaultOpen={false}>
            <EffectPreviewButton effect="lanyard" />
            {about ? <><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={about.lanyardImage === true} onChange={event => updateSection(about.id, { lanyardImage: event.target.checked, ...(event.target.checked ? { profileCardImage: false, paperCrumpleImage: false } : {}) } as Partial<PortfolioSection>)} /> Enable effect</label><p className="text-xs text-gray-500">Uses the portrait image in your About section. Make sure the image is visible.</p></> : <p className="text-xs text-gray-500">Add an About section and a portrait image to use this effect.</p>}
          </CollapsibleSection>
          <CollapsibleSection title="Profile Card" defaultOpen={false}>
            <EffectPreviewButton effect="profileCard" />
            {about ? <><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={about.profileCardImage === true} onChange={event => updateSection(about.id, { profileCardImage: event.target.checked, ...(event.target.checked ? { lanyardImage: false, paperCrumpleImage: false } : {}) } as Partial<PortfolioSection>)} /> Enable effect</label><p className="text-xs text-gray-500">Uses the portrait image in your About section. Make sure the image is visible.</p></> : <p className="text-xs text-gray-500">Add an About section and a portrait image to use this effect.</p>}
          </CollapsibleSection>
          <CollapsibleSection title="Folder" defaultOpen={false}>
            <EffectPreviewButton effect="folder" />
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.folder?.enabled === true} onChange={event => updateEffects({ folder: { ...DEFAULT_FOLDER, ...effects.folder, enabled: event.target.checked } })} /> Enable effect</label>
            <p className="text-xs text-gray-500">Adds an interactive folder containing links to the first six visible sections.</p>
            {effects.folder?.enabled && <div className="space-y-2"><label className="flex items-center gap-2 text-sm">Color<input type="color" value={effects.folder.color} onChange={event => updateEffects({ folder: { ...DEFAULT_FOLDER, ...effects.folder, color: event.target.value } })} /></label><label className="block text-sm">Style<select className="w-full rounded border p-2" value={effects.folder.mode} onChange={event => updateEffects({ folder: { ...DEFAULT_FOLDER, ...effects.folder, mode: event.target.value as 'flap' | 'book' } })}><option value="flap">Folder</option><option value="book">Book</option></select></label></div>}
          </CollapsibleSection>
          <CollapsibleSection title="Staggered Menu" defaultOpen={false}>
            <EffectPreviewButton effect="staggeredMenu" />
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.staggeredMenu?.enabled === true} onChange={event => updateEffects({ staggeredMenu: { ...DEFAULT_STAGGERED_MENU, ...effects.staggeredMenu, enabled: event.target.checked } })} /> Enable effect</label>
            <p className="text-xs text-gray-500">Adds an animated menu using your visible sections.</p>
            {effects.staggeredMenu?.enabled && <label className="block text-sm">Position<select className="w-full rounded border p-2" value={effects.staggeredMenu.position} onChange={event => updateEffects({ staggeredMenu: { ...DEFAULT_STAGGERED_MENU, ...effects.staggeredMenu, position: event.target.value as 'left' | 'right' } })}><option value="right">Right</option><option value="left">Left</option></select></label>}
          </CollapsibleSection>
          <CollapsibleSection title="Glass Surface" defaultOpen={false}>
            <EffectPreviewButton effect="glassSurface" />
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.glassSurface?.enabled === true} onChange={event => updateEffects({ glassSurface: { ...DEFAULT_GLASS_SURFACE, ...effects.glassSurface, enabled: event.target.checked } })} /> Enable effect</label>
            <p className="text-xs text-gray-500">Adds a frosted glass surface behind content in page preview.</p>
            {effects.glassSurface?.enabled && <label className="block text-sm">Tint opacity <input className="w-full" type="range" min="0" max="1" step="0.05" value={effects.glassSurface.backgroundOpacity} onChange={event => updateEffects({ glassSurface: { ...DEFAULT_GLASS_SURFACE, ...effects.glassSurface, backgroundOpacity: Number(event.target.value) } })} /></label>}
          </CollapsibleSection>
          <CollapsibleSection title="Pill Nav" defaultOpen={false}>
            <EffectPreviewButton effect="pillNav" />
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.pillNav?.enabled === true} onChange={event => updateEffects({ pillNav: { ...DEFAULT_PILL_NAV, ...effects.pillNav, enabled: event.target.checked } })} /> Enable effect</label>
            <p className="text-xs text-gray-500">Adds a pill-shaped navigation bar using the visible sections of your portfolio.</p>
            {effects.pillNav?.enabled && <div className="space-y-2"><label className="block text-sm">Layout<select className="mt-1 w-full rounded-lg border border-gray-300 p-2" value={effects.pillNav.layout} onChange={event => updateEffects({ pillNav: { ...DEFAULT_PILL_NAV, ...effects.pillNav, layout: event.target.value as 'split' | 'joined' } })}><option value="split">Split</option><option value="joined">Joined</option></select></label><label className="block text-sm">Hover effect<select className="mt-1 w-full rounded-lg border border-gray-300 p-2" value={effects.pillNav.hoverEffect} onChange={event => updateEffects({ pillNav: { ...DEFAULT_PILL_NAV, ...effects.pillNav, hoverEffect: event.target.value as 'fill' | 'glide' | 'none' } })}><option value="fill">Fill</option><option value="glide">Glide</option><option value="none">None</option></select></label></div>}
          </CollapsibleSection>
          <CollapsibleSection title="Card Nav" defaultOpen={false}>
            <EffectPreviewButton effect="cardNav" />
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.cardNav?.enabled === true} onChange={event => updateEffects({ cardNav: { ...DEFAULT_CARD_NAV, ...effects.cardNav, enabled: event.target.checked } })} /> Enable effect</label>
            <p className="text-xs text-gray-500">Adds a card navigation menu at the top of your portfolio using its visible sections.</p>
            {effects.cardNav?.enabled && <label className="block text-sm">Opening animation<select className="w-full rounded border p-2" value={effects.cardNav.cardEffect} onChange={event => updateEffects({ cardNav: { ...DEFAULT_CARD_NAV, ...effects.cardNav, cardEffect: event.target.value as typeof DEFAULT_CARD_NAV.cardEffect } })}><option value="rise">Rise</option><option value="unfold">Unfold</option><option value="fade">Fade</option></select></label>}
          </CollapsibleSection>
          <CollapsibleSection title="Magic Bento" defaultOpen={false}>
            <EffectPreviewButton effect="magicBento" />
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.magicBento?.enabled === true} onChange={event => updateEffects({ magicBento: { ...DEFAULT_MAGIC_BENTO, ...effects.magicBento, enabled: event.target.checked } })} /> Enable effect</label>
            <p className="text-xs text-gray-500">Adds interactive glowing cards around content in page preview.</p>
            {effects.magicBento?.enabled && <label className="flex items-center gap-2 text-sm">Glow color<input type="color" value={effects.magicBento.glowColor} onChange={event => updateEffects({ magicBento: { ...DEFAULT_MAGIC_BENTO, ...effects.magicBento, glowColor: event.target.value } })} /></label>}
          </CollapsibleSection>
          <CollapsibleSection title="Animated Content" defaultOpen={false}>
            <EffectPreviewButton effect="animatedContent" />
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.animatedContent?.enabled === true} onChange={event => updateEffects({ animatedContent: { ...DEFAULT_ANIMATED_CONTENT, ...effects.animatedContent, enabled: event.target.checked } })} /> Enable effect</label>
            <p className="text-xs text-gray-500">Content moves into view while scrolling in preview mode.</p>
            {effects.animatedContent?.enabled && <div className="space-y-2"><label className="block text-sm">Distance: {effects.animatedContent.distance}px<input className="w-full" type="range" min="0" max="200" step="10" value={effects.animatedContent.distance} onChange={event => updateEffects({ animatedContent: { ...DEFAULT_ANIMATED_CONTENT, ...effects.animatedContent, distance: Number(event.target.value) } })} /></label><label className="block text-sm">Direction<select className="mt-1 w-full rounded-lg border border-gray-300 p-2" value={effects.animatedContent.direction} onChange={event => updateEffects({ animatedContent: { ...DEFAULT_ANIMATED_CONTENT, ...effects.animatedContent, direction: event.target.value as 'vertical' | 'horizontal' } })}><option value="vertical">Vertical</option><option value="horizontal">Horizontal</option></select></label></div>}
          </CollapsibleSection>
          <CollapsibleSection title="Fade Content" defaultOpen={false}>
            <EffectPreviewButton effect="fadeContent" />
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.fadeContent?.enabled === true} onChange={event => updateEffects({ fadeContent: { ...DEFAULT_FADE_CONTENT, ...effects.fadeContent, enabled: event.target.checked } })} /> Enable effect</label>
            <p className="text-xs text-gray-500">Content fades into view while scrolling in preview mode.</p>
            {effects.fadeContent?.enabled && <label className="block text-sm">Style<select className="mt-1 w-full rounded-lg border border-gray-300 p-2" value={effects.fadeContent.effect} onChange={event => updateEffects({ fadeContent: { ...DEFAULT_FADE_CONTENT, ...effects.fadeContent, effect: event.target.value as 'fade' | 'focus' | 'develop' | 'dissolve' | 'mist' | 'pixel' } })}><option value="fade">Fade</option><option value="focus">Focus</option><option value="develop">Develop</option><option value="dissolve">Dissolve</option><option value="mist">Mist</option><option value="pixel">Pixel</option></select></label>}
          </CollapsibleSection>
        </div>
      </CollapsibleSection>
      <CollapsibleSection title="Cursor Effects" defaultOpen={false} headerClassName="bg-[#AEEED3] hover:bg-[#97e3c3]">
        <CollapsibleSection title="Swarm Cursor" defaultOpen={false}>
          <EffectPreviewButton effect="swarmCursor" />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.swarmCursor?.enabled === true} onChange={event => updateEffects({ swarmCursor: { ...DEFAULT_SWARM_CURSOR, ...effects.swarmCursor, enabled: event.target.checked } })} /> Enable effect</label>
          <p className="text-xs text-gray-500">The particles follow the pointer in preview mode.</p>
          {effects.swarmCursor?.enabled && <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm">Color<input type="color" value={effects.swarmCursor.color || (isLightBackground(portfolio.theme.colors.background) ? '#18181b' : '#ffffff')} onChange={event => updateEffects({ swarmCursor: { ...DEFAULT_SWARM_CURSOR, ...effects.swarmCursor, color: event.target.value } })} /></label>
            <label className="block text-sm">Particles: {effects.swarmCursor.count}<input className="w-full" type="range" min="100" max="2000" step="100" value={effects.swarmCursor.count} onChange={event => updateEffects({ swarmCursor: { ...DEFAULT_SWARM_CURSOR, ...effects.swarmCursor, count: Number(event.target.value) } })} /></label>
          </div>}
        </CollapsibleSection>
        <CollapsibleSection title="Ghost Cursor" defaultOpen={false}>
          <EffectPreviewButton effect="ghostCursor" />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.ghostCursor?.enabled === true} onChange={event => updateEffects({ ghostCursor: { ...DEFAULT_GHOST_CURSOR, ...effects.ghostCursor, enabled: event.target.checked } })} /> Enable effect</label>
          <p className="text-xs text-gray-500">A smoke trail follows the pointer in preview mode.</p>
          {effects.ghostCursor?.enabled && <label className="flex items-center gap-2 text-sm">Color<input type="color" value={effects.ghostCursor.color || '#b497cf'} onChange={event => updateEffects({ ghostCursor: { ...DEFAULT_GHOST_CURSOR, ...effects.ghostCursor, color: event.target.value } })} /></label>}
        </CollapsibleSection>
        <CollapsibleSection title="Splash Cursor" defaultOpen={false}>
          <EffectPreviewButton effect="splashCursor" />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.splashCursor?.enabled === true} onChange={event => updateEffects({ splashCursor: { ...DEFAULT_SPLASH_CURSOR, ...effects.splashCursor, enabled: event.target.checked } })} /> Enable effect</label>
          <p className="text-xs text-gray-500">Fluid ink follows the pointer in preview mode.</p>
          {effects.splashCursor?.enabled && <label className="block text-sm">Quality<select className="mt-1 w-full rounded-lg border border-gray-300 p-2" value={effects.splashCursor.quality} onChange={event => updateEffects({ splashCursor: { ...DEFAULT_SPLASH_CURSOR, ...effects.splashCursor, quality: event.target.value as 'low' | 'medium' | 'high' } })}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></label>}
        </CollapsibleSection>
        <CollapsibleSection title="Glow Cursor" defaultOpen={false}>
          <EffectPreviewButton effect="glowCursor" />
          {hero ? <><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={hero.heroGlowCursor === true} onChange={(event) => updateSection(hero.id, { heroGlowCursor: event.target.checked })} /> Enable effect</label>{hero.heroGlowCursor && <label className="flex items-center gap-2 text-sm">Color<input type="color" value={hero.heroGlowCursorColor || (/^#[0-9a-f]{6}$/i.test(portfolio.theme.colors.accent) ? portfolio.theme.colors.accent : '#5f8bff')} onChange={(event) => updateSection(hero.id, { heroGlowCursorColor: event.target.value })} /></label>}</> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
        </CollapsibleSection>
      </CollapsibleSection>

      <CollapsibleSection title="Border Effects" defaultOpen={false} headerClassName="bg-[#AEEED3] hover:bg-[#97e3c3]">
      <CollapsibleSection title="Border Glow" defaultOpen={false}>
        <EffectPreviewButton effect="borderGlow" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.borderGlow?.enabled === true} onChange={event => updateEffects({ borderGlow: { enabled: event.target.checked } })} /> Enable effect</label>
        <p className="text-xs text-gray-500">Adds a glowing border around content in preview mode. Move your pointer near an edge to see it.</p>
      </CollapsibleSection>
      <CollapsibleSection title="Electric Border" defaultOpen={false}>
        <EffectPreviewButton effect="electricBorder" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.electricText?.enabled === true} onChange={event => updateEffects({ electricText: { ...DEFAULT_ELECTRIC_TEXT, ...effects.electricText, enabled: event.target.checked } })} /> Enable effect</label>
        <p className="text-xs text-gray-500">Frames selected hero text in preview mode.</p>
        {effects.electricText?.enabled && <div className="space-y-2"><label className="flex items-center gap-2 text-sm">Color<input type="color" value={effects.electricText.color} onChange={event => updateEffects({ electricText: { ...DEFAULT_ELECTRIC_TEXT, ...effects.electricText, color: event.target.value } })} /></label>{heroTextFields.map(field => <label className="flex items-center gap-2 text-sm" key={field.key}><input type="checkbox" checked={effects.electricText!.fields.includes(field.key)} onChange={event => updateEffects({ electricText: { ...DEFAULT_ELECTRIC_TEXT, ...effects.electricText, fields: event.target.checked ? [...effects.electricText!.fields, field.key] : effects.electricText!.fields.filter(key => key !== field.key) } })} />{field.label}</label>)}</div>}
      </CollapsibleSection>
        <CollapsibleSection title="Star Border" defaultOpen={false}>
          <EffectPreviewButton effect="starBorder" />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.starBorder?.enabled === true} onChange={event => updateEffects({ starBorder: { ...DEFAULT_STAR_BORDER, ...effects.starBorder, enabled: event.target.checked } })} /> Enable effect</label>
          <p className="text-xs text-gray-500">Adds a floating button with an animated border in preview mode.</p>
          {effects.starBorder?.enabled && <div className="space-y-2"><label className="block text-sm">Button text<input className="mt-1 w-full rounded-lg border border-gray-300 p-2" value={effects.starBorder.text} onChange={event => updateEffects({ starBorder: { ...DEFAULT_STAR_BORDER, ...effects.starBorder, text: event.target.value } })} /></label><label className="block text-sm">Button link<AnchorLinkInput value={effects.starBorder.link} onChange={link => updateEffects({ starBorder: { ...DEFAULT_STAR_BORDER, ...effects.starBorder, link } })} /></label><label className="flex items-center gap-2 text-sm">Color<input type="color" value={effects.starBorder.color || '#ffffff'} onChange={event => updateEffects({ starBorder: { ...DEFAULT_STAR_BORDER, ...effects.starBorder, color: event.target.value } })} /></label></div>}
        </CollapsibleSection>
      </CollapsibleSection>
      <CollapsibleSection title="Logo Effects" defaultOpen={false} headerClassName="bg-[#AEEED3] hover:bg-[#97e3c3]">
        <CollapsibleSection title="Logo Loop" defaultOpen={false}>
          <EffectPreviewButton effect="logoLoop" />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.logoLoop?.enabled === true} onChange={event => updateEffects({ logoLoop: { ...DEFAULT_LOGO_LOOP, ...effects.logoLoop, enabled: event.target.checked } })} /> Enable effect</label>
          <p className="text-xs text-gray-500">Loops logos from your Press section. Add a Press section and its logos to use this effect.</p>
          {effects.logoLoop?.enabled && <label className="block text-sm">Speed: {effects.logoLoop.speed}<input type="range" min="0" max="250" step="10" className="w-full" value={effects.logoLoop.speed} onChange={event => updateEffects({ logoLoop: { ...DEFAULT_LOGO_LOOP, ...effects.logoLoop, speed: Number(event.target.value) } })} /></label>}
        </CollapsibleSection>
      </CollapsibleSection>
      <CollapsibleSection title="Text Effects" defaultOpen={false} headerClassName="bg-[#AEEED3] hover:bg-[#97e3c3]">
        <div className="space-y-3">
      <CollapsibleSection title="Paper Crumple" defaultOpen={false}>
        <EffectPreviewButton effect="paperCrumple" />
        {hero ? <><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.paperCrumpleText?.enabled === true} onChange={event => updateEffects({ paperCrumpleText: { fields: ['name'], ...effects.paperCrumpleText, enabled: event.target.checked } })} /> Enable effect</label><p className="text-xs text-gray-500">Prints the selected Hero text on a sheet of paper. Press and hold it to crumple it.</p>{effects.paperCrumpleText?.enabled && heroTextFields.map(field => <label key={field.key} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.paperCrumpleText!.fields.includes(field.key)} onChange={event => updateEffects({ paperCrumpleText: { ...effects.paperCrumpleText!, fields: event.target.checked ? [...effects.paperCrumpleText!.fields, field.key] : effects.paperCrumpleText!.fields.filter(key => key !== field.key) } })} />{field.label}</label>)}</> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="Elastic Mesh" defaultOpen={false}>
        <EffectPreviewButton effect="elasticMesh" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={effects.elasticMesh?.enabled === true} onChange={(event) => updateEffects({ elasticMesh: { ...DEFAULT_ELASTIC_MESH, ...effects.elasticMesh, enabled: event.target.checked } })} /> Enable effect</label>
        <p className="text-xs text-gray-500">Animates the hero name in preview mode.</p>
        {effects.elasticMesh?.enabled && <label className="block text-sm">Color<input type="color" className="ml-2" value={effects.elasticMesh.color} onChange={(event) => updateEffects({ elasticMesh: { ...DEFAULT_ELASTIC_MESH, ...effects.elasticMesh, color: event.target.value } })} /></label>}
      </CollapsibleSection>
      <CollapsibleSection title="Fold Text" defaultOpen={false}>
        <EffectPreviewButton effect="foldText" />
        {hero ? <div className="space-y-2"><p className="text-xs text-gray-500">Choose which hero text uses this effect.</p>{heroTextFields.map((field) => <label key={field.key} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={hero.textStyles?.[field.key]?.animationType === 'foldText'} onChange={(e) => setReveal(field.key, e.target.checked, 'foldText')} />{field.label}</label>)}</div> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="Echo Text" defaultOpen={false}>
        <EffectPreviewButton effect="echoText" />
        {hero ? <div className="space-y-2"><p className="text-xs text-gray-500">Choose which hero text uses this effect.</p>{heroTextFields.map((field) => <label key={field.key} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={hero.textStyles?.[field.key]?.animationType === 'echoText'} onChange={(e) => setReveal(field.key, e.target.checked, 'echoText')} />{field.label}</label>)}</div> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="Fuzzy Text" defaultOpen={false}>
        <EffectPreviewButton effect="fuzzyText" />
        {hero ? <div className="space-y-2"><p className="text-xs text-gray-500">Choose which hero text uses this effect.</p>{heroTextFields.map((field) => <label key={field.key} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={hero.textStyles?.[field.key]?.animationType === 'fuzzyText'} onChange={(e) => setReveal(field.key, e.target.checked, 'fuzzyText')} />{field.label}</label>)}</div> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="True Focus" defaultOpen={false}>
        <EffectPreviewButton effect="trueFocus" />
        {hero ? <div className="space-y-2"><p className="text-xs text-gray-500">Choose which hero text uses this effect.</p>{heroTextFields.map((field) => <label key={field.key} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={hero.textStyles?.[field.key]?.animationType === 'trueFocus'} onChange={(e) => setReveal(field.key, e.target.checked, 'trueFocus')} />{field.label}</label>)}</div> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="Scrambled Text" defaultOpen={false}>
        <EffectPreviewButton effect="scrambledText" />
        {hero ? <div className="space-y-2"><p className="text-xs text-gray-500">Choose which hero text uses this effect.</p>{heroTextFields.map((field) => <label key={field.key} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={hero.textStyles?.[field.key]?.animationType === 'scrambledText'} onChange={(e) => setReveal(field.key, e.target.checked, 'scrambledText')} />{field.label}</label>)}</div> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="Letter Morph" defaultOpen={false}>
        <EffectPreviewButton effect="letterMorph" />
        {hero ? <div className="space-y-2"><p className="text-xs text-gray-500">Choose Hero text and add words or phrases to morph between. The original text is shown first.</p>{heroTextFields.map(field => <label key={field.key} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={hero.textStyles?.[field.key]?.animationType === 'letterMorph'} onChange={event => setReveal(field.key, event.target.checked, 'letterMorph')} />{field.label}</label>)}{heroTextFields.map(field => hero.textStyles?.[field.key]?.animationType === 'letterMorph' && <div key={field.key} className="space-y-1"><span className="text-xs text-gray-600">{field.label} additional words</span><CommaListInput values={hero.textStyles?.[field.key]?.animationWords ?? []} onChange={words => updateSection(hero.id, { textStyles: { ...hero.textStyles, [field.key]: { ...hero.textStyles?.[field.key], animationWords: words } } } as Partial<PortfolioSection>)} placeholder="Add words separated by commas" /></div>)}</div> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="Morphing Text" defaultOpen={false}>
        <EffectPreviewButton effect="morphingText" />
        {hero ? <div className="space-y-2"><p className="text-xs text-gray-500">Choose Hero text and add phrases to morph between. The original text is shown first.</p>{heroTextFields.map(field => <label key={field.key} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={hero.textStyles?.[field.key]?.animationType === 'morphingText'} onChange={event => setReveal(field.key, event.target.checked, 'morphingText')} />{field.label}</label>)}{heroTextFields.map(field => hero.textStyles?.[field.key]?.animationType === 'morphingText' && <div key={field.key} className="space-y-1"><span className="text-xs text-gray-600">{field.label} additional phrases</span><CommaListInput values={hero.textStyles?.[field.key]?.animationWords ?? []} onChange={words => updateSection(hero.id, { textStyles: { ...hero.textStyles, [field.key]: { ...hero.textStyles?.[field.key], animationWords: words } } } as Partial<PortfolioSection>)} placeholder="Add phrases separated by commas" /></div>)}</div> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="Rotating Text" defaultOpen={false}>
        <EffectPreviewButton effect="rotatingText" />
        {hero ? <div className="space-y-2"><p className="text-xs text-gray-500">Choose which hero text uses this effect.</p>{heroTextFields.map((field) => <label key={field.key} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={hero.textStyles?.[field.key]?.animationType === 'rotatingText'} onChange={(e) => setReveal(field.key, e.target.checked, 'rotatingText')} />{field.label}</label>)}{heroTextFields.map((field) => hero.textStyles?.[field.key]?.animationType === 'rotatingText' && <div key={field.key} className="space-y-1"><span className="text-xs text-gray-600">{field.label} phrases</span><CommaListInput values={hero.textStyles?.[field.key]?.animationWords ?? [hero[field.key] || '']} onChange={(words) => updateSection(hero.id, { textStyles: { ...hero.textStyles, [field.key]: { ...hero.textStyles?.[field.key], animationWords: words } } } as Partial<PortfolioSection>)} placeholder="Add phrases" /></div>)}</div> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="Split Flap Text" defaultOpen={false}>
        <EffectPreviewButton effect="splitFlapText" />
        {hero ? <div className="space-y-2"><p className="text-xs text-gray-500">Choose which hero text uses this effect.</p>{heroTextFields.map((field) => <label key={field.key} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={hero.textStyles?.[field.key]?.animationType === 'splitFlapText'} onChange={(e) => setReveal(field.key, e.target.checked, 'splitFlapText')} />{field.label}</label>)}</div> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="Warp Text" defaultOpen={false}>
        <EffectPreviewButton effect="warpText" />
        {hero ? <div className="space-y-2"><p className="text-xs text-gray-500">Choose which hero text uses this effect.</p>{heroTextFields.map((field) => <label key={field.key} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={hero.textStyles?.[field.key]?.animationType === 'warpText'} onChange={(e) => setReveal(field.key, e.target.checked, 'warpText')} />{field.label}</label>)}</div> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
      </CollapsibleSection>
      <CollapsibleSection title="Stroke Text" defaultOpen={false}>
        <EffectPreviewButton effect="strokeText" />
        {hero ? <div className="space-y-2"><p className="text-xs text-gray-500">Choose which hero text uses this effect.</p>{heroTextFields.map((field) => <label key={field.key} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={hero.textStyles?.[field.key]?.animationType === 'strokeText'} onChange={(e) => setReveal(field.key, e.target.checked, 'strokeText')} />{field.label}</label>)}</div> : <p className="text-xs text-gray-500">Add a Hero section to use this effect.</p>}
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
        <EffectPreviewButton effect="lineSlideReveal" />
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
        <EffectPreviewButton effect="charBlurPulse" />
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
      <CollapsibleSection title="Character Roll Reveal" icon={FlipVertical2} defaultOpen={false}>
        <EffectPreviewButton effect="charRollReveal" />
        {hero ? (
          renderRevealControls(
            'charRollReveal',
            'Characters roll upright in 3D (like a rotating drum showing the next face) one after another when the text scrolls into view. Choose how each character settles as it lands.',
            'characters',
            { min: 10, max: 100, step: 5 },
            { min: 200, max: 1200, step: 50 },
            undefined,
            <div>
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
      <CollapsibleSection title="Speed Blur Reveal" icon={Gauge} defaultOpen={false}>
        <EffectPreviewButton effect="wordSpeedBlurReveal" />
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
      <CollapsibleSection title="Scramble Decode Reveal" icon={Shuffle} defaultOpen={false}>
        <EffectPreviewButton effect="textScrambleReveal" />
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
      <CollapsibleSection title="Shimmer Wave" icon={Waves} defaultOpen={false}>
        <EffectPreviewButton effect="textShimmerWave" />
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
        <EffectPreviewButton effect="typingAnimation" />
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
      </CollapsibleSection>

    </div>
  );
}
