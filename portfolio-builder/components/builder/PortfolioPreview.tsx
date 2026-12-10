'use client';
import MagicBento from '@/components/core/MagicBento';
import GlassSurface from '@/components/core/GlassSurface';
import ModelBackground from './ModelBackground';
import CardNav from '@/components/core/CardNav';
import Folder from '@/components/core/Folder';
import StaggeredMenu from '@/components/core/StaggeredMenu';
import PillNav from '@/components/core/PillNav';
import { ExtraGallery, extraGalleryFor } from './effects/ExtraGallery';

import { placePageGridRows, reorderPageGridDrop } from '@/lib/page-grid-rows';
import { safeHref, safeEmbedUrl } from '@/lib/safe-url';
import { resolveTheme } from '@/lib/dark-theme';
import { animate, stagger } from 'motion';
import { scrambleText } from '@/lib/scramble-text';
import { useGalleryOrder } from './useGalleryOrder';
import { GalleryLightbox } from './GalleryLightbox';
import { GalleryCoverflow } from './GalleryCoverflow';
import { GallerySlideshow } from './GallerySlideshow';
import { GalleryStaggerReveal } from './GalleryStaggerReveal';
import { GalleryExpandCards } from './GalleryExpandCards';
import { GalleryTiltedCards } from './GalleryTiltedCards';
import { GalleryFlyingPosters } from './GalleryFlyingPosters';
import { GalleryCardSwap } from './GalleryCardSwap';
import { GalleryElasticScrubber } from './GalleryElasticScrubber';
import { GalleryInfiniteMenu } from './GalleryInfiniteMenu';
import { GalleryBounceCards } from './GalleryBounceCards';
import { GalleryFlipCards } from './GalleryFlipCards';
import { SocialGlassIcons } from './SocialGlassIcons';
import { PortfolioLanyard } from './PortfolioLanyard';
import { PortfolioProfileCard } from './PortfolioProfileCard';
import { PortfolioPaperCrumple } from './PortfolioPaperCrumple';
import { HaloInput, HaloTextarea } from '@/components/ui/halo-input';
import { HoverVideoPlayer } from '@/components/ui/hover-video-player';
import { PaperCrumpleText } from './PaperCrumpleText';
import { StatsSloshGauges } from './StatsSloshGauges';
import { StatsCometDials } from './StatsCometDials';
import { HeroLineSpiral } from './HeroLineSpiral';
import { HeroNeonGlyphs } from './HeroNeonGlyphs';
import GhostFibers from '@/components/core/GhostFibers';
import { HeroHoloMosaic } from './HeroHoloMosaic';
import { HeroGradientAscii } from './HeroGradientAscii';
import { HeroFluxLines } from './HeroFluxLines';
import { HeroAeroShards } from './HeroAeroShards';
import { HeroSilk } from './HeroSilk';
import { HeroSideRays } from './HeroSideRays';
import { HeroLightRays } from './HeroLightRays';
import { HeroGalaxy } from './HeroGalaxy';
import { HeroVortex, HeroWavyBackground, HeroNoiseBackground } from './HeroVortex';
import { HeroHyperspeed } from './HeroHyperspeed';
import { HeroLightfall } from './HeroLightfall';
import { HeroAntigravity } from './HeroAntigravity';
import { VisualEffect } from './VisualEffects';
import { HeroAurora } from './HeroAurora';
import MaskedHeading from '@/components/core/MaskedHeading';
import ParticleText from '@/components/core/ParticleText';
import { HeroParticles } from './HeroParticles';
import { HeroLightning } from './HeroLightning';
import { GalleryParticleIntro } from './GalleryParticleIntro';
import { galleryTileRef } from './gallery-tile-effects';
import { GalleryTileCaption, GalleryTileCaptionHover } from './GalleryTileCaption';
import { GalleryVerticalDeck } from './GalleryVerticalDeck';
import { showImageDescription } from '@/lib/gallery-descriptions';
import { orderMobileTiles } from '@/lib/mobile-page-layout';

import React from 'react';
import { usePortfolioStore } from '@/lib/store';
import { getScrollParent } from '@/lib/useFreeFormDrag';
import { GridLayout, useContainerWidth, type Layout as GridLayoutDef, type Compactor as GridCompactor } from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import {
  HeroSection, AboutSection, ProjectsSection, SkillsSection,
  ExperienceSection, EducationSection, TestimonialsSection,
  ContactSection, SocialSection, FooterSection, CTABannerSection,
  ServicesSection, ProcessSection, StatsSection, NavBarSection, AwardsSection,
  PressSection, CertificationsSection, PortfolioSection,
  TextStyleSettings, TextStyles, Project, GalleryVideo, BackgroundShape, PageBackgroundScene, PixelSwapEffect
} from '@/lib/types';
import { Mail, Phone, MapPin, ExternalLink, ChevronDown, ArrowRight,
  Star, ArrowUp, Download, Calendar, Trophy, Award as AwardIcon,
  Layers, Search, PenTool, Lightbulb, Rocket, CheckCircle,
  ChevronLeft, Plus, Minus, Send, FileText, Newspaper, HelpCircle,
  Figma, Atom, Leaf, Shield, Triangle, Server, Code, Code2, Palette, Wind,
  GitBranch, Github, Gitlab, Box, Cloud, Flame, Database, Globe,
  Clock, Briefcase, Users, Sparkles, Award, ShoppingBag, Pencil, MessageSquare, KanbanSquare, List, Layout, Zap, BarChart, X, GripVertical, Hourglass, Heart, Coffee, Camera, Video, Music, BookOpen, GraduationCap, Languages, Plane, TrendingUp, Wrench } from 'lucide-react';
import { downloadVCard } from '@/lib/vcard';
import { BlogSection, FAQSection, NewsletterSection } from '@/lib/types';

import { cn } from '@/lib/utils';
import { validateMessage } from '@/lib/profanity-filter';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { ProjectLightbox } from './ProjectLightbox';
import { iconMaskStyle } from './IconPicker';
import { Navbar } from './Navbar';
import { AnimatedSection, AnimatedStagger, AnimatedItem, AnimatedCounter } from './AnimatedSection';
import { buttonPressEnabled } from '@/lib/motion';
import { attachButtonPress } from './button-press';
import { attachDoubleTapHeart } from './double-tap-heart';
import { PhotoLikeBar } from './PhotoLikeBar';
import { BlurInFact } from './BlurInFact';
import { OptimizedImage } from './OptimizedImage';
import { getSocialIcon, getSectionBackgroundStyle, getOverlayStyle } from '@/lib/section-helpers';
import { TypingAnimation } from './TypingAnimation';
import { Parallax } from './Parallax';
import { ProjectCardSkeleton } from './Skeleton';
import { FreeFormSection, FreeFormElement } from './FreeFormSection';
import { ElementPosition } from '@/lib/types';
import { BehanceLayout } from './BehanceLayout';
import { PageBackgroundBackdrop } from './PageBackgroundBackdrop';
import { BackgroundSwitchMarkers } from './BackgroundSwitchMarkers';
import { getPageBackgroundMode, getPageBackgroundScenes, getPageBackgroundTransition, getPageBackgroundInterval } from '@/lib/page-background';
import { setBuilderPageCanvas } from '@/lib/page-canvas';
import { MouseColorShift } from './effects/MouseColorShift';
import { resolveAnchorTarget } from '@/lib/anchor-scroll';
import { AnimatedText } from './AnimatedText';
import { HeroPdfReader } from './HeroPdfReader';
import { pdfSource, pdfHeight } from '@/lib/hero-pdf';
// Page-level free-form canvas (PageFreeFormCanvas) is defined in this file below.
import RippleDistortion from './effects/RippleDistortion';
import ScrollExpand from './effects/ScrollExpand';
import ElasticMesh from './effects/ElasticMesh';
import DecryptedText from './effects/DecryptedText';
import TextType from './effects/TextType';
import SwarmCursor from './effects/SwarmCursor';
import CursorGrid from '@/components/core/CursorGrid';
import FadeContent from '@/components/core/FadeContent';
import AnimatedContent from '@/components/core/AnimatedContent';
import ElectricBorder from '@/components/core/ElectricBorder';
import BorderGlow from '@/components/core/BorderGlow';
import LogoLoop from '@/components/core/LogoLoop';
import HalftoneReveal, { halftoneSupported } from './effects/HalftoneReveal';
import { HalftoneStage } from './effects/HalftoneStage';
import { PixelSwapPhoto } from './effects/PixelSwapPhoto';
import { ElectricFrame, electricBorderFor } from './effects/ElectricFrame';
import { OrbitStage, orbitFor } from './effects/OrbitStage';
import { CircularStage, carouselFor } from './effects/CircularStage';
import { FlexStage, flexFor } from './effects/FlexStage';
import { SpiralStage, spiralFor } from './effects/SpiralStage';
import { DepthStage, depthFor } from './effects/DepthStage';
import { AccordionStage, accordionFor } from './effects/AccordionStage';
import { StackStage, scrollStackFor } from './effects/StackStage';
import type { ElasticMeshEffect, CipherRevealEffect, GhostTypeEffect, GradualBlurEffect, StrandsEffect } from '@/lib/types';
import { DEFAULT_TARGET_CURSOR, DEFAULT_GHOST_CURSOR, DEFAULT_GRADUAL_BLUR, DEFAULT_CLICK_SPARK, DEFAULT_STRANDS, DEFAULT_SPLASH_CURSOR, DEFAULT_STICKER_PEEL, DEFAULT_CUBES, DEFAULT_METABALLS, DEFAULT_BLOB_CURSOR, DEFAULT_STAR_BORDER, DEFAULT_SPECULAR_BUTTON, DEFAULT_HOLO_CARD } from '@/lib/types';
import TargetCursor from '@/components/core/TargetCursor';
import GhostCursor from '@/components/core/GhostCursor';
import GradualBlur from '@/components/core/GradualBlur';
import ClickSpark, { type ClickSparkHandle } from '@/components/core/ClickSpark';
import Strands from '@/components/core/Strands';
import SplashCursor from '@/components/core/SplashCursor';
import StickerPeel from '@/components/core/StickerPeel';
import Cubes from '@/components/core/Cubes';
import MetaBalls from '@/components/core/MetaBalls';
import BlobCursor from '@/components/core/BlobCursor';
import StarBorder from '@/components/core/StarBorder';
import SpecularButton from '@/components/core/SpecularButton';
import HoloCard from '@/components/core/HoloCard';
import { RulersAndGuides } from './RulersAndGuides';

// Opt a photo into the shared halftone press stage (avatar / gallery tiles).
// Reads the store directly so deep preview renderers don't need prop drilling;
// portfolio updates re-render the preview anyway, and the stage only mounts in
// the published preview where these attributes are actually consumed.
export const halftonePhotoAttrs = (kind: 'avatar' | 'gallery', src?: string | null): Record<string, string> => {
  if (!src) return {};
  const press = usePortfolioStore.getState().portfolio.effects?.halftoneReveal;
  if (!press?.enabled) return {};
  if (kind === 'avatar' ? !press.targets.avatar : !press.targets.gallery) return {};
  return { 'data-halftone-src': String(src), 'data-halftone-kind': kind };
};

// Pixel Swap settings for a photo slot, or null when off. Like
// halftonePhotoAttrs this reads the store directly so the deep preview
// renderers (HeroPreview / AboutPreview) don't need prop drilling.
export const pixelSwapFor = (kind: 'avatar' | 'gallery'): PixelSwapEffect | null => {
  const fx = usePortfolioStore.getState().portfolio.effects?.pixelSwap;
  if (!fx?.enabled) return null;
  return (kind === 'avatar' ? fx.targets.avatar : fx.targets.gallery) ? fx : null;
};

// Can a plain side-by-side gallery tile lock to the Target Cursor reticle?
// Only when the effect is on and nothing else already owns the tile:
// alternate layouts (coverflow / slideshow / deck / expand cards / stagger
// reveal / particle intro) swap the grid out or wrap it, and pixel swap /
// halftone / electric border / tile hover / blur-in each animate the same
// tile. Reads the store directly like pixelSwapFor so every gallery variant
// (hero / about / portfolio renderers) can call it without prop drilling;
// the reticle layer itself only mounts in preview, so the class is inert
// inside the editor.
export const galleryTargetLockable = (sec: { galleryTileHover?: boolean; galleryBlurIn?: boolean; galleryParticleIntro?: boolean }): boolean => {
  const fx = usePortfolioStore.getState().portfolio.effects;
  if (!fx?.targetCursor?.enabled) return false;
  if (sec.galleryTileHover || sec.galleryBlurIn || sec.galleryParticleIntro) return false;
  if (pixelSwapFor('gallery') || electricBorderFor('gallery')) return false;
  if (fx.halftoneReveal?.enabled && fx.halftoneReveal.targets.gallery) return false;
  if (fx.orbitImages?.enabled && fx.orbitImages.targets.gallery) return false;
  if (fx.circularCarousel?.enabled) return false;
  if (fx.flexCarousel?.enabled) return false;
  if (fx.infiniteSpiral?.enabled) return false;
  if (fx.depthCarousel?.enabled) return false;
  if (fx.accordionGallery?.enabled) return false;
      if (fx.scrollStack?.enabled) return false;
  return true;
};



// Helper: convert TextStyleSettings to a React.CSSProperties object
function getTextStyle(textStyles: TextStyles | undefined, fieldKey: string, fallback?: React.CSSProperties): React.CSSProperties {
  const s: TextStyleSettings | undefined = textStyles?.[fieldKey];
  if (!s) return fallback || {};
  const style: React.CSSProperties = { ...fallback };
  if (s.color) style.color = s.color;
  if (s.fontFamily) style.fontFamily = s.fontFamily;
  if (s.fontSize) {
    style.fontSize = s.fontSize;
    (style as React.CSSProperties & { '--desktop-text-size'?: string })['--desktop-text-size'] = s.fontSize;
  }
  if (s.fontWeight) style.fontWeight = s.fontWeight;
  if (s.textAlign) style.textAlign = s.textAlign;
  if (s.fontStyle) style.fontStyle = s.fontStyle;
  if (s.textDecoration) style.textDecoration = s.textDecoration;
  if (s.textTransform) style.textTransform = s.textTransform;
  if (s.lineHeight) style.lineHeight = s.lineHeight;
  if (s.letterSpacing) style.letterSpacing = s.letterSpacing;
  if (s.maxWidth) style.maxWidth = s.maxWidth;
  return style;
}

// Hero name rendered as an Elastic Mesh squishy object: the plain text stays
// in the DOM (visibility-hidden) so the h1 keeps its exact layout box and the
// WebGL canvas overlays it at the same position and size. Pointer events are
// not propagated, so pokes never start a free-form slot drag.
function SquishyName({ name, config, theme, className, style }: {
  name: string;
  config: ElasticMeshEffect;
  theme: any;
  className?: string;
  style?: React.CSSProperties;
}) {
  const resolved = { fontFamily: theme?.typography?.headingFont, color: theme?.colors?.text, ...style };
  return (
    <h1 className={className} style={{ ...resolved, position: 'relative' }}>
      <span aria-hidden="true" style={{ visibility: 'hidden' }}>{name}</span>
      <span
        style={{ position: 'absolute', inset: 0 }}
        onMouseDown={(e) => e.stopPropagation()}
        onPointerDown={(e) => e.stopPropagation()}
      >
        <ElasticMesh
          text={name}
          fontFamily={typeof resolved.fontFamily === 'string' ? resolved.fontFamily : undefined}
          fontWeight={Number(resolved.fontWeight) || 700}
          color={config.color}
          material={config.material}
          inflate={config.inflate}
          stiffness={config.stiffness}
          wobble={config.wobble}
          stretch={config.stretch}
          press={config.press}
          grabRadius={config.grabRadius}
          shadow={config.shadow}
          intro={config.intro}
          theme={isLightColor(String(theme?.colors?.background || '')) ? 'light' : 'dark'}
        />
      </span>
    </h1>
  );
}

// Hero name rendered as a Cipher Reveal headline: the real text mounts
// first (so it stays readable without JS and keeps the h1 box), then the
// component scrambles it through tinted glyphs and decodes it when the
// hero scrolls into view. Elastic Mesh wins if both effects are enabled —
// the caller passes only one of the two configs.
function ScrambleName({ name, config, className, style }: {
  name: string;
  config: CipherRevealEffect;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <h1 className={className} style={style}>
      <DecryptedText
        text={name}
        style={{ display: 'inline-block', whiteSpace: 'inherit' }}
        animateOn="view"
        effect="scramble"
        sequential={config.sequential}
        revealDirection={config.revealDirection}
        speed={config.speed}
        scrambleColor={config.scrambleColor}
      />
    </h1>
  );
}

// Hero name that writes itself out (Ghost Type). TextType renders the h1
// itself via `as`, keeps the full name in an aria-visible span for screen
// readers, and starts typing when the hero scrolls into view.
function GhostName({ name, config, className, style }: {
  name: string;
  config: GhostTypeEffect;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <TextType
      as="h1"
      text={name}
      className={className}
      style={style}
      typingSpeed={config.typingSpeed}
      initialDelay={250}
      cursorStyle={config.cursorStyle}
      loop={false}
      startOnVisible
    />
  );
}

// Icon resolver for services
const iconMap: Record<string, React.ElementType> = {
  Star, Layers, Search, PenTool, Lightbulb, Rocket, CheckCircle,
};

interface PreviewProps {
  viewMode: 'desktop' | 'tablet' | 'mobile';
  activeSection?: string | null;
  onEditProject?: (project: Project) => void;
}

// Colors and shape of a call-to-action button, from the theme's button style.
function buttonShapeStyle(theme: { colors: any; borderRadius: number; buttonStyle?: string }, variant: string): React.CSSProperties {
  if (theme.buttonStyle === 'underline') {
    return { backgroundColor: 'transparent', color: theme.colors.text, borderRadius: 0, borderBottom: `2px solid ${theme.colors.primary}` };
  }
  const radius = theme.buttonStyle === 'square' ? 0 : theme.borderRadius;
  if (variant === 'primary') return { backgroundColor: theme.colors.primary, borderRadius: radius };
  if (variant === 'outline') return { borderColor: theme.colors.primary, color: theme.colors.primary, borderRadius: radius };
  return { backgroundColor: theme.colors.secondary, borderRadius: radius };
}

function RippleBackground({ children }: { children: React.ReactNode }) {
  const [height, setHeight] = React.useState(0);
  const anchorRef = React.useRef<HTMLDivElement>(null);
  React.useLayoutEffect(() => {
    const container = anchorRef.current?.closest<HTMLElement>('[data-preview-scroll]');
    if (!container) return;
    const measure = () => setHeight(container.clientHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);
  return <div ref={anchorRef} className="pointer-events-none" style={{ position: 'sticky', top: 0, height: 0, zIndex: -1 }}>
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height, overflow: 'hidden' }}>{children}</div>
  </div>;
}

function GradualBlurPreview({ effect }: { effect: GradualBlurEffect }) {
  const anchorRef = React.useRef<HTMLDivElement>(null);
  const [scroller, setScroller] = React.useState<HTMLElement | null>(null);
  const [height, setHeight] = React.useState(0);
  React.useLayoutEffect(() => {
    const container = anchorRef.current?.closest<HTMLElement>('[data-preview-scroll]');
    if (!container) return;
    setScroller(container);
    const measure = () => setHeight(container.clientHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={anchorRef} className="pointer-events-none sticky top-0 h-0" style={{ zIndex: 30 }}>
      <div className="absolute left-0 top-0 w-full overflow-hidden" style={{ height }}>
        {scroller && <GradualBlur
          target="parent"
          position={effect.position}
          height={effect.height}
          strength={effect.strength}
          layers={effect.layers}
          curve={effect.curve}
          exponential={effect.exponential}
          saturation={effect.saturation}
          tint={effect.tint || 'transparent'}
          autoHide={effect.autoHide}
          container={scroller}
          zIndex={3}
        />}
      </div>
    </div>
  );
}
function LightOrbLayer({ effect, light }: { effect: StrandsEffect; light: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', width: effect.size * 2, height: effect.size * 2 }}>
        <Strands count={effect.count} speed={effect.speed} amplitude={effect.amplitude} waviness={effect.waviness} energy={effect.energy} thickness={effect.thickness} spread={effect.spread} glow={effect.glow} intensity={effect.intensity} hueShift={effect.hueShift} glass={effect.glass} listening={effect.listening} interactive={false} clickPulse={false} lightMode={light} />
      </div>
    </div>
  );
}

function HeroSectionOrb({ effect, light }: { effect: StrandsEffect; light: boolean }) {
  const anchorRef = React.useRef<HTMLDivElement>(null);
  const [bounds, setBounds] = React.useState({ top: 0, height: 0 });
  React.useLayoutEffect(() => {
    const root = anchorRef.current?.parentElement;
    if (!root) return;
    let frame = 0;
    const observer = new ResizeObserver(schedule);
    const observed = new WeakSet<HTMLElement>();
    const measure = () => {
      frame = 0;
      const tiles = Array.from(root.querySelectorAll<HTMLElement>('[data-section-type="hero"]'));
      if (!observed.has(root)) { observer.observe(root); observed.add(root); }
      tiles.forEach(tile => { if (!observed.has(tile)) { observer.observe(tile); observed.add(tile); } });
      if (!tiles.length) { setBounds(prev => prev.height ? { top: 0, height: 0 } : prev); return; }
      const rootRect = root.getBoundingClientRect();
      const scale = root.offsetHeight ? rootRect.height / root.offsetHeight : 1;
      const rects = tiles.map(tile => tile.getBoundingClientRect());
      const top = Math.max(0, (Math.min(...rects.map(rect => rect.top)) - rootRect.top) / (scale || 1));
      const bottom = (Math.max(...rects.map(rect => rect.bottom)) - rootRect.top) / (scale || 1);
      const height = Math.max(bottom - top, Math.min(root.clientHeight - top, 480));
      setBounds(prev => Math.abs(prev.top - top) < 1 && Math.abs(prev.height - height) < 1 ? prev : { top, height });
    };
    function schedule() { if (!frame) frame = requestAnimationFrame(measure); }
    const mutations = new MutationObserver(schedule);
    mutations.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'] });
    schedule();
    return () => { cancelAnimationFrame(frame); observer.disconnect(); mutations.disconnect(); };
  }, []);
  return <div ref={anchorRef} aria-hidden="true" className="pointer-events-none absolute inset-x-0 overflow-hidden" style={{ top: bounds.top, height: bounds.height, zIndex: 0 }}><LightOrbLayer effect={effect} light={light} /></div>;
}
export function PortfolioPreview({ viewMode, activeSection, onEditProject }: PreviewProps) {
  const store = usePortfolioStore();
  const { portfolio, selectElement } = store;
  const { theme: storedTheme, layoutMode } = portfolio;
  // Dark mode swaps the page colours here, so every section below picks them up. Default text
  // is black on light backgrounds and white on dark ones; explicit text colours still win.
  const theme = withDefaultInk(resolveTheme(storedTheme, portfolio.darkMode));
  const { addSection, updateSection } = store;
  const [activeCategory, setActiveCategory] = React.useState<{ sectionId: string; categoryName: string } | null>(null);

  // Mobile view is a 375px phone frame. Desktop-sized type (fixed text-5xl, md: breakpoints
  // that read the browser window, saved px sizes) and shapes would overflow it, so the whole
  // frame is zoomed down. The frame is widened by the same factor so it still shows at 375px.
  const MOBILE_PREVIEW_SCALE = 0.8;
  const viewModeClasses = {
    desktop: 'w-full',
    tablet: 'w-[768px] mx-auto',
    mobile: 'w-full max-w-[469px] mx-auto',
  };
  const deviceZoom: React.CSSProperties = viewMode === 'mobile' ? { zoom: MOBILE_PREVIEW_SCALE } : {};

  // Scroll to active section when it changes
  // Moved before early return to satisfy React hooks rules
  const containerRef = React.useRef<HTMLDivElement>(null);
  const backgroundRef = React.useRef<HTMLDivElement>(null);
  // motion press() on every button in the preview. The helper watches the container
  // for buttons that render later; re-run when the toggle or the category view changes,
  // since that swaps the root branch.
  const buttonPressOn = buttonPressEnabled(portfolio.motion);
  React.useEffect(
    () => attachButtonPress(containerRef.current, buttonPressOn),
    [buttonPressOn, activeCategory]
  );
  // Double-tap heart on gallery tiles and project photos (marked data-double-tap)
  const doubleTapOn = portfolio.motion?.enabled !== false && portfolio.motion?.doubleTapHeart === true;
  React.useEffect(
    () => attachDoubleTapHeart(containerRef.current, doubleTapOn),
    [doubleTapOn, activeCategory]
  );
  React.useEffect(() => {
    if (activeSection && containerRef.current) {
      const el = document.getElementById(`section-${activeSection}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [activeSection]);

  // The canvas is the element that actually scrolls, so it is also the origin of
  // the page's Y axis — the background reel and its switch markers read it here.
  const previewMode = usePortfolioStore((s) => s.previewMode);
  React.useEffect(() => {
    setBuilderPageCanvas(containerRef.current);
    return () => setBuilderPageCanvas(null);
  }, [layoutMode]);

  // Create a wrapper function for adding projects - creates a projects section if needed
  // This is defined outside the conditional to avoid hook ordering issues
  const handleAddProject = React.useCallback(() => {
    // Check if there's a projects section, if not create one
    const projectsSection = portfolio.sections.find(s => s.type === 'projects') as ProjectsSection | undefined;
    if (!projectsSection) {
      // First add the section using the type string
      addSection('projects');
      // Then update it with the proper configuration including the first project
      setTimeout(() => {
        const newProject: Project = {
          id: `project-${Date.now()}`,
          title: 'New Project',
          description: '',
          imageUrl: '',
          images: [],
          category: 'All Work',
          client: '',
          date: new Date().toLocaleDateString(),
          link: '',
          tags: [],
          featured: false,
        };
        // Find the newly created section
        const newProjectsSection = portfolio.sections.find(s => s.type === 'projects') as ProjectsSection | undefined;
        if (newProjectsSection) {
          updateSection(newProjectsSection.id, {
            title: 'Projects',
            categories: [{ id: 'all', name: 'All Work' }],
            projects: [newProject],
            layout: 'grid',
            columnCount: 2,
            aspectRatio: '4:3',
            showTitle: true,
            showCategories: true,
          });
          // Open the editor for the new project
          if (onEditProject) onEditProject(newProject);
        }
      }, 100);
    } else {
      // Add a new project to existing section
      const newProject: Project = {
        id: `project-${Date.now()}`,
        title: 'New Project',
        description: '',
        imageUrl: '',
        images: [],
        category: 'All Work',
        client: '',
        date: new Date().toLocaleDateString(),
        link: '',
        tags: [],
        featured: false,
      };
      updateSection(projectsSection.id, {
        projects: [newProject, ...projectsSection.projects],
      });
      // Open the editor for the new project
      setTimeout(() => {
        if (onEditProject) onEditProject(newProject);
      }, 100);
    }
  }, [portfolio.sections, addSection, updateSection, onEditProject]);

  // The Hero controls one shared landing-page canvas. Categories remain separate
  // editor items but stay visually embedded in that same page background.
  const heroSection = portfolio.sections.find((section) => section.type === 'hero') as HeroSection | undefined;
  // Switching page background ("background reel"): several full-page video /
  // image scenes that cross-fade as the page scrolls, or on a timer. When it is
  // on, the single page background below is skipped so nothing doubles up.
  const pageBgScenes = getPageBackgroundScenes(heroSection);
  const colorShiftActive = !!portfolio.effects?.mouseColorShift?.enabled;
  const isSequenceBackground = !colorShiftActive && getPageBackgroundMode(heroSection) === 'sequence';
  const pageBgTransition = getPageBackgroundTransition(heroSection);
  const pageBgInterval = getPageBackgroundInterval(heroSection);
  const pageBgAdvance = heroSection?.backgroundAdvance === 'timer' ? 'timer' as const : 'scroll' as const;
  // A single hero background paints the whole page unless the user limits it to the hero.
  const heroBgOnPage = heroSection?.backgroundScope !== 'section';
  // Dragging a switch line in the canvas writes the clip's Y switch point back.
  const updateSceneStart = (sceneId: string, updates: Partial<PageBackgroundScene>) => {
    if (!heroSection) return;
    const next = (heroSection.backgroundScenes || []).map((scene) => (
      scene.id === sceneId ? { ...scene, ...updates } : scene
    ));
    updateSection(heroSection.id, { backgroundScenes: next });
  };
  // The page background is painted ONCE, by the page-height wrapper div in the
  // return below (image: cover + no-repeat across the full document height).
  // Painting it on the scroll container too would stack a second, viewport-
  // sized copy behind it — the mismatch read as a repeated/torn background.
  const sectionsToShow = portfolio.sections.filter(s => s.visible !== false);
  // A sticky Nav Bar is pinned to the top of the scroll area instead of living in the page grid,
  // so it stays visible while scrolling (only the "Hide top bar on scroll" effect can hide it).
  const stickyNavBar = sectionsToShow.find((s): s is NavBarSection => s.type === 'navbar' && (s as NavBarSection).sticky !== false && hasVisitorContent(s)) ;
  const pageSections = stickyNavBar ? sectionsToShow.filter(s => s !== stickyNavBar) : sectionsToShow;
  // "Hide top bar on scroll" also hides the pinned Nav Bar: it slides up while the page scrolls down
  // and returns as soon as it scrolls up (same rule as the builder's top bar).
  const navHideOnScroll = portfolio.motion?.enabled !== false && portfolio.motion?.builderBarHideOnScroll === true;
  const [navHidden, setNavHidden] = React.useState(false);
  React.useEffect(() => {
    const el = containerRef.current;
    if (layoutMode === 'simple' || activeCategory || !navHideOnScroll || !el) { setNavHidden(false); return; }
    let lastTop = el.scrollTop;
    const onScroll = () => {
      const top = el.scrollTop;
      const previous = lastTop;
      lastTop = top;
      setNavHidden(top > previous && top > 150);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [navHideOnScroll, layoutMode, activeCategory]);

  const renderPageSection = (section: PortfolioSection) => <SectionRenderer section={section} theme={theme} onEditProject={onEditProject} squishyName={squishyName} cipherName={cipherName} ghostName={ghostName} onSelectCategory={(sectionId: string, categoryName: string) => setActiveCategory({ sectionId, categoryName })} />;
  const effects = portfolio.effects;
  const isPreview = !onEditProject; // Preview mode when no edit callback
  // Ripple Distortion and Scroll Expand both take over the hero image
  // background (WebGL ripple canvas / scroll-driven frame expansion). They only
  // apply to a plain (non-parallax) single hero image painted across the page;
  // color/gradient/video/sequence backgrounds skip them. Ripple wins if both
  // are somehow enabled — the store keeps the two toggles mutually exclusive.
  const heroImageForStage =
    !colorShiftActive && !isSequenceBackground &&
    heroBgOnPage &&
    heroSection?.backgroundType === 'image' &&
    !!heroSection?.backgroundValue &&
    !heroSection?.parallaxEnabled;
  const rippleActive = !!effects?.rippleDistortion?.enabled && heroImageForStage;
  const scrollExpandActive = isPreview && !!effects?.scrollExpand?.enabled && heroImageForStage && !rippleActive;
  // Elastic Mesh swaps the hero NAME text for a squishy WebGL rendering that
  // presses, stretches and wobbles under the cursor. Unlike the two effects
  // above it replaces the name text, not the background, so no gating on the
  // hero image or mutual exclusion is needed. Like them it only runs on the
  // published/preview site, never in the editor canvas.
  const squishyName = isPreview && effects?.elasticMesh?.enabled ? effects.elasticMesh : null;
  // Cipher Reveal decodes the hero name out of scrambled glyphs on reveal.
  // It targets the same NAME slot as Elastic Mesh, so Elastic Mesh wins when
  // both are enabled (the panel spells this out too).
  const cipherName = isPreview && !squishyName && effects?.cipherReveal?.enabled ? effects.cipherReveal : null;
  // Ghost Type types the hero name out; last in the name-slot chain
  // Elastic Mesh > Cipher Reveal > Ghost Type.
  const ghostName = isPreview && !squishyName && !cipherName && effects?.ghostType?.enabled ? effects.ghostType : null;
  // Halftone Reveal prints photos as a press screen (newsprint dots) that the
  // cursor wipes away. Targets: the plain hero image background gets its own
  // full-bleed layer (ripple > scroll-expand > halftone for the same slot);
  // avatar + gallery photos are painted in place by a single shared hover
  // stage, so any number of marked photos still costs one WebGL context.
  const halftonePress = isPreview && effects?.halftoneReveal?.enabled && halftoneSupported() ? effects.halftoneReveal : null;
  const halftoneInk = isLightColor(String(theme?.colors?.background || '')) ? '#18181b' : '#f4f1ea';
  const halftonePaper = String(theme?.colors?.background || '#ffffff');
  const halftoneBgActive = !!halftonePress && !!halftonePress.targets.background && !!heroImageForStage && !rippleActive && !scrollExpandActive;
  const halftonePhotoActive = !!halftonePress && (halftonePress.targets.avatar || halftonePress.targets.gallery);
  // Target Cursor (React Bits): a bracket reticle trails the pointer and locks
  // its brackets onto gallery photos. Page-level cursor layer, mutually
  // exclusive with Swarm Cursor (enforced in lib/store's updateEffects).
  const targetCursorFx = isPreview && effects?.targetCursor?.enabled ? { ...DEFAULT_TARGET_CURSOR, ...effects.targetCursor } : null;
  // Ghost Cursor (React Bits): a smoke plume trails the pointer across the
  // whole page and fades once the cursor rests. Another cursor layer, so it
  // never coexists with Target/Swarm Cursor (enforced in lib/store).
  const ghostCursorFx = isPreview && effects?.ghostCursor?.enabled ? { ...DEFAULT_GHOST_CURSOR, ...effects.ghostCursor } : null;
  // Gradual Blur (React Bits): a glassy blur ramp fixed to a viewport edge.
  // Decorative overlay, composes with the cursor layers (kept under them).
  const gradualBlurFx = isPreview && effects?.gradualBlur?.enabled ? { ...DEFAULT_GRADUAL_BLUR, ...effects.gradualBlur } : null;
  // Click Spark (React Bits): a canvas burst on every click. The vendored
  // component wraps its content, but wrapping the preview tree would add a
  // positioned ancestor and risk breaking absolute/fixed layout inside — so it
  // mounts as an inert pointer-events-none layer and is driven through its
  // imperative spark() handle. Listener logic mirrors the component's own:
  // mouse presses spark at the cursor, touch/pen clicks spark via click events
  // (deduped against the recent press), keyboard activation (detail 0) sparks
  // the activated element's center.
  const clickSparkFx = isPreview && effects?.clickSpark?.enabled ? { ...DEFAULT_CLICK_SPARK, ...effects.clickSpark } : null;
  // Light Orb (React Bits Strands): a glassy orb of woven light floating in the
  // middle of the page. Decorative overlay like Gradual Blur — pointer-events
  // are off so it never blocks editing, which also means the component's own
  // hover/click interactivity is intentionally disabled.
  const strandsFx = effects?.strands?.enabled && heroSection ? { ...DEFAULT_STRANDS, ...effects.strands } : null;
  const splashCursorFx = isPreview && effects?.splashCursor?.enabled ? { ...DEFAULT_SPLASH_CURSOR, ...effects.splashCursor } : null;
  const stickerPeelFx = isPreview && effects?.stickerPeel?.enabled && (effects.stickerPeel.imageSrc || '').trim() ? { ...DEFAULT_STICKER_PEEL, ...effects.stickerPeel } : null;
  const holoCardFx = isPreview && effects?.holoCard?.enabled && !effects.holoCard.gallery && (effects.holoCard.imageSrc || '').trim() ? { ...DEFAULT_HOLO_CARD, ...effects.holoCard } : null;
  const cubesFx = isPreview && effects?.cubes?.enabled ? { ...DEFAULT_CUBES, ...effects.cubes } : null;
  const metaBallsFx = isPreview && effects?.metaBalls?.enabled ? { ...DEFAULT_METABALLS, ...effects.metaBalls } : null;
  const blobCursorFx = isPreview && effects?.blobCursor?.enabled ? { ...DEFAULT_BLOB_CURSOR, ...effects.blobCursor } : null;
  const starBorderFx = isPreview && effects?.starBorder?.enabled ? { ...DEFAULT_STAR_BORDER, ...effects.starBorder } : null;
  const specularFx = isPreview && effects?.specularButton?.enabled ? { ...DEFAULT_SPECULAR_BUTTON, ...effects.specularButton } : null;
  const cubesWrapRef = React.useRef<HTMLDivElement>(null);

  // Cubes: the click ripple is owned by the component's own pointerdown
  // listener, but its fixed layer is pointer-transparent — forward clicks
  // from the preview container (same forwarding pattern as ClickSpark).
  React.useEffect(() => {
    if (layoutMode === 'simple' || activeCategory || !cubesFx?.rippleOnClick) return undefined;
    const root = containerRef.current;
    if (!root) return undefined;
    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      const container = cubesWrapRef.current?.firstElementChild as HTMLElement | null;
      container?.dispatchEvent(new PointerEvent('pointerdown', { clientX: event.clientX, clientY: event.clientY }));
    };
    root.addEventListener('pointerdown', onPointerDown);
    return () => root.removeEventListener('pointerdown', onPointerDown);
  }, [cubesFx?.rippleOnClick, layoutMode, activeCategory]);
  const clickSparkRef = React.useRef<ClickSparkHandle | null>(null);
  const clickSparkActive = !!clickSparkFx;
  React.useEffect(() => {
    if (layoutMode === 'simple' || activeCategory || !clickSparkActive) return undefined;
    const root = containerRef.current;
    if (!root) return undefined;
    let lastPress = { time: -1e9, x: 0, y: 0 };
    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      lastPress = { time: performance.now(), x: event.clientX, y: event.clientY };
      clickSparkRef.current?.spark(event.clientX, event.clientY);
    };
    const onClick = (event: MouseEvent) => {
      if ('pointerType' in event && event.pointerType === 'mouse') return;
      if (event.detail === 0) {
        const target = event.target instanceof Element ? event.target : root;
        const rect = target.getBoundingClientRect();
        clickSparkRef.current?.spark(rect.left + rect.width / 2, rect.top + rect.height / 2);
        return;
      }
      const recent =
        performance.now() - lastPress.time < 700 &&
        Math.hypot(event.clientX - lastPress.x, event.clientY - lastPress.y) < 12;
      if (!recent) clickSparkRef.current?.spark(event.clientX, event.clientY);
    };
    root.addEventListener('pointerdown', onPointerDown);
    root.addEventListener('click', onClick);
    return () => {
      root.removeEventListener('pointerdown', onPointerDown);
      root.removeEventListener('click', onClick);
    };
  }, [clickSparkActive, layoutMode, activeCategory]);

  // If layout mode is 'simple', always render the SimpleLayout component (formerly BehanceLayout)
  // Simple mode is a single-page layout with sidebar + projects grid, no separate sections
  // Determine edit mode based on whether onEditProject callback is provided
  // - Edit mode (onEditProject provided): clicking projects opens editor
  // - Preview mode (no onEditProject): clicking projects navigates to detail page
  if (layoutMode === 'simple') {
    return <BehanceLayout isEditMode={!!onEditProject} />;
  }

  // When a category is selected, render ONLY the projects section with the category detail view
  if (activeCategory) {
    const projectsSection = sectionsToShow.find(s => s.id === activeCategory.sectionId) as ProjectsSection | undefined;
    if (projectsSection) {
      return (
        <div
          ref={containerRef}
          data-preview-scroll=""
          className={cn('h-full overflow-y-auto transition-all duration-300 @container', viewModeClasses[viewMode])}
          style={{ backgroundColor: theme.colors.background, fontFamily: theme.typography.bodyFont, fontSize: theme.typography.baseSize, scrollBehavior: 'smooth', ...deviceZoom }}
        >
          <div style={{ minHeight: '100vh' }}>
            <ProjectsPreview
              section={projectsSection}
              theme={theme}
              onEditProject={onEditProject}
              selectedCategory={activeCategory.categoryName}
              onSelectCategory={(catName) => {
                if (catName === null) {
                  setActiveCategory(null);
                } else {
                  setActiveCategory({ sectionId: projectsSection.id, categoryName: catName });
                }
              }}
            />
          </div>
        </div>
      );
    }
  }

  return (
    <div
      ref={containerRef}
      data-preview-scroll=""
      className={cn('h-full overflow-y-auto transition-all duration-300 @container', viewModeClasses[viewMode])}
      style={{ backgroundColor: theme.colors.background, fontFamily: theme.typography.bodyFont, fontSize: theme.typography.baseSize, scrollBehavior: 'smooth', position: 'relative', ...deviceZoom }}
    >
      {/* Document-level rulers and guides */}
      <RulersAndGuides containerRef={containerRef} />
      {/* Site navbar — rendered only when the site has a navbar variant set */}
      {portfolio.effects?.staggeredMenu?.enabled ? <div className="sticky top-0 z-50 h-0"><div style={{ position: 'absolute', inset: '0 0 auto', height: 'min(80vh, 700px)', pointerEvents: 'none' }}><StaggeredMenu position={portfolio.effects.staggeredMenu.position} logoUrl={portfolio.navbar.logoType === 'image' ? portfolio.navbar.logo : ''} menuButtonColor={theme.colors.text} openMenuButtonColor={theme.colors.text} accentColor={theme.colors.primary} displaySocials={false} items={sectionsToShow.filter(section => section.type !== 'hero' && section.type !== 'footer' && section.type !== 'navbar').map(section => ({ label: ('title' in section && section.title) || section.type, link: '#section-' + section.id }))} onItemClick={(item: { link?: string }, event: React.MouseEvent) => { if (item.link?.startsWith('#')) { event.preventDefault(); resolveAnchorTarget(item.link)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }} /></div></div> : portfolio.effects?.cardNav?.enabled ? <div className="sticky top-0 z-50"><CardNav logo={portfolio.navbar.logoType === 'image' && portfolio.navbar.logo ? portfolio.navbar.logo : <span>{portfolio.navbar.logo || 'Portfolio'}</span>} items={sectionsToShow.filter(section => section.type !== 'hero' && section.type !== 'footer' && section.type !== 'navbar').map(section => ({ label: ('title' in section && section.title) || section.type, links: [{ label: 'View section', href: '#section-' + section.id }] }))} cardEffect={portfolio.effects.cardNav.cardEffect} accentColor={theme.colors.primary} theme={isLightColor(String(theme.colors.background || '')) ? 'light' : 'dark'} onLinkClick={(link: { href?: string }, _item: unknown, event: React.MouseEvent) => { if (link.href?.startsWith('#')) { event.preventDefault(); resolveAnchorTarget(link.href)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }} /></div> : portfolio.effects?.pillNav?.enabled ? <div className="sticky top-0 z-50 flex justify-center px-4 pt-4"><PillNav logo={portfolio.navbar.logoType === 'image' && portfolio.navbar.logo ? portfolio.navbar.logo : <span>{portfolio.navbar.logo || 'P'}</span>} logoAlt={portfolio.navbar.logo || 'Portfolio'} items={sectionsToShow.filter(section => section.type !== 'hero' && section.type !== 'footer' && section.type !== 'navbar').map(section => ({ label: ('title' in section && section.title) || section.type, href: '#section-' + section.id }))} layout={portfolio.effects.pillNav.layout} hoverEffect={portfolio.effects.pillNav.hoverEffect} highlightColor={theme.colors.primary} theme={isLightColor(String(theme.colors.background || '')) ? 'light' : 'dark'} onItemClick={(item, _index, event) => { if (item.href?.startsWith('#')) { event.preventDefault(); resolveAnchorTarget(item.href)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }} /></div> : <Navbar theme={theme} sections={sectionsToShow} />}
      {/* Pinned Nav Bar: zero-height sticky anchor, so the bar overlays the content without shifting it */}
      {stickyNavBar && !portfolio.effects?.cardNav?.enabled && !portfolio.effects?.pillNav?.enabled && !portfolio.effects?.staggeredMenu?.enabled && (
        <div className="sticky top-0 z-40 h-0">
          <div
            className="absolute inset-x-0 top-0"
            style={{
              transform: navHidden ? 'translateY(-100%)' : 'none',
              transition: 'transform 300ms ease',
              pointerEvents: navHidden ? 'none' : undefined,
            }}
          >
            <NavBarPreview section={stickyNavBar} theme={theme} />
          </div>
        </div>
      )}
      {portfolio.effects?.folder?.enabled && <div className="relative z-10 flex justify-center p-10"><Folder label="Sections" color={portfolio.effects.folder.color} mode={portfolio.effects.folder.mode} items={sectionsToShow.filter(section => section.type !== 'hero' && section.type !== 'footer' && section.type !== 'navbar').slice(0, 6).map(section => ({ title: ('title' in section && section.title) || section.type, sectionId: section.id }))} draggable={false} zoomOnClick={false} onItemClick={(item: { sectionId?: string }) => resolveAnchorTarget('#section-' + item.sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })} /></div>}
      {/* Interactive Effects — only in preview mode */}

      {/* Star Border CTA: a floating button with a star of light orbiting
          its border (trail, sparkle, hover lap / brighten / reveal, click
          pulse). The dark/light theme
          follows the page background and empty color fields keep the
          upstream theme defaults. */}
      {starBorderFx && (
        <div
          className={`fixed bottom-8 z-[200] ${
            starBorderFx.position === 'bottom-right' ? 'right-6' : starBorderFx.position === 'bottom-left' ? 'left-6' : 'left-1/2 -translate-x-1/2'
          }`}
        >
          <StarBorder
            as="a"
            href={starBorderFx.link}
            theme={isLightColor(String(theme?.colors?.background || '')) ? 'light' : 'dark'}
            color={starBorderFx.color || undefined}
            trailColor={starBorderFx.trailColor || undefined}
            backgroundColor={starBorderFx.backgroundColor || undefined}
            textColor={starBorderFx.textColor || undefined}
            borderColor={starBorderFx.borderColor || undefined}
            duration={starBorderFx.duration}
            direction={starBorderFx.direction}
            stars={starBorderFx.stars}
            trailLength={starBorderFx.trailLength}
            thickness={starBorderFx.thickness}
            radius={starBorderFx.radius}
            glow={starBorderFx.glow}
            sparkle={starBorderFx.sparkle}
            hover={starBorderFx.hover}
            clickPulse={starBorderFx.clickPulse}
            onClick={(event: React.MouseEvent) => {
              event.preventDefault();
              if (starBorderFx.link.startsWith('#')) {
                resolveAnchorTarget(starBorderFx.link)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              } else if (starBorderFx.link) {
                window.open(starBorderFx.link, '_blank', 'noopener,noreferrer');
              }
            }}
          >
            {starBorderFx.text}
          </StarBorder>
        </div>
      )}
      {/* Specular CTA Button: a glass button whose WebGL2 rim light hugs the
          nearest point of the edge to the cursor, brightens as the pointer
          approaches, flashes on press and can keep circling while idle.
          Anchored like the other floating CTAs; empty color fields follow the
          page theme. Without WebGL2 the button still renders as plain glass. */}
      {specularFx && (
        <div
          className={`fixed bottom-8 z-[200] ${
            specularFx.position === 'bottom-right' ? 'right-6' : specularFx.position === 'bottom-left' ? 'left-6' : 'left-1/2 -translate-x-1/2'
          }`}
        >
          <SpecularButton
            size={specularFx.size}
            radius={specularFx.radius}
            tint={specularFx.tint || (isLightColor(String(theme?.colors?.background || '')) ? '#000000' : '#ffffff')}
            tintOpacity={specularFx.tintOpacity}
            blur={specularFx.blur}
            textColor={specularFx.textColor || (isLightColor(String(theme?.colors?.background || '')) ? '#18181b' : '#f5f5f5')}
            lineColor={specularFx.lineColor || (isLightColor(String(theme?.colors?.background || '')) ? '#18181b' : '#ffffff')}
            baseColor={specularFx.baseColor || (isLightColor(String(theme?.colors?.background || '')) ? '#a1a1aa' : '#525252')}
            intensity={specularFx.intensity}
            idleIntensity={specularFx.idleIntensity}
            shineSize={specularFx.shineSize}
            shineFade={specularFx.shineFade}
            thickness={specularFx.thickness}
            glow={specularFx.glow}
            speed={specularFx.speed}
            followMouse={specularFx.followMouse}
            proximity={specularFx.proximity}
            autoAnimate={specularFx.autoAnimate}
            onClick={() => {
              if (specularFx.link.startsWith('#')) {
                resolveAnchorTarget(specularFx.link)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              } else if (specularFx.link) {
                window.open(specularFx.link, '_blank', 'noopener,noreferrer');
              }
            }}
          >
            {specularFx.text}
          </SpecularButton>
        </div>
      )}
      {/* Page-level cursor swarm — flows over the whole preview while the
          pointer moves. targets="" disables the hover-ring feature: the
          pointer-events-none overlay never contains the page's buttons. */}
      {isPreview && effects?.swarmCursor?.enabled && (
        <SwarmCursor
          count={effects.swarmCursor.count}
          size={effects.swarmCursor.size}
          spread={effects.swarmCursor.spread}
          speed={effects.swarmCursor.speed}
          swirl={effects.swarmCursor.swirl}
          tail={effects.swarmCursor.tail}
          color={effects.swarmCursor.color || (isLightColor(String(theme?.colors?.background || '')) ? '#18181b' : '#ffffff')}
          accentColor={effects.swarmCursor.accentColor}
          idle={effects.swarmCursor.idle}
          clickEffect={effects.swarmCursor.clickEffect}
          hideCursor={effects.swarmCursor.hideCursor}
          targets=""
          lightMode={isLightColor(String(theme?.colors?.background || ''))}
          style={{ position: 'fixed', inset: 0, zIndex: 5, pointerEvents: 'none' }}
        />
      )}
      {/* Target Cursor: springy bracket reticle that locks onto the plain
          gallery tiles marked with .cursor-target in the gallery grids. */}
      {targetCursorFx && (
        <TargetCursor
          cursorColor={targetCursorFx.color || (isLightColor(String(theme?.colors?.background || '')) ? '#18181b' : '#ffffff')}
          cursorColorOnTarget={targetCursorFx.colorOnTarget || undefined}
          spinDuration={targetCursorFx.spinDuration}
          parallaxOn={targetCursorFx.parallax}
          hideDefaultCursor={targetCursorFx.hideCursor}
          showLabel
        />
      )}
      {/* Ghost Cursor: smoke trail behind the pointer. The canvas fills the
          viewport; glow (dark) vs ink (light) follows the page background. */}
      {ghostCursorFx && (
        <GhostCursor
          color={ghostCursorFx.color || '#B497CF'}
          size={ghostCursorFx.size}
          trailLength={ghostCursorFx.trailLength}
          inertia={ghostCursorFx.inertia}
          turbulence={ghostCursorFx.turbulence}
          drift={ghostCursorFx.drift}
          clickPuff={ghostCursorFx.clickPuff}
          intro={ghostCursorFx.intro}
          theme={isLightColor(String(theme?.colors?.background || '')) ? 'light' : 'dark'}
          zIndex={4}
          style={{ position: 'fixed', inset: 0 }}
        />
      )}
      {gradualBlurFx && <GradualBlurPreview effect={gradualBlurFx} />}
      {/* Click Spark: bursts of sparks at every click inside the preview.
          Mounted as an inert fixed layer; clicks are detected on the preview
          root above and forwarded through the component's spark() handle. */}
      {clickSparkFx && (
        <ClickSpark
          ref={clickSparkRef}
          sparkColor={clickSparkFx.color || (isLightColor(String(theme?.colors?.background || '')) ? '#18181b' : '#ffffff')}
          shape={clickSparkFx.shape}
          sparkCount={clickSparkFx.sparkCount}
          sparkRadius={clickSparkFx.sparkRadius}
          duration={clickSparkFx.duration}
          easing={clickSparkFx.easing}
          glow={clickSparkFx.glow}
          ring={clickSparkFx.ring}
          style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 3 }}
        />
      )}
      {/* Blob Cursor: a Three.js liquid blob that replaces the pointer — a
          gooey head with a physics tail, drips on fast moves and droplet
          splashes on click. A full-page cursor layer (mutually exclusive
          with Swarm / Target / Ghost / Splash via the store). The root
          layer is pointer-transparent and listens on window; with
          hideCursor the preview container's cursor is hidden so the blob
          becomes the pointer. */}
      {blobCursorFx && (
        <BlobCursor
          material={blobCursorFx.material}
          color={blobCursorFx.color}
          blend={blobCursorFx.blend}
          size={blobCursorFx.size}
          morph={blobCursorFx.morph}
          morphSpeed={blobCursorFx.morphSpeed}
          depth={blobCursorFx.depth}
          trail={blobCursorFx.trail}
          lag={blobCursorFx.lag}
          goo={blobCursorFx.goo}
          stretch={blobCursorFx.stretch}
          wobble={blobCursorFx.wobble}
          drip={blobCursorFx.drip}
          splash={blobCursorFx.splash}
          splashCount={blobCursorFx.splashCount}
          splashSpeed={blobCursorFx.splashSpeed}
          splashSize={blobCursorFx.splashSize}
          splashGravity={blobCursorFx.splashGravity}
          regrow={blobCursorFx.regrow}
          shine={blobCursorFx.shine}
          shadow={blobCursorFx.shadow}
          hideCursor={blobCursorFx.hideCursor}
          style={{ position: 'fixed', inset: 0, zIndex: 4 }}
        />
      )}
      {/* Splash Cursor: fluid-style ink strokes that trail the pointer,
          swirl into eddies and burst on click. A full-page cursor layer
          (mutually exclusive with Swarm / Target / Ghost / Blob via the store);
          absorbing ink on light pages, glowing ink on dark ones. */}
      {splashCursorFx && (
        <SplashCursor
          rainbow={splashCursorFx.rainbow}
          colorSpeed={splashCursorFx.colorSpeed}
          intensity={splashCursorFx.intensity}
          size={splashCursorFx.size}
          force={splashCursorFx.force}
          swirl={splashCursorFx.swirl}
          trail={splashCursorFx.trail}
          momentum={splashCursorFx.momentum}
          shading={splashCursorFx.shading}
          glow={splashCursorFx.glow}
          quality={splashCursorFx.quality}
          clickSplash={splashCursorFx.clickSplash}
          intro={splashCursorFx.intro}
          theme={isLightColor(String(theme?.colors?.background || '')) ? 'light' : 'dark'}
          zIndex={4}
        />
      )}
      {/* Sticker Peel: a draggable die-cut sticker floating over the page.
          The fixed wrapper covers the viewport but never blocks clicks;
          only the sticker itself is interactive (it drags and throws
          within this wrapper's bounds). */}
      {stickerPeelFx && (
        <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 3 }}>
          <StickerPeel
            imageSrc={stickerPeelFx.imageSrc}
            width={stickerPeelFx.width}
            rotate={stickerPeelFx.rotate}
            finish={stickerPeelFx.finish}
            peelBackHoverPct={stickerPeelFx.peelBackHoverPct}
            peelBackActivePct={stickerPeelFx.peelBackActivePct}
            curlRadius={stickerPeelFx.curlRadius}
            backColor={stickerPeelFx.backColor}
            lightingIntensity={stickerPeelFx.lightingIntensity}
            shadowIntensity={stickerPeelFx.shadowIntensity}
            draggable={stickerPeelFx.draggable}
            followPointer={stickerPeelFx.followPointer}
            intro={stickerPeelFx.intro}
          />
        </div>
      )}
      {/* Holo Card: one portfolio image rendered as a collectible
          holographic trading card, fixed to a viewport corner. The outer
          wrapper never blocks clicks; only the card itself takes the
          pointer (tilt, light sweep, and the flip when a back image is
          set). Needs WebGL2 - without it the plain image shows. */}
      {holoCardFx && (
        <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 3 }}>
          <div
            style={{
              position: 'absolute',
              pointerEvents: 'auto',
              ...(holoCardFx.position === 'top-left'
                ? { top: 24, left: 24 }
                : holoCardFx.position === 'bottom-left'
                  ? { bottom: 24, left: 24 }
                  : holoCardFx.position === 'bottom-right'
                    ? { bottom: 24, right: 24 }
                    : { top: 24, right: 24 })
            }}
          >
            <HoloCard
              image={holoCardFx.imageSrc}
              backImage={(holoCardFx.backImage || '').trim() || undefined}
              alt={holoCardFx.alt}
              preset={holoCardFx.preset}
              foilColor={holoCardFx.foilColor}
              intensity={holoCardFx.intensity}
              scale={holoCardFx.scale}
              edgeSparkle={holoCardFx.edgeSparkle}
              frame={holoCardFx.frame}
              glare={holoCardFx.glare}
              width={holoCardFx.width}
              radius={holoCardFx.radius}
              tiltMax={holoCardFx.tiltMax}
              hoverScale={holoCardFx.hoverScale}
              idle={holoCardFx.idle}
              shadow={holoCardFx.shadow}
            />
          </div>
        </div>
      )}
      {/* Cubes: a full-page grid of cursor-tilting cubes. Fixed and
          pointer-transparent; faces default to the page background for the
          cut-out look, edges to ink/white, and page clicks are forwarded to
          the component's ring ripple (see the forwarding effect above). */}
      {cubesFx && (
        <div ref={cubesWrapRef} style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 3 }}>
          <Cubes
            gridSize={cubesFx.gridSize}
            gap={cubesFx.gap}
            faceColor={cubesFx.faceColor || String(theme?.colors?.background || '#0a0a0a')}
            edgeColor={cubesFx.edgeColor || (isLightColor(String(theme?.colors?.background || '')) ? '#18181b' : '#ffffff')}
            edgeWidth={cubesFx.edgeWidth}
            edgeStyle={cubesFx.edgeStyle}
            faceOpacity={cubesFx.faceOpacity}
            shading={cubesFx.shading}
            maxAngle={cubesFx.maxAngle}
            radius={cubesFx.radius}
            speed={cubesFx.speed}
            bounce={cubesFx.bounce}
            brush={cubesFx.brush}
            perspective={cubesFx.perspective}
            autoAnimate={cubesFx.autoAnimate}
            rippleOnClick={cubesFx.rippleOnClick}
            rippleColor={cubesFx.rippleColor || (isLightColor(String(theme?.colors?.background || '')) ? '#18181b' : '#ffffff')}
            rippleSpeed={cubesFx.rippleSpeed}
            intro={cubesFx.intro}
          />
        </div>
      )}
      {/* MetaBalls: a gooey metaball field covering the whole page. Fixed and
          pointer-transparent — the component tracks the pointer and clicks via
          window listeners, so its cursor blob works across the entire page.
          Always rendered transparent; the upstream black-background mode
          would cover the portfolio. */}
      {metaBallsFx && (
        <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 3 }}>
          <MetaBalls
            color={metaBallsFx.color || (isLightColor(String(theme?.colors?.background || '')) ? '#18181b' : '#ffffff')}
            cursorBallColor={metaBallsFx.cursorBallColor || metaBallsFx.color || (isLightColor(String(theme?.colors?.background || '')) ? '#18181b' : '#ffffff')}
            variant={metaBallsFx.variant}
            motion={metaBallsFx.motion}
            speed={metaBallsFx.speed}
            animationSize={metaBallsFx.animationSize}
            ballCount={metaBallsFx.ballCount}
            clumpFactor={metaBallsFx.clumpFactor}
            gooeyness={metaBallsFx.gooeyness}
            stickiness={metaBallsFx.stickiness}
            stretch={metaBallsFx.stretch}
            wobble={metaBallsFx.wobble}
            cursorBallSize={metaBallsFx.cursorBallSize}
            hoverSmoothness={metaBallsFx.hoverSmoothness}
            clickBurst={metaBallsFx.clickBurst}
            lineWidth={metaBallsFx.lineWidth}
            rings={metaBallsFx.rings}
            intro={metaBallsFx.intro}
            enableTransparency
          />
        </div>
      )}
      {/* Cursor Grid: a pointer-reactive grid painted over the whole page.
          The WebGL canvas is pointer-events-none and the component listens on
          window, so this fixed overlay watches the cursor from underneath the
          content without ever blocking a click. */}
      {isPreview && effects?.cursorGrid?.enabled && (
        <CursorGrid
          color={effects.cursorGrid.color || undefined}
          gridColor={effects.cursorGrid.gridColor || undefined}
          gridStyle={effects.cursorGrid.gridStyle}
          highlight={effects.cursorGrid.highlight}
          falloff={effects.cursorGrid.falloff}
          cellSize={effects.cursorGrid.cellSize}
          radius={effects.cursorGrid.radius}
          lineWidth={effects.cursorGrid.lineWidth}
          cellGap={effects.cursorGrid.cellGap}
          cellRadius={effects.cursorGrid.cellRadius}
          holdTime={effects.cursorGrid.holdTime}
          fadeDuration={effects.cursorGrid.fadeDuration}
          pulseSpeed={effects.cursorGrid.pulseSpeed}
          maxOpacity={effects.cursorGrid.maxOpacity}
          fillOpacity={effects.cursorGrid.fillOpacity}
          gridOpacity={effects.cursorGrid.gridOpacity}
          spotlight={effects.cursorGrid.spotlight}
          ambient={effects.cursorGrid.ambient}
          edgeFade={effects.cursorGrid.edgeFade}
          clickPulse={effects.cursorGrid.clickPulse}
          intro={effects.cursorGrid.intro}
          lightMode={isLightColor(String(theme?.colors?.background || ''))}
          style={{ position: 'fixed', inset: 0, zIndex: 5, pointerEvents: 'none' }}
        />
      )}
      {/* Halftone press stage: one canvas repositions over the avatar or
          gallery photo the cursor is on (photos are marked with
          data-halftone-src via halftonePhotoAttrs). */}
      {halftonePhotoActive && (
        <HalftoneStage
          effect={halftonePress!}
          fallbackInk={halftoneInk}
          fallbackPaper={halftonePaper}
          containerRef={containerRef}
        />
      )}

      {heroSection?.heroGlowCursor && <div aria-hidden="true" className="pointer-events-none fixed inset-0" style={{ zIndex: 5 }}><VisualEffect effect="glowCursor" color={heroSection.heroGlowCursorColor || String(theme.colors.accent || '#5f8bff')} light={isLightColor(String(theme.colors.background || ''))} /></div>}

      {/* A hero video, if any, is painted once inside the page wrapper below */}
      {/* Overlay is now applied to the wrapper div for consistent coverage */}
      <div ref={backgroundRef} style={{
        minHeight: '100vh',
        position: 'relative',
        paddingBottom: PAGE_BOTTOM_SPACE,
        // Keeps the switching-background reel (zIndex: -1) inside this wrapper's
        // stacking context: it paints above the wrapper's own background but
        // below every section that scrolls over it.
        isolation: 'isolate' as const,
        ...(colorShiftActive || isSequenceBackground || !heroBgOnPage ? {} : heroSection?.backgroundType === 'gradient' || heroSection?.backgroundType === 'color' ? { background: heroSection.backgroundValue } : {}),
        ...(colorShiftActive || isSequenceBackground || !heroBgOnPage || heroSection?.backgroundType === 'video' ? {} : heroSection?.backgroundType === 'image' && !heroSection.parallaxEnabled && !scrollExpandActive ? { backgroundImage: `url(${heroSection.backgroundValue})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' } : {}),
        ...(colorShiftActive || isSequenceBackground || !heroBgOnPage || scrollExpandActive || !heroSection?.backgroundOverlayOpacity || (heroSection.backgroundType !== 'image' && heroSection.backgroundType !== 'video') ? {} : { boxShadow: `inset 0 0 0 10000px rgba(0,0,0,${heroSection.backgroundOverlayOpacity / 100})` })
      }}>
        {effects?.modelBackground?.enabled && effects.modelBackground.url && <div aria-hidden="true" className="pointer-events-none" style={{ position: 'sticky', top: 0, height: '100vh', marginBottom: '-100vh', zIndex: -1 }}><ModelBackground url={effects.modelBackground.url} autoRotate={effects.modelBackground.autoRotate} /></div>}
        {heroSection?.ditherVeilBackground?.enabled && heroSection.ditherVeilBackground.src && <RippleBackground><VisualEffect effect="ditherVeil" src={heroSection.ditherVeilBackground.src} page /></RippleBackground>}
        {heroSection?.heroCrystalizedBall && <div aria-hidden="true" className="pointer-events-none fixed inset-0" style={{ zIndex: -1 }}><VisualEffect effect="crystalizedBall" color={String(theme.colors.accent || '#8b5cf6')} light={isLightColor(String(theme.colors.background || ''))} /></div>}
        {heroSection?.maskedHeadingBackground?.enabled && heroSection.maskedHeadingBackground.src && (
          <div aria-hidden="true" className="pointer-events-none fixed inset-0 flex items-center justify-center px-8" style={{ zIndex: -1 }}>
            <MaskedHeading text={heroSection.maskedHeadingBackground.text || 'Your story'} src={heroSection.maskedHeadingBackground.src} mediaType={heroSection.maskedHeadingBackground.mediaType || 'image'} reveal="fade" trigger="mount" style={{ opacity: 0.5 }} />
          </div>
        )}
        {heroSection?.particleTextBackground?.enabled && (
          <div aria-hidden="true" className="pointer-events-none fixed inset-0" style={{ zIndex: -1, color: theme.colors.text, opacity: 0.45 }}>
            <ParticleText text={heroSection.particleTextBackground.text || 'Your story'} highlightColor={theme.colors.accent || '#8b5cf6'} pointerRepel={0} clickBurst={false} />
          </div>
        )}
        {colorShiftActive && effects?.mouseColorShift && (
          <MouseColorShift containerRef={containerRef} startColor={effects.mouseColorShift.startColor} endColor={effects.mouseColorShift.endColor} intensity={effects.mouseColorShift.intensity} />
        )}
        {isSequenceBackground && (
          <PageBackgroundBackdrop
            scenes={pageBgScenes}
            transition={pageBgTransition}
            advance={pageBgAdvance}
            interval={pageBgInterval}
            containerRef={containerRef}
          />
        )}
        {!colorShiftActive && !isSequenceBackground && heroBgOnPage && heroSection?.backgroundType === 'video' && heroSection.backgroundValue && <video src={heroSection.backgroundValue} autoPlay muted loop playsInline className="pointer-events-none absolute inset-0 h-full w-full object-cover" style={{ zIndex: 0 }} />}
        {!colorShiftActive && !isSequenceBackground && effects?.ghostFibers?.enabled && <div className="pointer-events-none fixed inset-0" style={{ zIndex: -1 }}><GhostFibers glowColor={effects.ghostFibers.color} lightMode={isLightColor(String(theme?.colors?.background || ''))} /></div>}
        {!colorShiftActive && !isSequenceBackground && effects?.sideRays?.enabled && <HeroSideRays containerRef={containerRef} color1={effects.sideRays.color1} color2={effects.sideRays.color2} light={isLightColor(String(theme?.colors?.background || ''))} />}
        {!colorShiftActive && !isSequenceBackground && effects?.lightRays?.enabled && <HeroLightRays containerRef={containerRef} color={effects.lightRays.color} origin={effects.lightRays.origin} light={isLightColor(String(theme?.colors?.background || ''))} />}
        {!colorShiftActive && !isSequenceBackground && effects?.galaxy?.enabled && <HeroGalaxy containerRef={containerRef} color={effects.galaxy.color} light={isLightColor(String(theme?.colors?.background || ''))} />}
        {!colorShiftActive && !isSequenceBackground && effects?.hyperspeed?.enabled && <HeroHyperspeed containerRef={containerRef} color={effects.hyperspeed.color} light={isLightColor(String(theme?.colors?.background || ''))} />}
        {!colorShiftActive && !isSequenceBackground && effects?.vortex?.enabled && <HeroVortex containerRef={containerRef} speed={effects.vortex.speed} colors={{ primary: theme.colors.primary || '#896abd', accent: theme.colors.accent || '#a855f7', secondary: theme.colors.secondary || '#cbb4f5', text: theme.colors.text || '#ffffff' }} />}
        {!colorShiftActive && !isSequenceBackground && effects?.wavyBackground?.enabled && <HeroWavyBackground containerRef={containerRef} speed={effects.wavyBackground.speed} colors={{ primary: theme.colors.primary || '#896abd', accent: theme.colors.accent || '#a855f7', secondary: theme.colors.secondary || '#cbb4f5', text: theme.colors.text || '#ffffff' }} />}
        {!colorShiftActive && !isSequenceBackground && effects?.noiseBackground?.enabled && <HeroNoiseBackground containerRef={containerRef} speed={effects.noiseBackground.speed} grain={effects.noiseBackground.grain} colors={{ primary: theme.colors.primary || '#896abd', accent: theme.colors.accent || '#a855f7', secondary: theme.colors.secondary || '#cbb4f5', text: theme.colors.text || '#ffffff' }} />}
        {/* Line Spiral: a WebGL2 tunnel of winding glowing lines as a living hero
            background, painted in the same negative-z slot the background reel and the
            ripple canvas use inside the isolated wrapper - above the hero background,
            below every section, and only visible where sections stay transparent. */}
        {!colorShiftActive && heroSection?.heroLineSpiral && !isSequenceBackground && (
          <div className="pointer-events-none fixed inset-0" style={{ zIndex: -1 }}>
            <HeroLineSpiral theme={theme} light={isLightColor(String(theme?.colors?.background || ''))} />
          </div>
        )}
        {/* Neon Glyphs: tilted planes of glowing, scrambling glyphs as a living hero
            background - the sibling of the Line Spiral for the same negative-z slot, so it
            stays hidden while the spiral is on. */}
        {!colorShiftActive && heroSection?.heroNeonGlyphs && !heroSection.heroLineSpiral && !isSequenceBackground && (
          <div className="pointer-events-none fixed inset-0" style={{ zIndex: -1 }}>
            <HeroNeonGlyphs theme={theme} light={isLightColor(String(theme?.colors?.background || ''))} />
          </div>
        )}
        {/* Holo Mosaic: a wall of holographic tiles diffracting a drifting light into spectral
            bands - the third sibling for the same negative-z slot, so it stays hidden while
            the spiral or the glyph planes are on. */}
        {!colorShiftActive && heroSection?.heroHoloMosaic && !heroSection.heroLineSpiral && !heroSection.heroNeonGlyphs && !isSequenceBackground && (
          <div className="pointer-events-none fixed inset-0" style={{ zIndex: -1 }}>
            <HeroHoloMosaic theme={theme} light={isLightColor(String(theme?.colors?.background || ''))} />
          </div>
        )}
        {/* Gradient ASCII: a field of characters sampling a drifting gradient of light - the
            fourth sibling for the same negative-z slot, so it stays hidden while any of the
            other hero backgrounds is on. */}
        {!colorShiftActive && heroSection?.heroGradientAscii && !heroSection.heroLineSpiral && !heroSection.heroNeonGlyphs && !heroSection.heroHoloMosaic && !isSequenceBackground && (
          <div className="pointer-events-none fixed inset-0" style={{ zIndex: -1 }}>
            <HeroGradientAscii theme={theme} light={isLightColor(String(theme?.colors?.background || ''))} />
          </div>
        )}
        {/* Flux Lines: a fluid field of glowing palette-blended lines - the fifth sibling for
            the same negative-z slot, so it stays hidden while any of the other hero
            backgrounds is on. */}
        {!colorShiftActive && heroSection?.heroFluxLines && !heroSection.heroLineSpiral && !heroSection.heroNeonGlyphs && !heroSection.heroHoloMosaic && !heroSection.heroGradientAscii && !isSequenceBackground && (
          <div className="pointer-events-none fixed inset-0" style={{ zIndex: -1 }}>
            <HeroFluxLines theme={theme} light={isLightColor(String(theme?.colors?.background || ''))} />
          </div>
        )}
        {/* Aero Shards: flowing ribbons of glassy WebGPU shards catching light - the sixth
            sibling for the same negative-z slot, so it stays hidden while any of the other
            hero backgrounds is on. */}
        {!colorShiftActive && heroSection?.heroAeroShards && !heroSection.heroLineSpiral && !heroSection.heroNeonGlyphs && !heroSection.heroHoloMosaic && !heroSection.heroGradientAscii && !heroSection.heroFluxLines && !isSequenceBackground && (
          <div className="pointer-events-none fixed inset-0" style={{ zIndex: -1 }}>
            <HeroAeroShards theme={theme} light={isLightColor(String(theme?.colors?.background || ''))} />
          </div>
        )}
        {!colorShiftActive && heroSection?.heroSilk && !heroSection.heroLineSpiral && !heroSection.heroNeonGlyphs && !heroSection.heroHoloMosaic && !heroSection.heroGradientAscii && !heroSection.heroFluxLines && !heroSection.heroAeroShards && !isSequenceBackground && (
          <HeroSilk containerRef={containerRef} color={String(theme?.colors?.primary || '#7B7481')} light={isLightColor(String(theme?.colors?.background || ''))} />
        )}
        {/* Lightfall: a tunnel of light streaks plunging from a glowing sky - the eighth
            sibling for the same negative-z slot, so it stays hidden while any of the other
            hero backgrounds is on. */}
        {heroSection?.heroLightfall && !heroSection.heroLineSpiral && !heroSection.heroNeonGlyphs && !heroSection.heroHoloMosaic && !heroSection.heroGradientAscii && !heroSection.heroFluxLines && !heroSection.heroAeroShards && !heroSection.heroSilk && !isSequenceBackground && (
          <div className="pointer-events-none fixed inset-0" style={{ zIndex: -1 }}>
            <HeroLightfall theme={theme} light={isLightColor(String(theme?.colors?.background || ''))} />
          </div>
        )}
        {/* Antigravity: a magnetic ring of orbiting particles in the site
            palette gathers around the cursor, behind every section (same
            negative-z slot the other hero backgrounds use). Only visible where
            sections stay transparent. */}
        {heroSection?.heroAntigravity && !heroSection.heroLineSpiral && !heroSection.heroNeonGlyphs && !heroSection.heroHoloMosaic && !heroSection.heroGradientAscii && !heroSection.heroFluxLines && !heroSection.heroAeroShards && !heroSection.heroSilk && !heroSection.heroLightfall && !isSequenceBackground && (
          <div className="pointer-events-none fixed inset-0" style={{ zIndex: -1 }}>
            <HeroAntigravity theme={theme} light={isLightColor(String(theme?.colors?.background || ''))} />
          </div>
        )}
        {/* Aurora: curtains of northern-light glow in the site palette drift
            along the hero's top edge, behind every section (same negative-z
            slot the other hero backgrounds use). Only visible where sections
            stay transparent. */}
        {heroSection?.heroAurora && !heroSection.heroLineSpiral && !heroSection.heroNeonGlyphs && !heroSection.heroHoloMosaic && !heroSection.heroGradientAscii && !heroSection.heroFluxLines && !heroSection.heroAeroShards && !heroSection.heroSilk && !heroSection.heroLightfall && !heroSection.heroAntigravity && !isSequenceBackground && (
          <div className="pointer-events-none fixed inset-0" style={{ zIndex: -1 }}>
            <HeroAurora theme={theme} light={isLightColor(String(theme?.colors?.background || ''))} />
          </div>
        )}
        {heroSection?.heroParticles && !heroSection.heroLineSpiral && !heroSection.heroNeonGlyphs && !heroSection.heroHoloMosaic && !heroSection.heroGradientAscii && !heroSection.heroFluxLines && !heroSection.heroAeroShards && !heroSection.heroSilk && !heroSection.heroLightfall && !heroSection.heroAntigravity && !heroSection.heroAurora && !isSequenceBackground && (
          <div className="pointer-events-none fixed inset-0" style={{ zIndex: -1 }}>
            <HeroParticles theme={theme} light={isLightColor(String(theme?.colors?.background || ''))} />
          </div>
        )}
        {heroSection?.heroLightning && !heroSection.heroLineSpiral && !heroSection.heroNeonGlyphs && !heroSection.heroHoloMosaic && !heroSection.heroGradientAscii && !heroSection.heroFluxLines && !heroSection.heroAeroShards && !heroSection.heroSilk && !heroSection.heroLightfall && !heroSection.heroAntigravity && !heroSection.heroAurora && !heroSection.heroParticles && !isSequenceBackground && (
          <div className="pointer-events-none fixed inset-0" style={{ zIndex: -1 }}>
            <HeroLightning theme={theme} light={isLightColor(String(theme?.colors?.background || ''))} />
          </div>
        )}
        {strandsFx && strandsFx.scope !== 'section' && (
          <RippleBackground><LightOrbLayer effect={strandsFx} light={isLightColor(String(theme?.colors?.background || ''))} /></RippleBackground>
        )}
        {/* Ripple Distortion: viewport-sized WebGL canvas painting the hero
            image with pointer-driven ripples, behind every section (same
            negative-z slot the background reel uses inside the isolated
            wrapper). Only visible where sections stay transparent. */}
        {rippleActive && effects?.rippleDistortion && heroSection && (
          <RippleBackground>
            <RippleDistortion
              backgroundRef={backgroundRef}
              src={heroSection.backgroundValue}
              strength={Math.max(0, Math.min(100, effects.rippleDistortion.strength)) / 100}
              swirl={effects.rippleDistortion.swirl}
              rings={effects.rippleDistortion.rings}
              grayscale={false}
              tint={effects.rippleDistortion.tint}
              tintAmount={0}
              trigger={effects.rippleDistortion.trigger}
              quality={effects.rippleDistortion.quality}
            />
            {heroSection.backgroundType === 'image' && heroSection.backgroundOverlayOpacity ? (
              <div className="absolute inset-0" style={{ boxShadow: `inset 0 0 0 10000px rgba(0,0,0,${(heroSection.backgroundOverlayOpacity ?? 0) / 100})` }} />
            ) : null}
          </RippleBackground>
        )}
        {/* Scroll Expand: the hero image as a small rounded frame that expands
            to full bleed with the container's scroll. Rendered in the same
            negative-z slot as the background reel, so sections keep scrolling
            over it; the tall invisible track unpin the sticky stage after its
            hold. Driven by the preview scroll container, not the window. */}
        {scrollExpandActive && effects?.scrollExpand && heroSection && (
          <ScrollExpand
            src={heroSection.backgroundValue}
            alt={heroSection.title || ''}
            startWidth={Math.max(20, Math.min(90, effects.scrollExpand.startWidth))}
            startHeight={Math.max(30, Math.min(95, effects.scrollExpand.startHeight))}
            mediaZoom={Math.max(1, Math.min(2, effects.scrollExpand.mediaZoom))}
            scrollDistance={Math.max(0.4, Math.min(3, effects.scrollExpand.scrollDistance))}
            holdDistance={Math.max(0, Math.min(1, effects.scrollExpand.holdDistance))}
            smoothing={Math.max(0, Math.min(0.4, effects.scrollExpand.smoothing))}
            overlayScrim={heroSection.backgroundOverlayOpacity ? Math.max(0, Math.min(100, heroSection.backgroundOverlayOpacity)) / 100 : 0.45}
            scrollSourceRef={containerRef}
            className="pointer-events-none"
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: 'auto', zIndex: -1 }}
          />
        )}
        {/* Halftone Reveal (background target): the hero image printed as a
            coarse press screen that the cursor wipes away. Occupies the same
            negative-z slot inside the isolated wrapper as the ripple canvas,
            so sections keep scrolling over it; the plain CSS background stays
            painted underneath as the no-WebGL / loading fallback. */}
        {halftoneBgActive && heroSection && (
          <div className="pointer-events-none fixed inset-0" style={{ zIndex: -1 }}>
            <HalftoneReveal
              effect={halftonePress!}
              src={String(heroSection.backgroundValue)}
              fallbackInk={halftoneInk}
              fallbackPaper={halftonePaper}
              scrim={heroSection.backgroundOverlayOpacity ? (
                <div className="absolute inset-0" style={{ boxShadow: `inset 0 0 0 10000px rgba(0,0,0,${(heroSection.backgroundOverlayOpacity ?? 0) / 100})` }} />
              ) : null}
            />
          </div>
        )}
        {previewMode
          ? <StaticPageCanvas sections={pageSections} theme={theme} renderSection={renderPageSection} squishyName={squishyName} cipherName={cipherName} ghostName={ghostName} />
          : <PageFreeFormCanvas sections={pageSections} theme={theme} renderSection={renderPageSection} squishyName={squishyName} cipherName={cipherName} ghostName={ghostName} />}
        {isSequenceBackground && pageBgAdvance === 'scroll' && !previewMode && (
          <BackgroundSwitchMarkers
            scenes={pageBgScenes}
            sectionLabels={sectionsToShow.map((section) => ({
              id: section.id,
              label: (section as { title?: string; name?: string }).title
                || (section as { name?: string }).name
                || section.type,
            }))}
            onChange={updateSceneStart}
          />
        )}
      </div>

    </div>
  );
}

// F11/F19: a placeholder FAQ item is one still showing the default question with no answer.
function isPlaceholderFaqItem(item: { question?: string; answer?: string }): boolean {
  return (item.question ?? '').trim() === 'New Question' && !(item.answer ?? '').trim();
}

// F11: visitors never see an empty category (or one whose items are all placeholders).
// The editor still shows these sections with their empty-state hints.
function hasVisitorContent(section: any): boolean {
  switch (section.type) {
    case 'services': return (section.services ?? []).length > 0;
    case 'process': return (section.steps ?? []).length > 0;
    case 'stats': return (section.stats ?? []).length > 0;
    case 'navbar': return !!section.logoText || (section.links ?? []).length > 0;
    case 'awards': return (section.awards ?? []).length > 0;
    case 'press': return (section.items ?? []).length > 0;
    case 'certifications': return (section.certifications ?? []).length > 0;
    case 'blog': return (section.posts ?? []).length > 0;
    case 'faq': return (section.items ?? []).some((item: any) => !isPlaceholderFaqItem(item));
    default: return true;
  }
}

// The inner renderer: every section type resolves to its preview component.
function SectionRendererContent({ section, theme, onEditProject, useLandingBackground = false, onSelectCategory, squishyName = null, cipherName = null, ghostName = null }: any) {
  const visitorView = usePortfolioStore((s) => s.previewMode);
  if (visitorView && !hasVisitorContent(section)) return null;
  // Hero, About, Experience, Education, Awards, Certifications, and Skills expose their individual fields in free-form mode.
  // Other categories use the same snap canvas for their complete category block.
  if (section.freeFormEnabled && section.type !== 'hero' && section.type !== 'about' && section.type !== 'experience' && section.type !== 'education' && section.type !== 'awards' && section.type !== 'certifications' && section.type !== 'skills') {
    return (
      <GenericFreeFormCategory section={section} theme={theme} onEditProject={onEditProject} />
    );
  }

  switch (section.type) {
    case 'hero': return <HeroPreview section={section} theme={theme} useLandingBackground={useLandingBackground} squishyName={squishyName} cipherName={cipherName} ghostName={ghostName} />;
    case 'about': return <AboutPreview section={section} theme={theme} />;
    case 'projects': return <ProjectsPreview section={section} theme={theme} onEditProject={onEditProject} onSelectCategory={onSelectCategory ? (catName: string | null) => onSelectCategory(section.id, catName) : undefined} />;
    case 'skills': return <SkillsPreview section={section} theme={theme} />;
    case 'experience': return <ExperiencePreview section={section} theme={theme} />;
    case 'education': return <EducationPreview section={section} theme={theme} />;
    case 'testimonials': return <TestimonialsPreview section={section} theme={theme} />;
    case 'contact': return <ContactPreview section={section} theme={theme} />;
    case 'social': return <SocialPreview section={section} theme={theme} />;
    case 'footer': return <FooterPreview section={section} theme={theme} />;
    case 'ctaBanner': return <CTABannerPreview section={section} theme={theme} />;
    case 'services': return <ServicesPreview section={section} theme={theme} />;
    case 'process': return <ProcessPreview section={section} theme={theme} />;
    case 'stats': return <StatsPreview section={section} theme={theme} />;
    case 'navbar': return <NavBarPreview section={section} theme={theme} />;
    case 'awards': return <AwardsPreview section={section} theme={theme} />;
    case 'press': return <PressPreview section={section} theme={theme} />;
    case 'certifications': return <CertificationsPreview section={section} theme={theme} />;
    case 'blog': return <BlogPreview section={section} theme={theme} />;
    case 'faq': return <FAQPreview section={section} theme={theme} />;
    case 'newsletter': return <NewsletterPreview section={section} theme={theme} />;
    default: return null;
  }
}

// Fade Content (React-Bits): section-level entrances. When the effect is on,
// every rendered section is wrapped and fades into view on scroll (or on
// mount). The navbar keeps its normal behavior, and free-form categories skip
// the wrapper so field dragging is never disturbed. The builder preview
// scrolls inside the [data-preview-scroll] container, which is passed as the
// ScrollTrigger scroller; on pages without one the component falls back to the
// window. The static export re-creates this engine in lib/export.ts.
export function SectionRenderer(props: any) {
  return <SectionRendererContent {...props} />;
}

function GenericFreeFormCategory({ section, theme, onEditProject }: { section: PortfolioSection; theme: any; onEditProject?: (project: Project) => void }) {
  const { updateSection, selectElement } = usePortfolioStore();
  const positions = (section as any).elementPositions || {};

  return (
    <FreeFormSection
      sectionId={section.id}
      snapEnabled={section.snapEnabled !== false}
      onElementClick={(key: string) => selectElement(section.id, key)}
      elements={[{
        key: 'categoryContent',
        visible: true,
        position: positions.categoryContent,
        defaultPosition: { x: 50, y: 8 },
        content: (
          <div style={{ width: 'min(1600px, calc(100vw - 48px))' }}>
            <SectionRenderer
              section={{ ...section, freeFormEnabled: false }}
              theme={theme}
              onEditProject={onEditProject}
            />
          </div>
        ),
      }]}
      onPositionChange={(key, position) => updateSection(section.id, {
        elementPositions: { ...positions, [key]: position },
      } as Partial<PortfolioSection>)}
      onBatchPositionChange={(updates) => {
        const newPositions = { ...positions };
        for (const [key, pos] of Object.entries(updates)) newPositions[entryPositionKey(section, key)] = pos;
        updateSection(section.id, { elementPositions: newPositions } as Partial<PortfolioSection>);
      }}
      backgroundStyle={{ backgroundColor: 'transparent' }}
      minHeight="min-h-[115vh]"
    />
  );
}
// ============ PAGE-LEVEL FREE-FORM CANVAS ============

const PAGE_KEY_SEP = '||';

/** Keeps a page-canvas position inside the canvas. Stored values outside 0-100 (from older
 *  drags) would otherwise place a block off the bottom of the page where it can't be reached. */
function clampCanvasPosition(pos: ElementPosition): ElementPosition;
function clampCanvasPosition(pos: ElementPosition | undefined): ElementPosition | undefined;
function clampCanvasPosition(pos: ElementPosition | undefined): ElementPosition | undefined {
  if (!pos) return undefined;
  return { x: Math.max(0, Math.min(100, pos.x)), y: Math.max(0, Math.min(100, pos.y)) };
}

/**
 * One GRID canvas for the WHOLE page (react-grid-layout, 12 columns): every
 * element of every category is a tile that can be dragged anywhere; the grid
 * reflows predictably (vertical compaction), so no tile ever masks another
 * and unrelated tiles never move. Sections are flattened into draggable slots:
 *  - hero        -> background block + one tile per text element
 *  - skills      -> title + one block per skill category
 *  - everything else -> one content block per category / item
 * Grid geometry (x/w/y) is persisted per section in `pageLayout`.
 */
/** Stack-rendered list sections flattened into per-item page slots: a title
 *  slot plus one slot per entry. Grid-rendered sections stay one block, since
 *  their responsive columns track the viewport, not the slot width. */
const FLATTENABLE_SECTIONS: Record<string, { itemsKey: string; width: string; estVh: number }> = {
  education: { itemsKey: 'educations', width: 'min(600px, calc(100vw - 48px))', estVh: 10 },
  experience: { itemsKey: 'experiences', width: 'min(640px, calc(100vw - 48px))', estVh: 14 },
  awards: { itemsKey: 'awards', width: 'min(640px, calc(100vw - 48px))', estVh: 8 },
  certifications: { itemsKey: 'certifications', width: 'min(640px, calc(100vw - 48px))', estVh: 8 },
  press: { itemsKey: 'items', width: 'min(320px, calc(100vw - 48px))', estVh: 6 },
};

/** Sensible default grid width (of 1920 columns ≈ pixels) for a page slot.
 * Tiles are deliberately kept NARROWER than full width: react-grid-layout
 * clamps a tile's x to 0..(COLS - w), so a full-width tile can never be
 * dragged sideways. Any w < COLS gives the tile horizontal freedom.
 * (Values are the old 48-col defaults × 40.) */
function defaultTileCols(sectionType: string, slotKey: string): number {
  // The hero PDF reader needs a much wider box than text elements to be
  // readable, and its own width is a % of the tile. 90% of the canvas keeps it
  // by far the widest tile while leaving a horizontal travel band, so its
  // left/center/right edges can reach the x-magnets (full-width tiles are
  // x-locked and would never paint a vertical snap guide).
  if (sectionType === 'footer') return PAGE_COLS;
  if (sectionType === 'hero') return slotKey === 'avatar' ? 480 : ['pdf', 'galleryImages', 'galleryVideos'].includes(slotKey) ? 1728 : 960;
  if (sectionType === 'skills') return slotKey === 'title' ? 1280 : 960;
  if (slotKey === 'title') return 1280;
  const flat = (FLATTENABLE_SECTIONS as Record<string, { width: string }>)[sectionType];
  if (flat && slotKey.startsWith('item-')) return flat.width.startsWith('min(320') ? 640 : 960;
  return 1920; // whole-section content blocks stay full width (vertical-only)
}

/** The surface a tile's purple card should paint: the section's configured
 * background, or the background a preview paints on its own <section>
 * element (stats is always primary; cta/newsletter use their backgroundType
 * fields). Inside tiles the inner section's own painting is neutralized by
 * the scoped .ff-tile CSS, so this function is the single source of truth
 * for the card color — every element keeps ITS OWN color, with identical
 * card shape + padding. */
/** The hero's own background, painted only behind the hero (backgroundScope === 'section'). */
function heroOwnBackground(hero: HeroSection): React.CSSProperties {
  if (hero.backgroundType === 'gradient' || hero.backgroundType === 'color') return { background: hero.backgroundValue };
  if (hero.backgroundType === 'image' && hero.backgroundValue) {
    return {
      backgroundImage: `url(${hero.backgroundValue})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat',
      ...(hero.backgroundOverlayOpacity ? { boxShadow: `inset 0 0 0 10000px rgba(0,0,0,${hero.backgroundOverlayOpacity / 100})` } : {}),
    };
  }
  return {};
}

function tileBackgroundFor(section: PortfolioSection, theme: any): React.CSSProperties {
  const own = getSectionBackgroundStyle((section as any).sectionBackground, theme);
  if (own && Object.keys(own).length > 0) return own;
  const s = section as any;
  if (section.type === 'stats') return { backgroundColor: theme.colors.primary };
  if (section.type === 'ctaBanner' || section.type === 'newsletter') {
    if (s.backgroundType === 'gradient' || s.backgroundType === 'color') return { background: s.backgroundValue };
    if (s.backgroundType === 'image' && s.backgroundValue) {
      return { backgroundImage: `url(${s.backgroundValue})`, backgroundSize: 'cover', backgroundPosition: 'center' };
    }
  }
  return {};
}

/**
 * Free-placement compactor: no compaction + overlap allowed. Tiles stay
 * exactly where they are dropped (any x, any y — even on top of each other),
 * and dragging one never moves another. This is what turns the grid engine
 * into a true free-form canvas; ↺ Reset rebuilds the tidy stacked layout.
 */
const freePageCompactor: GridCompactor = {
  type: null,
  allowOverlap: true,
  compact: (l) => l,
};

/**
 * INTRINSIC width of a subtree — completely independent of the width the
 * element currently has. Flips the wrapper to width:max-content, reads the
 * box back, and restores the inline styles, all inside one synchronous task
 * (no paint happens between the flip and the restore, so nothing flickers).
 * This is what makes content tiles shrink correctly: leaf-union measurement
 * at the CURRENT box width reports the box back for anything that stretches
 * (progress bars, grid cells, cards), so it can never see the real content
 * width; max-content always can.
 */
/** Shared click handler for every "#..." CTA link. Resolves the target as a
 * published-page element (id="section-<id>"), a data-section-type fallback,
 * or — inside the builder's page canvas — the first tile of the target
 * section (data-tk="<sectionId>||<slot>"), then smooth-scrolls to it.
 * Non-anchor hrefs (http/mailto) are left to the browser. */
function scrollToAnchor(e: { preventDefault(): void }, link: string | undefined) {
  if (!link || !link.startsWith('#') || link.length < 2) return;
  const el = resolveAnchorTarget(link);
  if (!el) return; // malformed/unknown format — default behavior
  e.preventDefault();
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function probeMaxContentWidth(el: HTMLElement): number {
  const prevW = el.style.width;
  const prevMaxW = el.style.maxWidth;
  try {
    el.style.width = 'max-content';
    el.style.maxWidth = 'none';
    return Math.max(0, Math.round(el.getBoundingClientRect().width));
  } catch {
    return 0;
  } finally {
    el.style.width = prevW;
    el.style.maxWidth = prevMaxW;
  }
}

/** A draggable page block rendered as one react-grid-layout tile. */
interface PageTile {
  key: string;          // composite `${sectionId}||${slotKey}`
  sectionId: string;
  slotKey: string;
  content: React.ReactNode;
  estVh: number;
  defaultW: number;
  /** Footer: always spans the full canvas width as a bar (its height hugs its content). */
  fullWidth?: boolean;
  /** Purple card painted on the grid box itself (section background), so
   * every tile on the canvas shows the SAME surface + breathing room. */
  tileBg: React.CSSProperties;
  /** Tile shrinks to the measured width of its content (hero elements,
   * section titles). A snug box maximizes the drag range: RGL clamps a tile's
   * x to 0..(COLS - w), so the narrower the box, the closer to the page edges
   * the element can be dragged. */
  autoW?: boolean;
  static?: boolean;
  /** Timeline entries share one left edge when they have no saved position. */
  alignGroup?: 'experience' | 'education';
}

// Snap-guide helpers for PageFreeFormCanvas: targets are pixel positions
// relative to the canvas container, captured once at drag start.
type SnapTarget = { v: number; lo: number; hi: number; kind: 'element' | 'canvas' | 'guide' };
type SnapLineHit = { axis: 'x' | 'y'; pos: number; start: number; end: number; kind: SnapTarget['kind'] };

// ============ SHARED PAGE TILES ============
// The per-section tiles of the page canvas are built here once, and used by both
// the editor's drag grid (PageFreeFormCanvas) and the read-only renderer
// (StaticPageCanvas) used for published sites and template previews. Both show the
// same content at the same saved positions.

/** Width of the page canvas in grid columns (about one CSS pixel at a 1920px canvas). */
export const PAGE_COLS = 1920;
/** Viewport height assumed before a tile is measured (server render and first paint). */
const PAGE_FALLBACK_VIEWPORT_H = 800;
const PAGE_PAD = 16;
// Extra room under the lowest block on the static page, so the last section (e.g. a
// hero PDF reader) can scroll clear of the bottom edge instead of sitting against it.
const PAGE_BOTTOM_SPACE = 120;
const PAGE_TILE_PAD: readonly [number, number] = [20, 16];
const PAGE_SECTION_CONTENT_MAX = 1152;

/** Builds every page tile (content plus default geometry) for the visible sections. */
export function buildPageTiles(visibleSections: PortfolioSection[], theme: any, renderSection: (section: PortfolioSection) => React.ReactNode, squishyName: ElasticMeshEffect | null = null, cipherName: CipherRevealEffect | null = null, ghostName: GhostTypeEffect | null = null): PageTile[] {
  // Flatten sections into draggable slots with estimated natural heights (vh),
  // used for the default top-to-bottom stacking.
  type Slot = { section: PortfolioSection; key: string; estVh: number; defaultTopVh?: number };
  const slots: Slot[] = [];
  for (const section of visibleSections) {
    if (section.type === 'hero') {
      const hero = section as HeroSection;
      slots.push({ section, key: 'pageHero', estVh: 65 });
      // Flattened hero elements: individually draggable page slots, exactly
      // like the Skills title/categories — free to move anywhere on the page.
      if (hero.showAvatar !== false && hero.avatar) slots.push({ section, key: 'avatar', estVh: 16, defaultTopVh: 8 });
      if (hero.showName !== false && hero.name) slots.push({ section, key: 'name', estVh: 8, defaultTopVh: 26 });
      if (hero.showTitle !== false && hero.title) slots.push({ section, key: 'title', estVh: 5, defaultTopVh: 32 });
      if (hero.showSubtitle !== false && hero.subtitle) slots.push({ section, key: 'subtitle', estVh: 4, defaultTopVh: 37 });
      if (hero.showBio !== false && hero.bio) slots.push({ section, key: 'bio', estVh: 10, defaultTopVh: 42 });
      if (hero.ctaButtons && hero.ctaButtons.length > 0) slots.push({ section, key: 'ctaButtons', estVh: 8, defaultTopVh: 52 });
      if (hero.galleryImages?.length) slots.push({ section, key: 'galleryImages', estVh: 45 });
      if (hero.galleryVideos?.length) slots.push({ section, key: 'galleryVideos', estVh: 45 });
      // PDF reader: its own draggable slot. The compact hero tiles never paint
      // it, so without a dedicated slot an uploaded PDF would never show.
      if (hero.showPdf && pdfSource(hero.pdf?.url)) slots.push({ section, key: 'pdf', estVh: Math.min(70, Math.max(25, Math.round(pdfHeight(hero.pdf?.height) / 12))), defaultTopVh: 62 });
    } else if (section.type === 'skills') {
      const skills = section as SkillsSection;
      if (skills.showTitle !== false) slots.push({ section, key: 'title', estVh: 6 });
      for (const category of [...new Set(skills.skills.map((s) => s.category))]) {
        const count = skills.skills.filter((s) => s.category === category).length;
        slots.push({ section, key: `cat-${category}`, estVh: Math.min(40, 12 + count * 3) });
      }
    } else {
      const flat = FLATTENABLE_SECTIONS[section.type];
      const flatItems = flat ? (((section as any)[flat.itemsKey] as { id: string }[] | undefined) ?? []) : [];
      if (flat && flatItems.length > 0) {
        // One draggable slot per entry — entries move independently of each
        // other and of the section title, anywhere on the page.
        if ((section as any).showTitle !== false) slots.push({ section, key: 'title', estVh: 6 });
        for (const item of flatItems) slots.push({ section, key: `item-${item.id}`, estVh: flat.estVh });
      } else {
        slots.push({ section, key: 'categoryContent', estVh: 45 });
      }
    }
  }

  // Convert the virtual vh stack into % of the estimated canvas height. The
  // canvas measures itself from the lowest element's bottom, so these
  // positions are approximately self-consistent for a fresh (undragged) page.
  let cursorVh = 4;
  const topsVh = slots.map((slot) => {
    if (slot.defaultTopVh !== undefined) return slot.defaultTopVh;
    const top = cursorVh;
    cursorVh += slot.estVh + 2;
    return top;
  });
  const canvasEstVh = cursorVh + 15;

  const elements: FreeFormElement[] = slots.map((slot, index) => {
    const positions = ((slot.section as any).elementPositions || {}) as Record<string, ElementPosition>;
    const position = (key: string) => clampCanvasPosition(positions[key]);
    const defaultPosition: ElementPosition = { x: 50, y: (topsVh[index] / canvasEstVh) * 100 };

    if (slot.section.type === 'hero') {
      const hero = slot.section as HeroSection;
      if (slot.key === 'pageHero') {
        // The hero block now carries only its background, overlay, shapes and
        // gallery — text elements are flattened into their own page slots.
        const backgroundOnly = {
          ...hero,
          showAvatar: false, showName: false, showTitle: false,
          showSubtitle: false, showBio: false, ctaButtons: [],
          showPdf: false,
        } as HeroSection;
        return {
          key: `${hero.id}${PAGE_KEY_SEP}pageHero`,
          visible: true,
          position: position('pageHero'),
          defaultPosition,
          // Pure background layer: never pushed by, and never pushes, other
          // elements — content drags freely over it.
          staticDuringPush: true,
          content: (
            <div style={{ width: '100%' }}>
              <HeroPreview section={backgroundOnly} theme={theme} />
            </div>
          ),
        };
      }
      // Flattened hero text element (avatar/name/title/subtitle/bio/CTAs):
      // rendered in normal flow inside a compact hero with no background, so
      // it drags exactly like the Skills title slot — anywhere on the page,
      // including the very top.
      const isolated = {
        ...hero,
        showAvatar: slot.key === 'avatar',
        showName: slot.key === 'name',
        showTitle: slot.key === 'title',
        showSubtitle: slot.key === 'subtitle',
        showBio: slot.key === 'bio',
        ctaButtons: slot.key === 'ctaButtons' ? hero.ctaButtons : [],
        showPdf: slot.key === 'pdf',
        avatarPosition: undefined, namePosition: undefined, titlePosition: undefined,
        subtitlePosition: undefined, bioPosition: undefined, ctaButtonsPosition: undefined,
        backgroundType: 'none', backgroundValue: '', backgroundOverlayOpacity: 0,
        galleryImages: slot.key === 'galleryImages' ? hero.galleryImages : [],
        galleryVideos: slot.key === 'galleryVideos' ? hero.galleryVideos : [],
        galleryImagesPosition: undefined, galleryVideosPosition: undefined,
        pdf: hero.pdf ? { ...hero.pdf, offset: undefined } : hero.pdf,
        // Shapes live ONLY in the backdrop layer — rendered inside a tile they
        // would overflow the small fit-content box (huge translucent rect over
        // the whole page) and steal mouse events with their own drag handles.
        backgroundShapes: [],
      } as unknown as HeroSection;
      return {
        key: `${hero.id}${PAGE_KEY_SEP}${slot.key}`,
        visible: true,
        position: position(slot.key),
        defaultPosition,
        content: (
          <div style={{ width: ['pdf', 'galleryImages', 'galleryVideos'].includes(slot.key) ? '100%' : 'fit-content', maxWidth: '100%', margin: '0 auto' }}>
            <HeroPreview section={isolated} theme={theme} compact squishyName={slot.key === 'name' ? squishyName : null} cipherName={slot.key === 'name' ? cipherName : null} ghostName={slot.key === 'name' ? ghostName : null} />
          </div>
        ),
      };
    }
    if (slot.section.type === 'skills') {
      const skills = slot.section as SkillsSection;
      if (slot.key === 'title') {
        return {
          key: `${skills.id}${PAGE_KEY_SEP}title`,
          visible: true,
          position: position('title'),
          defaultPosition,
          content: (
            <div style={{ width: 'fit-content', maxWidth: '100%', margin: '0 auto' }}>
              <h2 className="text-3xl font-bold text-center whitespace-nowrap" style={getTextStyle(skills.textStyles, 'title', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}>
                <AnimatedText text={skills.title} textStyles={skills.textStyles?.title} />
              </h2>
            </div>
          ),
        };
      }
      const category = slot.key.slice(4);
      const categorySection = { ...skills, showTitle: false, freeFormEnabled: false, skills: skills.skills.filter((s) => s.category === category) } as SkillsSection;
      return {
        key: `${skills.id}${PAGE_KEY_SEP}${slot.key}`,
        visible: true,
        position: position(slot.key),
        defaultPosition,
        content: (
          <div style={{ width: '100%' }}>
            <SkillsPreview section={categorySection} theme={theme} tileMode />
          </div>
        ),
      };
    }
    const flat = FLATTENABLE_SECTIONS[slot.section.type];
    const flatItems = flat ? (((slot.section as any)[flat.itemsKey] as { id: string }[] | undefined) ?? []) : [];
    if (flat && flatItems.length > 0 && slot.key !== 'categoryContent') {
      if (slot.key === 'title') {
        return {
          key: `${slot.section.id}${PAGE_KEY_SEP}title`,
          visible: true,
          position: position('title'),
          defaultPosition,
          content: (
            <div>
              <div style={{ width: 'fit-content', maxWidth: '100%', margin: '0 auto' }}>
                <h2 className="text-3xl font-bold text-center whitespace-nowrap" style={getTextStyle((slot.section as any).textStyles, 'title', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}>
                  <AnimatedText text={(slot.section as any).title} textStyles={(slot.section as any).textStyles?.title} />
                </h2>
              </div>
            </div>
          ),
        };
      }
      if (slot.key.startsWith('item-')) {
        const item = flatItems.find((it) => `item-${it.id}` === slot.key);
        if (item) {
          // Same renderer, narrowed to this single entry (no title/background),
          // so the card looks identical but is freely draggable on its own.
          const solo = {
            ...slot.section,
            freeFormEnabled: false,
            showTitle: false,
            showSubtitle: false,
            sectionBackground: undefined,
            [flat.itemsKey]: [item],
          } as unknown as PortfolioSection;
          return {
            key: `${slot.section.id}${PAGE_KEY_SEP}${slot.key}`,
            visible: true,
            position: position(slot.key),
            defaultPosition,
            content: (
              <div style={{ width: '100%' }}>
                {renderSection(solo)}
              </div>
            ),
          };
        }
      }
    }
    return {
      key: `${slot.section.id}${PAGE_KEY_SEP}categoryContent`,
      visible: true,
      position: position('categoryContent'),
      defaultPosition,
      content: (
        <div style={{ width: '100%' }}>
            {renderSection({ ...slot.section, freeFormEnabled: false, sectionBackground: undefined } as PortfolioSection)}
        </div>
      ),
    };
  });

  const tiles: PageTile[] = slots.map((slot, index) => ({
    key: elements[index].key,
    sectionId: slot.section.id,
    slotKey: slot.key,
    content: elements[index].content,
    estVh: slot.estVh,
    defaultW: defaultTileCols(slot.section.type, slot.key),
    fullWidth: slot.section.type === 'footer',
    tileBg: tileBackgroundFor(slot.section, theme),
    autoW: (slot.section.type === 'hero' && !['pdf', 'galleryImages', 'galleryVideos'].includes(slot.key)) || slot.key === 'title',
    static: slot.key === 'pageHero',
    alignGroup: slot.key.startsWith('item-') && (slot.section.type === 'experience' || slot.section.type === 'education') ? slot.section.type : undefined,
    // The hero background is NOT a grid tile: grid tiles can never overlap, so
    // a full-width static background tile (min 60vh tall) would push every
    // hero content tile below its full height — the "content starts halfway
    // down the page" bug. It renders as a backdrop layer behind the grid
    // instead (see heroBackdrop below), so it's filtered out of the tiles.
  })).filter((tile) => !tile.static);
  return tiles;
}

/** Saved grid geometry (x, y, w in columns) of one tile, or undefined if it was never placed. */
export function savedTileGeometry(section: PortfolioSection | undefined, tile: PageTile): { x: number; y: number; w: number } | undefined {
  const COLS = PAGE_COLS;
  const pl = (section as any)?.pageLayout as Record<string, unknown> | undefined;
  const raw = pl?.[tile.slotKey] as { x: number; y: number; w: number } | undefined;
  if (!raw) return undefined;
  const ver = (pl?.v as number | undefined) ?? 1;
  if (ver >= 4) return raw;
  // v1: 12 cols, 8px rows + 10px gaps. v2: 24 cols, 1px rows. v3: 48 cols,
  // 1px rows. All rescaled into the 1920-col (≈1px) grid; any full-width
  // tile (which could never move sideways) adopts the new narrower default
  // so it becomes draggable.
  const scale = ver >= 3 ? 40 : ver >= 2 ? 80 : 160;
  const oldFullWidth = raw.w * scale >= COLS;
  const w = oldFullWidth ? tile.defaultW : Math.min(COLS, raw.w * scale);
  const rawX = oldFullWidth ? Math.floor((COLS - w) / 2) : raw.x * scale;
  return { x: Math.max(0, Math.min(rawX, COLS - w)), y: ver >= 2 ? raw.y : PAGE_PAD + raw.y * 18, w };
}

/**
 * Turns saved geometry and measured tile sizes into grid placements. Tiles
 * with a saved position keep it (pushed down only on collision); the others
 * are appended below. Shared by the editor grid and the static renderer.
 */
export function layoutPageTiles({ tiles, canvasWidth, heightPx, naturalW, headingW, savedOf }: {
  tiles: PageTile[];
  canvasWidth: number;
  heightPx: Record<string, number>;
  naturalW: Record<string, number>;
  headingW: Record<string, number>;
  savedOf: (tile: PageTile) => { x: number; y: number; w: number } | undefined;
}): GridLayoutDef {
  const COLS = PAGE_COLS;
  const PAD = PAGE_PAD;
  const ROW_H = 1;
  const MARGIN: readonly [number, number] = [0, 0];
  const TILE_PAD = PAGE_TILE_PAD;
  const SECTION_CONTENT_MAX = PAGE_SECTION_CONTENT_MAX;
  const colStepPx = canvasWidth > 0 ? (canvasWidth - 2 * PAD - (COLS - 1) * MARGIN[0]) / COLS + MARGIN[0] : 1;
  // Convert a measured content width (px) into grid columns.
  const colsForPx = (px: number) => Math.max(2, Math.min(COLS, Math.ceil((px + MARGIN[0]) / colStepPx)));
  const rowsFor = (tile: PageTile) => {
    const px = heightPx[tile.key] ?? (tile.estVh / 100) * PAGE_FALLBACK_VIEWPORT_H;
    return Math.max(4, Math.ceil((px + 2 * TILE_PAD[1] + MARGIN[1]) / (ROW_H + MARGIN[1])));
  };
  const built = tiles.map((tile) => {
    // Every tile's grid box hugs its measured content: the intrinsic width plus
    // the uniform card padding. Content that fits the published design's max
    // width always gets exactly that width; only content that must wrap keeps
    // the shrink-only rule inside the cap, respecting widths the user chose.
    const nat = canvasWidth > 0 ? naturalW[tile.key] : undefined;
    // The PDF reader always occupies the full canvas width.
    const saved = savedOf(tile);
    const isMedia = tile.fullWidth === true || ['pdf', 'galleryImages', 'galleryVideos'].includes(tile.slotKey);
    const baseW = isMedia
      ? Math.min(COLS, tile.defaultW)
      : Math.max(1, Math.min(COLS, saved?.w ?? tile.defaultW));
    const fitsW = nat !== undefined ? colsForPx(nat + 2 * TILE_PAD[0]) : 0;
    const wRaw = isMedia
      ? baseW
      : nat === undefined
      ? baseW
      : tile.autoW || nat <= SECTION_CONTENT_MAX
        ? Math.max(2, fitsW)
        : Math.max(2, Math.min(baseW, colsForPx(SECTION_CONTENT_MAX + 2 * TILE_PAD[0])));
    // Headings never wrap: never let the box drop below the widest one-line title.
    const headNat = headingW[tile.key];
    const w = headNat !== undefined
      ? Math.min(COLS, Math.max(wRaw, colsForPx(headNat + 2 * TILE_PAD[0])))
      : wRaw;
    const h = rowsFor(tile);
    // Growth of a tile keeps its centre where the user placed it.
    const anchorX = saved
      ? saved.x + Math.round((saved.w - w) / 2)
      : Math.floor((COLS - w) / 2);
    const x = Math.max(0, Math.min(anchorX, COLS - w));
    return { item: { i: tile.key, x, y: 0, w, h, static: tile.static } as GridLayoutDef[number], placed: !!saved, savedY: saved?.y ?? 0 };
  });
  // Timeline entries (experience/education) without a saved position share one left edge:
  // the block is centred by its widest entry, and each entry keeps its own width.
  const groupOf = new Map(tiles.map((t) => [t.key, t.alignGroup]));
  const groupWidth: Partial<Record<'experience' | 'education', number>> = {};
  for (const entry of built) {
    const group = groupOf.get(entry.item.i);
    if (!group || entry.placed) continue;
    groupWidth[group] = Math.max(groupWidth[group] ?? 0, entry.item.w);
  }
  for (const entry of built) {
    const group = groupOf.get(entry.item.i);
    if (!group || entry.placed) continue;
    entry.item.x = Math.floor((COLS - (groupWidth[group] ?? 0)) / 2);
  }
  const placed = placePageGridRows(built);
  // Footer: always the last element. It is pinned directly below every other tile, and
  // it is static, so nothing can be dragged or placed beneath it.
  const footerKeys = new Set(tiles.filter((t) => t.fullWidth).map((t) => t.key));
  const body = placed.filter((it) => !footerKeys.has(it.i));
  const footers = placed.filter((it) => footerKeys.has(it.i));
  if (footers.length === 0) return placed;
  const bodyBottom = body.reduce((m, it) => Math.max(m, it.y + it.h), 0);
  return [...body, ...footers.map((it) => ({ ...it, y: bodyBottom, static: true }))];
}

/**
 * Measures every tile after each commit: pixel height (drives h) and the
 * intrinsic max-content width (drives w). Shared by the editor grid and the
 * static renderer so both size tiles the same way.
 */
export function usePageTileMeasurements(rootRef: React.RefObject<HTMLElement | null>) {
  const [heightPx, setHeightPx] = React.useState<Record<string, number>>({});
  const [naturalW, setNaturalW] = React.useState<Record<string, number>>({});
  const [headingW, setHeadingW] = React.useState<Record<string, number>>({});
  // Measure every tile after each commit: pixel height (drives h) and the
  // intrinsic max-content width (drives w). Same measurements as the static renderer.
  React.useEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl) return;
    let probing = false;
    let pending = false;
    let dead = false;
    const measureAll = () => {
      if (probing) { pending = true; return; }
      probing = true;
      try {
        rootEl.querySelectorAll<HTMLElement>('[data-tk]').forEach((el) => {
          const key = el.getAttribute('data-tk');
          if (!key) return;
          const target = (el.firstElementChild as HTMLElement) ?? el;
          const h = target.getBoundingClientRect().height;
          if (h > 0) setHeightPx((prev) => (Math.abs((prev[key] ?? -1) - h) > 2 ? { ...prev, [key]: h } : prev));
          const w = probeMaxContentWidth(target);
          if (w > 0) setNaturalW((prev) => (Math.abs((prev[key] ?? -1) - w) > 2 ? { ...prev, [key]: w } : prev));
          // Headings must never wrap: probe each h1/h2/h3 on its own (its
          // max-content = the title's full one-line width) and keep the
          // widest as this tile's floor.
          let head = 0;
          target.querySelectorAll<HTMLElement>('h1, h2, h3').forEach((hn) => {
            const hw = probeMaxContentWidth(hn);
            if (hw > head) head = hw;
          });
          if (head > 0) setHeadingW((prev) => (Math.abs((prev[key] ?? -1) - head) > 2 ? { ...prev, [key]: head } : prev));
        });
      } finally {
        probing = false;
        // Resize notifications that arrived DURING the probe were dropped —
        // re-run once so a just-added button / finished animation can never
        // leave the tile at a stale (too narrow) width.
        if (pending) { pending = false; if (!dead) setTimeout(measureAll, 30); }
      }
    };
    measureAll();
    const ro = new ResizeObserver(measureAll);
    rootEl.querySelectorAll('[data-tk] > *').forEach((el) => ro.observe(el));
    // Webfonts usually finish loading AFTER the first measurements. Text
    // gets wider with the real font, but 100%-wide wrappers never resize,
    // so the ResizeObserver stays silent — re-measure once fonts settle.
    if (typeof document !== 'undefined' && (document as any).fonts) {
      (document as any).fonts.ready.then(() => { if (!dead) measureAll(); }).catch(() => {});
    }
    return () => { dead = true; ro.disconnect(); };
  });
  return { heightPx, naturalW, headingW };
}

/**
 * Read-only page canvas: the published site and template previews. Tiles are
 * placed at their saved positions with plain CSS (no drag engine, rulers or
 * guides). Below 600px wide, which the container query checks, the tiles stack
 * in the same order the editor uses on mobile.
 */
export function StaticPageCanvas({ sections, theme, renderSection, squishyName = null, cipherName = null, ghostName = null }: {
  sections: PortfolioSection[];
  theme: any;
  renderSection: (section: PortfolioSection) => React.ReactNode;
  squishyName?: ElasticMeshEffect | null;
  cipherName?: CipherRevealEffect | null;
  ghostName?: GhostTypeEffect | null;
}) {
  const viewMode = usePortfolioStore((state) => state.viewMode);
  const glassSurface = usePortfolioStore((state) => state.portfolio.effects?.glassSurface);
  const magicBento = usePortfolioStore((state) => state.portfolio.effects?.magicBento);
  const borderGlow = usePortfolioStore((state) => state.portfolio.effects?.borderGlow);
  const animatedContent = usePortfolioStore((state) => state.portfolio.effects?.animatedContent);
  const electricText = usePortfolioStore((state) => state.portfolio.effects?.electricText);
  const paperCrumpleText = usePortfolioStore((state) => state.portfolio.effects?.paperCrumpleText);
  const fadeContent = usePortfolioStore((state) => state.portfolio.effects?.fadeContent);
  const colorShiftActive = usePortfolioStore((state) => !!state.portfolio.effects?.mouseColorShift?.enabled);
  const strandsSettings = usePortfolioStore((state) => state.portfolio.effects?.strands);
  const strandsFx = strandsSettings?.enabled ? { ...DEFAULT_STRANDS, ...strandsSettings } : null;
  const visibleSections = sections.filter((s) => s.visible !== false);
  const tiles = buildPageTiles(visibleSections, theme, renderSection, squishyName, cipherName, ghostName);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const { heightPx, naturalW, headingW } = usePageTileMeasurements(rootRef);
  const [canvasWidth, setCanvasWidth] = React.useState(0);
  React.useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const update = () => setCanvasWidth(el.getBoundingClientRect().width);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const savedOf = (tile: PageTile) => savedTileGeometry(visibleSections.find((s) => s.id === tile.sectionId), tile);
  const layout = layoutPageTiles({ tiles, canvasWidth, heightPx, naturalW, headingW, savedOf });
  const placed = new Map(layout.map((item) => [item.i, item]));
  // Type-based anchors (e.g. #contact) resolve through [data-section-type].
  const sectionTypeById = new Map(visibleSections.map((s) => [s.id, s.type]));
  const mobileOrder = new Map(orderMobileTiles(tiles, savedOf).map((tile, index) => [tile.key, index]));
  const canvasHeight = layout.reduce((bottom, item) => Math.max(bottom, item.y + item.h), 0) + 2 * PAGE_PAD + PAGE_BOTTOM_SPACE;

  // Hero background shapes sit behind the hero's content, as in the editor.
  const hero = visibleSections.find((s) => s.type === 'hero') as HeroSection | undefined;
  const heroItems = hero ? layout.filter((item) => tiles.find((t) => t.key === item.i)?.sectionId === hero.id) : [];
  const showHeroBackdrop = !!hero && (hero.backgroundShapes?.length ?? 0) > 0 && (!!hero.backgroundValue || hero.backgroundType === 'color');
  const heroTop = heroItems.length ? PAGE_PAD + Math.min(...heroItems.map((item) => item.y)) : PAGE_PAD;
  const heroBottom = heroItems.length ? PAGE_PAD + Math.max(...heroItems.map((item) => item.y + item.h)) : PAGE_PAD;
  const heroHeight = Math.max(Math.round(0.6 * PAGE_FALLBACK_VIEWPORT_H), heroBottom - heroTop);

  return (
    <div ref={rootRef} className="pb-static-root" data-device={viewMode}>
      <div className="pb-static-canvas" style={{ position: 'relative', minHeight: '100vh', height: canvasHeight }}>
        {!colorShiftActive && hero && hero.backgroundScope === 'section' && (
          <div aria-hidden style={{ position: 'absolute', left: 0, right: 0, top: heroTop, height: heroHeight, pointerEvents: 'none', zIndex: 0, ...heroOwnBackground(hero) }} />
        )}
        {showHeroBackdrop && hero && (
          <div aria-hidden className="pb-static-backdrop" style={{ position: 'absolute', left: 0, right: 0, top: heroTop, height: heroHeight, pointerEvents: 'none', zIndex: 0 }}>
            <div className="relative h-full">
              <HeroPreview section={{
                ...hero,
                showAvatar: false, showName: false, showTitle: false,
                showSubtitle: false, showBio: false, ctaButtons: [],
                showPdf: false,
                galleryImages: [], galleryVideos: [],
                backgroundType: 'none', backgroundValue: '', backgroundOverlayOpacity: 0,
              } as unknown as HeroSection} theme={theme} compact decorative />
            </div>
          </div>
        )}
        {hero && strandsFx && strandsFx.scope === 'section' && <HeroSectionOrb effect={strandsFx} light={isLightColor(String(theme?.colors?.background || ''))} />}
        {tiles.map((tile) => {
          const item = placed.get(tile.key);
          if (!item) return null;
          const field = tile.key.split(PAGE_KEY_SEP)[1] as 'name' | 'title' | 'subtitle' | 'bio';
          const textBorder = electricText?.enabled && tile.sectionId === hero?.id && electricText.fields.includes(field);
          const paperContent = paperCrumpleText?.enabled && hero && tile.sectionId === hero.id && paperCrumpleText.fields.includes(field) ? <PaperCrumpleText text={hero[field]} fallback={tile.content} /> : tile.content;
          const borderedContent = textBorder ? <ElectricBorder color={electricText.color} borderRadius={12} theme={isLightColor(String(theme.colors.background || '')) ? 'light' : 'dark'}>{paperContent}</ElectricBorder> : paperContent;
          const glowingContent = borderGlow?.enabled ? <BorderGlow backgroundColor="transparent" borderRadius={12}><div style={{ padding: 12 }}>{borderedContent}</div></BorderGlow> : borderedContent;
          const decoratedContent = magicBento?.enabled ? <MagicBento items={[{ content: glowingContent }]} columns={1} rowHeight={0} intro={false} glowColor={magicBento.glowColor} theme={isLightColor(String(theme.colors.background || '')) ? 'light' : 'dark'} /> : glowingContent;
          const content = glassSurface?.enabled ? <GlassSurface width="100%" height="auto" borderRadius={12} refraction={false} backgroundOpacity={glassSurface.backgroundOpacity} style={{ display: 'block' }}><div style={{ width: '100%', padding: 12 }}>{decoratedContent}</div></GlassSurface> : decoratedContent;
          return (
            <div key={tile.key} data-tk={tile.key} data-section-type={sectionTypeById.get(tile.sectionId)} className="ff-tile pb-static-tile"
              style={{
                ...tile.tileBg,
                position: 'absolute',
                zIndex: 1,
                left: `calc(${PAGE_PAD}px + (100% - ${2 * PAGE_PAD}px) * ${item.x / PAGE_COLS})`,
                top: PAGE_PAD + item.y,
                width: `calc((100% - ${2 * PAGE_PAD}px) * ${item.w / PAGE_COLS})`,
                padding: `${PAGE_TILE_PAD[1]}px ${PAGE_TILE_PAD[0]}px`,
                borderRadius: theme.borderRadius ?? 8,
                order: mobileOrder.get(tile.key),
              }}>
              {animatedContent?.enabled ? <AnimatedContent container="[data-preview-scroll]" distance={animatedContent.distance} duration={animatedContent.duration} direction={animatedContent.direction}>{fadeContent?.enabled ? <FadeContent container="[data-preview-scroll]" effect={fadeContent.effect} duration={fadeContent.duration}>{content}</FadeContent> : content}</AnimatedContent> : fadeContent?.enabled ? <FadeContent container="[data-preview-scroll]" effect={fadeContent.effect} duration={fadeContent.duration}>{content}</FadeContent> : content}
            </div>
          );
        })}
      </div>
      <style>{PAGE_TILE_CSS}</style>
    </div>
  );
}

const PAGE_TILE_CSS = `
  .pb-static-root { container-type: inline-size; width: 100%; }
  .pb-static-root .ff-tile section { padding: 0 !important; min-height: 0 !important; background: transparent !important; }
  .pb-static-root .ff-tile section div { min-height: 0 !important; }
  .pb-static-root .ff-tile section > div[class*="max-w-"], .pb-static-root .ff-tile section > div > div[class*="max-w-"] { max-width: 100% !important; margin-left: 0 !important; margin-right: 0 !important; }
  .pb-static-root .ff-tile h1, .pb-static-root .ff-tile h2 { white-space: nowrap; }
  .pb-static-root .ff-tile .ff-cta-row { flex-wrap: nowrap !important; }
  .pb-static-root .ff-tile .ff-cta-row > a { flex-shrink: 0; }
  @container (max-width: 599px) {
    .pb-static-canvas { height: auto !important; min-height: 0 !important; display: flex; flex-direction: column; padding: 16px; }
    .pb-static-canvas > .pb-static-backdrop { display: none; }
    .pb-static-canvas > .pb-static-tile { position: relative !important; left: auto !important; top: auto !important; width: 100% !important; min-width: 0; overflow-wrap: anywhere; }
    .pb-static-canvas .ff-tile h1, .pb-static-canvas .ff-tile h2 { white-space: normal; }
    .pb-static-canvas .ff-tile :not(h1):not(h2)[style*="--desktop-text-size"] { font-size: min(var(--desktop-text-size), max(1rem, calc(var(--desktop-text-size) * .8)), 2rem) !important; }
    .pb-static-canvas .ff-tile h1 { font-size: min(var(--desktop-text-size, 3rem), max(1rem, calc(var(--desktop-text-size, 3rem) * .75)), 2.5rem) !important; line-height: 1.2; }
    .pb-static-canvas .ff-tile h2 { font-size: min(var(--desktop-text-size, 1.5rem), max(1rem, calc(var(--desktop-text-size, 1.5rem) * .8)), 2rem) !important; line-height: 1.25; }
    .pb-static-canvas .ff-tile [data-hero-pdf] { width: 100% !important; max-width: 100%; }
    .pb-static-canvas .ff-tile [data-hero-pdf-card] { margin-top: 0 !important; transform: none !important; }
    .pb-static-canvas .ff-tile .ff-cta-row { flex-wrap: wrap !important; }
    .pb-static-canvas .ff-tile .ff-cta-row > a { max-width: 100%; white-space: normal; }
    .pb-static-canvas .ff-tile img, .pb-static-canvas .ff-tile video, .pb-static-canvas .ff-tile iframe { max-width: 100%; }
    .pb-static-canvas .ff-tile div { max-width: 100%; min-width: 0; }
    .pb-static-canvas .ff-tile .grid { grid-template-columns: minmax(0, 1fr) !important; }
    .pb-static-canvas .ff-tile .gallery-image-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
    .pb-static-canvas .ff-tile .gallery-image-grid[data-single-column="true"] { grid-template-columns: minmax(0, 1fr) !important; }
  }
    .pb-static-root[data-device="tablet"] .pb-static-canvas { height: auto !important; min-height: 0 !important; display: flex; flex-direction: column; padding: 16px; }
    .pb-static-root[data-device="tablet"] .pb-static-canvas > .pb-static-backdrop { display: none; }
    .pb-static-root[data-device="tablet"] .pb-static-canvas > .pb-static-tile { position: relative !important; left: auto !important; top: auto !important; width: 100% !important; min-width: 0; overflow-wrap: anywhere; }
    .pb-static-root[data-device="tablet"] .pb-static-canvas .ff-tile h1, .pb-static-root[data-device="tablet"] .pb-static-canvas .ff-tile h2 { white-space: normal; }
    .pb-static-root[data-device="tablet"] .pb-static-canvas .ff-tile :not(h1):not(h2)[style*="--desktop-text-size"] { font-size: min(var(--desktop-text-size), max(1rem, calc(var(--desktop-text-size) * .8)), 2rem) !important; }
    .pb-static-root[data-device="tablet"] .pb-static-canvas .ff-tile h1 { font-size: min(var(--desktop-text-size, 3rem), max(1rem, calc(var(--desktop-text-size, 3rem) * .75)), 2.5rem) !important; line-height: 1.2; }
    .pb-static-root[data-device="tablet"] .pb-static-canvas .ff-tile h2 { font-size: min(var(--desktop-text-size, 1.5rem), max(1rem, calc(var(--desktop-text-size, 1.5rem) * .8)), 2rem) !important; line-height: 1.25; }
    .pb-static-root[data-device="tablet"] .pb-static-canvas .ff-tile [data-hero-pdf] { width: 100% !important; max-width: 100%; }
    .pb-static-root[data-device="tablet"] .pb-static-canvas .ff-tile [data-hero-pdf-card] { margin-top: 0 !important; transform: none !important; }
    .pb-static-root[data-device="tablet"] .pb-static-canvas .ff-tile .ff-cta-row { flex-wrap: wrap !important; }
    .pb-static-root[data-device="tablet"] .pb-static-canvas .ff-tile .ff-cta-row > a { max-width: 100%; white-space: normal; }
    .pb-static-root[data-device="tablet"] .pb-static-canvas .ff-tile img, .pb-static-root[data-device="tablet"] .pb-static-canvas .ff-tile video, .pb-static-root[data-device="tablet"] .pb-static-canvas .ff-tile iframe { max-width: 100%; }
    .pb-static-root[data-device="tablet"] .pb-static-canvas .ff-tile div { max-width: 100%; min-width: 0; }
    .pb-static-root[data-device="tablet"] .pb-static-canvas .ff-tile .grid { grid-template-columns: minmax(0, 1fr) !important; }
    .pb-static-root[data-device="tablet"] .pb-static-canvas .ff-tile .gallery-image-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
    .pb-static-root[data-device="tablet"] .pb-static-canvas .ff-tile .gallery-image-grid[data-single-column="true"] { grid-template-columns: minmax(0, 1fr) !important; }
  /* tablet frame is a fixed 768px, so it always gets the single-column reflow */
`;

export function PageFreeFormCanvas({ sections, theme, renderSection, squishyName = null, cipherName = null, ghostName = null }: {
  sections: PortfolioSection[];
  theme: any;
  renderSection: (section: PortfolioSection) => React.ReactNode;
  squishyName?: ElasticMeshEffect | null;
  cipherName?: CipherRevealEffect | null;
  ghostName?: GhostTypeEffect | null;
}) {
  const { updateSection, selectElement } = usePortfolioStore();
  const strandsSettings = usePortfolioStore((state) => state.portfolio.effects?.strands);
  const strandsFx = strandsSettings?.enabled ? { ...DEFAULT_STRANDS, ...strandsSettings } : null;
  const visibleSections = sections.filter((s) => s.visible !== false);

  // ===== Grid engine (react-grid-layout, FREE mode) =====
  // Tiles live on a 1920-column × 1px-row grid: one column ≈ one CSS pixel
  // (~0.98px at a 1920px canvas), so dragging moves elements in 1px steps on
  // BOTH axes instead of jumping whole fat columns. Layouts are stored in
  // column units (pageLayout v4) and scale proportionally with canvas width,
  // exactly like the old 48-col grid (v3) did. Compaction is off and overlap
  // is allowed (freePageCompactor), so a tile lands EXACTLY where you drop it
  // — anywhere on the page, including on top of other tiles. Nothing else
  // moves.
  const COLS = 1920;
  const ROW_H = 1;                                   // 1px per row → pixel-free vertical placement
  const MARGIN: readonly [number, number] = [0, 0];  // no gaps: the user controls spacing by placing tiles
  const PAD = 16;
  // Uniform purple-card padding painted on every tile box [horizontal,
  // vertical]. The grid box = content + this padding, so every element on the
  // canvas gets the identical breathing room regardless of section type.
  const TILE_PAD: readonly [number, number] = [20, 16];
  // Growth cap for whole-section tiles: the published design never lets
  // section content get wider than max-w-6xl (1152px). Without this cap the
  // max-content probe would stretch a 3-card grid into one giant line.
  const SECTION_CONTENT_MAX = 1152;

  const previewMode = usePortfolioStore((s) => s.previewMode);
  const colorShiftActive = usePortfolioStore((s) => !!s.portfolio.effects?.mouseColorShift?.enabled);
  const { width: canvasWidth, mounted, containerRef } = useContainerWidth();
  const mobileLayout = mounted && canvasWidth > 0 && canvasWidth < 600;

  // Click-to-select: react-grid-layout v2's drag engine retargets the mouseup
  // away from the tile element, so a per-tile React onMouseUp never fires for
  // plain clicks (dragging still works). Catch the click at the document level
  // instead: mousedown records the real tile under the cursor, mouseup selects
  // it only when the cursor barely moved — movement means it was a drag, which
  // the grid already handles.
  const clickSelSectionsRef = React.useRef(visibleSections);
  clickSelSectionsRef.current = visibleSections;
  React.useEffect(() => {
    if (previewMode) return;
    let hitTile: HTMLElement | null = null;
    let downX = 0;
    let downY = 0;
    const onDown = (e: MouseEvent) => {
      const el = e.target as Element | null;
      hitTile = el && el.closest ? (el.closest('[data-tk]') as HTMLElement | null) : null;
      if (hitTile && hitTile.hasAttribute('data-no-select')) hitTile = null;
      downX = e.clientX;
      downY = e.clientY;
    };
    const onUp = (e: MouseEvent) => {
      const tile = hitTile;
      hitTile = null;
      if (!tile || Math.abs(e.clientX - downX) > 5 || Math.abs(e.clientY - downY) > 5) return;
      const tk = tile.getAttribute('data-tk') || '';
      const sep = tk.indexOf('||');
      if (sep < 0) return;
      const section = clickSelSectionsRef.current.find((s) => String(s.id) === tk.slice(0, sep));
      if (section) selectElement(section.id, tk.slice(sep + 2));
    };
    document.addEventListener('mousedown', onDown, true);
    document.addEventListener('mouseup', onUp, true);
    return () => {
      document.removeEventListener('mousedown', onDown, true);
      document.removeEventListener('mouseup', onUp, true);
    };
  }, [previewMode, selectElement]);

  const tiles = buildPageTiles(visibleSections, theme, renderSection, squishyName, cipherName, ghostName);

  // Content-driven tile heights (px) via ResizeObserver per tile, plus the
  // natural (shrink-to-fit) width of each tile's content — autoW tiles size
  // their grid box to that width so they can be dragged near the page edges.
  const { heightPx, naturalW, headingW } = usePageTileMeasurements(containerRef);
  // ---- Snap guides (smart alignment while dragging) ----
  // react-grid-layout has NO built-in guides, so a custom LayoutConstraint
  // performs the magnetic snapping INSIDE RGL's drag pipeline (it receives the
  // proposed grid cell before the move is committed), while the magenta lines
  // are painted imperatively into a fixed pool of divs below. No React state
  // updates mid-drag: that would push a stale layout prop back into GridLayout
  // and fight the active drag.
  const showGuides = usePortfolioStore((s) => s.showGuides);
  const builderGuides = usePortfolioStore((s) => s.builderGuides);
  // The "Snap Guides" switch in the editor stores its flag on the hero section.
  // When it is off, the page canvas neither snaps nor paints guide lines.
  const snapOn = usePortfolioStore((s) => s.portfolio.sections.find((x) => x.type === 'hero')?.snapEnabled !== false);
  const snapTargetsRef = React.useRef<{ x: SnapTarget[]; y: SnapTarget[] }>({ x: [], y: [] });
  const snapLinesRef = React.useRef<SnapLineHit[]>([]);
  const guidesLayerRef = React.useRef<HTMLDivElement>(null);

  const savedOf = (tile: PageTile) => savedTileGeometry(visibleSections.find((s) => s.id === tile.sectionId), tile);

  const colStepPx = canvasWidth > 0 ? (canvasWidth - 2 * PAD - (COLS - 1) * MARGIN[0]) / COLS + MARGIN[0] : 1;

  // Paint magenta snap lines into the fixed pool of divs (see guidesLayer
  // below). axis 'x' = vertical line at left=pos; axis 'y' = horizontal line
  // at top=pos; start/end span the other axis across both involved boxes.
  const paintGuides = (lines: SnapLineHit[]) => {
    const layer = guidesLayerRef.current;
    if (!layer) return;
    const colors: Record<SnapTarget['kind'], string> = { element: '#ff2bd6', canvas: '#06b6d4', guide: '#f59e0b' };
    for (let i = 0; i < layer.children.length; i++) {
      const el = layer.children[i] as HTMLElement;
      const ln = lines[i];
      if (!ln) { el.style.display = 'none'; continue; }
      el.style.display = 'block';
      el.style.background = colors[ln.kind];
      const a = Math.round(ln.start);
      const span = Math.max(2, Math.round(ln.end - ln.start));
      if (ln.axis === 'x') {
        el.style.left = `${Math.round(ln.pos)}px`; el.style.top = `${a}px`;
        el.style.width = '1px'; el.style.height = `${span}px`;
      } else {
        el.style.top = `${Math.round(ln.pos)}px`; el.style.left = `${a}px`;
        el.style.width = `${span}px`; el.style.height = '1px';
      }
    }
  };

  // Capture snap targets (px, relative to the canvas container) when a drag
  // begins: every sibling tile's edges + centers, and — when ruler guides are
  // visible — the guides from the store (converted from the ruler's document-%
  // space, same math the old useFreeFormDrag hook used).
  const collectSnapTargets = (dragKey: string) => {
    if (!snapOn) { snapTargetsRef.current = { x: [], y: [] }; return; }
    const root = containerRef.current;
    if (!root) return;
    const rect = root.getBoundingClientRect();
    const xT: SnapTarget[] = [];
    const yT: SnapTarget[] = [];
    root.querySelectorAll<HTMLElement>('[data-tk]').forEach((el) => {
      if (el.getAttribute('data-tk') === dragKey) return;
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      const l = r.left - rect.left;
      const t = r.top - rect.top;
      xT.push({ v: l, lo: t, hi: t + r.height, kind: 'element' },
        { v: l + r.width / 2, lo: t, hi: t + r.height, kind: 'element' },
        { v: l + r.width, lo: t, hi: t + r.height, kind: 'element' });
      yT.push({ v: t, lo: l, hi: l + r.width, kind: 'element' },
        { v: t + r.height / 2, lo: l, hi: l + r.width, kind: 'element' },
        { v: t + r.height, lo: l, hi: l + r.width, kind: 'element' });
    });
    if (showGuides && builderGuides.length > 0) {
      const sc = getScrollParent(root);
      const scRect = sc.getBoundingClientRect();
      const docW = scRect.width || 1;
      const docH = sc.scrollHeight || 1;
      const leftInDoc = rect.left - scRect.left + sc.scrollLeft;
      const topInDoc = rect.top - scRect.top + sc.scrollTop;
      for (const g of builderGuides) {
        if (g.type === 'vertical') xT.push({ v: (g.position / 100) * docW - leftInDoc, lo: 0, hi: rect.height, kind: 'guide' });
        else yT.push({ v: (g.position / 100) * docH - topInDoc, lo: 0, hi: rect.width, kind: 'guide' });
      }
    }
    snapTargetsRef.current = { x: xT, y: yT };
  };
  // The magnet itself. RGL calls constrainPosition() with the PROPOSED grid
  // cell on every drag move, before committing it — perfect for snapping.
  // Passing this in `constraints` REPLACES the default gridBounds constraint,
  // so it also clamps x/y to the grid. Both axes are ~1px (1920 cols, 1px
  // rows), so every snap lands dead-on the guide line — the correction is a
  // pixel at most, never a visible jump.
  const footerKeyList = tiles.filter((t) => t.fullWidth).map((t) => t.key);
  const smartSnapConstraint = {
    name: 'smart-snap',
    constrainPosition(item: { w: number; h: number }, xIn: number, yIn: number) {
      const lines: SnapLineHit[] = [];
      let x = Math.max(0, Math.min(COLS - item.w, Math.round(xIn)));
      let y = Math.max(0, Math.round(yIn));
      // Nothing may go below the footer: a dragged tile stops at the footer's top edge.
      const footerTop = layout.filter((it) => footerKeyList.includes(it.i)).reduce((m, it) => Math.min(m, it.y), Infinity);
      if (Number.isFinite(footerTop)) y = Math.max(0, Math.min(y, footerTop - item.h));
      if (!snapOn) { snapLinesRef.current = []; return { x, y }; }
      const rw = item.w * colStepPx - MARGIN[0];
      const rh = item.h; // ROW_H=1 + MARGIN[1]=0 → 1 grid row = 1px
      const canvasH = containerRef.current?.getBoundingClientRect().height ?? 0;
      // --- X axis: left / center / right vs sibling features + canvas center.
      const featsX = [0, rw / 2, rw];
      let bestX: { d: number; fi: number; t: SnapTarget } | null = null;
      for (const t of snapTargetsRef.current.x) {
        for (let fi = 0; fi < 3; fi++) {
          const d = Math.abs(t.v - (PAD + x * colStepPx + featsX[fi]));
          if (d <= 7 && (!bestX || d < bestX.d)) bestX = { d, fi, t };
        }
      }
      {
        const v = (canvasWidth - rw) / 2;
        const d = Math.abs(v - (PAD + x * colStepPx));
        if (d <= 7 && (!bestX || d < bestX.d)) bestX = { d, fi: 0, t: { v, lo: 0, hi: canvasH, kind: 'canvas' } };
      }
      if (bestX) {
        const b = bestX;
        // Columns are ~1px wide as well, so X magnets work exactly like rows:
        // compute the precise pixel delta, round it into a (tiny) column
        // shift, and only accept it when the target lands dead-on — the
        // correction is imperceptible, it just glues edges together at
        // sub-pixel accuracy.
        const dx = Math.round((b.t.v - (PAD + x * colStepPx + featsX[b.fi])) / colStepPx);
        if (dx !== 0) {
          const nx = Math.max(0, Math.min(COLS - item.w, x + dx));
          const err = Math.abs(PAD + nx * colStepPx + featsX[b.fi] - b.t.v);
          if (err <= 2) {
            x = nx;
            const topNow = PAD + y;
            lines.push({ axis: 'x', pos: b.t.v, start: Math.min(topNow, b.t.lo), end: Math.max(topNow + rh, b.t.hi), kind: b.t.kind });
          }
        }
      }
      // --- Y axis: top / middle / bottom (1px rows → exact landing).
      const featsY = [0, rh / 2, rh];
      let bestY: { d: number; fi: number; t: SnapTarget } | null = null;
      for (const t of snapTargetsRef.current.y) {
        for (let fi = 0; fi < 3; fi++) {
          const d = Math.abs(t.v - (PAD + y + featsY[fi]));
          if (d <= 7 && (!bestY || d < bestY.d)) bestY = { d, fi, t };
        }
      }
      if (bestY) {
        const b = bestY;
        const cy = Math.max(0, y + Math.round(b.t.v - (PAD + y + featsY[b.fi])));
        const err = Math.abs(PAD + cy + featsY[b.fi] - b.t.v);
        if (err <= 1) {
          y = cy;
          const leftNow = PAD + x * colStepPx;
          lines.push({ axis: 'y', pos: b.t.v, start: Math.min(leftNow, b.t.lo), end: Math.max(leftNow + rw, b.t.hi), kind: b.t.kind });
        }
      }
      if (Number.isFinite(footerTop)) y = Math.max(0, Math.min(y, footerTop - item.h));
      snapLinesRef.current = lines;
      return { x, y };
    },
  };

  const layout = layoutPageTiles({ tiles, canvasWidth, heightPx, naturalW, headingW, savedOf });

  // Hero background = absolutely-positioned backdrop BEHIND the grid (grid
  // tiles can't overlap, so it can't be a tile itself). It spans the vertical
  // range of the hero's content tiles (with a 60vh minimum so the hero still
  // reads as a hero) and sits under everything, pointer-events off — content
  // tiles are transparent, so the gradient/image shows through them.
  const heroBackdrop = (() => {
    const hero = visibleSections.find((s) => s.type === 'hero') as HeroSection | undefined;
    if (!hero || (!hero.backgroundValue && hero.backgroundType !== 'color')) return null;
    const yToPx = (y: number) => PAD + y * (ROW_H + MARGIN[1]);
    const heroItems = layout.filter((it) => {
      const tile = tiles.find((t) => t.key === it.i);
      return !!tile && tile.sectionId === hero.id;
    });
    const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
    const minHeroPx = Math.round(0.6 * vh);
    let topPx = 16;
    let heightPx = minHeroPx;
    if (heroItems.length > 0) {
      topPx = Math.min(...heroItems.map((it) => yToPx(it.y)));
      const bottomPx = Math.max(...heroItems.map((it) => yToPx(it.y + it.h) - MARGIN[1]));
      heightPx = Math.max(minHeroPx, bottomPx - topPx);
    }
    // Transparent band — geometry only, no background paint (see comment above).
    const layerStyle: React.CSSProperties = {
      position: 'absolute', left: 0, right: 0, top: topPx, height: heightPx,
      pointerEvents: 'none', zIndex: 0,
      ...(!colorShiftActive && hero.backgroundScope === 'section' ? heroOwnBackground(hero) : {}),
    };
    const hasFlowExtras = (hero.backgroundShapes?.length ?? 0) > 0;
    return (
      <div key={`hero-bg-${hero.id}`} aria-hidden data-no-drag style={layerStyle}>
        {hasFlowExtras && (
          <div className="relative h-full">
            <HeroPreview
              section={{
                ...hero,
                showAvatar: false, showName: false, showTitle: false,
                showSubtitle: false, showBio: false, ctaButtons: [],
                showPdf: false,
                galleryImages: [], galleryVideos: [],
                backgroundType: 'none', backgroundValue: '', backgroundOverlayOpacity: 0,
              } as unknown as HeroSection}
              theme={theme}
              compact
              decorative
            />
          </div>
        )}
      </div>
    );
  })();

  // Persist grid geometry per section after a drop (x/w + resulting y order).
  const dragStartLayout = React.useRef<readonly GridLayoutDef[number][]>([]);
  const persistLayout = (l: readonly GridLayoutDef[number][]) => {
    const bySection: Record<string, Record<string, { x: number; y: number; w: number }>> = {};
    for (const it of l) {
      const tile = tiles.find((t) => t.key === it.i);
      if (!tile) continue;
      (bySection[tile.sectionId] = bySection[tile.sectionId] || {})[tile.slotKey] = { x: it.x, y: it.y, w: it.w };
    }
    for (const [sid, map] of Object.entries(bySection)) {
      const section = visibleSections.find((s) => s.id === sid);
      if (!section) continue;
      const cur = ((section as any).pageLayout || {}) as Record<string, unknown>;
      updateSection(sid, { pageLayout: { ...cur, ...map, v: 4 } } as any);
    }
  };

  const sectionTypeById = new Map(visibleSections.map((s) => [s.id, s.type]));

  return (
    <div ref={containerRef} style={{ position: 'relative', width: '100%', minHeight: '100vh' }}>
      {!mobileLayout && heroBackdrop}
      {strandsFx && strandsFx.scope === 'section' && <HeroSectionOrb effect={strandsFx} light={isLightColor(String(theme?.colors?.background || ''))} />}
      {mobileLayout ? (
        <div className="ff-mobile-page" style={{ position: 'relative', zIndex: 1, padding: '16px' }}>
          {orderMobileTiles(tiles, savedOf).map(tile => (
            <div key={tile.key} data-tk={tile.key} data-section-type={sectionTypeById.get(tile.sectionId)} className="ff-tile"
              style={{ ...tile.tileBg, padding: `${TILE_PAD[1]}px ${TILE_PAD[0]}px`, borderRadius: theme.borderRadius ?? 8 }}
              onClick={() => { if (!previewMode && tile.slotKey !== 'pdf') selectElement(tile.sectionId, tile.slotKey); }}>
              {tile.content}
            </div>
          ))}
        </div>
      ) : mounted && canvasWidth > 0 && (
        <div style={{ position: 'relative', zIndex: 1 }}>
        <GridLayout
          width={canvasWidth}
          layout={layout}
          gridConfig={{ cols: COLS, rowHeight: ROW_H, margin: MARGIN, containerPadding: [PAD, PAD] }}
          dragConfig={{
            enabled: !previewMode,
            threshold: 4,
            allowMobileScroll: true,
            cancel: 'input, textarea, select, button, a, [data-no-drag]',
          }}
          resizeConfig={{ enabled: false }}
          compactor={freePageCompactor}
          constraints={[smartSnapConstraint]}
          onDragStart={(_l, oldItem, newItem) => {
            dragStartLayout.current = layout.map(item => ({ ...item }));
            snapLinesRef.current = [];
            collectSnapTargets(newItem?.i || oldItem?.i || '');
            // While dragging: hide every iframe (a live PDF viewer re-rasterizes
            // on each pixel of movement = lag, the placeholder clone runs a
            // SECOND one, and an iframe under the released cursor swallows the
            // mouseup so the drag never ends — its ghost stays on canvas).
            // visibility:hidden also removes iframes from hit-testing, so the
            // release always reaches the page and the drag closes cleanly.
            containerRef.current?.classList.add('ff-canvas-dragging');
            window.addEventListener('mouseup', () => containerRef.current?.classList.remove('ff-canvas-dragging'), { once: true });
          }}
          onDrag={() => paintGuides(snapLinesRef.current)}
          onDragStop={(l, oldItem, newItem) => { paintGuides([]); const dropped = newItem || oldItem; persistLayout(dropped ? reorderPageGridDrop(dragStartLayout.current, dropped) : l); containerRef.current?.classList.remove('ff-canvas-dragging'); }}
        >
          {tiles.map((tile) => {
            return (
            <div
              key={tile.key}
              data-tk={tile.key}
              data-section-type={sectionTypeById.get(tile.sectionId)}
              data-no-select={tile.slotKey === 'pdf' ? '' : undefined}
              className={cn('ff-tile', !previewMode && tile.slotKey !== 'pdf' && 'cursor-move')}
              style={{ ...tile.tileBg, padding: `${TILE_PAD[1]}px ${TILE_PAD[0]}px`, borderRadius: theme.borderRadius ?? 8 }}
              onMouseUp={() => { if (tile.slotKey !== 'pdf') selectElement(tile.sectionId, tile.slotKey); }}
            >
              {tile.content}
            </div>
            );
          })}
        </GridLayout>
        </div>
      )}
      {/* Uniform purple card: the tile BOX paints the section background and
          the identical padding, so every element gets the same surface and
          the same breathing room. These rules neutralize the per-section
          chrome INSIDE tiles — the py-16/px-6 padding, the section's own
          background rectangle (it would inset inside the card padding and
          show a double edge), min-heights that stretch tiles far past their
          content (min-h-screen projects/hero), and the max-w centering
          containers (incl. nested ones) that leave dead side space. */}
      <style>{`
        .ff-tile section { padding: 0 !important; min-height: 0 !important; background: transparent !important; }
        .ff-tile section div { min-height: 0 !important; }
        .ff-tile section > div[class*="max-w-"], .ff-tile section > div > div[class*="max-w-"] { max-width: 100% !important; margin-left: 0 !important; margin-right: 0 !important; }
        /* One line is a HARD rule inside tiles, independent of any width
           measurement: titles never wrap and CTA rows never wrap. The
           width engine keeps the box wide enough; only a tile the user
           dropped with less room than its content can overflow — which is
           exactly the "not enough space near the borders" case. */
        .ff-tile h1, .ff-tile h2 { white-space: nowrap; }
        .ff-tile .ff-cta-row { flex-wrap: nowrap !important; }
        .ff-tile .ff-cta-row > a { flex-shrink: 0; }
        .ff-mobile-page .ff-tile { width: 100%; min-width: 0; overflow-wrap: anywhere; }
        .ff-mobile-page .ff-tile h1, .ff-mobile-page .ff-tile h2 { white-space: normal; }
        .ff-mobile-page .ff-tile :not(h1):not(h2)[style*="--desktop-text-size"] { font-size: min(var(--desktop-text-size), max(1rem, calc(var(--desktop-text-size) * .8)), 2rem) !important; }
        .ff-mobile-page .ff-tile h1 { font-size: min(var(--desktop-text-size, 3rem), max(1rem, calc(var(--desktop-text-size, 3rem) * .75)), 2.5rem) !important; line-height: 1.2; }
        .ff-mobile-page .ff-tile h2 { font-size: min(var(--desktop-text-size, 1.5rem), max(1rem, calc(var(--desktop-text-size, 1.5rem) * .8)), 2rem) !important; line-height: 1.25; }
        .ff-mobile-page [data-hero-pdf] { width: 100% !important; max-width: 100%; }
        .ff-mobile-page [data-hero-pdf-card] { margin-top: 0 !important; transform: none !important; }
        .ff-mobile-page .ff-tile .ff-cta-row { flex-wrap: wrap !important; }
        .ff-mobile-page .ff-tile .ff-cta-row > a { max-width: 100%; white-space: normal; }
        .ff-mobile-page .ff-tile img, .ff-mobile-page .ff-tile video, .ff-mobile-page .ff-tile iframe { max-width: 100%; }
        .ff-mobile-page .ff-tile div { max-width: 100%; min-width: 0; }
        .ff-mobile-page .ff-tile .grid { grid-template-columns: minmax(0, 1fr) !important; }
        .ff-mobile-page .ff-tile .gallery-image-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        .ff-mobile-page .ff-tile .gallery-image-grid[data-single-column="true"] { grid-template-columns: minmax(0, 1fr) !important; }
        /* During a tile drag every iframe (PDF viewers, embeds) disappears:
           they re-rasterize expensively under movement and swallow the release
           mouseup, which strands the drag placeholder on the canvas. */
        .ff-canvas-dragging iframe { visibility: hidden; }
        /* react-grid-layout's drop placeholder paints a red 20% box over the
           dragged element's slot (it reads as purple on the gradients). The
           element itself already shows the drag, so hide the placeholder. */
        .react-grid-layout .react-grid-placeholder { opacity: 0 !important; background: transparent !important; }
      `}</style>
      {/* Snap guide lines — hidden except while dragging (paintGuides writes
          their style directly, no React state, so the grid never re-renders
          mid-drag). */}
      <div ref={guidesLayerRef} aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 60 }}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{ display: 'none', position: 'absolute' }} />
        ))}
      </div>
    </div>
  );
}

// ============ HERO ============
export function HeroPreview({ section, theme, useLandingBackground = false, compact = false, decorative = false, squishyName = null, cipherName = null, ghostName = null }: { section: HeroSection; theme: any; useLandingBackground?: boolean; compact?: boolean; decorative?: boolean; squishyName?: ElasticMeshEffect | null; cipherName?: CipherRevealEffect | null; ghostName?: GhostTypeEffect | null }) {
  const orderedGalleryImages = useGalleryOrder(section.galleryImages, section.galleryGridCols || 2);
  const { updateSection, selectElement } = usePortfolioStore();
  const previewMode = usePortfolioStore((s) => s.previewMode);
  const hoverVideoEnabled = usePortfolioStore((s) => s.portfolio.effects?.hoverVideoPlayer?.enabled === true);
  const sectionRef = React.useRef<HTMLElement>(null);
  const elementRefs = React.useRef<Record<string, HTMLDivElement | null>>({});
  const canvasRef = React.useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = React.useState<string | null>(null);
  const [resizing, setResizing] = React.useState<{ id: string; corner: string; startWidth: number; startHeight: number; startMouseX: number; startMouseY: number; startPosX: number; startPosY: number } | null>(null);
  const resizingRef = React.useRef(resizing);
  React.useEffect(() => { resizingRef.current = resizing; }, [resizing]);

  // With a switching page background the reel paints the whole page behind every
  // section, so the hero surface itself has to stay clear of its own background.
  const colorShiftActive = usePortfolioStore((s) => !!s.portfolio.effects?.mouseColorShift?.enabled);
  const pageReelActive = colorShiftActive || getPageBackgroundMode(section) === 'sequence';

  const bgStyle = pageReelActive ? {} : section.backgroundType === 'gradient' || section.backgroundType === 'color'
    ? { background: section.backgroundValue }
    : section.backgroundType === 'image'
    ? { backgroundImage: `url(${section.backgroundValue})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }
    : section.backgroundType === 'video'
    ? { backgroundColor: '#000' }
    : {};

  // When rendered in FlowPortfolio, the wrapper has the background, so hero surface is transparent
  const useParallax = section.parallaxEnabled && section.backgroundType === 'image' && section.backgroundValue;
  const heroSurfaceStyle = { backgroundColor: 'transparent' }; // Always transparent - wrapper has background

  const overlayStyle = !pageReelActive && (section.backgroundType === 'image' || section.backgroundType === 'video') && section.backgroundOverlayOpacity
    ? { position: 'absolute' as const, inset: 0, backgroundColor: `rgba(0,0,0,${section.backgroundOverlayOpacity / 100})`, pointerEvents: 'none' as const }
    : {};

  const avatarSizeClasses = { small: 'w-20 h-20', medium: 'w-32 h-32', large: 'w-36 h-36 @min-[768px]:w-48 @min-[768px]:h-48' };

  // Get avatar shape class
  const getAvatarShapeClass = () => {
    const shape = section.avatarShape || 'circle';
    if (shape === 'circle') return 'rounded-full';
    if (shape === 'rounded') return 'rounded-lg';
    return 'rounded-none'; // square
  };

  // Get avatar dimensions
  const getAvatarSize = () => {
    const width = section.avatarWidth || 120;
    const height = section.avatarHeight || 120;
    return { width, height, style: { width: `${width}px`, height: `${height}px` } };
  };

  // Default positions only used when user has explicitly saved positions
  // When no saved position exists, elements appear near top to avoid gap
  // Only use positions when user has explicitly saved them
  // Otherwise use null to indicate normal flow (no positioning)
  // Clamped so a value saved from an old drag (up to 500%) can't put the element out of reach.
  const avatarPos = clampCanvasPosition(section.avatarPosition) || null;
  const namePos = clampCanvasPosition(section.namePosition) || null;
  const titlePos = clampCanvasPosition(section.titlePosition) || null;
  const subtitlePos = clampCanvasPosition(section.subtitlePosition) || null;
  const bioPos = clampCanvasPosition(section.bioPosition) || null;
  const ctaPos = clampCanvasPosition(section.ctaButtonsPosition) || null;

  /**
   * Resolve a text element's canvas % position at drag start.
   * Elements that have never been dragged are still in normal flow and their
   * *Position fields are null — measure their on-screen rect and convert it to
   * a canvas % so switching to absolute positioning doesn't jump. (Previously
   * this read `null.x` and threw, which made the element undraggable — e.g.
   * the hero name could not be moved to the top of the page.)
   */
  const resolveDragStartPosition = (element: string, dragRect: DOMRect): ElementPosition | null => {
    const savedByElement: Record<string, ElementPosition | null> = {
      avatar: avatarPos, name: namePos, title: titlePos,
      subtitle: subtitlePos, bio: bioPos, ctaButtons: ctaPos,
    };
    if (!(element in savedByElement)) return null; // gallery/shape handled by caller
    const saved = savedByElement[element];
    if (saved) return saved;
    const nodeRect = elementRefs.current[element]?.getBoundingClientRect();
    if (nodeRect && dragRect.width > 0 && dragRect.height > 0) {
      // Positions are center-based (-translate-x-1/2 -translate-y-1/2)
      return {
        x: ((nodeRect.left + nodeRect.width / 2 - dragRect.left) / dragRect.width) * 100,
        y: ((nodeRect.top + nodeRect.height / 2 - dragRect.top) / dragRect.height) * 100,
      };
    }
    return { x: 50, y: 50 };
  };

  React.useEffect(() => {
    const isCompactBaseline =
      section.namePosition?.x === 50 && section.namePosition?.y === 15 &&
      section.titlePosition?.x === 50 && section.titlePosition?.y === 22 &&
      section.subtitlePosition?.x === 50 && section.subtitlePosition?.y === 28 &&
      section.bioPosition?.x === 50 && section.bioPosition?.y === 35 &&
      section.ctaButtonsPosition?.x === 50 && section.ctaButtonsPosition?.y === 45;

    if (!isCompactBaseline) return;

    updateSection(section.id, {
      avatarPosition: { x: 50, y: 8 },
      namePosition: { x: 50, y: 18 },
      titlePosition: { x: 50, y: 28 },
      subtitlePosition: { x: 50, y: 38 },
      bioPosition: { x: 50, y: 50 },
      ctaButtonsPosition: { x: 50, y: 75 },
    });
  }, [section.id, section.namePosition, section.titlePosition, section.subtitlePosition, section.bioPosition, section.ctaButtonsPosition, updateSection]);

  // Track drag offset so elements don't jump to mouse position
  const dragOffset = React.useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragStartPos = React.useRef<{ x: number; y: number } | null>(null);
  const lastMousePos = React.useRef<{ x: number; y: number } | null>(null);
  const ctrlPressed = React.useRef<boolean>(false);

  const handleMouseDown = (e: React.MouseEvent, element: string) => {
    // Compact (flattened page-canvas slot): elements render in flow and the
    // page canvas owns dragging — never start an inner hero drag here, and
    // don't stop propagation so the page canvas receives the event.
    if (compact || decorative) return;
    console.log('🖱️ handleMouseDown called:', { element, previewMode, hasSectionRef: !!sectionRef.current, ctrlKey: e.ctrlKey });
    if (previewMode) {
      console.log('❌ Blocked by previewMode');
      return;
    }
    if (!sectionRef.current) {
      console.log('❌ No sectionRef');
      return;
    }
    
    // If Ctrl is held, just select the element - don't drag
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      e.stopPropagation();
      console.log('✓ SELECTING:', element);
      selectElement(section.id, element);
      return;
    }
    
    // Regular click - prepare for drag
    e.preventDefault();
    e.stopPropagation();
    console.log('✓ STARTING DRAG:', element);
    dragStartPos.current = { x: e.clientX, y: e.clientY };
    const isGalleryBlock = element === 'galleryImages' || element === 'galleryVideos';
    const dragSurface = isGalleryBlock ? sectionRef.current : (canvasRef.current || sectionRef.current);
    if (!dragSurface) return;
    const rect = dragSurface.getBoundingClientRect();
    const mouseX = ((e.clientX - rect.left) / rect.width) * 100;
    const mouseY = ((e.clientY - rect.top) / rect.height) * 100;
    let elemX = 50, elemY = 50;
    const textStart = resolveDragStartPosition(element, rect);
    if (textStart) { elemX = textStart.x; elemY = textStart.y; }
    else if (element === 'galleryImages') {
      if (section.galleryImagesPosition) {
        elemX = section.galleryImagesPosition.x;
        elemY = section.galleryImagesPosition.y;
      } else {
        // No saved position — measure current screen position and set it immediately
        // so the gallery switches to absolute positioning without jumping
        const galleryNode = elementRefs.current.galleryImages;
        const galleryRect = galleryNode?.getBoundingClientRect();
        if (galleryRect) {
          elemX = ((galleryRect.left + galleryRect.width / 2 - rect.left) / rect.width) * 100;
          elemY = ((galleryRect.top - rect.top) / rect.height) * 100;
          // Preserve the gallery's footprint so the hero background doesn't collapse
          // when the gallery switches from normal flow to absolute positioning
          setGalleryFlowHeight(galleryRect.height);
          // Set position immediately to prevent jump on first mouse move
          updateSection(section.id, { galleryImagesPosition: { x: elemX, y: elemY } });
        }
      }
    }
    else if (element === 'galleryVideos') {
      if (section.galleryVideosPosition) {
        elemX = section.galleryVideosPosition.x;
        elemY = section.galleryVideosPosition.y;
      } else {
        const vidRect = elementRefs.current.galleryVideos?.getBoundingClientRect();
        if (vidRect) {
          elemX = ((vidRect.left + vidRect.width / 2 - rect.left) / rect.width) * 100;
          elemY = ((vidRect.top - rect.top) / rect.height) * 100;
          // Preserve the videos' footprint so the hero background doesn't collapse
          // when the videos switch from normal flow to absolute positioning
          setGalleryVideosFlowHeight(vidRect.height);
          // Also measure gallery images height if they're in normal flow (not dragged).
          // Without this, the section minHeight won't account for the gallery images
          // and the percentage-based position will be wrong after the section shrinks.
          if (!galleryIsDragged && galleryFlowHeight === 0) {
            const galRect = elementRefs.current.galleryImages?.getBoundingClientRect();
            if (galRect && galRect.height > 0) setGalleryFlowHeight(galRect.height);
          }
          updateSection(section.id, { galleryVideosPosition: { x: elemX, y: elemY } });
        }
      }
    }
    else if (typeof element === 'string' && element.startsWith('shape-')) {
      const shapeId = element.slice(6);
      const shape = (section.backgroundShapes || []).find(s => s.id === shapeId);
      if (shape) { elemX = shape.position.x; elemY = shape.position.y; }
    }
    dragOffset.current = { x: mouseX - elemX, y: mouseY - elemY };
    lastMousePos.current = { x: e.clientX, y: e.clientY };
    setDragging(element);
  };
  const handleTouchStart = (e: React.TouchEvent, element: string) => {
    if (compact) return;
    if (previewMode || !sectionRef.current) return;
    e.stopPropagation();
    // Gallery images/videos live below the 60vh canvas in normal flow.
    // Use the full section as the drag surface for these block-level elements.
    const isGalleryBlock = element === 'galleryImages' || element === 'galleryVideos';
    const dragSurface = isGalleryBlock ? sectionRef.current : (canvasRef.current || sectionRef.current);
    if (!dragSurface) return;
    const rect = dragSurface.getBoundingClientRect();
    const touch = e.touches[0];
    const touchX = ((touch.clientX - rect.left) / rect.width) * 100;
    const touchY = ((touch.clientY - rect.top) / rect.height) * 100;
    let elemX = 50, elemY = 50;
    const textStart = resolveDragStartPosition(element, rect);
    if (textStart) { elemX = textStart.x; elemY = textStart.y; }
    else if (element === 'galleryImages') {
      if (section.galleryImagesPosition) {
        elemX = section.galleryImagesPosition.x;
        elemY = section.galleryImagesPosition.y;
      } else {
        const galleryRect = elementRefs.current.galleryImages?.getBoundingClientRect();
        if (galleryRect) {
          elemX = ((galleryRect.left + galleryRect.width / 2 - rect.left) / rect.width) * 100;
          elemY = ((galleryRect.top - rect.top) / rect.height) * 100;
        }
      }
    }
    else if (element === 'galleryVideos') {
      if (section.galleryVideosPosition) {
        elemX = section.galleryVideosPosition.x;
        elemY = section.galleryVideosPosition.y;
      } else {
        const vidRect = elementRefs.current.galleryVideos?.getBoundingClientRect();
        if (vidRect) {
          elemX = ((vidRect.left + vidRect.width / 2 - rect.left) / rect.width) * 100;
          elemY = ((vidRect.top - rect.top) / rect.height) * 100;
          setGalleryVideosFlowHeight(vidRect.height);
          updateSection(section.id, { galleryVideosPosition: { x: elemX, y: elemY } });
        }
      }
    }
    else if (typeof element === 'string' && element.startsWith('shape-')) {
      const shapeId = element.slice(6);
      const shape = (section.backgroundShapes || []).find(s => s.id === shapeId);
      if (shape) { elemX = shape.position.x; elemY = shape.position.y; }
    }
    dragOffset.current = { x: touchX - elemX, y: touchY - elemY };
    lastMousePos.current = { x: touch.clientX, y: touch.clientY };
    setDragging(element);
  };

  /**
   * Apply the current hero drag using viewport (client) coordinates. Shared
   * by the mouse/touch move handlers and the edge auto-scroll loop, so the
   * dragged element keeps following the pointer even when the page scrolls
   * underneath a still cursor.
   */
  const applyHeroDragFromClient = (clientX: number, clientY: number) => {
    if (!dragging || !sectionRef.current) return;
    const isGalleryBlock = dragging === 'galleryImages' || dragging === 'galleryVideos';
    const dragSurface = isGalleryBlock ? sectionRef.current : (canvasRef.current || sectionRef.current);
    if (!dragSurface) return;
    const rect = dragSurface.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    const clampedX = Math.max(0, Math.min(100, x - dragOffset.current.x));
    // Floor: hero text elements are center-anchored (-translate-y-1/2), so
    // the minimum Y keeps half the element height above the canvas top edge.
    // The element can therefore sit flush at the top of the page with just a
    // small natural margin instead of being clipped off-screen.
    let minY = 0;
    if (!isGalleryBlock && !dragging.startsWith('shape-')) {
      const nodeRect = elementRefs.current[dragging]?.getBoundingClientRect();
      if (nodeRect && nodeRect.height > 0) minY = (nodeRect.height / 2 / rect.height) * 100;
    }
    const clampedY = Math.max(minY, Math.min(100, y - dragOffset.current.y));
    // Handle background shape dragging
    if (dragging.startsWith('shape-')) {
      const shapeId = dragging.slice(6);
      const updatedShapes = (section.backgroundShapes || []).map(s =>
        s.id === shapeId ? { ...s, position: { x: clampedX, y: clampedY } } : s
      );
      updateSection(section.id, { backgroundShapes: updatedShapes });
      return;
    }
    const positionKey = `${dragging}Position` as keyof HeroSection;
    updateSection(section.id, { [positionKey]: { x: clampedX, y: clampedY } });
  };
  const applyHeroDragFromClientRef = React.useRef(applyHeroDragFromClient);
  applyHeroDragFromClientRef.current = applyHeroDragFromClient;

  const handleMouseMove = React.useCallback((e: MouseEvent) => {
    lastMousePos.current = { x: e.clientX, y: e.clientY };
    // Handle shape resizing — read from ref to always get latest value
    const rz = resizingRef.current;
    if (rz) {
      const dx = e.clientX - rz.startMouseX;
      const dy = e.clientY - rz.startMouseY;
      let newWidth = rz.startWidth;
      let newHeight = rz.startHeight;
      let newPosX = rz.startPosX;
      let newPosY = rz.startPosY;
      // Get canvas dimensions to convert px deltas to % position shifts
      const canvasRect = canvasRef.current?.getBoundingClientRect();
      const canvasW = canvasRect?.width || 1;
      const canvasH = canvasRect?.height || 1;
      // nw corner: both decrease — keep right & bottom edges fixed
      if (rz.corner === 'nw') { newWidth = rz.startWidth - dx; newHeight = rz.startHeight - dy; newPosX = rz.startPosX - (newWidth - rz.startWidth) / 2 / canvasW * 100; newPosY = rz.startPosY - (newHeight - rz.startHeight) / 2 / canvasH * 100; }
      // ne corner: width increases, height decreases — keep left & bottom edges fixed
      else if (rz.corner === 'ne') { newWidth = rz.startWidth + dx; newHeight = rz.startHeight - dy; newPosX = rz.startPosX + (newWidth - rz.startWidth) / 2 / canvasW * 100; newPosY = rz.startPosY - (newHeight - rz.startHeight) / 2 / canvasH * 100; }
      // sw corner: width decreases, height increases — keep right & top edges fixed
      else if (rz.corner === 'sw') { newWidth = rz.startWidth - dx; newHeight = rz.startHeight + dy; newPosX = rz.startPosX - (newWidth - rz.startWidth) / 2 / canvasW * 100; newPosY = rz.startPosY + (newHeight - rz.startHeight) / 2 / canvasH * 100; }
      // se corner: both increase — keep left & top edges fixed
      else if (rz.corner === 'se') { newWidth = rz.startWidth + dx; newHeight = rz.startHeight + dy; newPosX = rz.startPosX + (newWidth - rz.startWidth) / 2 / canvasW * 100; newPosY = rz.startPosY + (newHeight - rz.startHeight) / 2 / canvasH * 100; }
      // n edge: only height changes — keep bottom edge fixed
      else if (rz.corner === 'n') { newHeight = rz.startHeight - dy; newPosY = rz.startPosY - (newHeight - rz.startHeight) / 2 / canvasH * 100; }
      // s edge: only height changes — keep top edge fixed
      else if (rz.corner === 's') { newHeight = rz.startHeight + dy; newPosY = rz.startPosY + (newHeight - rz.startHeight) / 2 / canvasH * 100; }
      // e edge: only width changes — keep left edge fixed
      else if (rz.corner === 'e') { newWidth = rz.startWidth + dx; newPosX = rz.startPosX + (newWidth - rz.startWidth) / 2 / canvasW * 100; }
      // w edge: only width changes — keep right edge fixed
      else if (rz.corner === 'w') { newWidth = rz.startWidth - dx; newPosX = rz.startPosX - (newWidth - rz.startWidth) / 2 / canvasW * 100; }
      // Clamp to minimum 10px
      newWidth = Math.max(10, newWidth);
      newHeight = Math.max(10, newHeight);
      const updatedShapes = (section.backgroundShapes || []).map(s =>
        s.id === rz.id ? { ...s, width: newWidth, height: newHeight, position: { x: newPosX, y: newPosY } } : s
      );
      updateSection(section.id, { backgroundShapes: updatedShapes });
      return;
    }
    applyHeroDragFromClient(e.clientX, e.clientY);
  }, [dragging, section.id, updateSection, section.showAvatar, section.showName, section.showTitle, section.showSubtitle, section.showBio, section.ctaButtons, section.galleryImages, section.backgroundShapes]);

  const handleTouchMove = React.useCallback((e: TouchEvent) => {
    // Handle shape resizing (touch)
    if (resizing) {
      const touch = e.touches[0];
      const dx = touch.clientX - resizing.startMouseX;
      const dy = touch.clientY - resizing.startMouseY;
      let newWidth = resizing.startWidth;
      let newHeight = resizing.startHeight;
      let newPosX = resizing.startPosX;
      let newPosY = resizing.startPosY;
      const canvasRect = canvasRef.current?.getBoundingClientRect();
      const canvasW = canvasRect?.width || 1;
      const canvasH = canvasRect?.height || 1;
      if (resizing.corner === 'nw') { newWidth = resizing.startWidth - dx; newHeight = resizing.startHeight - dy; newPosX = resizing.startPosX - (newWidth - resizing.startWidth) / 2 / canvasW * 100; newPosY = resizing.startPosY - (newHeight - resizing.startHeight) / 2 / canvasH * 100; }
      else if (resizing.corner === 'ne') { newWidth = resizing.startWidth + dx; newHeight = resizing.startHeight - dy; newPosX = resizing.startPosX + (newWidth - resizing.startWidth) / 2 / canvasW * 100; newPosY = resizing.startPosY - (newHeight - resizing.startHeight) / 2 / canvasH * 100; }
      else if (resizing.corner === 'sw') { newWidth = resizing.startWidth - dx; newHeight = resizing.startHeight + dy; newPosX = resizing.startPosX - (newWidth - resizing.startWidth) / 2 / canvasW * 100; newPosY = resizing.startPosY + (newHeight - resizing.startHeight) / 2 / canvasH * 100; }
      else if (resizing.corner === 'se') { newWidth = resizing.startWidth + dx; newHeight = resizing.startHeight + dy; newPosX = resizing.startPosX + (newWidth - resizing.startWidth) / 2 / canvasW * 100; newPosY = resizing.startPosY + (newHeight - resizing.startHeight) / 2 / canvasH * 100; }
      else if (resizing.corner === 'n') { newHeight = resizing.startHeight - dy; newPosY = resizing.startPosY - (newHeight - resizing.startHeight) / 2 / canvasH * 100; }
      else if (resizing.corner === 's') { newHeight = resizing.startHeight + dy; newPosY = resizing.startPosY + (newHeight - resizing.startHeight) / 2 / canvasH * 100; }
      else if (resizing.corner === 'e') { newWidth = resizing.startWidth + dx; newPosX = resizing.startPosX + (newWidth - resizing.startWidth) / 2 / canvasW * 100; }
      else if (resizing.corner === 'w') { newWidth = resizing.startWidth - dx; newPosX = resizing.startPosX - (newWidth - resizing.startWidth) / 2 / canvasW * 100; }
      newWidth = Math.max(10, newWidth);
      newHeight = Math.max(10, newHeight);
      const updatedShapes = (section.backgroundShapes || []).map(s =>
        s.id === resizing.id ? { ...s, width: newWidth, height: newHeight, position: { x: newPosX, y: newPosY } } : s
      );
      updateSection(section.id, { backgroundShapes: updatedShapes });
      return;
    }
    const touch = e.touches[0];
    if (!touch) return;
    lastMousePos.current = { x: touch.clientX, y: touch.clientY };
    applyHeroDragFromClient(touch.clientX, touch.clientY);
  }, [dragging, resizing, section.id, updateSection, section.showAvatar, section.showName, section.showTitle, section.showSubtitle, section.showBio, section.ctaButtons, section.galleryImages, section.backgroundShapes]);


  const handleMouseUp = React.useCallback(() => {
    // CTRL + Click = SELECT (regardless of distance)
    if (dragging && ctrlPressed.current) {
      console.log('✓ SELECTING:', dragging);
      selectElement(section.id, dragging);
    }
    // Regular drag = MOVE only (no selection)
    else if (dragging && !ctrlPressed.current) {
      console.log('✓ DRAGGED:', dragging);
    }
    
    dragStartPos.current = null;
    lastMousePos.current = null;
    ctrlPressed.current = false;
    setDragging(null);
    setResizing(null);
  }, [dragging, section.id, selectElement]);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Control' || e.key === 'Meta') {
        ctrlPressed.current = true;
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'Control' || e.key === 'Meta') {
        ctrlPressed.current = false;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  React.useEffect(() => {
    if (dragging || resizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
        window.removeEventListener('touchmove', handleTouchMove);
        window.removeEventListener('touchend', handleMouseUp);
      };
    }
  }, [dragging, resizing, handleMouseMove, handleTouchMove]);

  // Edge auto-scroll while dragging hero elements (same behavior as the page
  // canvas): when the pointer sits near the top/bottom of the window, the
  // page scrolls underneath it and the dragged element keeps following —
  // so the name (or any hero element) can be dragged to the true top of the
  // page even though the cursor cannot leave the viewport.
  React.useEffect(() => {
    if (!dragging) return;
    let raf = 0;
    const EDGE = 90;      // px band that triggers auto-scroll
    const MAX_SPEED = 16; // px per frame
    const tick = () => {
      const p = lastMousePos.current;
      if (p) {
        const vh = window.innerHeight;
        let dy = 0;
        if (p.y < EDGE) dy = -Math.min(MAX_SPEED, (EDGE - p.y) / 3);
        else if (vh - p.y < EDGE) dy = Math.min(MAX_SPEED, (EDGE - (vh - p.y)) / 3);
        if (dy !== 0) {
          const scroller = getScrollParent(sectionRef.current);
          const before = scroller.scrollTop;
          scroller.scrollTop += dy;
          if (scroller.scrollTop !== before) applyHeroDragFromClientRef.current(p.x, p.y);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [dragging]);

  const scrollToNext = () => {
    const el = sectionRef.current?.nextElementSibling;
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const [fullscreenImage, setFullscreenImage] = React.useState<{ url: string; caption?: string } | null>(null);
  const [fullscreenVideo, setFullscreenVideo] = React.useState<GalleryVideo | null>(null);

  // Close fullscreen image/video on Escape key
  React.useEffect(() => {
    if (!fullscreenImage && !fullscreenVideo) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFullscreenImage(null);
        setFullscreenVideo(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [fullscreenImage, fullscreenVideo]);

  // Measure actual content height for free-form mode to ensure background extends
  // to the bottom of all absolutely positioned elements.
  const [measuredHeight, setMeasuredHeight] = React.useState<number | null>(null);
  // Canvas height: fixed stable height for text elements
  // Gallery top: measured from the actual bottom edge of the lowest text element + 24px
  const [galleryFlowMargin, setGalleryFlowMargin] = React.useState(0);
  const [galleryFlowOffsetPx, setGalleryFlowOffsetPx] = React.useState(0);
  const [galleryFlowHeight, setGalleryFlowHeight] = React.useState(0);
  const [galleryVideosFlowHeight, setGalleryVideosFlowHeight] = React.useState(0);
  const flowContainerRef = React.useRef<HTMLDivElement>(null);

  // Build a stable dependency string from element positions so the effect
  // re-runs when positions change but not on every keystroke/content change.
  const galleryImgPos = section.galleryImagesPosition || { x: 50, y: 70 };
  const galleryVidPos = section.galleryVideosPosition || { x: 50, y: 220 };
  const heroPositionKey = [
    section.showAvatar !== false && avatarPos ? `avatar:${avatarPos.x},${avatarPos.y}` : '',
    section.showName !== false && namePos ? `name:${namePos.x},${namePos.y}` : '',
    section.showTitle !== false && titlePos ? `title:${titlePos.x},${titlePos.y}` : '',
    section.showSubtitle !== false && subtitlePos ? `subtitle:${subtitlePos.x},${subtitlePos.y}` : '',
    section.showBio !== false && bioPos ? `bio:${bioPos.x},${bioPos.y}` : '',
    section.ctaButtons && section.ctaButtons.length > 0 && ctaPos ? `cta:${ctaPos.x},${ctaPos.y}` : '',
    section.galleryImages && section.galleryImages.length > 0 ? `gimg:${galleryImgPos.x},${galleryImgPos.y}:cols=${section.galleryGridCols || 2}:count=${section.galleryImages.length}` : '',
    section.galleryVideos && section.galleryVideos.length > 0 ? `gvid:${galleryVidPos.x},${galleryVidPos.y}` : '',
  ].filter(Boolean).join('|');

  // No dynamic height measurement needed — the section height is determined
  // naturally by its content (canvas + gallery in normal flow).
  // This avoids feedback loops and layout jumps when gallery column count changes.
  React.useLayoutEffect(() => {
    setGalleryFlowMargin(0);
  }, [heroPositionKey]);

  // Preserve the gallery's normal-flow height after it becomes draggable.
  // Without this footprint, switching it to absolute positioning collapses the
  // hero, which makes the grid jump and exposes the preview background.
  React.useLayoutEffect(() => {
    const gallery = elementRefs.current.galleryImages;
    if (!gallery) return;

    const updateHeight = () => {
      const height = gallery.getBoundingClientRect().height;
      if (height > 0) setGalleryFlowHeight((current) => Math.abs(current - height) > 0.5 ? height : current);
    };

    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(gallery);
    return () => observer.disconnect();
  }, [section.galleryImages?.length, section.galleryGridCols, previewMode]);

  // Preserve the gallery videos' normal-flow height after they become draggable.
  // Same pattern as gallery images above.
  React.useLayoutEffect(() => {
    const videos = elementRefs.current.galleryVideos;
    if (!videos) return;

    const updateHeight = () => {
      const height = videos.getBoundingClientRect().height;
      if (height > 0) setGalleryVideosFlowHeight((current) => Math.abs(current - height) > 0.5 ? height : current);
    };

    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(videos);
    return () => observer.disconnect();
  }, [section.galleryVideos?.length, previewMode]);

  // In 'simple' layout mode, render a simple centered layout (after all hooks)
  // In 'flexible' layout mode, always use free-form (ignore freeFormEnabled flag)
  const layoutMode = usePortfolioStore((s) => s.portfolio.layoutMode);
  if (layoutMode === 'simple') {
    return (
      <section ref={sectionRef} className={cn("relative flex flex-col items-center justify-center text-center px-2 pt-20 pb-2", (section.galleryImages?.length || section.galleryVideos?.length) && "min-h-[auto]", section.backgroundType === 'video' && "min-h-screen")} style={heroSurfaceStyle}>

        {/* Background layer — clipped independently so gallery content can overflow freely */}
        <div className="absolute inset-0 overflow-hidden" style={{ zIndex: 0 }}>
          {!pageReelActive && section.backgroundType === 'video' && section.backgroundValue && (
            <video key={section.backgroundValue} src={section.backgroundValue} autoPlay muted loop playsInline preload="auto" className="absolute inset-0 w-full h-full object-contain" />
          )}
          {overlayStyle && Object.keys(overlayStyle).length > 0 && <div style={overlayStyle} />}
        </div>

        <div className="relative z-10 flex flex-col items-center gap-4 max-w-[100%] w-full">
          {section.showAvatar !== false && section.avatar && (
            <OrbitStage effect={orbitFor('avatar')} urls={(section.galleryImages || []).map(img => img.url)}>
            <ElectricFrame effect={electricBorderFor('avatar')}>
            <PixelSwapPhoto effect={pixelSwapFor('avatar')} firstSrc={section.avatar} swapSrc={section.avatarSwapImage} alt={section.name} aspectRatio="1 / 1" rootClassName={getAvatarShapeClass()} rootStyle={getAvatarSize().style}>
            <OptimizedImage src={section.avatar} alt={section.name} className={cn('object-cover border-4 border-white shadow-lg', getAvatarShapeClass())} dataAttributes={halftonePhotoAttrs('avatar', section.avatar)} style={getAvatarSize().style} width={getAvatarSize().width} height={getAvatarSize().height} />
            </PixelSwapPhoto>
            </ElectricFrame>
            </OrbitStage>
          )}
          {section.showName !== false && (squishyName && section.name ? (
            <SquishyName name={section.name} config={squishyName} theme={theme} className="text-3xl @min-[768px]:text-4xl @min-[768px]:text-5xl font-bold" style={getTextStyle(section.textStyles, 'name', { fontFamily: theme.typography.headingFont, color: theme.colors.text })} />
          ) : cipherName && section.name ? (
            <ScrambleName name={section.name} config={cipherName} className="text-3xl @min-[768px]:text-4xl @min-[768px]:text-5xl font-bold" style={getTextStyle(section.textStyles, 'name', { fontFamily: theme.typography.headingFont, color: theme.colors.text })} />
          ) : ghostName && section.name ? (
            <GhostName name={section.name} config={ghostName} className="text-3xl @min-[768px]:text-4xl @min-[768px]:text-5xl font-bold" style={getTextStyle(section.textStyles, 'name', { fontFamily: theme.typography.headingFont, color: theme.colors.text })} />
          ) : (
            <h1 className="text-3xl @min-[768px]:text-4xl @min-[768px]:text-5xl font-bold" style={getTextStyle(section.textStyles, 'name', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}><AnimatedText text={section.name} textStyles={section.textStyles?.name} /></h1>
          ))}
          {section.showTitle !== false && (
            section.typingWords && section.typingWords.length > 0 ? (
              <h2 className="text-xl @min-[768px]:text-2xl font-medium" style={getTextStyle(section.textStyles, 'title', { color: theme.colors.text })}>
                <TypingAnimation words={section.typingWords} typeSpeed={100} deleteSpeed={50} delayBetween={2000} />
              </h2>
            ) : (
              <h2 className="text-xl @min-[768px]:text-2xl font-medium" style={getTextStyle(section.textStyles, 'title', { color: theme.colors.text })}><AnimatedText text={section.title} textStyles={section.textStyles?.title} /></h2>
            )
          )}
          {section.showSubtitle !== false && (
            <p className="text-lg" style={getTextStyle(section.textStyles, 'subtitle', { color: theme.colors.text })}>{section.subtitleTypingWords && section.subtitleTypingWords.length > 0 ? <TypingAnimation words={section.subtitleTypingWords} typeSpeed={100} deleteSpeed={50} delayBetween={2000} /> : <AnimatedText text={section.subtitle} textStyles={section.textStyles?.subtitle} />}</p>
          )}
          {section.showBio !== false && (
            <p className="text-base" style={getTextStyle(section.textStyles, 'bio', { color: theme.colors.text })}><AnimatedText text={section.bio} textStyles={section.textStyles?.bio} /></p>
          )}
          {section.ctaButtons && section.ctaButtons.length > 0 && (
            <div className="ff-cta-row flex flex-wrap justify-center gap-4 mt-4">
              {section.ctaButtons.map((btn) => (
                <a key={btn.id} href={safeHref(btn.link)}
                  className={cn('inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all hover:opacity-90',
                    btn.variant === 'primary' && 'text-white',
                    btn.variant === 'outline' && 'border-2',
                    btn.variant === 'secondary' && 'text-white')}
                  style={buttonShapeStyle(theme, btn.variant)}
                  onClick={(e) => scrollToAnchor(e, btn.link)}>
                  {btn.label}
                  <ArrowRight className="w-4 h-4" />
                </a>
              ))}
            </div>
          )}
          {/* PDF Reader — after CTA, before gallery, clearly within the hero section */}
          <HeroPdfReader section={section} titleColor={theme.colors.text} onMove={previewMode ? undefined : offset => updateSection(section.id, { pdf: { ...section.pdf!, offset } })} />
          {section.galleryImages && section.galleryImages.length > 0 && (
            <div className="w-full mt-4 flex justify-center">
              {extraGalleryFor(orderedGalleryImages.length) ? <ExtraGallery images={orderedGalleryImages} onSelect={(url, caption) => setFullscreenImage({ url, caption })} /> : carouselFor(orderedGalleryImages.length) ? (
                <CircularStage
                  effect={carouselFor(orderedGalleryImages.length)!}
                  images={orderedGalleryImages}
                  background={String(theme?.colors?.background || '')}
                  onSelect={(url, caption) => setFullscreenImage({ url, caption })}
                />
              ) : flexFor(orderedGalleryImages.length) ? (
                <FlexStage
                  effect={flexFor(orderedGalleryImages.length)!}
                  images={orderedGalleryImages}
                  onSelect={(url, caption) => setFullscreenImage({ url, caption })}
                />
              ) : spiralFor(orderedGalleryImages.length) ? (
                <SpiralStage
                  effect={spiralFor(orderedGalleryImages.length)!}
                  images={orderedGalleryImages}
                  onSelect={(url, caption) => setFullscreenImage({ url, caption })}
                />
              ) : depthFor(orderedGalleryImages.length) ? (
                <DepthStage
                  effect={depthFor(orderedGalleryImages.length)!}
                  images={orderedGalleryImages}
                  onSelect={(url, caption) => setFullscreenImage({ url, caption })}
                />
              ) : accordionFor(orderedGalleryImages.length) ? (
                <AccordionStage
                  effect={accordionFor(orderedGalleryImages.length)!}
                  images={orderedGalleryImages}
                  onSelect={(url, caption) => setFullscreenImage({ url, caption })}
                />
              ) : scrollStackFor(orderedGalleryImages.length) ? (
                <StackStage
                  effect={scrollStackFor(orderedGalleryImages.length)!}
                  images={orderedGalleryImages}
                  onSelect={(url, caption) => setFullscreenImage({ url, caption })}
                />
              ) : orbitFor('gallery') ? (
                <OrbitStage effect={orbitFor('gallery')} urls={orderedGalleryImages.map(img => img.url)} target="gallery" />
              ) : (
              <GalleryParticleIntro images={orderedGalleryImages} enabled={!!section.galleryParticleIntro} columns={section.galleryGridCols || 2}>
              {section.galleryBrowseLightbox ? (
                <GalleryVerticalDeck items={orderedGalleryImages} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} showDescriptions={(item) => showImageDescription(section, item)} />
              ) : section.galleryCoverflow ? (
                <GalleryCoverflow items={orderedGalleryImages} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} showDescriptions={(item) => showImageDescription(section, item)} />
              ) : section.gallerySlideshow ? (
                <GallerySlideshow items={orderedGalleryImages} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} showDescriptions={(item) => showImageDescription(section, item)} />
              ) : section.galleryExpandCards ? (
                <GalleryExpandCards items={orderedGalleryImages} columns={section.galleryGridCols || 2} showDescriptions={(item) => showImageDescription(section, item)} />
              ) : section.galleryStaggerReveal ? (
                <GalleryStaggerReveal items={orderedGalleryImages} columns={section.galleryGridCols || 2} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} showDescriptions={(item) => showImageDescription(section, item)} />
              ) : section.galleryTiltedCards ? (
                <GalleryTiltedCards items={orderedGalleryImages} columns={section.galleryGridCols || 2} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} showDescriptions={(item) => showImageDescription(section, item)} />
              ) : section.galleryFlyingPosters ? (
                <GalleryFlyingPosters items={orderedGalleryImages} columns={section.galleryGridCols || 2} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} />
              ) : section.galleryCardSwap ? (
                <GalleryCardSwap items={orderedGalleryImages} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} />
              ) : section.galleryElasticScrubber ? (
                <GalleryElasticScrubber items={orderedGalleryImages} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} />
              ) : section.galleryInfiniteMenu ? (
                <GalleryInfiniteMenu items={orderedGalleryImages} columns={section.galleryGridCols || 2} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} />
              ) : section.galleryBounceCards ? (
                <GalleryBounceCards items={orderedGalleryImages} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} />
              ) : section.galleryFlipCards ? (
                <GalleryFlipCards items={orderedGalleryImages} columns={section.galleryGridCols || 2} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} />
              ) : (
              <div
                className="gallery-image-grid grid gap-6"
                data-single-column={(section.galleryGridCols || 2) === 1}
                style={{
                  gridTemplateColumns: `repeat(${section.galleryGridCols || 2}, minmax(0, 1fr))`,
                  maxWidth: '1136px',
                  width: '100%',
                }}
              >
 
                {orderedGalleryImages.map((img) => {
                  return (
                    <div
                      key={img.id}
                      data-double-tap className={cn('relative self-start group overflow-hidden cursor-pointer hover:shadow-lg transition-shadow border border-gray-200 rounded-lg', galleryTargetLockable(section) && 'cursor-target')}
                      data-cursor-label={galleryTargetLockable(section) ? (img.caption || 'View photo') : undefined}
                      ref={galleryTileRef(!!section.galleryTileHover, !!section.galleryBlurIn && usePortfolioStore.getState().portfolio.motion?.enabled !== false)}
                      onClick={() => setFullscreenImage({ url: img.url, caption: img.caption })}
                    >
                      <ElectricFrame effect={electricBorderFor('gallery')}>
                      <PixelSwapPhoto gallery effect={pixelSwapFor('gallery')} firstSrc={img.url} swapSrc={img.swapImage} alt={img.caption || 'Gallery'} aspectRatio={img.naturalWidth && img.naturalHeight ? `${img.naturalWidth} / ${img.naturalHeight}` : undefined}>
                      <OptimizedImage
                        src={img.url}
                        dataAttributes={halftonePhotoAttrs('gallery', img.url)}
                        alt={img.caption || 'Gallery'}
                        className="block w-full h-auto"
                      />
                      </PixelSwapPhoto>
                      </ElectricFrame>
                      <PhotoLikeBar />
                      <GalleryTileCaptionHover img={img} showDescription={showImageDescription(section, img)} />
                    </div>
                  );
                })}
              </div>
              )}
              </GalleryParticleIntro>
              )}
            </div>
          )}
          {section.galleryVideos && section.galleryVideos.length > 0 && (
            <div className="w-full mt-4 flex justify-center">
              <div
                className="grid gap-6"
                style={{
                  gridTemplateColumns: `repeat(${section.galleryVideoGridCols || 1}, minmax(0, 1fr))`,
                  maxWidth: '1136px',
                  width: '100%',
                }}
              >
                {section.galleryVideos.map((video) => (
                  <div key={video.id} className="relative group rounded-lg overflow-hidden bg-gray-900 aspect-video">
                    {hoverVideoEnabled && video.type === 'uploaded' ? <HoverVideoPlayer videoSrc={safeEmbedUrl(video.url)} muted enableControls className="h-full w-full" /> : video.type === 'youtube' ? (
                      <iframe
                        src={safeEmbedUrl(video.url)}
                        className="w-full h-full"
                        allowFullScreen
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        title={video.caption || 'Video'}
                      />
                    ) : video.type === 'vimeo' ? (
                      <iframe
                        src={safeEmbedUrl(video.url)}
                        className="w-full h-full"
                        allowFullScreen
                        allow="autoplay; fullscreen; picture-in-picture"
                        title={video.caption || 'Video'}
                      />
                    ) : (
                      <video className="w-full h-full object-cover" controls>
                        <source src={safeEmbedUrl(video.url)} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {section.showScrollIndicator && (

          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer" onClick={scrollToNext}>
            <ChevronDown className="w-6 h-6" style={{ color: theme.colors.text }} />
          </div>
        )}

        <GalleryLightbox src={fullscreenImage?.url ?? null} caption={fullscreenImage?.caption} onClose={() => setFullscreenImage(null)} items={orderedGalleryImages} onNavigate={section.galleryBrowseLightbox || section.galleryCoverflow ? (item) => setFullscreenImage({ url: item.url, caption: item.caption }) : undefined} axis={section.galleryCoverflow && !section.galleryBrowseLightbox ? 'horizontal' : 'vertical'} />
      </section>
    );
  }

  // Section height: fixed canvas (60vh) + gallery flows naturally below.
  // The grid is a standalone block, not an overlay inside the free-form text canvas.
  // Legacy saved positions are intentionally ignored to prevent content overlap.
  const galleryIsDragged = !!section.galleryImagesPosition;
  const galleryFlowOffset = galleryFlowOffsetPx;

  // When the gallery is dragged (absolutely positioned) it no longer
  // contributes to the section's natural height.  Use the measured
  // galleryFlowHeight (tracked via ResizeObserver) to make the section
  // tall enough so the background covers the entire gallery — especially
  // important for a single-column layout which can be very tall.
  const isVideoBg = section.backgroundType === 'video' && !!section.backgroundValue;
  const canvasMinHeight = isVideoBg ? 600 : 480; // taller canvas for video backgrounds
  const galleryVideosIsDragged = !!section.galleryVideosPosition;
  // Account for both gallery images and videos heights when calculating the
  // section's minHeight so the background always covers all content.
  // Only count the height of gallery content that is DRAGGED (absolute, out of flow).
  // Content in normal flow already contributes to the section's natural height,
  // so adding it to minHeight would double-count and create a huge gap.
  const draggedGalleryHeight = (galleryIsDragged ? galleryFlowHeight : 0) + (galleryVideosIsDragged ? galleryVideosFlowHeight : 0);
  const anyGalleryDragged = galleryIsDragged || galleryVideosIsDragged;
  const hasGallery = (section.galleryImages && section.galleryImages.length > 0) || (section.galleryVideos && section.galleryVideos.length > 0);
  // Calculate the actual bottom of dragged gallery content.
  // Position is a percentage of the flow container, which has height = galleryFlowHeight.
  // Gallery bottom = (positionY% * flowHeight) + galleryHeight
  const galleryImgBottom = galleryIsDragged && galleryFlowHeight > 0 && section.galleryImagesPosition
    ? (section.galleryImagesPosition.y / 100) * galleryFlowHeight + galleryFlowHeight
    : 0;
  const galleryVidBottom = galleryVideosIsDragged && galleryVideosFlowHeight > 0 && section.galleryVideosPosition
    ? (section.galleryVideosPosition.y / 100) * galleryVideosFlowHeight + galleryVideosFlowHeight
    : 0;
  // Canvas is in normal flow with minHeight 400px
  const contentBottom = Math.max(400, galleryImgBottom, galleryVidBottom);
  const dynamicMinHeight = anyGalleryDragged && contentBottom > 400
    ? `${contentBottom + 20}px`
    : (isVideoBg || pageReelActive) ? '100vh' : '60vh'; // A video or a reel background fills the first screen


  return (
    <section ref={sectionRef} className="relative w-full" style={{ ...heroSurfaceStyle, minHeight: compact ? 'auto' : dynamicMinHeight }}>
      {/* Background layer — parallax-enabled when section.parallaxEnabled is true */}
      {!pageReelActive && section.backgroundType === 'video' && section.backgroundValue && (
        <video key={section.backgroundValue} src={section.backgroundValue} autoPlay muted loop playsInline preload="auto" className="absolute inset-0 w-full h-full object-contain" style={{ zIndex: 0 }} />
      )}
      {!pageReelActive && section.backgroundType === 'image' && section.backgroundValue && section.parallaxEnabled && (
        <div className="absolute inset-0 overflow-hidden" style={{ zIndex: 0 }}>
          <Parallax speed={0.3} className="absolute inset-0">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url(${section.backgroundValue})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                // Scale up slightly so the parallax movement doesn't reveal edges
                width: '120%',
                height: '120%',
                left: '-10%',
                top: '-10%',
              }}
            />
          </Parallax>
        </div>
      )}
      {/* Non-parallax image/color/gradient background - rendered on wrapper, skip here */}

      {/* Fixed-height free-form canvas for text elements (avatar, name, title, subtitle, bio, CTA) */}
      {/* Positions use % within this stable canvas, not the full expanding section */}
      {/* Canvas height is measured from the actual bottom edge of the lowest text element + 20px gap */}
      <div ref={canvasRef} className="relative flex flex-col items-center gap-4 pt-20 pb-8" style={{ height: 'auto', minHeight: compact ? 0 : (isVideoBg ? '100vh' : '60vh'), ...(compact ? { paddingTop: 0, paddingBottom: 0 } : null), zIndex: 10 }}>
        {/* Background Shapes — rendered behind text elements (zIndex 0-9) */}
        {(section.backgroundShapes || []).map((shape) => (
          <div
            key={shape.id}
            className={cn('absolute', !previewMode && 'cursor-move', dragging === `shape-${shape.id}` && 'z-20')}
            style={{
              left: `${shape.position.x}%`,
              top: `${shape.position.y}%`,
              width: `${shape.width}px`,
              height: `${shape.height}px`,
              zIndex: shape.zIndex,
              pointerEvents: decorative ? 'none' : 'auto',
              transform: `translate(-50%, -50%) rotate(${shape.rotation || 0}deg)`,
            }}
            onMouseDown={decorative ? undefined : (e) => handleMouseDown(e, `shape-${shape.id}` as any)}
            onTouchStart={decorative ? undefined : (e) => handleTouchStart(e, `shape-${shape.id}` as any)}
          >
            {shape.shape === 'rectangle' && (
              <div style={{ width: '100%', height: '100%', backgroundColor: shape.color, opacity: shape.opacity / 100 }} />
            )}
            {shape.shape === 'rounded' && (
              <div style={{ width: '100%', height: '100%', backgroundColor: shape.color, opacity: shape.opacity / 100, borderRadius: `${shape.borderRadius || 16}px` }} />
            )}
            {shape.shape === 'circle' && (
              <div style={{ width: '100%', height: '100%', backgroundColor: shape.color, opacity: shape.opacity / 100, borderRadius: '50%' }} />
            )}
            {shape.shape === 'triangle' && (
              <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ opacity: shape.opacity / 100 }}>
                <polygon points="50,0 100,100 0,100" fill={shape.color} />
              </svg>
            )}
            {/* Corner + edge resize handles — only in edit mode */}
            {!previewMode && !decorative && (
              <>
                {(['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'] as const).map((handle) => {
                  const positions: Record<string, React.CSSProperties> = {
                    nw: { top: -6, left: -6, cursor: 'nwse-resize' },
                    n:  { top: -6, left: '50%', transform: 'translateX(-50%)', cursor: 'ns-resize' },
                    ne: { top: -6, right: -6, cursor: 'nesw-resize' },
                    e:  { top: '50%', right: -6, transform: 'translateY(-50%)', cursor: 'ew-resize' },
                    se: { bottom: -6, right: -6, cursor: 'nwse-resize' },
                    s:  { bottom: -6, left: '50%', transform: 'translateX(-50%)', cursor: 'ns-resize' },
                    sw: { bottom: -6, left: -6, cursor: 'nesw-resize' },
                    w:  { top: '50%', left: -6, transform: 'translateY(-50%)', cursor: 'ew-resize' },
                  };
                  const isCorner = handle.length === 2;
                  return (
                    <div
                      key={handle}
                      className={cn(
                        'absolute bg-blue-500 border-2 border-white rounded-sm shadow-sm z-30',
                        isCorner ? 'w-3.5 h-3.5' : 'w-3 h-3.5'
                      )}
                      style={{ ...positions[handle], pointerEvents: 'auto' }}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setResizing({ id: shape.id, corner: handle, startWidth: shape.width, startHeight: shape.height, startMouseX: e.clientX, startMouseY: e.clientY, startPosX: shape.position.x, startPosY: shape.position.y });
                      }}
                      onTouchStart={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        const touch = e.touches[0];
                        setResizing({ id: shape.id, corner: handle, startWidth: shape.width, startHeight: shape.height, startMouseX: touch.clientX, startMouseY: touch.clientY, startPosX: shape.position.x, startPosY: shape.position.y });
                      }}
                    />
                  );
                })}
              </>
            )}
          </div>
        ))}

        {/* Avatar */}
        {section.showAvatar !== false && section.avatar && (
          <div ref={(node) => { elementRefs.current['avatar'] = node; }} className={cn(avatarPos ? 'absolute transform -translate-x-1/2 -translate-y-1/2' : '', !previewMode && 'cursor-move', dragging === 'avatar' && 'z-20')}
            style={avatarPos ? { left: `${avatarPos.x}%`, top: `${avatarPos.y}%`, zIndex: 10, pointerEvents: 'auto', outline: 'none' } : { zIndex: 10, pointerEvents: 'auto', outline: 'none' }}
            onMouseDown={(e) => {
              console.log('👆 Avatar mousedown');
              e.stopPropagation();
              handleMouseDown(e, 'avatar');
            }}
            onTouchStart={(e) => {
              console.log('👆 Avatar touchstart');
              e.stopPropagation();
              handleTouchStart(e, 'avatar');
            }}
            title={!previewMode ? 'Drag to move • Ctrl+Click to edit' : undefined}
          >
            <OrbitStage effect={orbitFor('avatar')} urls={(section.galleryImages || []).map(img => img.url)}>
            <ElectricFrame effect={electricBorderFor('avatar')}>
            <PixelSwapPhoto effect={pixelSwapFor('avatar')} firstSrc={section.avatar} swapSrc={section.avatarSwapImage} alt={section.name} aspectRatio="1 / 1" rootClassName={getAvatarShapeClass()} rootStyle={getAvatarSize().style}>
            <OptimizedImage src={section.avatar} alt={section.name} className={cn('object-cover border-4 border-white shadow-lg pointer-events-none', getAvatarShapeClass())} dataAttributes={halftonePhotoAttrs('avatar', section.avatar)} style={getAvatarSize().style} width={getAvatarSize().width} height={getAvatarSize().height} />
            </PixelSwapPhoto>
            </ElectricFrame>
            </OrbitStage>
          </div>
        )}

        {/* Name */}
        {section.showName !== false && (
          <div ref={(node) => { elementRefs.current['name'] = node; }} className={cn(namePos ? 'absolute transform -translate-x-1/2 -translate-y-1/2' : '', 'text-center', !previewMode && 'cursor-move', dragging === 'name' && 'z-20')}
            style={namePos ? { left: `${namePos.x}%`, top: `${namePos.y}%`, zIndex: 10, pointerEvents: 'auto', outline: 'none' } : { zIndex: 10, pointerEvents: 'auto', outline: 'none' }}
            tabIndex={-1}
            onMouseDown={(e) => handleMouseDown(e, 'name')}
            onTouchStart={(e) => handleTouchStart(e, 'name')}
            title={!previewMode ? 'Drag to move • Ctrl+Click to edit' : undefined}
          >
            {squishyName && section.name ? (
            <SquishyName name={section.name} config={squishyName} theme={theme} className="text-3xl @min-[768px]:text-4xl @min-[768px]:text-5xl font-bold whitespace-nowrap" style={getTextStyle(section.textStyles, 'name', { fontFamily: theme.typography.headingFont, color: theme.colors.text })} />
          ) : cipherName && section.name ? (
            <ScrambleName name={section.name} config={cipherName} className="text-3xl @min-[768px]:text-4xl @min-[768px]:text-5xl font-bold whitespace-nowrap" style={getTextStyle(section.textStyles, 'name', { fontFamily: theme.typography.headingFont, color: theme.colors.text })} />
          ) : ghostName && section.name ? (
            <GhostName name={section.name} config={ghostName} className="text-3xl @min-[768px]:text-4xl @min-[768px]:text-5xl font-bold whitespace-nowrap" style={getTextStyle(section.textStyles, 'name', { fontFamily: theme.typography.headingFont, color: theme.colors.text })} />
          ) : (
            <h1 className="text-3xl @min-[768px]:text-4xl @min-[768px]:text-5xl font-bold whitespace-nowrap" style={getTextStyle(section.textStyles, 'name', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}><AnimatedText text={section.name} textStyles={section.textStyles?.name} /></h1>
          )}
          </div>
        )}

        {/* Title */}
        {section.showTitle !== false && (
          <div ref={(node) => { elementRefs.current['title'] = node; }} className={cn(titlePos ? 'absolute transform -translate-x-1/2 -translate-y-1/2' : '', 'text-center', !previewMode && 'cursor-move', dragging === 'title' && 'z-20')}
            style={titlePos ? { left: `${titlePos.x}%`, top: `${titlePos.y}%`, zIndex: 10, pointerEvents: 'auto' } : { zIndex: 10, pointerEvents: 'auto' }}
            onMouseDown={(e) => handleMouseDown(e, 'title')}
            onTouchStart={(e) => handleTouchStart(e, 'title')}
            title={!previewMode ? 'Drag to move • Ctrl+Click to edit' : undefined}
          >
            {section.typingWords && section.typingWords.length > 0 ? (
              <h2 className="text-xl @min-[768px]:text-2xl font-medium whitespace-nowrap" style={getTextStyle(section.textStyles, 'title', { color: theme.colors.text })}>
                <TypingAnimation words={section.typingWords} typeSpeed={100} deleteSpeed={50} delayBetween={2000} />
              </h2>
            ) : (
              <h2 className="text-xl @min-[768px]:text-2xl font-medium whitespace-nowrap" style={getTextStyle(section.textStyles, 'title', { color: theme.colors.text })}><AnimatedText text={section.title} textStyles={section.textStyles?.title} /></h2>
            )}
          </div>
        )}

        {/* Subtitle */}
        {section.showSubtitle !== false && (
          <div ref={(node) => { elementRefs.current['subtitle'] = node; }} className={cn(subtitlePos ? 'absolute transform -translate-x-1/2 -translate-y-1/2' : '', 'text-center', !previewMode && 'cursor-move', dragging === 'subtitle' && 'z-20')}
            style={subtitlePos ? { left: `${subtitlePos.x}%`, top: `${subtitlePos.y}%`, zIndex: 10, pointerEvents: 'auto' } : { zIndex: 10, pointerEvents: 'auto' }}
            onMouseDown={(e) => handleMouseDown(e, 'subtitle')}
            onTouchStart={(e) => handleTouchStart(e, 'subtitle')}
            title={!previewMode ? 'Drag to move • Ctrl+Click to edit' : undefined}
          >
            <p className="text-lg max-w-full break-words" style={getTextStyle(section.textStyles, 'subtitle', { color: theme.colors.text })}>{section.subtitleTypingWords && section.subtitleTypingWords.length > 0 ? <TypingAnimation words={section.subtitleTypingWords} typeSpeed={100} deleteSpeed={50} delayBetween={2000} /> : <AnimatedText text={section.subtitle} textStyles={section.textStyles?.subtitle} />}</p>
          </div>
        )}

        {/* Bio — top-aligned so tall content renders below the drop point */}
        {section.showBio !== false && (
          <div ref={(node) => { elementRefs.current['bio'] = node; }} className={cn(bioPos ? 'absolute transform -translate-x-1/2' : '', 'text-center', !previewMode && 'cursor-move', dragging === 'bio' && 'z-20')}
            style={bioPos ? { left: `${bioPos.x}%`, top: `${bioPos.y}%`, zIndex: 10, pointerEvents: 'auto', maxWidth: section.textStyles?.bio?.maxWidth || 'min(500px, 80vw)' } : { zIndex: 10, pointerEvents: 'auto' }}
            onMouseDown={(e) => handleMouseDown(e, 'bio')}
            onTouchStart={(e) => handleTouchStart(e, 'bio')}
            title={!previewMode ? 'Drag to move • Ctrl+Click to edit' : undefined}
          >
            <p className="text-base" style={getTextStyle(section.textStyles, 'bio', { color: theme.colors.text })}><AnimatedText text={section.bio} textStyles={section.textStyles?.bio} /></p>
          </div>
        )}

        {/* CTA Buttons */}
        {section.ctaButtons && section.ctaButtons.length > 0 && (
          <div className={cn(ctaPos ? 'absolute transform -translate-x-1/2 -translate-y-1/2' : '', 'ff-cta-row flex flex-col @min-[640px]:flex-row flex-wrap justify-center gap-3 @min-[640px]:gap-4 items-center', !previewMode && 'cursor-move', dragging === 'ctaButtons' && 'z-20')}
            style={ctaPos ? { left: `${ctaPos.x}%`, top: `${ctaPos.y}%`, zIndex: 10, pointerEvents: 'auto' } : { zIndex: 10, pointerEvents: 'auto' }}
            onMouseDown={(e) => handleMouseDown(e, 'ctaButtons')}
            onTouchStart={(e) => handleTouchStart(e, 'ctaButtons')}
            title={!previewMode ? 'Drag to move • Ctrl+Click to edit' : undefined}
          >
            {section.ctaButtons.map((btn) => (
              <a key={btn.id} href={safeHref(btn.link)}
                className={cn('inline-flex items-center gap-2 px-4 @min-[640px]:px-6 py-2.5 @min-[640px]:py-3 rounded-lg font-medium transition-all hover:opacity-90 whitespace-nowrap text-sm @min-[640px]:text-base',
                  btn.variant === 'primary' && 'text-white',
                  btn.variant === 'outline' && 'border-2',
                  btn.variant === 'secondary' && 'text-white')}
                style={buttonShapeStyle(theme, btn.variant)}
                onClick={(e) => scrollToAnchor(e, btn.link)}>
                {btn.label}
                <ArrowRight className="w-4 h-4" />
              </a>
            ))}
          </div>
        )}

        {/* Scroll indicator */}
        {section.showScrollIndicator && !compact && (
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer" onClick={scrollToNext}>
            <ChevronDown className="w-6 h-6" style={{ color: theme.colors.text }} />
          </div>
        )}
      </div>{/* End of fixed-height free-form canvas */}

      {/* PDF Reader — between canvas and gallery, clearly within the hero section */}
      {!(!compact && !section.showPdf) && <HeroPdfReader section={section} titleColor={theme.colors.text} onMove={previewMode || compact ? undefined : offset => updateSection(section.id, { pdf: { ...section.pdf!, offset } })} tileMoveHint={!previewMode} />}

      {/* Gallery and Videos flow below the canvas in normal document flow */}
      <div
        ref={flowContainerRef}
        className={cn(galleryIsDragged ? 'absolute left-0 right-0 top-0' : 'relative')}
        style={galleryIsDragged
          ? { zIndex: 15, pointerEvents: 'none', height: galleryFlowHeight > 0 ? `${galleryFlowHeight}px` : 'max(60vh, 480px)' }
          : { zIndex: 15, paddingBottom: '0.5rem', marginTop: `${galleryFlowMargin + galleryFlowOffset}px` }

        }
      >


      {/* Gallery Images — absolutely positioned: uses autoGalleryTop (measured from bio bottom + 24px) when not dragged, or saved position when dragged */}
      {section.galleryImages && section.galleryImages.length > 0 && (() => {
        const isDragged = !!section.galleryImagesPosition;
        return (
        <div
          ref={(node) => { elementRefs.current['galleryImages'] = node; }}
          className={cn(
            isDragged ? 'absolute transform -translate-x-1/2' : 'w-full flex justify-center',

          )}
          style={isDragged ? {
            left: `${section.galleryImagesPosition!.x}%`,
            top: `${section.galleryImagesPosition!.y}%`,
            zIndex: dragging === 'galleryImages' ? 20 : 5,
            pointerEvents: 'auto',
            width: '80%',
            maxWidth: '1136px',
          } : {
            zIndex: 5,
            pointerEvents: 'auto',
            padding: '0 0 0.5rem',
            width: '80%',
            maxWidth: '1136px',
            margin: '0 auto',
            boxSizing: 'border-box',
            position: 'relative',
          }}
          onMouseDown={!previewMode ? (e) => handleMouseDown(e, 'galleryImages') : undefined}
          onTouchStart={!previewMode ? (e) => handleTouchStart(e, 'galleryImages') : undefined}
          title={!previewMode ? 'Drag to move • Ctrl+Click to edit' : undefined}
          onClick={!previewMode ? (e) => { e.stopPropagation(); if (e.ctrlKey || e.metaKey) { selectElement(section.id, 'galleryImages'); } } : undefined}
        >
          {extraGalleryFor(orderedGalleryImages.length) ? <ExtraGallery images={orderedGalleryImages} onSelect={(url, caption) => setFullscreenImage({ url, caption })} /> : carouselFor(orderedGalleryImages.length) ? (
            <CircularStage
              effect={carouselFor(orderedGalleryImages.length)!}
              images={orderedGalleryImages}
              background={String(theme?.colors?.background || '')}
              onSelect={(url, caption) => setFullscreenImage({ url, caption })}
            />
          ) : flexFor(orderedGalleryImages.length) ? (
            <FlexStage
              effect={flexFor(orderedGalleryImages.length)!}
              images={orderedGalleryImages}
              onSelect={(url, caption) => setFullscreenImage({ url, caption })}
            />
          ) : spiralFor(orderedGalleryImages.length) ? (
            <SpiralStage
              effect={spiralFor(orderedGalleryImages.length)!}
              images={orderedGalleryImages}
              onSelect={(url, caption) => setFullscreenImage({ url, caption })}
            />
          ) : depthFor(orderedGalleryImages.length) ? (
            <DepthStage
              effect={depthFor(orderedGalleryImages.length)!}
              images={orderedGalleryImages}
              onSelect={(url, caption) => setFullscreenImage({ url, caption })}
            />
          ) : accordionFor(orderedGalleryImages.length) ? (
            <AccordionStage
              effect={accordionFor(orderedGalleryImages.length)!}
              images={orderedGalleryImages}
              onSelect={(url, caption) => setFullscreenImage({ url, caption })}
            />
          ) : scrollStackFor(orderedGalleryImages.length) ? (
            <StackStage
              effect={scrollStackFor(orderedGalleryImages.length)!}
              images={orderedGalleryImages}
              onSelect={(url, caption) => setFullscreenImage({ url, caption })}
            />
          ) : orbitFor('gallery') ? (
            <OrbitStage effect={orbitFor('gallery')} urls={orderedGalleryImages.map(img => img.url)} target="gallery" />
          ) : (
          <GalleryParticleIntro images={orderedGalleryImages} enabled={!!section.galleryParticleIntro} columns={section.galleryGridCols || 2}>
          {section.galleryBrowseLightbox ? (
            <GalleryVerticalDeck items={orderedGalleryImages} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} showDescriptions={(item) => showImageDescription(section, item)} />
          ) : section.galleryCoverflow ? (
            <GalleryCoverflow items={orderedGalleryImages} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} showDescriptions={(item) => showImageDescription(section, item)} />
          ) : section.gallerySlideshow ? (
            <GallerySlideshow items={orderedGalleryImages} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} showDescriptions={(item) => showImageDescription(section, item)} />
              ) : section.galleryExpandCards ? (
                <GalleryExpandCards items={orderedGalleryImages} columns={section.galleryGridCols || 2} showDescriptions={(item) => showImageDescription(section, item)} />
              ) : section.galleryStaggerReveal ? (
                <GalleryStaggerReveal items={orderedGalleryImages} columns={section.galleryGridCols || 2} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} showDescriptions={(item) => showImageDescription(section, item)} />
          ) : section.galleryTiltedCards ? (
                <GalleryTiltedCards items={orderedGalleryImages} columns={section.galleryGridCols || 2} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} showDescriptions={(item) => showImageDescription(section, item)} />
              ) : section.galleryFlyingPosters ? (
                <GalleryFlyingPosters items={orderedGalleryImages} columns={section.galleryGridCols || 2} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} />
              ) : section.galleryCardSwap ? (
                <GalleryCardSwap items={orderedGalleryImages} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} />
          ) : section.galleryElasticScrubber ? (
                <GalleryElasticScrubber items={orderedGalleryImages} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} />
          ) : section.galleryInfiniteMenu ? (
                <GalleryInfiniteMenu items={orderedGalleryImages} columns={section.galleryGridCols || 2} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} />
          ) : section.galleryBounceCards ? (
                <GalleryBounceCards items={orderedGalleryImages} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} />
          ) : section.galleryFlipCards ? (
                <GalleryFlipCards items={orderedGalleryImages} columns={section.galleryGridCols || 2} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} />
          ) : (
          <div
            className="gallery-image-grid grid gap-6"
            data-single-column={(section.galleryGridCols || 2) === 1}
            style={{
              width: '100%',
              maxWidth: 'none',
              gridTemplateColumns: `repeat(${section.galleryGridCols || 2}, minmax(0, 1fr))`,
            }}
          >
            {orderedGalleryImages.map((img) => {
              return (
                <div
                  key={img.id}
                  data-double-tap className={cn('relative self-start group overflow-hidden cursor-pointer hover:shadow-lg transition-shadow border border-gray-200 rounded-lg', galleryTargetLockable(section) && 'cursor-target')}
                  data-cursor-label={galleryTargetLockable(section) ? (img.caption || 'View photo') : undefined}
                  ref={galleryTileRef(!!section.galleryTileHover, !!section.galleryBlurIn && usePortfolioStore.getState().portfolio.motion?.enabled !== false)}
                  onClick={(e) => { e.stopPropagation(); setFullscreenImage({ url: img.url, caption: img.caption }); }}
                >
                  <ElectricFrame effect={electricBorderFor('gallery')}>
                  <PixelSwapPhoto gallery effect={pixelSwapFor('gallery')} firstSrc={img.url} swapSrc={img.swapImage} alt={img.caption || 'Gallery'} aspectRatio={img.naturalWidth && img.naturalHeight ? `${img.naturalWidth} / ${img.naturalHeight}` : undefined}>
                    <OptimizedImage
                    src={img.url}
                    dataAttributes={halftonePhotoAttrs('gallery', img.url)}
                    alt={img.caption || 'Gallery'}
                    className="block w-full h-auto"
                  />
                  </PixelSwapPhoto>
                  </ElectricFrame>
                  <PhotoLikeBar />
                  <GalleryTileCaptionHover img={img} showDescription={showImageDescription(section, img)} />
                </div>
              );
            })}
          </div>
          )}
          </GalleryParticleIntro>
          )}
        </div>
      );
      })()}

      {/* When gallery images are dragged (absolute, out of flow), add a spacer
          inside the flow container so the videos below are pushed to the bottom
          of the photo grid. The spacer height is tracked by ResizeObserver so
          it updates when the column count changes. */}
      {galleryIsDragged && galleryFlowHeight > 0 && section.galleryVideos && section.galleryVideos.length > 0 && !section.galleryVideosPosition && (
        <div style={{ height: `${galleryFlowHeight + 24}px` }} />
      )}

      {/* Gallery Videos — inside the flow container so they naturally follow
          the gallery images. When not dragged, they flow after the images.
          When dragged (absolute), they can be freely positioned. */}
      {section.galleryVideos && section.galleryVideos.length > 0 && (
        <div
          ref={(node) => { elementRefs.current['galleryVideos'] = node; }}
          className={cn(
            section.galleryVideosPosition ? 'absolute transform -translate-x-1/2' : 'w-full flex justify-center',
            !previewMode && 'cursor-move',
            dragging === 'galleryVideos' && 'z-20'
          )}
          style={section.galleryVideosPosition ? {
            left: `${section.galleryVideosPosition.x}%`,
            top: `${section.galleryVideosPosition.y}%`,
            zIndex: 5,
            width: '80%',
            maxWidth: '1136px',
            pointerEvents: 'auto',
          } : {
            zIndex: 1,
            padding: '0 0 2rem',
            width: '100%',
            maxWidth: '1136px',
            margin: '24px auto 0 auto',
            pointerEvents: 'auto',
          }}
          onMouseDown={(e) => handleMouseDown(e, 'galleryVideos')}
          onTouchStart={(e) => handleTouchStart(e, 'galleryVideos')}
          title={!previewMode ? 'Drag to move • Ctrl+Click to edit' : undefined}
          onClick={!previewMode ? (e) => { e.stopPropagation(); if (e.ctrlKey || e.metaKey) { selectElement(section.id, 'galleryVideos'); } } : undefined}
        >
          <div className="grid gap-6" style={{ width: '100%', gridTemplateColumns: `repeat(${section.galleryVideoGridCols || 1}, minmax(0, 1fr))` }}>
            {section.galleryVideos.map((video) => (
              <div key={video.id} className="relative group rounded-lg overflow-hidden bg-gray-900 cursor-pointer" style={{ aspectRatio: '16 / 9', width: '100%', minHeight: '200px' }} onClick={(e) => { if (previewMode && !(hoverVideoEnabled && video.type === 'uploaded')) { e.stopPropagation(); setFullscreenVideo(video); } }}>

                {previewMode && hoverVideoEnabled && video.type === 'uploaded' ? <HoverVideoPlayer videoSrc={safeEmbedUrl(video.url)} muted enableControls className="h-full w-full" /> : video.type === 'youtube' ? (
                  <iframe src={safeEmbedUrl(video.url)} className="w-full h-full" style={{ pointerEvents: previewMode ? 'auto' : 'none' }} allowFullScreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" title={video.caption || 'Video'} />
                ) : video.type === 'vimeo' ? (
                  <iframe src={safeEmbedUrl(video.url)} className="w-full h-full" style={{ pointerEvents: previewMode ? 'auto' : 'none' }} allowFullScreen allow="autoplay; fullscreen; picture-in-picture" title={video.caption || 'Video'} />
                ) : (
                  <video className="w-full h-full object-cover" style={{ pointerEvents: previewMode ? 'auto' : 'none' }} controls><source src={safeEmbedUrl(video.url)} type="video/mp4" />Your browser does not support the video tag.</video>
                )}
                {!previewMode && <div className="absolute inset-0" style={{ cursor: 'move' }} />}
                {previewMode && !(hoverVideoEnabled && video.type === 'uploaded') && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 rounded-full bg-white/80 flex items-center justify-center">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="black"><path d="M8 5v14l11-7z" /></svg>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      </div>{/* End of gallery/videos flow container */}

      <GalleryLightbox src={fullscreenImage?.url ?? null} caption={fullscreenImage?.caption} onClose={() => setFullscreenImage(null)} items={orderedGalleryImages} onNavigate={section.galleryBrowseLightbox || section.galleryCoverflow ? (item) => setFullscreenImage({ url: item.url, caption: item.caption }) : undefined} axis={section.galleryCoverflow && !section.galleryBrowseLightbox ? 'horizontal' : 'vertical'} />

      {fullscreenVideo && (
        <div
          className="fixed inset-0 bg-black z-[9999] flex items-center justify-center p-4"
          onClick={() => setFullscreenVideo(null)}
          style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}
        >
          <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative" style={{ paddingBottom: '56.25%', height: 0 }}>
              {fullscreenVideo.type === 'youtube' ? (
                <iframe src={safeEmbedUrl(fullscreenVideo.url)} className="absolute top-0 left-0 w-full h-full" allowFullScreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" title={fullscreenVideo.caption || 'Video'} />
              ) : fullscreenVideo.type === 'vimeo' ? (
                <iframe src={safeEmbedUrl(fullscreenVideo.url)} className="absolute top-0 left-0 w-full h-full" allowFullScreen allow="autoplay; fullscreen; picture-in-picture" title={fullscreenVideo.caption || 'Video'} />
              ) : (
                <video className="absolute top-0 left-0 w-full h-full" controls autoPlay><source src={safeEmbedUrl(fullscreenVideo.url)} type="video/mp4" />Your browser does not support the video tag.</video>
              )}
            </div>
            <button
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10 bg-black/50 rounded-full p-2"
              onClick={() => setFullscreenVideo(null)}
              title="Close"
            >
              <X className="w-8 h-8" />
            </button>
          </div>
        </div>
      )}

    </section>
  );
}



// ============ ABOUT ============
function AboutPreview({ section, theme }: { section: AboutSection; theme: any }) {
  const [fullscreenImage, setFullscreenImage] = React.useState<{ url: string; caption?: string } | null>(null);
  const [galleryColumns, setGalleryColumns] = React.useState(2);
  React.useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)');
    const update = () => setGalleryColumns(query.matches ? 3 : 2);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  const orderedGalleryImages = useGalleryOrder(section.galleryImages, galleryColumns);
  const { updateSection, selectElement } = usePortfolioStore();
  const previewMode = usePortfolioStore((s) => s.previewMode);
  const imageShapeClass = section.imageShape === 'circle' ? 'rounded-full' : section.imageShape === 'square' ? 'rounded-none' : 'rounded-lg';
  const imageLayout = section.imageLayout || 'left';
  const imageSize = section.imageSize || 'medium';
  const imageWidthClass = imageSize === 'small' ? '@min-[768px]:w-1/4' : imageSize === 'large' ? '@min-[768px]:w-1/2' : '@min-[768px]:w-1/3';
  const imageBorderClass = section.imageBorder ? `border-4 border-solid` : '';
  const imageShadowClass = section.imageShadow !== false ? 'shadow-lg' : '';

  // Video embed — auto-detect platform from URL, then convert to embeddable URL
  const videoEmbedUrl = section.videoUrl ? (() => {
    const url = section.videoUrl.trim();
    // Auto-detect: check URL first, fall back to stored videoType
    const isVimeoUrl = url.includes('vimeo.com');
    const isYouTubeUrl = url.includes('youtube.com') || url.includes('youtu.be');
    const isVimeo = isVimeoUrl || (!isYouTubeUrl && section.videoType === 'vimeo');

    if (isVimeo) {
      const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?([0-9]+)/);
      if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
      return url;
    }

    // YouTube
    const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
    if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}`;
    const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
    if (watchMatch) return `https://www.youtube.com/embed/${watchMatch[1]}`;
    if (url.includes('/embed/')) return url;
    const shortsMatch = url.match(/\/shorts\/([a-zA-Z0-9_-]+)/);
    if (shortsMatch) return `https://www.youtube.com/embed/${shortsMatch[1]}`;
    const liveMatch = url.match(/\/live\/([a-zA-Z0-9_-]+)/);
    if (liveMatch) return `https://www.youtube.com/embed/${liveMatch[1]}`;
    // Fallback
    return url.replace('watch?v=', 'embed/').replace('youtu.be/', 'youtube.com/embed/');
  })() : null;


  // Free-form mode
  if (section.freeFormEnabled) {
    const positions = (section as any).elementPositions || {};
    const snapEnabled = section.snapEnabled !== false;
    const defaultPositions: Record<string, ElementPosition> = {
      title: { x: 50, y: 5 },
      tagline: { x: 50, y: 10 },
      bio: { x: 50, y: 16 },
      quote: { x: 50, y: 24 },
      image: { x: 50, y: 34 },
      secondImage: { x: 50, y: 48 },
      quickFacts: { x: 50, y: 58 },
      video: { x: 50, y: 66 },
      cta: { x: 50, y: 76 },
    };



    // Migration: if saved positions match ANY previous set of defaults,
    // reset them so the new defaults take effect.
    const isOldLayout =
      // Original defaults
      (positions.image?.x === 50 && positions.image?.y === 18 &&
       positions.secondImage?.x === 50 && positions.secondImage?.y === 38 &&
       positions.bio?.x === 50 && positions.bio?.y === 45) ||
      // Intermediate defaults v1
      (positions.image?.x === 50 && positions.image?.y === 40 &&
       positions.secondImage?.x === 50 && positions.secondImage?.y === 55 &&
       positions.bio?.x === 50 && positions.bio?.y === 22) ||
      // Intermediate defaults v2
      (positions.image?.x === 50 && positions.image?.y === 30 &&
       positions.secondImage?.x === 50 && positions.secondImage?.y === 75 &&
       positions.bio?.x === 50 && positions.bio?.y === 16) ||
      // Intermediate defaults v3 (quote after images)
      (positions.image?.x === 50 && positions.image?.y === 28 &&
       positions.secondImage?.x === 50 && positions.secondImage?.y === 42 &&
       positions.quote?.x === 50 && positions.quote?.y === 52);


    // Use migrated positions: if old layout detected, ignore saved positions
    const effectivePositions = isOldLayout ? {} : positions;





    const elements: FreeFormElement[] = [
      {
        key: 'title',
        visible: section.showTitle !== false,
        position: effectivePositions.title,
        defaultPosition: defaultPositions.title,

        content: <h2 className="text-3xl font-bold text-center whitespace-nowrap" style={getTextStyle(section.textStyles, 'title', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}><AnimatedText text={section.title} textStyles={section.textStyles?.title} /></h2>,
      },
      {
        key: 'tagline',
        visible: section.showTagline !== false && !!section.tagline,
        position: effectivePositions.tagline,

        defaultPosition: defaultPositions.tagline,
        content: <p className="text-lg italic text-center whitespace-nowrap" style={getTextStyle(section.textStyles, 'tagline', { color: theme.colors.text })}><AnimatedText text={section.tagline ?? ""} textStyles={section.textStyles?.tagline} /></p>,

      },
      {
        key: 'bio',
        visible: section.showBio !== false,
        position: effectivePositions.bio,
        defaultPosition: defaultPositions.bio,

        content: <div style={{ width: section.textStyles?.content?.maxWidth || '384px', textAlign: 'center', boxSizing: 'border-box' }}><p style={getTextStyle(section.textStyles, 'content', { color: theme.colors.text, whiteSpace: 'pre-wrap', overflowWrap: 'break-word', wordBreak: 'break-word' })}><AnimatedText text={section.content} textStyles={section.textStyles?.content} /></p>{section.secondParagraph && <p className="mt-4" style={getTextStyle(section.textStyles, 'secondParagraph', { color: theme.colors.textSecondary, whiteSpace: 'pre-wrap', overflowWrap: 'break-word', wordBreak: 'break-word' })}><AnimatedText text={section.secondParagraph} textStyles={section.textStyles?.secondParagraph} /></p>}</div>,
      },
      {
        key: 'secondImage',
        visible: !!section.secondImageUrl,
        position: effectivePositions.secondImage,
        defaultPosition: defaultPositions.secondImage,
        zIndex: 1,

        content: section.secondImageUrl ? <div style={{ width: `${section.secondImageWidth || 300}px` }}><OptimizedImage src={section.secondImageUrl} alt="Workspace" className={cn('w-full object-cover rounded-lg shadow-md', imageShapeClass, imageBorderClass, imageShadowClass)} width={section.secondImageWidth || 300} height={section.secondImageHeight || 200} style={{ maxHeight: `${section.secondImageHeight || 200}px` }} /></div> : null,
      },
      {
        key: 'image',
        visible: section.showImage !== false && !!section.imageUrl,
        position: effectivePositions.image,
        defaultPosition: defaultPositions.image,
        zIndex: 10,

        content: section.imageUrl ? (section.lanyardImage ? <PortfolioLanyard imageUrl={section.imageUrl} width={section.imageWidth || 896} height={section.imageHeight || 300} strapColor={theme.colors.primary} /> : section.profileCardImage ? <PortfolioProfileCard imageUrl={section.imageUrl} name={section.title} subtitle={section.tagline} status={section.availabilityStatus} statusColor={theme.colors.primary} contactText={section.showCTA !== false ? section.ctaButtonText : undefined} onContactClick={() => scrollToAnchor({ preventDefault() {} }, section.ctaButtonLink)} cardTheme={isLightColor(theme.colors.background?.trim() ?? '') ? 'light' : 'dark'} maxWidth={section.imageWidth} /> : section.paperCrumpleImage ? <PortfolioPaperCrumple imageUrl={section.imageUrl} width={section.imageWidth || 896} height={section.imageHeight || 300} /> : <div style={{ width: `${section.imageWidth || 896}px` }}><OptimizedImage src={section.imageUrl} alt="About" className={cn('w-full object-cover', imageShapeClass, imageBorderClass, imageShadowClass)} width={section.imageWidth || 896} height={section.imageHeight || 300} style={{ maxHeight: `${section.imageHeight || 300}px` }} /></div>) : null,
      },





      {
        key: 'quote',
        visible: section.showPersonalQuote !== false && !!section.personalQuote,
        position: effectivePositions.quote,
        defaultPosition: defaultPositions.quote,

        content: <blockquote className="px-6 py-4 border-l-4 italic text-xl max-w-md" style={getTextStyle(section.textStyles, 'personalQuote', { borderColor: theme.colors.primary, color: theme.colors.text, backgroundColor: `${theme.colors.primary}10` })}>&quot;<AnimatedText text={section.personalQuote ?? ""} textStyles={section.textStyles?.personalQuote} /></blockquote>,
      },
      {
        key: 'quickFacts',
        visible: section.showQuickFacts !== false && (section.quickFacts || []).length > 0,
        position: effectivePositions.quickFacts,
        defaultPosition: defaultPositions.quickFacts,

        content: <div className="flex flex-wrap justify-center gap-8">{(section.quickFacts || []).map(fact => <BlurInFact key={fact.id}><QuickFactCard fact={fact} theme={theme} /></BlurInFact>)}</div>,
      },
      {
        key: 'video',
        visible: section.showVideo !== false && !!videoEmbedUrl,
        position: effectivePositions.video,
        defaultPosition: defaultPositions.video,

        content: videoEmbedUrl ? <div className="rounded-lg overflow-hidden" style={{ width: '640px', height: '360px' }}><iframe src={safeEmbedUrl(videoEmbedUrl)} className="w-full h-full" style={{ border: 0 }} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div> : null,
      },
      {
        key: 'cta',
        visible: (section.showCTA !== false && !!section.ctaButtonText) || (section.showResume !== false && !!section.resumeUrl),
        position: effectivePositions.cta,
        defaultPosition: defaultPositions.cta,

        content: (
          <div style={{ width: 'min(916px, calc(100vw - 380px))', minWidth: '320px', display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: '1rem' }}>
            {section.showResume !== false && section.resumeUrl && (
              (section.resumeDisplayMode || 'embed') === 'embed' ? (
                <iframe
                  src={safeEmbedUrl(section.resumeUrl)}
                  style={{ width: '100%', height: `${(section.resumeHeight || 600) * 1.5}px`, borderColor: `${theme.colors.primary}30`, borderRadius: theme.borderRadius, pointerEvents: previewMode ? 'auto' : 'none' }}
                  className="rounded-lg border"
                  title="Resume / CV"
                />
              ) : (
                <a href={safeHref(section.resumeUrl)} download className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-white font-medium" style={{ backgroundColor: theme.colors.primary, borderRadius: theme.borderRadius }}>
                  <Download className="w-4 h-4" /> Resume
                </a>
              )
            )}
            {section.showCTA !== false && section.ctaButtonText && section.ctaButtonLink && (
              <a href={safeHref(section.ctaButtonLink)} onClick={(e) => scrollToAnchor(e, section.ctaButtonLink)} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium" style={{ border: `2px solid ${theme.colors.primary}`, color: theme.colors.primary, borderRadius: theme.borderRadius }}>{section.ctaButtonText}</a>
            )}
          </div>
        ),
      },
    ];


    const handlePositionChange = (key: string, pos: ElementPosition) => {
      const newPositions = { ...positions, [entryPositionKey(section, key)]: pos };
      updateSection(section.id, { elementPositions: newPositions } as any);
    };
    const handleBatchPositionChange = (updates: Record<string, ElementPosition>) => {
      const newPositions = { ...positions };
      for (const [key, pos] of Object.entries(updates)) newPositions[entryPositionKey(section, key)] = pos;
      updateSection(section.id, { elementPositions: newPositions } as any);
    };

    return (
      <FreeFormSection
        sectionId={section.id}
        snapEnabled={snapEnabled}
        elements={elements}
        onPositionChange={handlePositionChange}
        onBatchPositionChange={handleBatchPositionChange}
        backgroundStyle={getSectionBackgroundStyle(section.sectionBackground, theme)}
        minHeight="min-h-screen"
        onElementClick={(key) => usePortfolioStore.getState().selectElement(section.id, key)}
      />
    );
  }

  // Normal layout mode (original code below)
  const isImageLeft = imageLayout === 'left' && section.imageUrl;
  const isImageRight = imageLayout === 'right' && section.imageUrl;
  const isImageTop = imageLayout === 'top' && section.imageUrl;
  const isFullWidth = imageLayout === 'fullwidth' && section.imageUrl;
  const noImage = imageLayout === 'none' || !section.imageUrl;

  return (
    <AnimatedSection>
      <section className="pt-4 pb-16 px-6" style={getSectionBackgroundStyle(section.sectionBackground, theme)}>
        <div className="max-w-4xl mx-auto">
          {/* Title */}
          {section.showTitle !== false && (
            <h2 className="text-3xl font-bold mb-4 text-center" style={getTextStyle(section.textStyles, 'title', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}><AnimatedText text={section.title} textStyles={section.textStyles?.title} /></h2>
          )}


          {/* Tagline */}
          {section.showTagline !== false && section.tagline && (
            <p className="text-lg text-center mb-8 italic" style={getTextStyle(section.textStyles, 'tagline', { color: theme.colors.text })}>
              {section.tagline}
            </p>

          )}

          {/* Main content row */}

          <div className="flex flex-col gap-8 items-center">
            <div className="w-full">
              {/* Main bio */}
              {section.showBio !== false && (
                <p className="text-center" style={getTextStyle(section.textStyles, 'content', { color: theme.colors.text, whiteSpace: 'pre-wrap' })}><AnimatedText text={section.content} textStyles={section.textStyles?.content} /></p>
              )}


              {/* Second paragraph */}
              {section.showBio !== false && section.secondParagraph && (
                <p className="mt-4" style={getTextStyle(section.textStyles, 'secondParagraph', { color: theme.colors.textSecondary, whiteSpace: 'pre-wrap' })}>
                  {section.secondParagraph}
                </p>
              )}

              {/* Personal quote — right after bio, before images */}
              {section.showPersonalQuote !== false && section.personalQuote && (
                <blockquote
                  className="my-6 px-6 py-4 border-l-4 italic text-xl"
                  style={getTextStyle(section.textStyles, 'personalQuote', { borderColor: theme.colors.primary, color: theme.colors.text, backgroundColor: `${theme.colors.primary}10` })}
                >
                  &quot;<AnimatedText text={section.personalQuote} textStyles={section.textStyles?.personalQuote} />
                </blockquote>
              )}

              {/* Portrait image — after bio */}
              {section.showImage !== false && section.imageUrl && (

                <div className="mt-8" style={{ width: `min(${section.imageWidth || 896}px, 100%)`, marginLeft: 'auto', marginRight: 'auto' }}>
                  {section.lanyardImage ? (
                    <PortfolioLanyard imageUrl={section.imageUrl} width={section.imageWidth || 896} height={section.imageHeight || 300} strapColor={theme.colors.primary} />
                  ) : section.profileCardImage ? (
                    <PortfolioProfileCard
                      imageUrl={section.imageUrl}
                      name={section.title}
                      subtitle={section.tagline}
                      status={section.availabilityStatus}
                      statusColor={theme.colors.primary}
                      contactText={section.showCTA !== false ? section.ctaButtonText : undefined}
                      onContactClick={() => scrollToAnchor({ preventDefault() {} }, section.ctaButtonLink)}
                      cardTheme={isLightColor(theme.colors.background?.trim() ?? '') ? 'light' : 'dark'}
                      maxWidth={section.imageWidth}
                    />
                  ) : section.paperCrumpleImage ? (
                    <PortfolioPaperCrumple
                      imageUrl={section.imageUrl}
                      width={section.imageWidth || 896}
                      height={section.imageHeight || 300}
                    />
                  ) : (
                    <OptimizedImage
                      src={section.imageUrl}
                      alt="About"
                      className={cn('w-full object-cover', imageShapeClass, imageBorderClass, imageShadowClass)}
                      width={section.imageWidth || 896} height={section.imageHeight || 300}
                      style={{ maxHeight: `${section.imageHeight || 300}px` }}
                    />
                  )}
                </div>
              )}

              {/* Second image (optional — workspace, secondary photo, etc.) */}
              {section.secondImageUrl && (
                <div className="mt-8" style={{ width: `min(${section.secondImageWidth || 300}px, 100%)`, marginLeft: 'auto', marginRight: 'auto' }}>
                  <OptimizedImage
                    src={section.secondImageUrl}
                    alt="Workspace"
                    className={cn('w-full object-cover rounded-lg shadow-md', imageShapeClass, imageBorderClass, imageShadowClass)}
                    width={section.secondImageWidth || 300} height={section.secondImageHeight || 200}
                    style={{ maxHeight: `${section.secondImageHeight || 200}px` }}
                  />
                </div>
              )}


              {/* Quick facts */}

              {section.showQuickFacts !== false && (section.quickFacts || []).length > 0 && (
                <div className="flex flex-wrap justify-center gap-8 my-6">
                  {(section.quickFacts || []).map(fact => (
                    <BlurInFact key={fact.id}><QuickFactCard fact={fact} theme={theme} /></BlurInFact>
                  ))}
                </div>
              )}

              {/* Tool tags */}
              {section.showToolTags !== false && (section.toolTags || []).length > 0 && (
                <div className="flex flex-wrap gap-2 my-4">
                  {(section.toolTags || []).map(tag => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-sm rounded-full"
                      style={{ backgroundColor: `${theme.colors.secondary}20`, color: theme.colors.text }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Location & availability */}
              {section.showLocation !== false && (section.location || section.availabilityStatus) && (
                <div className="flex flex-wrap items-center gap-4 my-4 text-sm">
                  {section.location && (
                    <span className="flex items-center gap-1" style={getTextStyle(section.textStyles, 'location', { color: theme.colors.textSecondary })}>
                      <MapPin className="w-4 h-4" /> {section.location}
                    </span>
                  )}
                  {section.availabilityStatus && (
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium" style={getTextStyle(section.textStyles, 'availabilityStatus', { backgroundColor: '#10b98120', color: '#10b981' })}>
                      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      {section.availabilityStatus}
                    </span>
                  )}
                </div>
              )}

              {/* Languages */}
              {section.showLanguages !== false && (section.languages || []).length > 0 && (
                <div className="my-4">
                  <h4 className="text-sm font-semibold mb-2" style={{ color: theme.colors.text }}>Languages</h4>
                  <div className="flex flex-wrap gap-3">
                    {(section.languages || []).map(lang => (
                      <span key={lang.id} className="text-sm" style={{ color: theme.colors.textSecondary }}>
                        <strong style={{ color: theme.colors.text }}>{lang.language}</strong> ({lang.proficiency})
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA Button */}
              {section.showCTA !== false && section.ctaButtonText && section.ctaButtonLink && (
                <div className="mt-6">
                  <a
                    href={safeHref(section.ctaButtonLink)}
                    onClick={(e) => scrollToAnchor(e, section.ctaButtonLink)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-all hover:opacity-90"
                    style={getTextStyle(section.textStyles, 'ctaButtonText', { border: `2px solid ${theme.colors.primary}`, color: theme.colors.primary, borderRadius: theme.borderRadius })}
                  >
                    {section.ctaButtonText}
                  </a>
                </div>
              )}
            </div>

          </div>

          {/* Resume — embedded PDF viewer or download button (after second image) */}
          {section.showResume !== false && section.resumeUrl && (
            (section.resumeDisplayMode || 'embed') === 'embed' ? (
              <div className="mt-8" style={{ width: 'min(916px, 100%)', marginLeft: 'auto', marginRight: 'auto' }}>
                <iframe
                  src={safeEmbedUrl(section.resumeUrl)}
                  className="w-full rounded-lg border"
                  style={{ height: `${(section.resumeHeight || 600) * 1.5}px`, borderColor: `${theme.colors.primary}30`, borderRadius: theme.borderRadius }}
                  title="Resume / CV"
                />
              </div>
            ) : (
              <div className="mt-8">
                <a
                  href={safeHref(section.resumeUrl)}
                  download
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-white font-medium transition-all hover:opacity-90"
                  style={{ backgroundColor: theme.colors.primary, borderRadius: theme.borderRadius }}
                >
                  <Download className="w-4 h-4" /> Download Resume
                </a>
              </div>
            )
          )}

          {/* Gallery Images */}
          {section.showGallery !== false && section.galleryImages && section.galleryImages.length > 0 && (() => {
            return (
              <div className="mt-8">
                {extraGalleryFor(orderedGalleryImages.length) ? <ExtraGallery images={orderedGalleryImages} onSelect={(url, caption) => setFullscreenImage({ url, caption })} /> : carouselFor(orderedGalleryImages.length) ? (
                  <CircularStage
                    effect={carouselFor(orderedGalleryImages.length)!}
                    images={orderedGalleryImages}
                    background={String(theme?.colors?.background || '')}
                    onSelect={(url, caption) => setFullscreenImage({ url, caption })}
                  />
                ) : flexFor(orderedGalleryImages.length) ? (
                  <FlexStage
                    effect={flexFor(orderedGalleryImages.length)!}
                    images={orderedGalleryImages}
                    onSelect={(url, caption) => setFullscreenImage({ url, caption })}
                  />
                ) : spiralFor(orderedGalleryImages.length) ? (
                  <SpiralStage
                    effect={spiralFor(orderedGalleryImages.length)!}
                    images={orderedGalleryImages}
                    onSelect={(url, caption) => setFullscreenImage({ url, caption })}
                  />
                ) : depthFor(orderedGalleryImages.length) ? (
                  <DepthStage
                    effect={depthFor(orderedGalleryImages.length)!}
                    images={orderedGalleryImages}
                    onSelect={(url, caption) => setFullscreenImage({ url, caption })}
                  />
                ) : accordionFor(orderedGalleryImages.length) ? (
                  <AccordionStage
                    effect={accordionFor(orderedGalleryImages.length)!}
                    images={orderedGalleryImages}
                    onSelect={(url, caption) => setFullscreenImage({ url, caption })}
                  />
                ) : scrollStackFor(orderedGalleryImages.length) ? (
                  <StackStage
                    effect={scrollStackFor(orderedGalleryImages.length)!}
                    images={orderedGalleryImages}
                    onSelect={(url, caption) => setFullscreenImage({ url, caption })}
                  />
                ) : orbitFor('gallery') ? (
                  <OrbitStage effect={orbitFor('gallery')} urls={orderedGalleryImages.map(img => img.url)} target="gallery" />
                ) : (
                <>
                {section.galleryBrowseLightbox ? (
                <GalleryVerticalDeck items={orderedGalleryImages} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} showDescriptions={(item) => showImageDescription(section, item)} />
              ) : section.galleryCoverflow ? (
                  <GalleryCoverflow items={orderedGalleryImages} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} showDescriptions={(item) => showImageDescription(section, item)} />
                ) : section.gallerySlideshow ? (
                  <GallerySlideshow items={orderedGalleryImages} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} showDescriptions={(item) => showImageDescription(section, item)} />
              ) : section.galleryExpandCards ? (
                <GalleryExpandCards items={orderedGalleryImages} columns={3} showDescriptions={(item) => showImageDescription(section, item)} />
              ) : section.galleryStaggerReveal ? (
                <GalleryStaggerReveal items={orderedGalleryImages} columns={3} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} showDescriptions={(item) => showImageDescription(section, item)} />
                ) : section.galleryTiltedCards ? (
                <GalleryTiltedCards items={orderedGalleryImages} columns={3} onOpen={(item) => setFullscreenImage({ url: item.url, caption: item.caption })} showDescriptions={(item) => showImageDescription(section, item)} />
                ) : (
                <div className="grid grid-cols-2 @min-[768px]:grid-cols-3 gap-6">
                  {orderedGalleryImages.map((img) => (
                    <div key={img.id} className={cn('relative self-start group overflow-hidden rounded-lg shadow-md border border-gray-200 cursor-pointer', galleryTargetLockable(section) && 'cursor-target')} data-cursor-label={galleryTargetLockable(section) ? (img.caption || 'View photo') : undefined} onClick={() => setFullscreenImage({ url: img.url, caption: img.caption })}>
                      <ElectricFrame effect={electricBorderFor('gallery')}>
                      <PixelSwapPhoto gallery effect={pixelSwapFor('gallery')} firstSrc={img.url} swapSrc={img.swapImage} alt={img.caption || 'Gallery'} aspectRatio={img.naturalWidth && img.naturalHeight ? `${img.naturalWidth} / ${img.naturalHeight}` : undefined}>
                      <OptimizedImage
                        src={img.url}
                        dataAttributes={halftonePhotoAttrs('gallery', img.url)}
                        alt={img.caption || 'Gallery'}
                        className="block w-full h-auto"
                      />
                      </PixelSwapPhoto>
                      </ElectricFrame>
                      {showImageDescription(section, img) && <GalleryTileCaption img={img} />}
                      {img.caption && !showImageDescription(section, img) && (
                        <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-xs px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                          {img.caption}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                )}
                </>
                )}
                <GalleryLightbox src={fullscreenImage?.url ?? null} caption={fullscreenImage?.caption} onClose={() => setFullscreenImage(null)} items={orderedGalleryImages} onNavigate={section.galleryBrowseLightbox || section.galleryCoverflow ? (item) => setFullscreenImage({ url: item.url, caption: item.caption }) : undefined} axis={section.galleryCoverflow && !section.galleryBrowseLightbox ? 'horizontal' : 'vertical'} />
              </div>
            );
          })()}

          {/* Video introduction */}

          {section.showVideo !== false && videoEmbedUrl && (
            <div className="mt-8 max-w-2xl mx-auto rounded-lg overflow-hidden">
              <div className="relative" style={{ paddingBottom: '56.25%', height: 0 }}>
                <iframe
                  src={safeEmbedUrl(videoEmbedUrl)}
                  className="absolute top-0 left-0 w-full h-full"
                  style={{ border: 0 }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
          )}

          {/* Debug: show when video URL is set but video doesn't render */}
          {section.videoUrl && !videoEmbedUrl && (
            <div className="mt-8 p-4 bg-yellow-50 border border-yellow-300 rounded-lg text-sm text-yellow-800">
              ⚠️ Video URL is set but could not be parsed. URL: &quot;{section.videoUrl}&quot;
            </div>
          )}
          {section.videoUrl && videoEmbedUrl && section.showVideo === false && (
            <div className="mt-8 p-4 bg-orange-50 border border-orange-300 rounded-lg text-sm text-orange-800">
              ⚠️ Video is hidden. Enable the &quot;Show&quot; toggle in the Video Introduction section of the editor.
            </div>
          )}

        </div>
      </section>
    </AnimatedSection>
  );
}



// ============ PROJECTS ============
function ProjectsPreview({ section, theme, onEditProject, selectedCategory: externalCategory, onSelectCategory }: { section: ProjectsSection; theme: any; onEditProject?: (project: Project) => void; selectedCategory?: string | null; onSelectCategory?: (category: string | null) => void }) {
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [internalCategory, setInternalCategory] = React.useState<string | null>(null);
  const selectedCategory = externalCategory !== undefined ? externalCategory : internalCategory;
  const setSelectedCategory = (cat: string | null) => {
    if (onSelectCategory) { onSelectCategory(cat); }
    else { setInternalCategory(cat); }
  };
  const [visibleCount, setVisibleCount] = React.useState(12);
  const loadMoreRef = React.useRef<HTMLDivElement>(null);

  const handleProjectClick = (project: Project) => {
    if (onEditProject) { onEditProject(project); }
    else { setSelectedProject(project); setIsModalOpen(true); }
  };

  const filteredProjects = selectedCategory ? section.projects.filter((p) => p.category === selectedCategory) : section.projects;
  const hasCategories = section.categories?.length > 0;

  // Lazy loading: slice projects to visibleCount
  const visibleProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = filteredProjects.length > visibleCount;

  // Reset visible count when category changes
  React.useEffect(() => {
    setVisibleCount(12);
  }, [selectedCategory]);

  // Infinite scroll via IntersectionObserver
  React.useEffect(() => {
    if (!hasMore || !loadMoreRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((prev) => prev + 8);
        }
      },
      { rootMargin: '200px' }
    );
    observer.observe(loadMoreRef.current);
    return () => observer.disconnect();
  }, [hasMore]);

  const aspectStyle = section.aspectRatio === '1:1' ? '1 / 1' : section.aspectRatio === '4:3' ? '4 / 3' : section.aspectRatio === '16:9' ? '16 / 9' : '4 / 3';
  // Mosaic: three columns, and every fourth project is a wide tile spanning two columns.
  const gridCols = section.mosaic ? 3 : (section.columnCount || 3);

  const renderProjectCard = (project: Project, wide = false) => (
    <div key={project.id} onClick={() => handleProjectClick(project)} className="cursor-pointer group" style={wide ? { gridColumn: 'span 2' } : undefined}>
      <div data-double-tap className="relative overflow-hidden mb-3" style={{ borderRadius: theme.borderRadius, aspectRatio: wide ? '2 / 1' : aspectStyle }}>
        {project.imageUrl ? (
          <OptimizedImage src={project.imageUrl} alt={project.title} fill className="object-cover" />
        ) : (
          // Themed placeholder until a cover image is added: a soft two-tone block in the template colors.
          <div className="w-full h-full flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${theme.colors.primary}33, ${theme.colors.secondary} 100%)` }}>
            <span className="text-sm" style={{ color: theme.colors.textSecondary }}>Add a cover image</span>
          </div>
        )}
      </div>
      <PhotoLikeBar />
      <h3 className="font-medium text-sm" style={{ color: theme.colors.text }}>{project.title}</h3>
      {project.date && <p className="text-xs mt-0.5" style={{ color: theme.colors.textSecondary }}>{project.date}</p>}
    </div>
  );

  // Category detail view: shows projects within a selected category
  if (selectedCategory) {
    const category = section.categories.find(c => c.name === selectedCategory);
    return (
      <section className="min-h-screen py-16 px-6" style={getSectionBackgroundStyle(section.sectionBackground, theme)}>
        <div className="max-w-6xl mx-auto">
          {/* Oval back button */}
          <button
            onClick={() => setSelectedCategory(null)}
            aria-label="Back to Categories"
            className="group inline-flex items-center gap-2 h-11 rounded-full shadow-md hover:shadow-lg transition-all duration-300 mb-6"
            style={{
              backgroundColor: theme.colors.primary,
              paddingLeft: '1.25rem',
              paddingRight: '1.25rem',
              color: 'white',
            }}
          >
            <ChevronLeft className="w-5 h-5 flex-shrink-0 transition-transform group-hover:-translate-x-0.5" />
            <span className="whitespace-nowrap text-sm font-medium">
              Back to Categories
            </span>
          </button>

          {/* Category header with faded number behind name */}
          {category && (
            <div className="mb-10 relative">
              {/* Faded large number behind the category name */}
              <span
                className="absolute -top-8 -left-2 select-none pointer-events-none font-bold leading-none"
                style={{
                  fontSize: '8rem',
                  color: theme.colors.primary,
                  opacity: 0.08,
                  zIndex: 0,
                }}
              >
                {String(filteredProjects.length).padStart(2, '0')}
              </span>
              {/* Category name and description on top */}
              <div className="relative" style={{ zIndex: 1 }}>
                <h2 className="text-3xl @min-[768px]:text-4xl font-bold mb-1" style={getTextStyle(section.textStyles, 'title', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}>{category.name}</h2>
                {category.description && <p className="text-base" style={{ color: theme.colors.textSecondary }}>{category.description}</p>}
                <p className="text-sm mt-1" style={{ color: theme.colors.textSecondary }}>
                  {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
                </p>
              </div>
            </div>
          )}

          {/* Projects grid */}
          {visibleProjects.length === 0 ? (
            <div className="text-center py-12 text-gray-500"><p>No projects in this category yet.</p></div>
          ) : (
            <div className="grid grid-cols-1 gap-6" style={{ gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))` }}>
              {visibleProjects.map((project) => renderProjectCard(project))}
            </div>
          )}
          {hasMore && <div ref={loadMoreRef} className="py-8 flex justify-center">{Array.from({ length: Math.min(3, filteredProjects.length - visibleCount) }).map((_, i) => <ProjectCardSkeleton key={i} />)}</div>}
        </div>

        <ProjectLightbox
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={() => { setIsModalOpen(false); setSelectedProject(null); }}
          theme={theme}
          projects={filteredProjects}
          onNavigate={(project) => setSelectedProject(project)}
        />
      </section>
    );
  }

  // Category grid view: shows categories as tiles (like photo grid)
  return (
    <section className="min-h-screen py-16 px-6" style={getSectionBackgroundStyle(section.sectionBackground, theme)}>
      <div className="max-w-[1600px] mx-auto">
        {section.showTitle !== false && (
          <h2 className="text-3xl font-bold mb-8 text-center" style={getTextStyle(section.textStyles, 'title', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}><AnimatedText text={section.title} textStyles={section.textStyles?.title} /></h2>
        )}

        {hasCategories ? (
          <div className="grid grid-cols-1 gap-6" style={{ gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))` }}>
            {section.categories.map((category) => {
              const projectCount = section.projects.filter(p => p.category === category.name).length;
              return (
                <div
                  key={category.id}
                  onClick={() => setSelectedCategory(category.name)}
                  className="cursor-pointer group flex flex-col @min-[768px]:flex-row items-stretch overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow"
                  style={{ borderRadius: theme.borderRadius }}
                >
                  {/* Left side: category name and description */}
                  <div
                    className="flex flex-col justify-center p-6 @min-[768px]:w-1/2"
                    style={{ backgroundColor: `${theme.colors.primary}08` }}
                  >
                    <h3 className="text-3xl @min-[768px]:text-5xl font-bold text-center mb-6 @min-[768px]:mb-[50px]" style={{ color: theme.colors.text, fontFamily: "'Blush Asliring', cursive" }}>
                      {category.name}
                    </h3>
                    {category.description && (
                      <p className="text-sm mb-3" style={{ color: theme.colors.text }}>{category.description}</p>
                    )}
                    <p className="text-xs" style={{ color: theme.colors.primary }}>
                      {projectCount} {projectCount === 1 ? 'project' : 'projects'}
                    </p>
                  </div>
                  {/* Right side: cover image */}
                  <div className="relative overflow-hidden @min-[768px]:w-1/2" style={{ aspectRatio: aspectStyle }}>


                    {category.imageUrl ? (
                      <OptimizedImage src={category.imageUrl} alt={category.name} fill className="object-cover transition-transform group-hover:scale-105" />
                    ) : (
                      <div className="w-full h-full" aria-hidden="true" style={{ background: `linear-gradient(135deg, ${theme.colors.textSecondary}22, ${theme.colors.textSecondary}11)` }} />
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        ) : (
          /* No categories: show all projects directly */
          section.layout === 'carousel' ? (
            <div className="flex gap-6 overflow-x-auto pb-4 snap-x">
              {section.projects.map((project) => (
                <div key={project.id} className="flex-shrink-0 w-80 snap-center" onClick={() => handleProjectClick(project)}>
                  <div data-double-tap className="relative overflow-hidden mb-3 cursor-pointer group" style={{ borderRadius: theme.borderRadius, aspectRatio: aspectStyle }}>
                    {project.imageUrl ? <OptimizedImage src={project.imageUrl} alt={project.title} fill className="object-cover" /> : <div className="w-full h-full bg-gray-200 flex items-center justify-center"><span className="text-gray-400">No image</span></div>}
                  </div>
                  <PhotoLikeBar />
                  <h3 className="font-medium text-sm" style={{ color: theme.colors.text }}>{project.title}</h3>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-6" style={{ gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))`, minWidth: section.mosaic || section.fullWidth ? 960 : undefined }}>
                {visibleProjects.map((project, index) => renderProjectCard(project, !!section.mosaic && index % 4 === 0))}
              </div>
              {hasMore && <div ref={loadMoreRef} className="py-8 flex justify-center">{Array.from({ length: Math.min(3, filteredProjects.length - visibleCount) }).map((_, i) => <ProjectCardSkeleton key={i} />)}</div>}
            </>
          )
        )}
      </div>

      <ProjectLightbox
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setSelectedProject(null); }}
        theme={theme}
        projects={filteredProjects}
        onNavigate={(project) => setSelectedProject(project)}
      />
    </section>
  );
}

// Helper to get skill icon component (using statically imported icons)
function getSkillIcon(iconId: string | undefined): React.ElementType {
  const iconMap: Record<string, React.ElementType> = {
    'figma': Figma,
    'react': Atom,
    'vue': Leaf,
    'angular': Shield,
    'nextjs': Triangle,
    'nodejs': Server,
    'python': Code,
    'javascript': Code,
    'typescript': Code2,
    'html5': Code,
    'css3': Palette,
    'sass': Palette,
    'tailwind': Wind,
    'git': GitBranch,
    'github': Github,
    'gitlab': Gitlab,
    'docker': Box,
    'aws': Cloud,
    'firebase': Flame,
    'mongodb': Database,
    'mysql': Database,
    'postgresql': Database,
    'wordpress': Globe,
    'shopify': ShoppingBag,
    'photoshop': PenTool,
    'illustrator': PenTool,
    'sketch': Pencil,
    'canva': PenTool,
    'notion': FileText,
    'slack': MessageSquare,
    'jira': KanbanSquare,
    'trello': List,
    'figjam': Pencil,
    'miro': Layout,
    'zapier': Zap,
    'mailchimp': Mail,
    'google-analytics': BarChart,
  };
  if (!iconId) return Star;
  return iconMap[iconId] || Star;
}

// #rrggbb → true when the color is light enough that white text would vanish
// Default ink for text: white on a dark hex background, black otherwise (gradients, images, light colours).
function withDefaultInk<T extends { colors: { background: string; text: string; textSecondary: string } }>(theme: T): T {
  const bg = theme.colors.background?.trim() ?? '';
  const isDarkHex = /^#?[0-9a-fA-F]{6}$/.test(bg) && !isLightColor(bg);
  const ink = isDarkHex ? '#ffffff' : '#000000';
  return { ...theme, colors: { ...theme.colors, text: ink, textSecondary: ink } };
}

// Card surface: white on light sites, dark grey on dark sites, so text inside cards stays readable.
// Free-form entry positions are saved under the entry's id, so reordering or deleting
// entries can't move a saved position onto a different entry. Element keys (exp-<index>)
// are still used for selection; this maps them to the id-based storage key.
// Sections other than experience/education never emit exp-/edu- keys, so they pass through unchanged.
function entryPositionKey(section: object, key: string): string {
  const m = key.match(/^(exp|edu)-(\d+)$/);
  if (!m) return key;
  const s = section as { experiences?: { id?: string }[]; educations?: { id?: string }[] };
  const list = (m[1] === 'exp' ? s.experiences : s.educations) ?? [];
  const id = list[Number(m[2])]?.id;
  return id ? `${m[1]}:${id}` : key;
}

function cardSurface(theme: { colors: { background: string } }): string {
  const bg = theme.colors.background?.trim() ?? "";
  const isDarkHex = /^#?[0-9a-fA-F]{6}$/.test(bg) && !isLightColor(bg);
  return isDarkHex ? "#1f2937" : "#ffffff";
}

// Footer fill: the text colour on light text, a near-black fill when dark mode makes the text light.
function footerBackground(theme: { colors: { text: string } }): string {
  const t = theme.colors.text?.trim() ?? "";
  const isLightHex = /^#?[0-9a-fA-F]{6}$/.test(t) && isLightColor(t);
  return isLightHex ? "#0b0d10" : t;
}

// A logo is only rendered as an image when it looks like a URL; anything else
// (for example a stray text entry) falls back to the item's name.
function isImageSource(src?: string): src is string {
  return !!src && /^(https?:\/\/|\/|data:image\/|blob:)/i.test(src.trim());
}

function isLightColor(hex: string): boolean {
  const m = /^#?([0-9a-fA-F]{6})$/.exec(hex.trim());
  if (!m) return false;
  const n = parseInt(m[1], 16);
  return 0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) > 160;
}

// ============ SKILLS ============
function SkillsPreview({ section, theme, tileMode = false }: { section: SkillsSection; theme: any; tileMode?: boolean }) {
  const { updateSection, selectElement, previewMode } = usePortfolioStore();
  const categories = [...new Set(section.skills.map((s) => s.category))];
  const displayStyle = section.displayStyle || 'bars';
  // Custom bar colors (theme fallback); clicking a bar opens focus mode on the color panel
  const barColor = section.barColor || theme.colors.primary;
  // Track contrasts with the page: dark ink on light pages, light ink on dark pages.
  const barTrackColor = section.barTrackColor || (isLightColor(theme.colors.background) ? 'rgba(15, 23, 42, 0.12)' : 'rgba(255, 255, 255, 0.25)');
  const barLabelColor = (level: number) => (level >= 50 && !isLightColor(barColor) ? '#ffffff' : theme.colors.text);
  const barClickable = !previewMode;
  const barClickProps = barClickable ? {
    onClick: (e: React.MouseEvent) => { e.stopPropagation(); selectElement(section.id, 'skillBars'); },
    title: 'Click to customize bar colors',
  } : {};
  const barTrackClass = 'relative h-6 w-full rounded-full overflow-hidden' + (barClickable ? ' cursor-pointer' : '');
  const barCircleClass = 'relative w-20 h-20' + (barClickable ? ' cursor-pointer' : '');

  // Render a single skill category group (header + skills in the chosen display style)
  const renderCategoryContent = (category: string) => {
    const categorySkills = section.skills.filter((s) => s.category === category);
    return (
      <div style={{ width: '600px', ...(displayStyle === 'circles' ? circleGroupStyle(theme.colors.background) : {}) }} className={cn(displayStyle === 'circles' && CIRCLE_GROUP_CLASS)}>
        <h3 className={cn('text-lg font-semibold mb-4', displayStyle === 'circles' && 'text-center')} style={getTextStyle(section.textStyles, 'skillCategory', { color: theme.colors.text })}>{category}</h3>
        {displayStyle === 'bars' && (
          <div className="grid grid-cols-1 @min-[768px]:grid-cols-2 gap-4">
            {categorySkills.map((skill) => {
              const Icon = getSkillIcon(skill.icon);
              return (
                <div key={skill.id} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${theme.colors.primary}15` }}>
                    <Icon className="w-4 h-4" style={{ color: theme.colors.primary }} />
                  </div>
                  <div className="flex-1 min-w-[160px]">
                    <div className="mb-1"><span style={getTextStyle(section.textStyles, 'skillName', { color: theme.colors.text })}>{skill.name}</span></div>
                    <div className={barTrackClass} style={{ backgroundColor: barTrackColor }} {...barClickProps}>
                      <div className="h-full rounded-full transition-all" style={{ width: `${skill.level}%`, backgroundColor: barColor }} />
                      <span className="absolute inset-0 flex items-center justify-center text-[11px] font-semibold" style={{ color: barLabelColor(skill.level) }}>{skill.level}%</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
        {displayStyle === 'circles' && (
          <div className="flex flex-wrap justify-center gap-6">
            {categorySkills.map((skill) => {
              const Icon = getSkillIcon(skill.icon);
              return (
                <div key={skill.id} className="flex flex-col items-center">
                  <SkillRing id={skill.id} name={skill.name} level={skill.level} color={visibleColor(barColor, theme.colors.background)} trackColor={barTrackColor} labelStyle={getTextStyle(section.textStyles, 'skillName', { color: theme.colors.text })} clickable={barClickable} clickProps={barClickProps} />
                </div>
              );
            })}
          </div>
        )}
        {displayStyle === 'tags' && (
          <div className="flex flex-wrap gap-2">
            {categorySkills.map((skill) => {
              const Icon = getSkillIcon(skill.icon);
              return (
                <span key={skill.id} className="px-3 py-1.5 rounded-full text-sm font-medium flex items-center gap-1.5" style={{ backgroundColor: `${theme.colors.primary}15`, color: theme.colors.primary }}>
                  <Icon className="w-3.5 h-3.5" />
                  <span style={getTextStyle(section.textStyles, 'skillName', { color: theme.colors.primary })}>{skill.name}</span>
                </span>
              );
            })}
          </div>
        )}
        {displayStyle === 'icons' && (
          <div className="grid grid-cols-2 @min-[768px]:grid-cols-4 gap-4">
            {categorySkills.map((skill) => {
              const Icon = getSkillIcon(skill.icon);
              return (
                <div key={skill.id} className="flex flex-col items-center p-4 rounded-lg border" style={{ borderColor: `${theme.colors.primary}30` }}>
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-2" style={{ backgroundColor: `${theme.colors.primary}15` }}>
                    <Icon className="w-6 h-6" style={{ color: theme.colors.primary }} />
                  </div>
                  <span className="text-sm font-medium text-center" style={getTextStyle(section.textStyles, 'skillName', { color: theme.colors.text })}>{skill.name}</span>
                  {skill.yearsExperience && <span className="text-xs" style={getTextStyle(section.textStyles, 'skillYearsExperience', { color: theme.colors.textSecondary })}>{skill.yearsExperience}+ years</span>}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  // Free-form mode: title + each skill category is independently draggable
  if (section.freeFormEnabled) {
    const positions = (section as any).elementPositions || {};
    const snapEnabled = section.snapEnabled !== false;
    const defaultPositions: Record<string, ElementPosition> = { title: { x: 50, y: 5 } };
    categories.forEach((_, i) => { defaultPositions[`cat-${i}`] = { x: 50, y: 10 + i * 15 }; });
    const elements: FreeFormElement[] = [];
    elements.push({
      key: 'title', visible: section.showTitle !== false,
      position: positions.title, defaultPosition: defaultPositions.title,
      content: (<h2 className="text-3xl font-bold text-center whitespace-nowrap" style={getTextStyle(section.textStyles, 'title', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}><AnimatedText text={section.title} textStyles={section.textStyles?.title} /></h2>),
    });
    categories.forEach((category, i) => {
      elements.push({ key: `cat-${i}`, visible: true, position: positions[`cat-${i}`], defaultPosition: defaultPositions[`cat-${i}`], content: renderCategoryContent(category) });
    });
    const handlePositionChange = (key: string, pos: ElementPosition) => {
      updateSection(section.id, { elementPositions: { ...positions, [key]: pos } } as any);
    };
    const handleBatchPositionChange = (updates: Record<string, ElementPosition>) => {
      const newPositions = { ...positions };
      for (const [key, pos] of Object.entries(updates)) newPositions[entryPositionKey(section, key)] = pos;
      updateSection(section.id, { elementPositions: newPositions } as any);
    };
    return (
      <FreeFormSection sectionId={section.id} snapEnabled={snapEnabled} elements={elements}
        onPositionChange={handlePositionChange}
        onBatchPositionChange={handleBatchPositionChange} backgroundStyle={getSectionBackgroundStyle(section.sectionBackground, theme)}
        minHeight="min-h-[200px]"
        onElementClick={(key) => usePortfolioStore.getState().selectElement(section.id, key)} />
    );
  }

  // Normal layout mode
  const tileBg = getSectionBackgroundStyle(section.sectionBackground, theme);
  const body = (
    <>
      {section.showTitle !== false && (
        <h2 className="text-3xl font-bold mb-8 text-center" style={getTextStyle(section.textStyles, 'title', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}><AnimatedText text={section.title} textStyles={section.textStyles?.title} /></h2>
      )}
      {categories.map((category) => (
        <div key={category} className={cn(tileMode ? undefined : 'mb-8', displayStyle === 'circles' && CIRCLE_GROUP_CLASS)} style={displayStyle === 'circles' ? circleGroupStyle(theme.colors.background) : undefined}>
              <h3 className={cn('text-lg font-semibold mb-4', displayStyle === 'circles' && 'text-center')} style={getTextStyle(section.textStyles, 'skillCategory', { color: theme.colors.text })}>{category}</h3>
              {displayStyle === 'bars' && (
                <div className="grid grid-cols-1 @min-[768px]:grid-cols-2 gap-4">
                  {section.skills.filter((s) => s.category === category).map((skill) => {
                    const Icon = getSkillIcon(skill.icon);
                    return (
                      <div key={skill.id} className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${theme.colors.primary}15` }}>
                          <Icon className="w-4 h-4" style={{ color: theme.colors.primary }} />
                        </div>
                        <div className="flex-1 min-w-[160px]">
                          <div className="mb-1"><span style={getTextStyle(section.textStyles, 'skillName', { color: theme.colors.text })}>{skill.name}</span></div>
                          <div className={barTrackClass} style={{ backgroundColor: barTrackColor }} {...barClickProps}>
                            <div className="h-full rounded-full transition-all" style={{ width: `${skill.level}%`, backgroundColor: barColor }} />
                            <span className="absolute inset-0 flex items-center justify-center text-[11px] font-semibold" style={{ color: barLabelColor(skill.level) }}>{skill.level}%</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
              {displayStyle === 'circles' && (
                <div className="flex flex-wrap justify-center gap-6">
                  {section.skills.filter((s) => s.category === category).map((skill) => {
                    const Icon = getSkillIcon(skill.icon);
                    return (
                      <div key={skill.id} className="flex flex-col items-center">
                        <SkillRing id={skill.id} name={skill.name} level={skill.level} color={visibleColor(barColor, theme.colors.background)} trackColor={barTrackColor} labelStyle={getTextStyle(section.textStyles, 'skillName', { color: theme.colors.text })} clickable={barClickable} clickProps={barClickProps} />
                      </div>
                    );
                  })}
                </div>
              )}
              {displayStyle === 'tags' && (
                <div className="flex flex-wrap gap-2">
                  {section.skills.filter((s) => s.category === category).map((skill) => {
                    const Icon = getSkillIcon(skill.icon);
                    return (
                      <span key={skill.id} className="px-3 py-1.5 rounded-full text-sm font-medium flex items-center gap-1.5" style={{ backgroundColor: `${theme.colors.primary}15`, color: theme.colors.primary }}>
                        <Icon className="w-3.5 h-3.5" />
                        <span style={getTextStyle(section.textStyles, 'skillName', { color: theme.colors.primary })}>{skill.name}</span>
                      </span>
                    );
                  })}
                </div>
              )}
              {displayStyle === 'icons' && (
                <div className="grid grid-cols-2 @min-[768px]:grid-cols-4 gap-4">
                  {section.skills.filter((s) => s.category === category).map((skill) => {
                    const Icon = getSkillIcon(skill.icon);
                    return (
                      <div key={skill.id} className="flex flex-col items-center p-4 rounded-lg border" style={{ borderColor: `${theme.colors.primary}30` }}>
                        <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-2" style={{ backgroundColor: `${theme.colors.primary}15` }}>
                          <Icon className="w-6 h-6" style={{ color: theme.colors.primary }} />
                        </div>
                        <span className="text-sm font-medium text-center" style={getTextStyle(section.textStyles, 'skillName', { color: theme.colors.text })}>{skill.name}</span>
                        {skill.yearsExperience && <span className="text-xs" style={getTextStyle(section.textStyles, 'skillYearsExperience', { color: theme.colors.textSecondary })}>{skill.yearsExperience}+ years</span>}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
      ))}
    </>
  );
  // In a page-canvas tile the section chrome (py-16/px-6 padding,
  // max-w-4xl container, scroll animation) would stack on top of the tile's
  // own uniform purple card — strip it and emit just the content; the tile
  // box paints the background + identical padding for every element. Every
  // surface outside the canvas keeps the full section chrome below.
  if (tileMode) {
    return <>{body}</>;
  }
  return (
    <AnimatedSection>
      <section className="py-16 px-6" style={tileBg}>
        <div className="max-w-4xl mx-auto">{body}</div>
      </section>
    </AnimatedSection>
  );
}

// ============ EXPERIENCE ============
function ExperiencePreview({ section, theme }: { section: ExperienceSection; theme: any }) {
  const { updateSection, selectElement } = usePortfolioStore();
  const layout = section.layout || 'left';

  // Free-form mode: each element (title + each experience) is independently draggable
  if (section.freeFormEnabled) {
    const positions = (section as any).elementPositions || {};
    const snapEnabled = section.snapEnabled !== false;

    // Build default positions: title at top, then each experience stacked below
    const defaultPositions: Record<string, ElementPosition> = {
      title: { x: 50, y: 5 },
    };
    section.experiences.forEach((_, i) => {
      defaultPositions[`exp-${i}`] = { x: 50, y: 10 + i * 8 };
    });

    const elements: FreeFormElement[] = [];

    // Title element
    elements.push({
      key: 'title',
      visible: section.showTitle !== false,
      position: positions.title,
      defaultPosition: defaultPositions.title,
      content: (
        <h2 className="text-3xl font-bold text-center whitespace-nowrap" style={getTextStyle(section.textStyles, 'title', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}>
          <AnimatedText text={section.title} textStyles={section.textStyles?.title} />
          </h2>
      ),
    });

    // Each experience as its own draggable element
    section.experiences.forEach((exp, i) => {
      elements.push({
        key: `exp-${i}`,
        visible: true,
        position: positions[entryPositionKey(section, `exp-${i}`)],
        defaultPosition: defaultPositions[`exp-${i}`],
        content: (
          <div className="relative pl-6 border-l-2" style={{ borderColor: theme.colors.primary, width: '500px' }}>
            <div className="absolute -left-2 top-0 w-4 h-4 rounded-full" style={{ backgroundColor: theme.colors.primary }} />
            {exp.companyLogo && <OptimizedImage src={exp.companyLogo} alt={exp.company} className="w-8 h-8 rounded mb-2" width={32} height={32} />}
            <div className="mb-1">
            <h3 className="text-lg font-semibold" style={getTextStyle(section.textStyles, 'experiencePosition', { color: theme.colors.text })}>{exp.position}</h3>
              <p style={getTextStyle(section.textStyles, 'experienceCompany', { color: theme.colors.text })}>{exp.company}</p>
            </div>
            <p className="text-sm mb-2" style={getTextStyle(section.textStyles, 'experienceStartDate', { color: theme.colors.textSecondary })}>{exp.startDate ? <>{exp.startDate} - <span style={getTextStyle(section.textStyles, 'experienceEndDate', { color: theme.colors.textSecondary })}>{exp.endDate || 'Present'}</span></> : null}{exp.location && ` • `}<span style={getTextStyle(section.textStyles, 'experienceLocation', { color: theme.colors.textSecondary })}>{exp.location}</span></p>
            <p style={getTextStyle(section.textStyles, 'experienceDescription', { color: theme.colors.text })}>{exp.description}</p>
            {exp.achievements && exp.achievements.length > 0 && (
              <ul className="mt-2 space-y-1">
                {exp.achievements.map((a, idx) => (
                  <li key={idx} className="text-sm flex items-start gap-2" style={getTextStyle(section.textStyles, 'experienceAchievements', { color: theme.colors.textSecondary })}>
                    <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: theme.colors.primary }} /> {a}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ),
      });
    });

    const handlePositionChange = (key: string, pos: ElementPosition) => {
      const newPositions = { ...positions, [entryPositionKey(section, key)]: pos };
      updateSection(section.id, { elementPositions: newPositions } as any);
    };
    const handleBatchPositionChange = (updates: Record<string, ElementPosition>) => {
      const newPositions = { ...positions };
      for (const [key, pos] of Object.entries(updates)) newPositions[entryPositionKey(section, key)] = pos;
      updateSection(section.id, { elementPositions: newPositions } as any);
    };

    return (
      <FreeFormSection
        sectionId={section.id}
        snapEnabled={snapEnabled}
        elements={elements}
        onPositionChange={handlePositionChange}
        onBatchPositionChange={handleBatchPositionChange}
        backgroundStyle={getSectionBackgroundStyle(section.sectionBackground, theme)}
        minHeight="min-h-[200px]"
        onElementClick={(key) => usePortfolioStore.getState().selectElement(section.id, key)}
      />
    );
  }

  // Normal layout mode
  return (
    <AnimatedSection>
      <section className="py-16 px-6" style={getSectionBackgroundStyle(section.sectionBackground, theme)}>
        <div className="max-w-4xl mx-auto">
          {section.showTitle !== false && (
            <h2 className="text-3xl font-bold mb-8 text-center" style={getTextStyle(section.textStyles, 'title', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}><AnimatedText text={section.title} textStyles={section.textStyles?.title} /></h2>
          )}
          <div className="space-y-8">
            {section.experiences.map((exp, i) => (
              <div key={exp.id} className={cn('relative pl-6 border-l-2', layout === 'alternate' && i % 2 === 1 && '@min-[768px]:ml-auto @min-[768px]:pl-6 @min-[768px]:pr-6 @min-[768px]:border-l-0 @min-[768px]:border-r-2 @min-[768px]:text-right')} style={{ borderColor: theme.colors.primary }}>
                <div className="absolute -left-2 top-0 w-4 h-4 rounded-full" style={{ backgroundColor: theme.colors.primary }} />
                {exp.companyLogo && <OptimizedImage src={exp.companyLogo} alt={exp.company} className="w-8 h-8 rounded mb-2" width={32} height={32} />}

                <div className="mb-1">
                  <h3 className="text-lg font-semibold" style={getTextStyle(section.textStyles, 'experiencePosition', { color: theme.colors.text })}>{exp.position}</h3>
                  <p style={getTextStyle(section.textStyles, 'experienceCompany', { color: theme.colors.text })}>{exp.company}</p>
                </div>
                <p className="text-sm mb-2" style={getTextStyle(section.textStyles, 'experienceStartDate', { color: theme.colors.textSecondary })}>{exp.startDate ? <>{exp.startDate} - <span style={getTextStyle(section.textStyles, 'experienceEndDate', { color: theme.colors.textSecondary })}>{exp.endDate || 'Present'}</span></> : null}{exp.location && ` • `}<span style={getTextStyle(section.textStyles, 'experienceLocation', { color: theme.colors.textSecondary })}>{exp.location}</span></p>
                <p style={getTextStyle(section.textStyles, 'experienceDescription', { color: theme.colors.text })}>{exp.description}</p>
                {exp.achievements && exp.achievements.length > 0 && (
                  <ul className="mt-2 space-y-1">
                    {exp.achievements.map((a, idx) => (
                      <li key={idx} className="text-sm flex items-start gap-2" style={getTextStyle(section.textStyles, 'experienceAchievements', { color: theme.colors.textSecondary })}>
                        <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: theme.colors.primary }} /> {a}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}

// ============ EDUCATION ============
function EducationPreview({ section, theme }: { section: EducationSection; theme: any }) {
  const { updateSection, selectElement } = usePortfolioStore();

  // Free-form mode: each element (title + each education) is independently draggable
  if (section.freeFormEnabled) {
    const positions = (section as any).elementPositions || {};
    const snapEnabled = section.snapEnabled !== false;

    const defaultPositions: Record<string, ElementPosition> = {
      title: { x: 50, y: 5 },
    };
    section.educations.forEach((_, i) => {
      defaultPositions[`edu-${i}`] = { x: 50, y: 10 + i * 8 };
    });

    const elements: FreeFormElement[] = [];

    elements.push({
      key: 'title',
      visible: section.showTitle !== false,
      position: positions.title,
      defaultPosition: defaultPositions.title,
      content: (
        <h2 className="text-3xl font-bold text-center whitespace-nowrap" style={getTextStyle(section.textStyles, 'title', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}>
          <AnimatedText text={section.title} textStyles={section.textStyles?.title} />
          </h2>
      ),
    });

    section.educations.forEach((edu, i) => {
      elements.push({
        key: `edu-${i}`,
        visible: true,
        position: positions[entryPositionKey(section, `edu-${i}`)],
        defaultPosition: defaultPositions[`edu-${i}`],
        content: (
          <div className="relative pl-6 border-l-2" style={{ borderColor: theme.colors.primary, width: '500px' }}>
            <div className="absolute -left-2 top-0 w-4 h-4 rounded-full" style={{ backgroundColor: theme.colors.primary }} />
            {edu.logo && <OptimizedImage src={edu.logo} alt={edu.institution} className="w-8 h-8 rounded mb-2" width={32} height={32} />}
            <div className="mb-1">
              <h3 className="text-lg font-semibold" style={getTextStyle(section.textStyles, 'educationDegree', { color: theme.colors.text })}>{edu.degree}{edu.field ? ' ' : ''}<span style={getTextStyle(section.textStyles, 'educationField', { color: theme.colors.text })}>{edu.field}</span></h3>
              <p style={getTextStyle(section.textStyles, 'educationInstitution', { color: theme.colors.text })}>{edu.institution}</p>
            </div>
            <p className="text-sm mb-2" style={getTextStyle(section.textStyles, 'educationStartDate', { color: theme.colors.textSecondary })}>{edu.startDate ? <>{edu.startDate} - <span style={getTextStyle(section.textStyles, 'educationEndDate', { color: theme.colors.textSecondary })}>{edu.endDate}</span></> : null}</p>
            {edu.description && <p style={getTextStyle(section.textStyles, 'educationDescription', { color: theme.colors.text })}>{edu.description}</p>}
          </div>
        ),
      });
    });

    const handlePositionChange = (key: string, pos: ElementPosition) => {
      const newPositions = { ...positions, [entryPositionKey(section, key)]: pos };
      updateSection(section.id, { elementPositions: newPositions } as any);
    };
    const handleBatchPositionChange = (updates: Record<string, ElementPosition>) => {
      const newPositions = { ...positions };
      for (const [key, pos] of Object.entries(updates)) newPositions[entryPositionKey(section, key)] = pos;
      updateSection(section.id, { elementPositions: newPositions } as any);
    };

    return (
      <FreeFormSection
        sectionId={section.id}
        snapEnabled={snapEnabled}
        elements={elements}
        onPositionChange={handlePositionChange}
        onBatchPositionChange={handleBatchPositionChange}
        backgroundStyle={getSectionBackgroundStyle(section.sectionBackground, theme)}
        minHeight="min-h-[200px]"
        onElementClick={(key) => usePortfolioStore.getState().selectElement(section.id, key)}
      />
    );
  }

  return (
    <AnimatedSection>
      <section className="py-16 px-6" style={getSectionBackgroundStyle(section.sectionBackground, theme)}>
        <div className="max-w-4xl mx-auto">
          {section.showTitle !== false && (
            <h2 className="text-3xl font-bold mb-8 text-center" style={getTextStyle(section.textStyles, 'title', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}><AnimatedText text={section.title} textStyles={section.textStyles?.title} /></h2>
          )}
          <div className="space-y-8">
            {section.educations.map((edu) => (
              <div key={edu.id} className="relative pl-6 border-l-2" style={{ borderColor: theme.colors.primary }}>
                <div className="absolute -left-2 top-0 w-4 h-4 rounded-full" style={{ backgroundColor: theme.colors.primary }} />
                {edu.logo && <OptimizedImage src={edu.logo} alt={edu.institution} className="w-8 h-8 rounded mb-2" width={32} height={32} />}
                <div className="mb-1">
                  <h3 className="text-lg font-semibold" style={getTextStyle(section.textStyles, 'educationDegree', { color: theme.colors.text })}>{edu.degree}{edu.field ? ' ' : ''}<span style={getTextStyle(section.textStyles, 'educationField', { color: theme.colors.text })}>{edu.field}</span></h3>
                  <p style={getTextStyle(section.textStyles, 'educationInstitution', { color: theme.colors.text })}>{edu.institution}</p>
                </div>
                <p className="text-sm mb-2" style={getTextStyle(section.textStyles, 'educationStartDate', { color: theme.colors.textSecondary })}>{edu.startDate ? <>{edu.startDate} - <span style={getTextStyle(section.textStyles, 'educationEndDate', { color: theme.colors.textSecondary })}>{edu.endDate}</span></> : null}</p>
                {edu.description && <p style={getTextStyle(section.textStyles, 'educationDescription', { color: theme.colors.text })}>{edu.description}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}

// ============ TESTIMONIALS ============
function TestimonialsPreview({ section, theme }: { section: TestimonialsSection; theme: any }) {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const layout = section.layout || 'grid';

  if (layout === 'carousel' && section.testimonials.length > 0) {
    const next = () => setCurrentIndex((prev) => (prev + 1) % section.testimonials.length);
    const prev = () => setCurrentIndex((prev) => (prev - 1 + section.testimonials.length) % section.testimonials.length);
    const testimonial = section.testimonials[currentIndex];

    return (
      <AnimatedSection>
        <section className="py-16 px-6" style={getSectionBackgroundStyle(section.sectionBackground, theme)}>
          <div className="max-w-3xl mx-auto text-center">
            {section.showTitle !== false && (
              <h2 className="text-3xl font-bold mb-8" style={getTextStyle(section.textStyles, 'title', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}><AnimatedText text={section.title} textStyles={section.textStyles?.title} /></h2>
            )}
            <div className="p-8 rounded-lg shadow-lg" style={{ borderRadius: theme.borderRadius, backgroundColor: cardSurface(theme) }}>
              {testimonial.rating && (
                <div className="flex justify-center gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={cn('w-5 h-5', i < testimonial.rating! ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300')} />
                  ))}
                </div>
              )}
              <p className="italic text-lg mb-6" style={getTextStyle(section.textStyles, 'testimonialContent', { color: theme.colors.text })}>&quot;{testimonial.content}&quot;</p>
              <div className="flex items-center justify-center gap-3">
                {testimonial.avatar && <OptimizedImage src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" width={48} height={48} />}

                <div>
                  <p className="font-semibold" style={getTextStyle(section.textStyles, 'testimonialName', { color: theme.colors.text })}>{testimonial.name}</p>
                  <p className="text-sm" style={getTextStyle(section.textStyles, 'testimonialRole', { color: theme.colors.textSecondary })}>{testimonial.role} at <span style={getTextStyle(section.textStyles, 'testimonialCompany', { color: theme.colors.textSecondary })}>{testimonial.company}</span></p>
                </div>
              </div>
            </div>
            {section.testimonials.length > 1 && (
              <div className="flex justify-center gap-4 mt-6">
                <button onClick={prev} className="p-2 rounded-full border" style={{ borderColor: theme.colors.primary, color: theme.colors.primary }}>←</button>
                <div className="flex items-center gap-1">
                  {section.testimonials.map((_, i) => (
                    <button key={i} onClick={() => setCurrentIndex(i)} className={cn('w-2 h-2 rounded-full transition-all', i === currentIndex ? 'w-6' : '')} style={{ backgroundColor: i === currentIndex ? theme.colors.primary : '#d1d5db' }} />
                  ))}
                </div>
                <button onClick={next} className="p-2 rounded-full border" style={{ borderColor: theme.colors.primary, color: theme.colors.primary }}>→</button>
              </div>
            )}
          </div>
        </section>
      </AnimatedSection>
    );
  }

  return (
    <AnimatedSection>
      <section className="py-16 px-6" style={getSectionBackgroundStyle(section.sectionBackground, theme)}>
        <div className="max-w-6xl mx-auto">
          {section.showTitle !== false && (
            <h2 className="text-3xl font-bold mb-8 text-center" style={getTextStyle(section.textStyles, 'title', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}><AnimatedText text={section.title} textStyles={section.textStyles?.title} /></h2>
          )}
          <AnimatedStagger className="grid grid-cols-1 @min-[768px]:grid-cols-2 @min-[1024px]:grid-cols-3 gap-6">
            {section.testimonials.map((t) => (
              <AnimatedItem key={t.id}>
                <div className="p-6 rounded-lg shadow-lg h-full" style={{ borderRadius: theme.borderRadius, backgroundColor: cardSurface(theme) }}>
                  {t.rating && (
                    <div className="flex gap-1 mb-3">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={cn('w-4 h-4', i < t.rating! ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300')} />
                      ))}
                    </div>
                  )}
                  <p className="italic mb-4" style={getTextStyle(section.textStyles, 'testimonialContent', { color: theme.colors.text })}>&quot;{t.content}&quot;</p>
                  <div className="flex items-center gap-3">
                    {t.avatar && <OptimizedImage src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" width={48} height={48} />}

                    <div>
                      <p className="font-semibold" style={getTextStyle(section.textStyles, 'testimonialName', { color: theme.colors.text })}>{t.name}</p>
                      <p className="text-sm" style={getTextStyle(section.textStyles, 'testimonialRole', { color: theme.colors.textSecondary })}>{t.role} at <span style={getTextStyle(section.textStyles, 'testimonialCompany', { color: theme.colors.textSecondary })}>{t.company}</span></p>
                    </div>
                  </div>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedStagger>
        </div>
      </section>
    </AnimatedSection>
  );
}

// ============ CONTACT ============
function ContactPreview({ section, theme }: { section: ContactSection; theme: any }) {
  const haloEnabled = usePortfolioStore(state => state.portfolio.effects?.haloInput?.enabled === true);
  const ContactInput = haloEnabled ? HaloInput : 'input';
  const ContactTextarea = haloEnabled ? HaloTextarea : 'textarea';
  const fieldStyle = haloEnabled ? { '--halo-color': theme.colors.primary, borderRadius: theme.borderRadius } as React.CSSProperties : { borderColor: theme.colors.primary, borderRadius: theme.borderRadius, backgroundColor: 'white' };
  const fieldClass = haloEnabled ? '' : 'w-full p-3 border rounded-lg text-gray-900';
  const [formData, setFormData] = React.useState({ name: '', email: '', message: '' });
  const [status, setStatus] = React.useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [validationErrors, setValidationErrors] = React.useState<string[]>([]);
  const { executeRecaptcha } = useGoogleReCaptcha();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationErrors([]);
    const validation = validateMessage(formData.message);
    if (!validation.isValid) { setValidationErrors(validation.errors); return; }
    setStatus('sending');
    try {
      let recaptchaToken = '';
      if (executeRecaptcha) recaptchaToken = await executeRecaptcha('submit');
      const response = await fetch('/api/send-email', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: formData.email, name: formData.name, subject: `New message from ${formData.name}`, message: formData.message, recaptchaToken }),
      });
      if (response.ok) { setStatus('success'); setFormData({ name: '', email: '', message: '' }); }
      else { setStatus('error'); }
    } catch { setStatus('error'); }
  };

  return (
    <AnimatedSection>
      <section className="py-16 px-6" style={getSectionBackgroundStyle(section.sectionBackground, theme)}>
        <div className="max-w-2xl mx-auto text-center">
          {section.showTitle !== false && (
            <h2 className="text-3xl font-bold mb-8" style={getTextStyle(section.textStyles, 'title', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}><AnimatedText text={section.title} textStyles={section.textStyles?.title} /></h2>
          )}
          <div className="space-y-4 mb-8">
            {section.showEmail !== false && section.email && <a href={`mailto:${section.email}`} className="flex items-center justify-center gap-2 hover:opacity-80"><Mail className="w-5 h-5" style={{ color: theme.colors.primary }} /><span style={getTextStyle(section.textStyles, 'email', { color: theme.colors.text })}>{section.email}</span></a>}
            {section.showPhone !== false && section.phone && <a href={`tel:${section.phone}`} className="flex items-center justify-center gap-2 hover:opacity-80"><Phone className="w-5 h-5" style={{ color: theme.colors.primary }} /><span style={getTextStyle(section.textStyles, 'phone', { color: theme.colors.text })}>{section.phone}</span></a>}
            {section.showLocation !== false && section.location && <div className="flex items-center justify-center gap-2"><MapPin className="w-5 h-5" style={{ color: theme.colors.primary }} /><span style={getTextStyle(section.textStyles, 'location', { color: theme.colors.text })}>{section.location}</span></div>}
          </div>
          {section.showCalendly !== false && section.calendlyUrl && (
            <a href={safeHref(section.calendlyUrl)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-white font-medium mb-6" style={{ backgroundColor: theme.colors.primary, borderRadius: theme.borderRadius }}>
              <Calendar className="w-4 h-4" /> Schedule a Call
            </a>
          )}
          {/* vCard download */}
          {section.showEmail !== false && section.email && (
            <button
              onClick={() => {
                const heroSection = usePortfolioStore.getState().portfolio.sections.find(s => s.type === 'hero') as any;
                downloadVCard({
                  name: heroSection?.name || 'Contact',
                  title: heroSection?.title,
                  email: section.email,
                  phone: section.phone,
                  location: section.location,
                });
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium mb-6 ml-2"
              style={{ border: `2px solid ${theme.colors.primary}`, color: theme.colors.primary, borderRadius: theme.borderRadius }}
            >
              <Download className="w-4 h-4" /> Add to Contacts
            </button>
          )}

          {/* Social Links in Contact */}
          {section.showSocialLinks !== false && (section.socialLinks || []).length > 0 && (
            section.socialGlassIcons ? (
              <div className="mb-10 py-3">
                <SocialGlassIcons links={section.socialLinks || []} accent={theme.colors.primary} />
              </div>
            ) : (
            <div className="flex justify-center gap-3 mb-8">
              {(section.socialLinks || []).map((link) => {
                const Icon = getSocialIcon(link.platform);
                return (
                  <a
                    key={link.id}
                    href={safeHref(link.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full transition-all hover:scale-110"
                    style={{ backgroundColor: `${theme.colors.primary}15`, color: theme.colors.primary }}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
            )
          )}

          {section.showForm && (
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <ContactInput type="text" placeholder="Your Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required className={fieldClass} style={fieldStyle} />
              <ContactInput type="email" placeholder="Your Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required className={fieldClass} style={fieldStyle} />
              <ContactTextarea placeholder="Your Message" rows={4} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} required className={fieldClass} style={fieldStyle} />
              <button type="submit" disabled={status === 'sending'} className="w-full py-3 rounded-lg text-white font-medium disabled:opacity-50" style={{ backgroundColor: theme.colors.primary, borderRadius: theme.borderRadius }}>
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
              {status === 'success' && <div className="p-3 bg-green-100 text-green-700 rounded-lg text-center">Message sent successfully!</div>}
              {validationErrors.length > 0 && <div className="p-3 bg-yellow-100 text-yellow-800 rounded-lg"><ul className="list-disc list-inside text-sm">{validationErrors.map((error, i) => <li key={i}>{error}</li>)}</ul></div>}
              {status === 'error' && <div className="p-3 bg-red-100 text-red-700 rounded-lg text-center">Failed to send message. Please try again.</div>}
            </form>
          )}
        </div>
      </section>
    </AnimatedSection>
  );
}

// ============ SOCIAL ============
function SocialPreview({ section, theme }: { section: SocialSection; theme: any }) {
  return (
    <AnimatedSection>
      <section className="py-16 px-6" style={getSectionBackgroundStyle(section.sectionBackground, theme)}>
        <div className="max-w-4xl mx-auto text-center">
          {section.showTitle !== false && (
            <h2 className="text-3xl font-bold mb-8" style={getTextStyle(section.textStyles, 'title', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}><AnimatedText text={section.title} textStyles={section.textStyles?.title} /></h2>
          )}
          {section.socialGlassIcons ? (
            <div className="py-3">
              <SocialGlassIcons links={section.links} accent={theme.colors.primary} />
            </div>
          ) : (
          <div className="flex justify-center gap-4 flex-wrap">
            {section.links.map((link) => {
              const Icon = getSocialIcon(link.platform);
              return (
                <a key={link.id} href={safeHref(link.url)} target="_blank" rel="noopener noreferrer" className="p-4 rounded-full transition-all hover:scale-110" style={{ backgroundColor: theme.colors.primary, color: 'white' }}>
                  <Icon className="w-6 h-6" />
                </a>
              );
            })}
          </div>
          )}
        </div>
      </section>
    </AnimatedSection>
  );
}

// ============ FOOTER ============
function FooterPreview({ section, theme }: { section: FooterSection; theme: any }) {
  const { portfolio } = usePortfolioStore();
  const year = new Date().getFullYear();
  const copyright = section.copyrightText.replace('{year}', String(year));
  const socialSection = portfolio.sections.find(s => s.type === 'social') as any;
  const contactSection = portfolio.sections.find(s => s.type === 'contact') as any;
  const navLinks = portfolio.sections.filter(s => s.visible !== false && s.type !== 'footer').map(s => ({ id: s.id, label: s.type === 'hero' ? (s as any).name || 'Home' : (s as any).title || s.type }));

  // Optional reveal: the copyright line scrambles into place the first time the footer is seen.
  const copyrightRef = React.useRef<HTMLSpanElement>(null);
  React.useEffect(() => {
    const el = copyrightRef.current;
    if (!section.scrambleReveal || !el || typeof IntersectionObserver === 'undefined') return;
    let stop: (() => void) | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      stop = scrambleText(el, { duration: 1 });
    }, { threshold: 0.6 });
    observer.observe(el);
    return () => { observer.disconnect(); stop?.(); };
  }, [section.scrambleReveal, copyright]);

  return (
    <footer className="py-8 px-6" style={{ backgroundColor: footerBackground(theme), color: '#fff' }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 @min-[768px]:grid-cols-3 gap-8 mb-8">
          {section.showQuickLinks && (
            <div>
              <h4 className="text-sm font-semibold uppercase mb-4 opacity-70">Quick Links</h4>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.id}><a href={`#section-${link.id}`} className="text-sm opacity-80 hover:opacity-100 transition-opacity">{link.label}</a></li>
                ))}
              </ul>
            </div>
          )}
          {section.showContactInfo && (
            <div>
              <h4 className="text-sm font-semibold uppercase mb-4 opacity-70">Contact</h4>
              <div className="space-y-2 text-sm opacity-80">
                {(section.contactEmail || contactSection?.email) && <p style={getTextStyle(section.textStyles, 'contactEmail', { color: 'rgba(255,255,255,0.8)' })}>{section.contactEmail || contactSection?.email}</p>}
                {(section.contactPhone || contactSection?.phone) && <p style={getTextStyle(section.textStyles, 'contactPhone', { color: 'rgba(255,255,255,0.8)' })}>{section.contactPhone || contactSection?.phone}</p>}
                {(section.contactLocation || contactSection?.location) && <p style={getTextStyle(section.textStyles, 'contactLocation', { color: 'rgba(255,255,255,0.8)' })}>{section.contactLocation || contactSection?.location}</p>}
              </div>
            </div>
          )}
          {section.showSocialIcons && socialSection?.links?.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold uppercase mb-4 opacity-70">Follow Me</h4>
              {section.socialGlassIcons ? (
                <div className="py-3">
                  <SocialGlassIcons links={socialSection.links} accent="#ffffff" />
                </div>
              ) : (
              <div className="flex gap-3">
                {socialSection.links.map((link: any) => {
                  const Icon = getSocialIcon(link.platform);
                  return <a key={link.id} href={safeHref(link.url)} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"><Icon className="w-5 h-5" /></a>;
                })}
              </div>
              )}
            </div>
          )}
        </div>
        <div className="border-t border-white/10 pt-6 flex items-center justify-between">
          <p className="text-sm opacity-60" style={getTextStyle(section.textStyles, 'copyright', { color: 'rgba(255,255,255,0.6)' })}><span ref={copyrightRef} key={copyright}>{copyright}</span></p>
          {section.showBackToTop && (
            <button aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
              <ArrowUp className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}

// ============ CTA BANNER ============
function CTABannerPreview({ section, theme }: { section: CTABannerSection; theme: any }) {
  const bgStyle = section.backgroundType === 'gradient' || section.backgroundType === 'color' ? { background: section.backgroundValue } : section.backgroundType === 'image' ? { backgroundImage: `url(${section.backgroundValue})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {};
  return (
    <AnimatedSection>
      <section className="py-20 px-6 text-center" style={bgStyle}>
        <div className="max-w-2xl mx-auto">
          {section.showTitle !== false && (
            <h2 className="text-3xl @min-[768px]:text-4xl font-bold mb-4" style={getTextStyle(section.textStyles, 'title', { color: '#fff' })}><AnimatedText text={section.title} textStyles={section.textStyles?.title} /></h2>
          )}
          {section.showSubtitle !== false && (
            <p className="text-lg mb-8" style={getTextStyle(section.textStyles, 'subtitle', { color: 'rgba(255,255,255,0.9)' })}><AnimatedText text={section.subtitle} textStyles={section.textStyles?.subtitle} /></p>
          )}
          {section.showButton !== false && (
            <a href={safeHref(section.buttonLink)} onClick={(e) => scrollToAnchor(e, section.buttonLink)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-white transition-all hover:opacity-90"
              style={{ backgroundColor: theme.colors.primary, borderRadius: theme.borderRadius }}
            >
              {section.buttonText}
              <ArrowRight className="w-4 h-4" />
            </a>
          )}
        </div>
      </section>
    </AnimatedSection>
  );
}

// ============ SERVICES ============

function ServicesPreview({ section, theme }: { section: ServicesSection; theme: any }) {
  return (
    <AnimatedSection>
      <section className="py-16 px-6" style={getSectionBackgroundStyle(section.sectionBackground, theme)}>
        <div className="max-w-6xl mx-auto">
          {section.showTitle !== false && (
            <h2 className="text-3xl font-bold mb-2 text-center" style={getTextStyle(section.textStyles, 'title', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}><AnimatedText text={section.title} textStyles={section.textStyles?.title} /></h2>
          )}
          {section.showSubtitle !== false && section.subtitle && <p className="text-center mb-10" style={getTextStyle(section.textStyles, 'subtitle', { color: theme.colors.textSecondary })}><AnimatedText text={section.subtitle} textStyles={section.textStyles?.subtitle} /></p>}
          <AnimatedStagger className="grid grid-cols-1 @min-[768px]:grid-cols-2 @min-[1024px]:grid-cols-3 gap-6">
            {section.services.map((service) => {
              const Icon = iconMap[service.icon] || Star;
              return (
                <AnimatedItem key={service.id}>
                  <div className="p-6 rounded-lg border text-center h-full" style={{ borderColor: `${theme.colors.primary}20`, borderRadius: theme.borderRadius, backgroundColor: cardSurface(theme) }}>
                    <div className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: `${theme.colors.primary}15` }}>
                      <Icon className="w-7 h-7" style={{ color: theme.colors.primary }} />
                    </div>
                    <h3 className="text-lg font-semibold mb-2" style={getTextStyle(section.textStyles, 'serviceTitle', { color: theme.colors.text })}>{service.title}</h3>
                    <p className="text-sm" style={getTextStyle(section.textStyles, 'serviceDescription', { color: theme.colors.textSecondary })}>{service.description}</p>
                  </div>
                </AnimatedItem>
              );
            })}
          </AnimatedStagger>
        </div>
      </section>
    </AnimatedSection>
  );
}

// ============ PROCESS ============
function ProcessPreview({ section, theme }: { section: ProcessSection; theme: any }) {
  const layout = section.layout || 'horizontal';
  const [activeStep, setActiveStep] = React.useState(0);
  const processMotionOn = usePortfolioStore((s) => s.portfolio.motion)?.enabled !== false;
  const stepsRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (activeStep >= section.steps.length) setActiveStep(Math.max(0, section.steps.length - 1));
  }, [activeStep, section.steps.length]);

  // Steps cascade in (0.42s apart) every time the grid scrolls into view, and reset when it leaves,
  // so the cascade replays on each scroll. Hidden steps start at opacity 0 (see the step style).
  React.useEffect(() => {
    const grid = stepsRef.current;
    if (!grid) return;
    const steps = Array.from(grid.children) as HTMLElement[];
    if (!processMotionOn || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      steps.forEach((step) => { step.style.opacity = '1'; step.style.transform = 'none'; });
      return;
    }
    const delay = stagger(0.42);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        animate(steps, { opacity: 1, y: [50, 0] }, { delay });
      } else {
        animate(steps, { opacity: 0, y: 50 }, { duration: 0 });
      }
    }, { threshold: 0.2 });
    observer.observe(grid);
    return () => observer.disconnect();
  }, [processMotionOn, section.steps.length, layout]);

  const accentColor = theme.colors.primary;
  const tileBackgroundColor = section.tileBackgroundColor || 'rgba(255, 255, 255, 0.55)';
  const tileBorderColor = section.tileBorderColor || `${accentColor}18`;

  return (
    <AnimatedSection>
      <section className="py-16 px-6" style={getSectionBackgroundStyle(section.sectionBackground, theme)}>
        <div className="max-w-6xl mx-auto">
          {section.showTitle !== false && (
            <h2 className="text-3xl font-bold mb-2 text-center" style={getTextStyle(section.textStyles, 'title', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}><AnimatedText text={section.title} textStyles={section.textStyles?.title} /></h2>
          )}
          {section.showSubtitle !== false && section.subtitle && <p className="text-center mb-10" style={getTextStyle(section.textStyles, 'subtitle', { color: theme.colors.textSecondary })}><AnimatedText text={section.subtitle} textStyles={section.textStyles?.subtitle} /></p>}
          <div
            ref={stepsRef}
            className={cn('relative', layout === 'horizontal' ? 'grid grid-cols-1 gap-4 @min-[768px]:gap-5' : 'max-w-3xl mx-auto space-y-3 pl-12 @min-[768px]:space-y-4 @min-[768px]:pl-16')}
            style={layout === 'horizontal' ? { gridTemplateColumns: `repeat(${Math.min(Math.max(section.steps.length, 1), 5)}, minmax(0, 1fr))` } : undefined}
          >
            {section.steps.map((step, i) => {
              const isActive = activeStep === i;
              return (
                <button key={step.id} type="button" onClick={() => setActiveStep(i)}
                  className={cn('group relative z-10 w-full text-left transition-all duration-300', 'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-4', layout === 'horizontal' ? 'rounded-2xl p-5 @min-[768px]:p-6' : 'flex items-start gap-4 rounded-2xl p-4 @min-[768px]:gap-6 @min-[768px]:p-5', 'hover:-translate-y-1')}
                  style={{ backgroundColor: tileBackgroundColor, border: `1px solid ${isActive ? `${accentColor}55` : tileBorderColor}`, boxShadow: isActive ? `0 18px 45px ${accentColor}18` : '0 5px 18px rgba(15, 23, 42, 0.04)', outlineColor: accentColor, opacity: 0, transform: 'translateY(50px)' }}>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-semibold" style={getTextStyle(section.textStyles, 'stepTitle', { color: theme.colors.text })}>{step.title}</h3>
                    <span className="flex-shrink-0 text-xs font-semibold tracking-[0.18em]" style={{ color: accentColor }}>STEP 0{step.number}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6" style={getTextStyle(section.textStyles, 'stepDescription', { color: theme.colors.textSecondary })}>{step.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}
// ============ STATS ============
function NavBarPreview({ section, theme }: { section: NavBarSection; theme: any }) {
  const links = section.links ?? [];
  return (
    <header
      className="w-full border-b"
      style={{ backgroundColor: theme.colors.background, borderColor: `${theme.colors.textSecondary}33` }}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
        <span className="font-bold text-lg truncate" style={getTextStyle(section.textStyles, 'logo', { color: theme.colors.text })}>{section.logoText}</span>
        <nav className="hidden @min-[768px]:flex items-center gap-6">
          {links.map((link) => (
            <a key={link.id} href={link.href} className="text-sm hover:opacity-70 transition-opacity" style={getTextStyle(section.textStyles, 'link', { color: theme.colors.textSecondary })}>
              {link.label}
            </a>
          ))}
        </nav>
        {section.ctaLabel && (
          <a
            href={section.ctaHref || '#'}
            className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-white"
            style={{ backgroundColor: theme.colors.accent }}
          >
            {section.ctaLabel}
          </a>
        )}
      </div>
    </header>
  );
}

function StatsPreview({ section, theme }: { section: StatsSection; theme: any }) {
  return (
    <AnimatedSection>
      <section className="py-16 px-6" style={{ backgroundColor: theme.colors.primary }}>
        <div className="max-w-5xl mx-auto">
          {section.showTitle !== false && (
            <h2 className="text-3xl font-bold mb-10 text-center text-white" style={getTextStyle(section.textStyles, 'title', { color: '#fff' })}><AnimatedText text={section.title} textStyles={section.textStyles?.title} /></h2>
          )}
          {section.statsDials ? (
            <StatsCometDials stats={section.stats} />
          ) : section.statsGauges ? (
            <StatsSloshGauges stats={section.stats} />
          ) : (
          <div className="grid grid-cols-2 @min-[768px]:grid-cols-4 gap-8">
            {section.stats.map((stat) => (
              <div key={stat.id} className="text-center">
                <div className="text-3xl @min-[768px]:text-4xl @min-[768px]:text-5xl font-bold text-white mb-2" style={getTextStyle(section.textStyles, 'statValue', { color: '#fff' })}>
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-sm text-white/80" style={getTextStyle(section.textStyles, 'statLabel', { color: 'rgba(255,255,255,0.8)' })}>{stat.label}</p>
              </div>
            ))}
          </div>
          )}
        </div>
      </section>
    </AnimatedSection>
  );
}

// ============ AWARDS ============
function AwardsPreview({ section, theme }: { section: AwardsSection; theme: any }) {
  const { updateSection, selectElement } = usePortfolioStore();

  // Free-form mode: each element (title + each award) is independently draggable
  if (section.freeFormEnabled) {
    const positions = (section as any).elementPositions || {};
    const snapEnabled = section.snapEnabled !== false;

    const defaultPositions: Record<string, ElementPosition> = {
      title: { x: 50, y: 5 },
    };
    section.awards.forEach((_, i) => {
      defaultPositions[`award-${i}`] = { x: 50, y: 10 + i * 8 };
    });

    const elements: FreeFormElement[] = [];

    elements.push({
      key: 'title',
      visible: section.showTitle !== false,
      position: positions.title,
      defaultPosition: defaultPositions.title,
      content: (
        <h2 className="text-3xl font-bold text-center whitespace-nowrap" style={getTextStyle(section.textStyles, 'title', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}>
          <AnimatedText text={section.title} textStyles={section.textStyles?.title} />
          </h2>
      ),
    });

    section.awards.forEach((award, i) => {
      elements.push({
        key: `award-${i}`,
        visible: true,
        position: positions[`award-${i}`],
        defaultPosition: defaultPositions[`award-${i}`],
        content: (
          <div className="relative pl-6 border-l-2" style={{ borderColor: theme.colors.primary, width: '500px' }}>
            <div className="absolute -left-2 top-0 w-4 h-4 rounded-full" style={{ backgroundColor: theme.colors.primary }} />
            <div className="mb-1">
              <h3 className="text-lg font-semibold" style={getTextStyle(section.textStyles, 'awardTitle', { color: theme.colors.text })}>{award.title}</h3>
              <p style={getTextStyle(section.textStyles, 'awardOrganization', { color: theme.colors.text })}>{award.organization}</p>
            </div>
            <p className="text-sm mb-2" style={getTextStyle(section.textStyles, 'awardYear', { color: theme.colors.textSecondary })}>{award.year}</p>
            {award.description && <p style={getTextStyle(section.textStyles, 'awardDescription', { color: theme.colors.text })}>{award.description}</p>}
          </div>
        ),
      });
    });

    const handlePositionChange = (key: string, pos: ElementPosition) => {
      const newPositions = { ...positions, [entryPositionKey(section, key)]: pos };
      updateSection(section.id, { elementPositions: newPositions } as any);
    };
    const handleBatchPositionChange = (updates: Record<string, ElementPosition>) => {
      const newPositions = { ...positions };
      for (const [key, pos] of Object.entries(updates)) newPositions[entryPositionKey(section, key)] = pos;
      updateSection(section.id, { elementPositions: newPositions } as any);
    };

    return (
      <FreeFormSection
        sectionId={section.id}
        snapEnabled={snapEnabled}
        elements={elements}
        onPositionChange={handlePositionChange}
        onBatchPositionChange={handleBatchPositionChange}
        backgroundStyle={getSectionBackgroundStyle(section.sectionBackground, theme)}
        minHeight="min-h-[200px]"
        onElementClick={(key) => usePortfolioStore.getState().selectElement(section.id, key)}
      />
    );
  }

  return (
    <AnimatedSection>
      <section className="py-16 px-6" style={getSectionBackgroundStyle(section.sectionBackground, theme)}>
        <div className="max-w-4xl mx-auto">
          {section.showTitle !== false && (
            <h2 className="text-3xl font-bold mb-8 text-center" style={getTextStyle(section.textStyles, 'title', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}><AnimatedText text={section.title} textStyles={section.textStyles?.title} /></h2>
          )}
          <AnimatedStagger className="space-y-4">
            {section.awards.map((award) => (
              <AnimatedItem key={award.id}>
                <div className="relative pl-6 border-l-2" style={{ borderColor: theme.colors.primary }}>
                  <div className="absolute -left-2 top-0 w-4 h-4 rounded-full" style={{ backgroundColor: theme.colors.primary }} />
                <div className="mb-1">
                    <h3 className="text-lg font-semibold" style={getTextStyle(section.textStyles, 'awardTitle', { color: theme.colors.text })}>{award.title}</h3>
                    <p style={getTextStyle(section.textStyles, 'awardOrganization', { color: theme.colors.text })}>{award.organization}</p>
                  </div>
                  <p className="text-sm mb-2" style={getTextStyle(section.textStyles, 'awardYear', { color: theme.colors.textSecondary })}>{award.year}</p>
                  {award.description && <p style={getTextStyle(section.textStyles, 'awardDescription', { color: theme.colors.text })}>{award.description}</p>}
                </div>
              </AnimatedItem>
            ))}
          </AnimatedStagger>
        </div>
      </section>
    </AnimatedSection>
  );
}

// ============ PRESS ============
function PressPreview({ section, theme }: { section: PressSection; theme: any }) {
  const logoLoop = usePortfolioStore(state => state.portfolio.effects?.logoLoop);
  return (
    <AnimatedSection>
      <section className="py-16 px-6" style={getSectionBackgroundStyle(section.sectionBackground, theme)}>
        <div className="max-w-5xl mx-auto text-center">
          {section.showTitle !== false && (
            <h2 className="text-3xl font-bold mb-2" style={getTextStyle(section.textStyles, 'title', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}><AnimatedText text={section.title} textStyles={section.textStyles?.title} /></h2>
          )}
          {section.showSubtitle !== false && section.subtitle && <p className="mb-10" style={getTextStyle(section.textStyles, 'subtitle', { color: theme.colors.textSecondary })}><AnimatedText text={section.subtitle} textStyles={section.textStyles?.subtitle} /></p>}
          {logoLoop?.enabled && section.items.length ? <LogoLoop logos={section.items.map(item => isImageSource(item.logo) ? { src: item.logo, alt: item.name, title: item.name, href: item.link ? safeHref(item.link) : undefined } : { node: <span style={{ color: theme.colors.text }}>{item.name}</span>, title: item.name, href: item.link ? safeHref(item.link) : undefined })} speed={logoLoop.speed} direction={logoLoop.direction} logoHeight={48} ariaLabel="Press logos" /> : <div className="flex flex-wrap items-center justify-center gap-8">
            {section.items.map((item) => (
              <div key={item.id}>
                {item.link ? (
                  <a href={safeHref(item.link)} target="_blank" rel="noopener noreferrer" className="block opacity-60 hover:opacity-100 transition-opacity">
                    {isImageSource(item.logo) ? <OptimizedImage src={item.logo} alt={item.name} className="h-12 w-auto" width={48} height={48} /> : <span className="text-xl font-bold" style={getTextStyle(section.textStyles, 'pressTitle', { color: theme.colors.text })}>{item.name}</span>}
                  </a>
                ) : (
                  isImageSource(item.logo) ? <OptimizedImage src={item.logo} alt={item.name} className="h-12 w-auto opacity-60" width={48} height={48} /> : <span className="text-xl font-bold opacity-60" style={getTextStyle(section.textStyles, 'pressTitle', { color: theme.colors.text })}>{item.name}</span>
                )}

              </div>
            ))}
          </div>}
        </div>
      </section>
    </AnimatedSection>
  );
}

// ============ CERTIFICATIONS ============
function CertificationsPreview({ section, theme }: { section: CertificationsSection; theme: any }) {
  const { updateSection, selectElement } = usePortfolioStore();

  // Free-form mode: each element (title + each certification) is independently draggable
  if (section.freeFormEnabled) {
    const positions = (section as any).elementPositions || {};
    const snapEnabled = section.snapEnabled !== false;

    const defaultPositions: Record<string, ElementPosition> = {
      title: { x: 50, y: 5 },
    };
    section.certifications.forEach((_, i) => {
      defaultPositions[`cert-${i}`] = { x: 50, y: 10 + i * 8 };
    });

    const elements: FreeFormElement[] = [];

    elements.push({
      key: 'title',
      visible: section.showTitle !== false,
      position: positions.title,
      defaultPosition: defaultPositions.title,
      content: (
        <h2 className="text-3xl font-bold text-center whitespace-nowrap" style={getTextStyle(section.textStyles, 'title', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}>
          <AnimatedText text={section.title} textStyles={section.textStyles?.title} />
          </h2>
      ),
    });

    section.certifications.forEach((cert, i) => {
      elements.push({
        key: `cert-${i}`,
        visible: true,
        position: positions[`cert-${i}`],
        defaultPosition: defaultPositions[`cert-${i}`],
        content: (
          <div className="relative pl-6 border-l-2" style={{ borderColor: theme.colors.primary, width: '500px' }}>
            <div className="absolute -left-2 top-0 w-4 h-4 rounded-full" style={{ backgroundColor: theme.colors.primary }} />
            <div className="mb-1">
              <h3 className="text-lg font-semibold" style={getTextStyle(section.textStyles, 'certName', { color: theme.colors.text })}>{cert.name}</h3>
              <p style={getTextStyle(section.textStyles, 'certIssuer', { color: theme.colors.text })}>{cert.issuer}</p>
            </div>
            <p className="text-sm mb-2" style={getTextStyle(section.textStyles, 'certDate', { color: theme.colors.textSecondary })}>{cert.date}</p>
            {cert.url && <a href={safeHref(cert.url)} target="_blank" rel="noopener noreferrer" className="text-sm" style={{ color: theme.colors.primary }}>View certificate →</a>}
          </div>
        ),
      });
    });

    const handlePositionChange = (key: string, pos: ElementPosition) => {
      const newPositions = { ...positions, [entryPositionKey(section, key)]: pos };
      updateSection(section.id, { elementPositions: newPositions } as any);
    };
    const handleBatchPositionChange = (updates: Record<string, ElementPosition>) => {
      const newPositions = { ...positions };
      for (const [key, pos] of Object.entries(updates)) newPositions[entryPositionKey(section, key)] = pos;
      updateSection(section.id, { elementPositions: newPositions } as any);
    };

    return (
      <FreeFormSection
        sectionId={section.id}
        snapEnabled={snapEnabled}
        elements={elements}
        onPositionChange={handlePositionChange}
        onBatchPositionChange={handleBatchPositionChange}
        backgroundStyle={getSectionBackgroundStyle(section.sectionBackground, theme)}
        minHeight="min-h-[200px]"
        onElementClick={(key) => usePortfolioStore.getState().selectElement(section.id, key)}
      />
    );
  }

  return (
    <AnimatedSection>
      <section className="py-16 px-6" style={getSectionBackgroundStyle(section.sectionBackground, theme)}>
        <div className="max-w-4xl mx-auto">
          {section.showTitle !== false && (
            <h2 className="text-3xl font-bold mb-8 text-center" style={getTextStyle(section.textStyles, 'title', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}><AnimatedText text={section.title} textStyles={section.textStyles?.title} /></h2>
          )}
          <div className="space-y-8">
            {section.certifications.map((cert) => (
              <div key={cert.id} className="relative pl-6 border-l-2" style={{ borderColor: theme.colors.primary }}>
                <div className="absolute -left-2 top-0 w-4 h-4 rounded-full" style={{ backgroundColor: theme.colors.primary }} />
                <div className="mb-1">
                  <h3 className="text-lg font-semibold" style={getTextStyle(section.textStyles, 'certName', { color: theme.colors.text })}>{cert.name}</h3>
                  <p style={getTextStyle(section.textStyles, 'certIssuer', { color: theme.colors.text })}>{cert.issuer}</p>
                </div>
                <p className="text-sm mb-2" style={getTextStyle(section.textStyles, 'certDate', { color: theme.colors.textSecondary })}>{cert.date}</p>
                {cert.url && <a href={safeHref(cert.url)} target="_blank" rel="noopener noreferrer" className="text-sm" style={{ color: theme.colors.primary }}>View certificate →</a>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}

// ============ BLOG ============
function BlogPreview({ section, theme }: { section: BlogSection; theme: any }) {
  const layout = section.layout || 'grid';
  return (
    <AnimatedSection>
      <section className="py-16 px-6" style={getSectionBackgroundStyle(section.sectionBackground, theme)}>
        <div className="max-w-6xl mx-auto">
          {section.showTitle !== false && (
            <h2 className="text-3xl font-bold mb-2 text-center" style={getTextStyle(section.textStyles, 'title', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}><AnimatedText text={section.title} textStyles={section.textStyles?.title} /></h2>
          )}
          {section.showSubtitle !== false && section.subtitle && <p className="text-center mb-10" style={getTextStyle(section.textStyles, 'subtitle', { color: theme.colors.textSecondary })}><AnimatedText text={section.subtitle} textStyles={section.textStyles?.subtitle} /></p>}
          {section.posts.length === 0 ? (
            <div className="text-center py-12 text-gray-500"><p>No blog posts yet.</p></div>
          ) : layout === 'list' ? (
            <div className="max-w-3xl mx-auto space-y-6">
              {section.posts.map((post) => (
                <div key={post.id} className="flex flex-col @min-[768px]:flex-row gap-6 p-4 rounded-lg border" style={{ borderColor: `${theme.colors.primary}20`, borderRadius: theme.borderRadius, backgroundColor: cardSurface(theme) }}>
                  {post.imageUrl && (
                    <OptimizedImage src={post.imageUrl} alt={post.title} className="w-full @min-[768px]:w-48 h-32 object-cover rounded-lg flex-shrink-0" width={192} height={128} />
                  )}
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-1" style={getTextStyle(section.textStyles, 'postTitle', { color: theme.colors.text })}>{post.title}</h3>
                    <div className="flex items-center gap-3 text-xs mb-2" style={{ color: theme.colors.textSecondary }}>
                      {post.date && <span>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>}
                      {post.readTime && <span>• {post.readTime}</span>}
                    </div>
                    <p className="text-sm" style={getTextStyle(section.textStyles, 'postExcerpt', { color: theme.colors.textSecondary })}>{post.excerpt}</p>
                    {post.tags && post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {post.tags.map((tag, i) => (
                          <span key={i} className="px-2 py-0.5 text-xs rounded-full" style={{ backgroundColor: `${theme.colors.primary}15`, color: theme.colors.primary }}>{tag}</span>
                        ))}
                      </div>
                    )}
                    {post.link && (
                      <a href={safeHref(post.link)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm mt-3" style={{ color: theme.colors.primary }}>
                        Read more <ArrowRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <AnimatedStagger className="grid grid-cols-1 @min-[768px]:grid-cols-2 @min-[1024px]:grid-cols-3 gap-6">
              {section.posts.map((post) => (
                <AnimatedItem key={post.id}>
                  <div className="rounded-lg overflow-hidden border h-full flex flex-col" style={{ borderColor: `${theme.colors.primary}20`, borderRadius: theme.borderRadius, backgroundColor: cardSurface(theme) }}>
                    {post.imageUrl && (
                      <OptimizedImage src={post.imageUrl} alt={post.title} className="w-full h-48 object-cover" width={400} height={192} />
                    )}
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center gap-3 text-xs mb-2" style={{ color: theme.colors.textSecondary }}>
                        {post.date && <span>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>}
                        {post.readTime && <span>• {post.readTime}</span>}
                      </div>
                      <h3 className="text-lg font-semibold mb-2" style={getTextStyle(section.textStyles, 'postTitle', { color: theme.colors.text })}>{post.title}</h3>
                      <p className="text-sm flex-1" style={getTextStyle(section.textStyles, 'postExcerpt', { color: theme.colors.textSecondary })}>{post.excerpt}</p>
                      {post.tags && post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {post.tags.map((tag, i) => (
                            <span key={i} className="px-2 py-0.5 text-xs rounded-full" style={{ backgroundColor: `${theme.colors.primary}15`, color: theme.colors.primary }}>{tag}</span>
                          ))}
                        </div>
                      )}
                      {post.link && (
                        <a href={safeHref(post.link)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm mt-3" style={{ color: theme.colors.primary }}>
                          Read more <ArrowRight className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </AnimatedItem>
              ))}
            </AnimatedStagger>
          )}
        </div>
      </section>
    </AnimatedSection>
  );
}

// ============ FAQ ============
function FAQPreview({ section, theme }: { section: FAQSection; theme: any }) {
  const visitorView = usePortfolioStore((s) => s.previewMode);
  if (visitorView) section = { ...section, items: section.items.filter((item) => !isPlaceholderFaqItem(item)) };
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);
  const layout = section.layout || 'accordion';
  return (
    <AnimatedSection>
      <section className="py-16 px-6" style={getSectionBackgroundStyle(section.sectionBackground, theme)}>
        <div className="max-w-3xl mx-auto">
          {section.showTitle !== false && (
            <h2 className="text-3xl font-bold mb-2 text-center" style={getTextStyle(section.textStyles, 'title', { fontFamily: theme.typography.headingFont, color: theme.colors.text })}><AnimatedText text={section.title} textStyles={section.textStyles?.title} /></h2>
          )}
          {section.showSubtitle !== false && section.subtitle && <p className="text-center mb-10" style={getTextStyle(section.textStyles, 'subtitle', { color: theme.colors.textSecondary })}><AnimatedText text={section.subtitle} textStyles={section.textStyles?.subtitle} /></p>}
          {section.items.length === 0 ? (
            <div className="text-center py-12 text-gray-500"><p>No FAQ items yet.</p></div>
          ) : layout === 'grid' ? (
            <div className="grid grid-cols-1 @min-[768px]:grid-cols-2 gap-4">
              {section.items.map((item) => (
                <div key={item.id} className="p-5 rounded-lg border" style={{ borderColor: `${theme.colors.primary}20`, borderRadius: theme.borderRadius, backgroundColor: cardSurface(theme) }}>
                  <div className="flex items-start gap-3 mb-2">
                    <HelpCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: theme.colors.primary }} />
                    <h3 className="font-semibold" style={getTextStyle(section.textStyles, 'question', { color: theme.colors.text })}>{item.question}</h3>
                  </div>
                  <p className="text-sm pl-8" style={getTextStyle(section.textStyles, 'answer', { color: theme.colors.textSecondary })}>{item.answer}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {section.items.map((item, i) => (
                <div key={item.id} className="rounded-lg border overflow-hidden" style={{ borderColor: `${theme.colors.primary}20`, borderRadius: theme.borderRadius, backgroundColor: cardSurface(theme) }}>
                  <button
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full flex items-center justify-between p-4 text-left"
                  >
                    <span className="font-medium" style={getTextStyle(section.textStyles, 'question', { color: theme.colors.text })}>{item.question}</span>
                    {openIndex === i ? <Minus className="w-5 h-5 flex-shrink-0" style={{ color: theme.colors.primary }} /> : <Plus className="w-5 h-5 flex-shrink-0" style={{ color: theme.colors.primary }} />}
                  </button>
                  {openIndex === i && (
                    <div className="px-4 pb-4 text-sm" style={getTextStyle(section.textStyles, 'answer', { color: theme.colors.textSecondary })}>
                      {item.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </AnimatedSection>
  );
}

// ============ NEWSLETTER ============
function NewsletterPreview({ section, theme }: { section: NewsletterSection; theme: any }) {
  const [email, setEmail] = React.useState('');
  const [status, setStatus] = React.useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    // F16: a configured provider must receive the address. Without a URL the sign-up
    // used to be reported as successful and then lost, so report the gap instead.
    const providerActive = section.provider && section.provider !== 'none';
    if (providerActive && !section.providerUrl) {
      setStatus('error');
      return;
    }
    if (providerActive && section.providerUrl) {
      try {
        // Cross-origin providers answer opaquely, so success means the request was sent.
        await fetch(section.providerUrl, { method: 'POST', mode: 'no-cors', body: new URLSearchParams({ email }) });
      } catch {
        setStatus('error');
        return;
      }
    }
    setStatus('success');
    setEmail('');
    setTimeout(() => setStatus('idle'), 3000);
  };

  const bgStyle = section.backgroundType === 'gradient' || section.backgroundType === 'color'
    ? { background: section.backgroundValue }
    : section.backgroundType === 'image'
    ? { backgroundImage: `url(${section.backgroundValue})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    : {};

  return (
    <AnimatedSection>
      <section className="py-16 px-6 text-center" style={bgStyle}>
        <div className="max-w-xl mx-auto">
          {section.showTitle !== false && (
            <h2 className="text-3xl font-bold mb-2" style={getTextStyle(section.textStyles, 'title', { color: '#fff' })}><AnimatedText text={section.title} textStyles={section.textStyles?.title} /></h2>
          )}
          {section.showSubtitle !== false && section.subtitle && <p className="mb-8" style={getTextStyle(section.textStyles, 'subtitle', { color: 'rgba(255,255,255,0.9)' })}><AnimatedText text={section.subtitle} textStyles={section.textStyles?.subtitle} /></p>}
          <form onSubmit={handleSubmit} className="flex flex-col @min-[640px]:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder={section.placeholder || 'Enter your email'}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-4 py-3 rounded-lg text-gray-900"
              style={{ borderRadius: theme.borderRadius, backgroundColor: cardSurface(theme) }}
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium text-white whitespace-nowrap transition-all hover:opacity-90"
              style={{ backgroundColor: theme.colors.primary, borderRadius: theme.borderRadius }}
            >
              <Send className="w-4 h-4" /> {section.buttonText}
            </button>
          </form>
          {status === 'success' && (
            <p className="mt-4 text-sm text-white/90">✓ Thanks for subscribing!</p>
          )}
          {status === 'error' && (
            <p className="mt-4 text-sm text-red-300">Something went wrong. Please try again.</p>
          )}
        </div>
      </section>
    </AnimatedSection>
  );
}

// Radial skill ring: draws itself in on load, tilts toward the pointer in 3D on hover,
// and glows in the bar color. Motion is skipped for users who prefer reduced motion.
function SkillRing({ id, name, level, color, trackColor, labelStyle, clickable, clickProps }: {
  id: string;
  name: string;
  level: number;
  color: string;
  trackColor: string;
  labelStyle: React.CSSProperties;
  clickable: boolean;
  clickProps: { onClick?: (e: React.MouseEvent) => void; title?: string };
}) {
  const [mounted, setMounted] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);
  const [tilt, setTilt] = React.useState({ x: 0, y: 0 });
  const gradientId = `skill-ring-${React.useId().replace(/:/g, '')}`;
  const radius = 36;
  const circumference = 2 * Math.PI * radius;

  React.useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 28, y: px * 28 });
  };

  return (
    <div
      className={`relative w-28 h-28 @min-[768px]:w-40 @min-[768px]:h-40 motion-safe:transition-transform${clickable ? ' cursor-pointer' : ''}`}
      style={{ perspective: 400 }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={onMouseMove}
      onMouseLeave={() => { setHovered(false); setTilt({ x: 0, y: 0 }); }}
      {...clickProps}
    >
      <div
        className="absolute inset-0 rounded-full motion-safe:transition-transform motion-safe:duration-200 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${hovered ? 1.08 : 1})`,
          boxShadow: hovered ? `0 14px 30px -8px ${color}99` : '0 4px 10px -4px rgba(0,0,0,0.25)',
        }}
        data-skill={id}
      >
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 80 80">
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={color} />
              <stop offset="100%" stopColor={color} stopOpacity={0.55} />
            </linearGradient>
          </defs>
          <circle cx="40" cy="40" r={radius} fill="none" stroke={trackColor} strokeWidth="6" />
          <circle
            cx="40"
            cy="40"
            r={radius}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={mounted ? circumference * (1 - level / 100) : circumference}
            className="motion-safe:transition-[stroke-dashoffset] motion-safe:duration-[1200ms] ease-out"
          />
        </svg>
        <span
          className="absolute inset-0 m-auto flex h-fit w-[108px] items-center justify-center text-balance text-center text-base font-semibold leading-tight [overflow-wrap:anywhere]"
          style={labelStyle}
        >
          {name}
        </span>
      </div>
    </div>
  );
}

// Container around one ring category: its heading and rings sit inside one box.
const CIRCLE_GROUP_CLASS = 'rounded-2xl border p-6 shadow-lg backdrop-blur-sm';

// Tint the skill group card against the page: light ink on dark pages, dark ink on light pages.
function circleGroupStyle(background: string): React.CSSProperties {
  return isLightColor(background)
    ? { backgroundColor: 'rgba(15, 23, 42, 0.05)', borderColor: 'rgba(15, 23, 42, 0.14)' }
    : { backgroundColor: 'rgba(255, 255, 255, 0.10)', borderColor: 'rgba(255, 255, 255, 0.25)' };
}

// --- Contrast helpers -------------------------------------------------------
// Every element colour is checked against the colour it sits on. If the two are too close
// (WCAG contrast below 3:1), the element switches to black or white, whichever reads better.
function hexToRgb(hex: string): [number, number, number] | null {
  const m = /^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.exec(hex.trim());
  if (!m) return null;
  let h = m[1];
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function relativeLuminance(hex: string): number | null {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(a: string, b: string): number | null {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  if (la === null || lb === null) return null;
  const hi = Math.max(la, lb);
  const lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}

function visibleColor(color: string, background: string): string {
  const ratio = contrastRatio(color, background);
  if (ratio === null || ratio >= 3) return color;
  const bgLum = relativeLuminance(background) ?? 1;
  return bgLum > 0.179 ? '#000000' : '#ffffff';
}

// --- Quick fact card ----------------------------------------------------------
// Icon, number that counts up when scrolled into view, label below. The card tilts toward
// the pointer in 3D on hover, like the skill rings. Its surface is chosen to stand out from the page.
const QUICK_FACT_ICONS: { match: RegExp; icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }> }[] = [
  { match: /year|experience|since|history/i, icon: Hourglass },
  { match: /project|portfolio|case stud|piece|work/i, icon: Briefcase },
  { match: /client|customer|team|people|member|user|collab/i, icon: Users },
  { match: /award|prize|recogni|winner|honou?r|medal/i, icon: Award },
  { match: /location|based|city|address|remote|home/i, icon: MapPin },
  { match: /follower|fan|like|love|loyal/i, icon: Heart },
  { match: /review|rating|testimonial|feedback|star/i, icon: Star },
  { match: /coffee|cup/i, icon: Coffee },
  { match: /design|brand|logo|\bui\b|\bux\b|art/i, icon: Palette },
  { match: /code|develop|software|app|website|site|engineer/i, icon: Code },
  { match: /photo|image|shoot|camera/i, icon: Camera },
  { match: /video|film|movie|youtube/i, icon: Video },
  { match: /music|song|album|track|podcast/i, icon: Music },
  { match: /book|article|blog|post|publication|paper|writ/i, icon: BookOpen },
  { match: /learn|course|education|degree|certif|school|study/i, icon: GraduationCap },
  { match: /language/i, icon: Languages },
  { match: /travel|trip|flight|visit|countr|world/i, icon: Plane },
  { match: /growth|increase|revenue|sales|percent|%/i, icon: TrendingUp },
  { match: /mail|email|newsletter|subscri/i, icon: Mail },
  { match: /phone|call|contact/i, icon: Phone },
  { match: /hour|speed|fast|time|day|month/i, icon: Clock },
  { match: /tool|stack|skill|tech/i, icon: Wrench },
];

function QuickFactCard({ fact, theme }: { fact: { id: string; label: string; value: string; icon?: string }; theme: any }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [shown, setShown] = React.useState(0);
  const [inView, setInView] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);
  const [tilt, setTilt] = React.useState({ x: 0, y: 0 });

  // Split a value such as "5+" or "$1.2k" into prefix, number and suffix; non-numeric values show as-is.
  const parts = /^(\D*)(\d+(?:\.\d+)?)(.*)$/.exec(fact.value.trim());
  const prefix = parts ? parts[1] : '';
  const target = parts ? parseFloat(parts[2]) : 0;
  const suffix = parts ? parts[3] : '';
  const decimals = parts && parts[2].includes('.') ? 1 : 0;
  const Icon = QUICK_FACT_ICONS.find((entry) => entry.match.test(fact.label))?.icon ?? Sparkles;

  // Surface: white on a light page, near-black on a dark page, so the card always stands out.
  const pageLum = relativeLuminance(theme.colors.background) ?? 1;
  const surface = pageLum > 0.179 ? '#ffffff' : '#1f2937';
  const accent = visibleColor(theme.colors.primary, surface);
  const labelColor = visibleColor(theme.colors.text, surface);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || !parts) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); observer.disconnect(); }
    }, { threshold: 0.4 });
    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fact.value]);

  React.useEffect(() => {
    if (!inView || !parts) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setShown(target); return; }
    const controls = animate(0, target, {
      duration: 1.2,
      ease: 'circOut',
      onUpdate: (latest) => setShown(latest),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, fact.value]);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 18, y: px * 18 });
  };

  const display = parts ? prefix + shown.toFixed(decimals) + suffix : fact.value;

  return (
    <div
      ref={ref}
      className="w-36 @min-[768px]:w-44"
      style={{ perspective: 600 }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={onMouseMove}
      onMouseLeave={() => { setHovered(false); setTilt({ x: 0, y: 0 }); }}
    >
      <div
        className="flex h-full flex-col items-center rounded-2xl border p-5 text-center motion-safe:transition-transform motion-safe:duration-200 ease-out"
        style={{
          backgroundColor: surface,
          borderColor: `${accent}66`,
          transformStyle: 'preserve-3d',
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${hovered ? 1.04 : 1})`,
          boxShadow: hovered ? `0 16px 30px -10px ${accent}88` : '0 2px 8px -4px rgba(0,0,0,0.25)',
        }}
      >
        <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl" style={{ backgroundColor: `${accent}22` }}>
          {fact.icon ? (
            <span
              aria-hidden="true"
              className="inline-block h-5 w-5"
              style={{ ...iconMaskStyle(fact.icon), background: accent }}
            />
          ) : (
            <Icon className="h-5 w-5" style={{ color: accent }} />
          )}
        </span>
        <span className="text-3xl @min-[768px]:text-4xl font-extrabold tabular-nums leading-none" style={{ color: accent }}>{display}</span>
        <span className="mt-1.5 text-base font-semibold leading-snug" style={{ color: labelColor }}>{fact.label}</span>
      </div>
    </div>
  );
}
