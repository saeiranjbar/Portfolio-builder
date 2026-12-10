import type { PortfolioData, PortfolioSection, PortfolioEffects, MotionSettings } from '@/lib/types';
import { usePortfolioStore } from '@/lib/store';

type ActiveEffect = { id: string; label: string; disable: () => void };
const names: Record<string, string> = {
  heroNeonGlyphs: 'Neon Glyphs', heroLineSpiral: 'Line Spiral', heroHoloMosaic: 'Holo Mosaic', heroGradientAscii: 'Gradient ASCII', heroFluxLines: 'Flux Lines', heroAeroShards: 'Aero Shards', heroSilk: 'Silk', heroLightfall: 'Lightfall', heroAntigravity: 'Antigravity', heroAurora: 'Aurora', heroParticles: 'Particles', heroLightning: 'Lightning', lanyardImage: 'Lanyard', profileCardImage: 'Profile Card', paperCrumpleImage: 'Paper Crumple', heroCrystalizedBall: 'Crystalized Ball', ditherVeilBackground: 'Dither Veil', maskedHeadingBackground: 'Masked Heading', particleTextBackground: 'Particle Text', heroGlowCursor: 'Glow Cursor',
  galleryBounceCards: 'Bounce Cards', galleryInfiniteMenu: 'Infinite Menu', galleryCardSwap: 'Card Swap', socialGlassIcons: 'Glass Icons', galleryBrowseLightbox: 'Full-screen photo browse', gallerySlideshow: 'Slideshow gallery', galleryCoverflow: 'Coverflow gallery', galleryStaggerReveal: 'Stagger reveal gallery', galleryExpandCards: 'Expanding card gallery', galleryTiltedCards: 'Tilted Card gallery',
  buttonPress: 'Bouncing button', doubleTapHeart: 'Double-tap heart', builderBarHideOnScroll: 'Builder bar hide on scroll', headerHideOnScroll: 'Header hide on scroll',
  charFadeReveal: 'Character reveal', wordBlurReveal: 'Word blur reveal', wordSlideReveal: 'Word slide reveal', charFlipReveal: 'Character flip reveal', charBlurPulse: 'Blur pulse reveal', wordSpeedBlurReveal: 'Speed blur reveal', charRollReveal: 'Character roll reveal', textScrambleReveal: 'Scramble decode reveal', textShimmerWave: 'Shimmer wave',
  typingWords: 'Typing animation', subtitleTypingWords: 'Typing animation',
};
const title = (key: string) => names[key] || key.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, c => c.toUpperCase());
const sectionFlags = ['heroNeonGlyphs', 'heroLineSpiral', 'heroHoloMosaic', 'heroGradientAscii', 'heroFluxLines', 'heroAeroShards', 'heroSilk', 'heroLightfall', 'heroAntigravity', 'heroAurora', 'heroParticles', 'heroLightning', 'galleryBounceCards', 'galleryInfiniteMenu', 'galleryCardSwap', 'lanyardImage', 'profileCardImage', 'paperCrumpleImage', 'heroCrystalizedBall', 'heroGlowCursor', 'galleryBrowseLightbox', 'gallerySlideshow', 'galleryCoverflow', 'galleryStaggerReveal', 'galleryExpandCards', 'galleryTiltedCards'];
const sectionObjects = ['ditherVeilBackground', 'maskedHeadingBackground', 'particleTextBackground'];
const motionFlags = ['buttonPress', 'doubleTapHeart', 'headerHideOnScroll', 'builderBarHideOnScroll'];
const textModes = new Set(['charFadeReveal', 'wordBlurReveal', 'wordSlideReveal', 'charFlipReveal', 'lineSlideReveal', 'charBlurPulse', 'wordSpeedBlurReveal', 'charRollReveal', 'textScrambleReveal', 'textShimmerWave', 'splitFlapText', 'warpText', 'strokeText', 'foldText', 'echoText', 'fuzzyText', 'trueFocus', 'scrambledText', 'rotatingText', 'morphingText', 'letterMorph']);

export function getActiveEffects(portfolio: PortfolioData): ActiveEffect[] {
  const result: ActiveEffect[] = [];
  const add = (id: string, label: string, disable: () => void) => result.push({ id, label, disable });
  for (const [key, value] of Object.entries(portfolio.effects || {})) {
    if (!value || typeof value !== 'object' || !('enabled' in value) || !value.enabled) continue;
    add(`effect:${key}`, title(key), () => {
      const state = usePortfolioStore.getState();
      const current = state.portfolio.effects?.[key as keyof PortfolioEffects];
      if (current?.enabled) state.updateEffects({ [key]: { ...current, enabled: false } });
    });
  }
  for (const key of motionFlags) {
    if (!portfolio.motion?.[key as keyof MotionSettings]) continue;
    add(`motion:${key}`, title(key), () => usePortfolioStore.getState().updateMotion({ [key]: false }));
  }
  for (const section of portfolio.sections) {
    if ((section.type === 'contact' || section.type === 'social' || section.type === 'footer') && section.socialGlassIcons) {
      add(`section:${section.id}:socialGlassIcons`, `Glass Icons (${section.type})`, () => usePortfolioStore.getState().updateSection(section.id, { socialGlassIcons: false } as Partial<PortfolioSection>));
    }
    if (section.type !== 'hero' && section.type !== 'about') continue;
    const data = section as unknown as Record<string, any>;
    const suffix = section.type === 'hero' ? 'Hero' : 'About';
    for (const key of sectionFlags) {
      if (data[key] !== true) continue;
      add(`section:${section.id}:${key}`, `${title(key)} (${suffix})`, () => usePortfolioStore.getState().updateSection(section.id, { [key]: false } as Partial<PortfolioSection>));
    }
    for (const key of sectionObjects) {
      if (!data[key]?.enabled) continue;
      add(`section:${section.id}:${key}`, `${title(key)} (${suffix})`, () => {
        const state = usePortfolioStore.getState();
        const current = state.portfolio.sections.find(s => s.id === section.id) as unknown as Record<string, any> | undefined;
        if (current?.[key]?.enabled) state.updateSection(section.id, { [key]: { ...current[key], enabled: false } } as Partial<PortfolioSection>);
      });
    }
    for (const key of ['typingWords', 'subtitleTypingWords']) {
      if (!data[key]?.length) continue;
      add(`section:${section.id}:${key}`, `${title(key)} (${key === 'typingWords' ? 'title' : 'subtitle'})`, () => usePortfolioStore.getState().updateSection(section.id, { [key]: [] } as Partial<PortfolioSection>));
    }
    for (const field of ['name', 'title', 'subtitle', 'bio']) {
      const mode = data.textStyles?.[field]?.animationType;
      if (!textModes.has(mode)) continue;
      add(`text:${section.id}:${field}:${mode}`, `${title(mode)} (${suffix} ${field})`, () => {
        const state = usePortfolioStore.getState();
        const current = state.portfolio.sections.find(s => s.id === section.id) as unknown as Record<string, any> | undefined;
        if (current && current.textStyles?.[field]?.animationType === mode) state.updateSection(section.id, { textStyles: { ...current.textStyles, [field]: { ...current.textStyles[field], animationType: 'none' } } } as Partial<PortfolioSection>);
      });
    }
  }
  return result;
}

