import { create, useStore } from 'zustand';
import { createStore, type StoreApi } from 'zustand/vanilla';
import { createContext, createElement, useContext, type ReactNode } from 'react';
import { persist, createJSONStorage } from 'zustand/middleware';
import { PortfolioData, PortfolioSection, Theme, SectionType, NavbarConfig, AvailabilityConfig, DarkModeConfig, LayoutMode, SimpleLayoutConfig, PortfolioEffects, MotionSettings, DEFAULT_RIPPLE_DISTORTION, DEFAULT_SCROLL_EXPAND, DEFAULT_ELASTIC_MESH, DEFAULT_CIPHER_REVEAL, DEFAULT_GHOST_TYPE, DEFAULT_SWARM_CURSOR, DEFAULT_TARGET_CURSOR, DEFAULT_GHOST_CURSOR, DEFAULT_GRADUAL_BLUR, DEFAULT_CLICK_SPARK, DEFAULT_STRANDS, DEFAULT_SPLASH_CURSOR, DEFAULT_STICKER_PEEL, DEFAULT_CUBES, DEFAULT_METABALLS, DEFAULT_BLOB_CURSOR, DEFAULT_STAR_BORDER, DEFAULT_SPECULAR_BUTTON, DEFAULT_HOLO_CARD, DEFAULT_CIRCULAR_CAROUSEL, DEFAULT_FLEX_CAROUSEL, DEFAULT_INFINITE_SPIRAL, DEFAULT_DEPTH_CAROUSEL, DEFAULT_ACCORDION_GALLERY, DEFAULT_SCROLL_STACK, DEFAULT_MODEL_BACKGROUND, DEFAULT_FOLDER, DEFAULT_STAGGERED_MENU, DEFAULT_CHROMA_GRID, DEFAULT_MASONRY, DEFAULT_GLASS_SURFACE, DEFAULT_PILL_NAV, DEFAULT_CARD_NAV, DEFAULT_PHOTO_STACK, DEFAULT_MAGIC_BENTO, DEFAULT_MORPH_SLIDER, DEFAULT_DRIFT_WALL, DEFAULT_HALFTONE_REVEAL, DEFAULT_PIXEL_SWAP, DEFAULT_CURSOR_GRID, DEFAULT_FADE_CONTENT, DEFAULT_ANIMATED_CONTENT, DEFAULT_PIXEL_TRANSITION, DEFAULT_ELECTRIC_TEXT, DEFAULT_LOGO_LOOP, DEFAULT_SHAPE_BLUR, DEFAULT_ELECTRIC_BORDER, DEFAULT_ORBIT_IMAGES } from './types';
import { defaultTheme } from './templates';
import { rankFlowBlocks } from './flow-layout';
import type { CloudPortfolioReference, PortfolioSaveSnapshot } from './cloud-save';
import type { LoadedWebsite } from './cloud-load';
import { PageSeo, SiteData, SiteDataSchema } from './site-types';
import {
  portfolioToSiteData,
  siteSettingsToPortfolioFields,
  sectionsFromSiteData,
  uniqueSlug,
} from './migrate-portfolio';

const MAX_HISTORY = 50;

// A page of the site being edited. The CURRENT page's sections live in
// portfolio.sections (so every existing editor component keeps working);
// its copy here is synced on page switch and on getSiteData().
export interface EditorPage {
  id: string;
  slug: string; // '' = home
  title: string;
  seo?: PageSeo;
  themeMode: 'inherit' | 'custom';
  themeOverride?: Theme;
  sections: PortfolioSection[];
}

// IndexedDB storage adapter — handles large data (base64 images/videos) that overflow localStorage
const createIndexedDBStorage = () => {
  const DB_NAME = 'portfolio-builder-db';
  const STORE_NAME = 'portfolio-store';
  const KEY = 'portfolio-storage';
  let dbPromise: Promise<IDBDatabase> | null = null;

  const getDB = (): Promise<IDBDatabase> => {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    return dbPromise;
  };

  return {
    getItem: async (name: string): Promise<any> => {
      try {
        const db = await getDB();
        return new Promise((resolve, reject) => {
          const tx = db.transaction(STORE_NAME, 'readonly');
          const store = tx.objectStore(STORE_NAME);
          const req = store.get(name);
          req.onsuccess = () => resolve(req.result || null);
          req.onerror = () => reject(req.error);
        });
      } catch {
        // Fallback to localStorage
        try {
          const str = localStorage.getItem(name);
          return str ? JSON.parse(str) : null;
        } catch {
          return null;
        }
      }
    },
    setItem: async (name: string, value: any): Promise<void> => {
      try {
        const db = await getDB();
        await new Promise<void>((resolve, reject) => {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          const store = tx.objectStore(STORE_NAME);
          store.put(value, name);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      } catch (e) {
        // Fallback to localStorage
        try {
          localStorage.setItem(name, JSON.stringify(value));
        } catch {
          console.warn('Both IndexedDB and localStorage failed, state not persisted');
        }
      }
    },
    removeItem: async (name: string): Promise<void> => {
      try {
        const db = await getDB();
        await new Promise<void>((resolve, reject) => {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          const store = tx.objectStore(STORE_NAME);
          store.delete(name);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      } catch {
        try {
          localStorage.removeItem(name);
        } catch {
          // ignore
        }
      }
    },
  };
};


interface PortfolioState {
  portfolio: PortfolioData;
  cloudPortfolio: CloudPortfolioReference | null;
  // Distinguishes replacement drafts, including imports with the same portfolio ID.
  draftVersion: number;
  selectedSectionId: string | null;
  // Element-level selection for the focused inspector panel.
  // When set, the left panel shows attributes for just this element
  // instead of the full section editor.
  selectedElementId: string | null;
  selectedElementSectionId: string | null;
  previewMode: boolean;
  viewMode: 'desktop' | 'tablet' | 'mobile';
  isDirty: boolean;
  showRulers: boolean;
  showGuides: boolean;
  /** Ruler guides (positions in % — horizontal: % of preview scrollHeight, vertical: % of width). */
  builderGuides: BuilderGuide[];
  addBuilderGuide: (guide: BuilderGuide) => void;
  moveBuilderGuide: (id: string, position: number) => void;
  removeBuilderGuide: (id: string) => void;
  showGrid: boolean;
  gridColor: string;
  setGridColor: (color: string) => void;

  // Multi-page site state. The current page's sections are the live
  // portfolio.sections; entries in this array are synced on switch/save.
  pages: EditorPage[];
  currentPageId: string;

  // History for undo/redo
  past: PortfolioData[];
  future: PortfolioData[];

  // Actions
  setPortfolio: (portfolio: PortfolioData) => void;
  setNewPortfolio: (portfolio: PortfolioData) => void;
  updateSection: (sectionId: string, updates: Partial<PortfolioSection>) => void;
  addSection: (type: SectionType) => void;
  removeSection: (sectionId: string) => void;
  duplicateSection: (sectionId: string) => void;
  toggleSectionVisibility: (sectionId: string) => void;
  reorderSections: (fromIndex: number, toIndex: number) => void;
  reorderFlowComponents: (ids: string[]) => void;
  moveSection: (sectionId: string, direction: 'up' | 'down') => void;
  selectSection: (sectionId: string | null) => void;
  selectElement: (sectionId: string | null, elementKey: string | null) => void;
  setTheme: (theme: Theme) => void;
  updateMetadata: (updates: Partial<PortfolioData['metadata']>) => void;
  renameWebsite: (name: string) => void;
  updateNavbar: (updates: Partial<NavbarConfig>) => void;
  updateAvailability: (updates: Partial<AvailabilityConfig>) => void;
  updateDarkMode: (updates: Partial<DarkModeConfig>) => void;
  toggleDarkMode: () => void;
  updateCustomCSS: (css: string) => void;
  togglePreviewMode: () => void;
  setViewMode: (mode: 'desktop' | 'tablet' | 'mobile') => void;
  resetPortfolio: () => void;
  createBlankFlexibleSite: () => void;
  markClean: () => void;
  completeCloudSave: (snapshot: PortfolioSaveSnapshot, reference: CloudPortfolioReference) => void;
  loadCloudPortfolio: (website: LoadedWebsite) => void;
  detachCloudPortfolio: () => void;
  // Layout mode actions
  setLayoutMode: (mode: LayoutMode) => void;
  updateSimpleLayout: (updates: Partial<SimpleLayoutConfig>) => void;
  // Interactive effects
  updateEffects: (updates: Partial<PortfolioEffects>) => void;
  // Motion (button press, double-tap likes)
  updateMotion: (updates: Partial<MotionSettings>) => void;
  // Rulers & Guides
  toggleRulers: () => void;
  toggleGuides: () => void;
  toggleGrid: () => void;

  // Page actions (multi-page site)
  addPage: (title: string, slug?: string, options?: { sectionType?: SectionType; themeMode?: 'inherit' | 'custom'; themeOverride?: Theme }) => void;
  removePage: (pageId: string) => void;
  switchPage: (pageId: string) => void;
  updatePageMeta: (pageId: string, updates: Partial<Pick<EditorPage, 'title' | 'slug' | 'seo'>>) => void;
  // Assemble the full validated SiteData (all pages) for saving / publishing
  getSiteData: () => SiteData;
  // Replace the whole editor state from SiteData (AI generation, templates)
  loadSiteData: (data: SiteData) => void;

  // Undo/Redo
  undo: () => void;
  redo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
}

const generateId = () => Math.random().toString(36).substr(2, 9);

const defaultNavbar: NavbarConfig = {
  enabled: true,
  logo: '',
  logoType: 'text',
  showCTAButton: false,
  ctaButtonText: 'Hire Me',
  ctaButtonLink: '#contact',
  sticky: true,
  transparentOnTop: true,
  style: 'transparent',
};

const defaultAvailability: AvailabilityConfig = {
  enabled: false,
  text: 'Available for work',
  color: '#10b981',
};

const defaultDarkMode: DarkModeConfig = {
  enabled: false,
  active: false,
};

// Every element "Show" flag the section editors read. The editors treat a missing
// flag as on, so new categories set each one explicitly to off.
const ELEMENT_SHOW_FLAGS = [
  'showName', 'showTitle', 'showSubtitle', 'showTagline', 'showBio', 'showAvatar', 'showImage',
  'showPersonalQuote', 'showQuickFacts', 'showToolTags', 'showLocation', 'showLanguages',
  'showGallery', 'showVideo', 'showCTA', 'showResume', 'showEmail', 'showPhone', 'showCalendly',
  'showSocialLinks', 'showButton', 'showForm', 'showCategories',
] as const;
// The one element a new section keeps on: Name for the hero, Section title for every other category.
const mainElementFlag = (type: SectionType): (typeof ELEMENT_SHOW_FLAGS)[number] => (type === 'hero' ? 'showName' : 'showTitle');

// Switches every element "Show" flag off except the section's main element.
const withOnlyMainElement = (section: PortfolioSection): PortfolioSection => {
  const main = mainElementFlag(section.type);
  const flags = Object.fromEntries(ELEMENT_SHOW_FLAGS.map((key) => [key, key === main])) as Partial<PortfolioSection>;
  return { ...section, ...flags } as PortfolioSection;
};

export const createDefaultSection = (type: SectionType): PortfolioSection => {
  const id = generateId();

  switch (type) {
    case 'hero':
      return {
        id,
        visible: true,
        type: 'hero',
        name: 'Your Name',
        title: 'Your Title',
        subtitle: 'Creative Professional',
        bio: 'Write a brief introduction about yourself...',
        avatar: '',
        // Neutral by default: the theme's own background, so the accent colours contrast with the page.
        backgroundType: 'color',
        backgroundValue: defaultTheme.colors.background,
        backgroundOverlayOpacity: 0,
        avatarPosition: { x: 50, y: 8 },
        namePosition: { x: 50, y: 18 },
        titlePosition: { x: 50, y: 28 },
        subtitlePosition: { x: 50, y: 38 },
        bioPosition: { x: 50, y: 50 },
        ctaButtonsPosition: { x: 50, y: 75 },
        avatarSize: 'medium',
        showName: true,
        showTitle: true,
        showSubtitle: true,
        showBio: true,
        showAvatar: true,
        showScrollIndicator: false,
        ctaButtons: [],
        layout: 'centered',
        freeFormEnabled: false,
        snapEnabled: true,
        galleryImages: [],
        galleryVideos: [],
      };
    case 'about':


      return {
        id,
        visible: true,
        type: 'about',
        title: 'About Me',
        tagline: '',
        content: 'Tell your story here...',
        secondParagraph: '',
        personalQuote: '',
        imageUrl: '',
        secondImageUrl: '',
        resumeUrl: '',
        imageShape: 'rounded',
        imageLayout: 'left',
        imageSize: 'medium',
        imageBorder: false,
        imageShadow: true,
        quickFacts: [],
        toolTags: [],
        location: '',
        availabilityStatus: '',
        ctaButtonText: '',
        ctaButtonLink: '',
        videoUrl: '',
        videoType: 'youtube',
        showVideo: true,
        languages: [],
        showSocialLinks: false,
        galleryImages: [],
      };


    case 'projects':

      return {
        id,
        visible: true,
        type: 'projects',
        title: 'Projects',
        categories: [],
        projects: [],
        layout: 'grid',
        columnCount: 2,
        aspectRatio: '1:1',
      };
    case 'skills':
      return {
        id,
        visible: true,
        type: 'skills',
        title: 'Skills & Expertise',
        skills: [],
        displayStyle: 'circles',
        freeFormEnabled: true,
      };
    case 'experience':
      return {
        id,
        visible: true,
        type: 'experience',
        title: 'Work Experience',
        experiences: [],
        layout: 'left',
      };
    case 'education':
      return {
        id,
        visible: true,
        type: 'education',
        title: 'Education',
        educations: [],
      };
    case 'testimonials':
      return {
        id,
        visible: true,
        type: 'testimonials',
        title: 'What People Say',
        testimonials: [],
        layout: 'grid',
      };
    case 'contact':
      return {
        id,
        visible: true,
        type: 'contact',
        title: 'Get In Touch',
        email: '',
        showForm: true,
      };
    case 'social':
      return {
        id,
        visible: true,
        type: 'social',
        title: 'Connect With Me',
        links: [],
      };
    case 'footer':
      return {
        id,
        visible: true,
        type: 'footer',
        copyrightText: '© {year} All rights reserved.',
        showQuickLinks: true,
        showSocialIcons: true,
        showContactInfo: true,
        showBackToTop: true,
      };
    case 'ctaBanner':
      return {
        id,
        visible: true,
        type: 'ctaBanner',
        title: "Let's Work Together",
        subtitle: 'Have a project in mind? I\'d love to hear about it.',
        buttonText: 'Get In Touch',
        buttonLink: '#contact',
        backgroundType: 'gradient',
        backgroundValue: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      };
    case 'services':
      return {
        id,
        visible: true,
        type: 'services',
        title: 'What I Do',
        subtitle: 'Services I offer',
        services: [],
      };
    case 'process':
      return {
        id,
        visible: true,
        type: 'process',
        title: 'How I Work',
        subtitle: 'My design process',
        steps: [],
        layout: 'horizontal',
      };
    case 'stats':
      return {
        id,
        visible: true,
        type: 'stats',
        title: 'By The Numbers',
        stats: [],
      };
    case 'navbar':
      return {
        id,
        visible: true,
        type: 'navbar',
        logoText: 'Your Name',
        links: [
          { id: generateId(), label: 'About', href: '#about' },
          { id: generateId(), label: 'Projects', href: '#projects' },
          { id: generateId(), label: 'Contact', href: '#contact' },
        ],
        ctaLabel: 'Hire me',
        ctaHref: '#contact',
        sticky: true,
      };
    case 'awards':
      return {
        id,
        visible: true,
        type: 'awards',
        title: 'Awards & Recognition',
        awards: [],
      };
    case 'press':
      return {
        id,
        visible: true,
        type: 'press',
        title: 'Featured In',
        subtitle: 'As seen on',
        items: [],
      };
    case 'certifications':
      return {
        id,
        visible: true,
        type: 'certifications',
        title: 'Certifications',
        certifications: [],
      };
    case 'blog':
      return {
        id,
        visible: true,
        type: 'blog',
        title: 'Blog',
        subtitle: 'Thoughts and articles',
        posts: [],
        layout: 'grid',
      };
    case 'faq':
      return {
        id,
        visible: true,
        type: 'faq',
        title: 'Frequently Asked Questions',
        subtitle: '',
        items: [],
        layout: 'accordion',
      };
    case 'newsletter':
      return {
        id,
        visible: true,
        type: 'newsletter',
        title: 'Stay Updated',
        subtitle: 'Subscribe to my newsletter for the latest updates',
        placeholder: 'Enter your email',
        buttonText: 'Subscribe',
        provider: 'none',
        providerUrl: '',
        backgroundType: 'gradient',
        backgroundValue: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      };
    default:

      throw new Error(`Unknown section type: ${type}`);


  }
};

const defaultSimpleLayout: SimpleLayoutConfig = {
  showSidebar: true,
  sidebarPosition: 'left',
  profileImage: '',
  profileName: 'Your Name',
  profileTitle: 'Creative Professional',
  profileLocation: 'City, Country',
  availableForWork: true,
  availabilityText: 'Available for work',
  showStats: true,
  projectViews: 0,
  appreciations: 0,
  followers: 0,
  following: 0,
  sidebarSocialLinks: [],
  sidebarExperiences: [],
  sidebarAbout: '',
};

const defaultPortfolio: PortfolioData = {
  id: generateId(),
  name: 'My Portfolio',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  sections: [createDefaultSection('hero')],
  theme: defaultTheme,
  metadata: {
    title: 'My Portfolio',
    description: 'A professional portfolio showcasing my work',
  },
  navbar: defaultNavbar,
  availability: defaultAvailability,
  darkMode: defaultDarkMode,
  customCSS: '',
  layoutMode: 'flexible',
  simpleLayout: defaultSimpleLayout,
  effects: {
    mouseColorShift: {
      enabled: false,
      startColor: '#3b82f6',
      endColor: '#8b5cf6',
      intensity: 30,
    },
    splashButton: {
      enabled: false,
      text: 'Click Me!',
      link: '#contact',
      color: '#3b82f6',
      position: 'bottom-center',
    },
    colorRibbon: {
      enabled: false,
      color: '#8b5cf6',
      intensity: 40,
    },
    rippleDistortion: { ...DEFAULT_RIPPLE_DISTORTION },
    scrollExpand: { ...DEFAULT_SCROLL_EXPAND },
    elasticMesh: { ...DEFAULT_ELASTIC_MESH },
    cipherReveal: { ...DEFAULT_CIPHER_REVEAL },
    ghostType: { ...DEFAULT_GHOST_TYPE },
    swarmCursor: { ...DEFAULT_SWARM_CURSOR },
    targetCursor: { ...DEFAULT_TARGET_CURSOR },
    ghostCursor: { ...DEFAULT_GHOST_CURSOR },
    gradualBlur: { ...DEFAULT_GRADUAL_BLUR },
    clickSpark: { ...DEFAULT_CLICK_SPARK },
    strands: { ...DEFAULT_STRANDS },
    splashCursor: { ...DEFAULT_SPLASH_CURSOR },
    stickerPeel: { ...DEFAULT_STICKER_PEEL },
    cubes: { ...DEFAULT_CUBES },
    metaBalls: { ...DEFAULT_METABALLS },
    blobCursor: { ...DEFAULT_BLOB_CURSOR },
    starBorder: { ...DEFAULT_STAR_BORDER },
    specularButton: { ...DEFAULT_SPECULAR_BUTTON },
    holoCard: { ...DEFAULT_HOLO_CARD },
    circularCarousel: { ...DEFAULT_CIRCULAR_CAROUSEL },
    flexCarousel: { ...DEFAULT_FLEX_CAROUSEL },
    infiniteSpiral: { ...DEFAULT_INFINITE_SPIRAL },
    depthCarousel: { ...DEFAULT_DEPTH_CAROUSEL },
    accordionGallery: { ...DEFAULT_ACCORDION_GALLERY },
    scrollStack: { ...DEFAULT_SCROLL_STACK },
    morphSlider: { ...DEFAULT_MORPH_SLIDER },
    magicBento: { ...DEFAULT_MAGIC_BENTO },
    cardNav: { ...DEFAULT_CARD_NAV },
    pillNav: { ...DEFAULT_PILL_NAV },
    masonry: { ...DEFAULT_MASONRY },
    chromaGrid: { ...DEFAULT_CHROMA_GRID },
    folder: { ...DEFAULT_FOLDER },
    modelBackground: { ...DEFAULT_MODEL_BACKGROUND },
    staggeredMenu: { ...DEFAULT_STAGGERED_MENU },
    glassSurface: { ...DEFAULT_GLASS_SURFACE },
    photoStack: { ...DEFAULT_PHOTO_STACK },
    driftWall: { ...DEFAULT_DRIFT_WALL },
    halftoneReveal: { ...DEFAULT_HALFTONE_REVEAL },
    pixelSwap: { ...DEFAULT_PIXEL_SWAP },
    cursorGrid: { ...DEFAULT_CURSOR_GRID },
    fadeContent: { ...DEFAULT_FADE_CONTENT },
    electricBorder: { ...DEFAULT_ELECTRIC_BORDER },
    orbitImages: { ...DEFAULT_ORBIT_IMAGES },
  },
};

// Deep clone helper for history snapshots
const clonePortfolio = (portfolio: PortfolioData): PortfolioData => {
  return JSON.parse(JSON.stringify(portfolio));
};

const editorPortfolioStore = create<PortfolioState>()(
  persist(
    (set, get) => ({
      portfolio: defaultPortfolio,
      cloudPortfolio: null,
      draftVersion: 0,
      selectedSectionId: null,
      selectedElementId: null,
      selectedElementSectionId: null,
      previewMode: false,
      viewMode: 'desktop',
      isDirty: false,
      showRulers: false,
      showGuides: false,
      builderGuides: [],
      showGrid: false,
      gridColor: '#50648c',
      pages: [{ id: 'home', slug: '', title: 'Home', themeMode: 'inherit', sections: defaultPortfolio.sections }],
      currentPageId: 'home',
      past: [],
      future: [],

      setPortfolio: (portfolio) =>
        set((state) => ({
          past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
          portfolio,
          cloudPortfolio: null,
          draftVersion: state.draftVersion + 1,
          future: [],
          isDirty: true,
        })),

      setNewPortfolio: (portfolio) =>
        set((state) => ({
          past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
          portfolio,
          pages: [{ id: 'home', slug: '', title: 'Home', themeMode: 'inherit', sections: portfolio.sections }],
          currentPageId: 'home',
          cloudPortfolio: null,
          draftVersion: state.draftVersion + 1,
          selectedSectionId: null,
          selectedElementId: null,
          selectedElementSectionId: null,
          previewMode: false,
          future: [],
          isDirty: true,
        })),

      updateSection: (sectionId, updates) =>
        set((state) => {
          const newPortfolio: PortfolioData = {
            ...state.portfolio,
            updatedAt: new Date().toISOString(),
            sections: state.portfolio.sections.map((section) =>
              section.id === sectionId
                ? ({ ...section, ...updates } as PortfolioSection)
                : section
            ),
          };
          return {
            past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
            portfolio: newPortfolio,
            future: [],
            isDirty: true,
          };
        }),

      addSection: (type) =>
        set((state) => {
          // Categories share the landing page canvas; they do not receive a copied background.
          // A new section starts with only its main element on; the user turns on what they need.
          const newSection = { ...withOnlyMainElement(createDefaultSection(type)), freeFormEnabled: true, snapEnabled: true } as PortfolioSection;
          // F9: the footer always stays last, so categories are inserted above it.
          const sections = state.portfolio.sections;
          const footerIndex = type === 'footer' ? -1 : sections.findIndex((s) => s.type === 'footer');
          const nextSections = footerIndex >= 0
            ? [...sections.slice(0, footerIndex), newSection, ...sections.slice(footerIndex)]
            : [...sections, newSection];
          const newPortfolio: PortfolioData = {
            ...state.portfolio,
            updatedAt: new Date().toISOString(),
            sections: nextSections,
          };
          return {
            past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
            portfolio: newPortfolio,
            future: [],
            isDirty: true,
          };
        }),

      removeSection: (sectionId) =>
        set((state) => {
          const newPortfolio: PortfolioData = {
            ...state.portfolio,
            updatedAt: new Date().toISOString(),
            sections: state.portfolio.sections.filter((s) => s.id !== sectionId),
          };
          return {
            past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
            portfolio: newPortfolio,
            future: [],
            selectedSectionId:
              state.selectedSectionId === sectionId ? null : state.selectedSectionId,
            selectedElementId: null,
            selectedElementSectionId: null,
            isDirty: true,
          };
        }),

      duplicateSection: (sectionId) =>
        set((state) => {
          const sectionToClone = state.portfolio.sections.find((s) => s.id === sectionId);
          if (!sectionToClone) return state;

          const clonedSection = {
            ...JSON.parse(JSON.stringify(sectionToClone)),
            id: generateId(),
          };

          const sectionIndex = state.portfolio.sections.findIndex((s) => s.id === sectionId);
          const newSections = [...state.portfolio.sections];
          newSections.splice(sectionIndex + 1, 0, clonedSection);

          const newPortfolio: PortfolioData = {
            ...state.portfolio,
            updatedAt: new Date().toISOString(),
            sections: newSections,
          };

          return {
            past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
            portfolio: newPortfolio,
            future: [],
            isDirty: true,
          };
        }),

      toggleSectionVisibility: (sectionId) =>
        set((state) => {
          const newPortfolio: PortfolioData = {
            ...state.portfolio,
            updatedAt: new Date().toISOString(),
            sections: state.portfolio.sections.map((section) =>
              section.id === sectionId
                ? ({ ...section, visible: section.visible !== false ? false : true } as PortfolioSection)
                : section
            ),
          };
          return {
            past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
            portfolio: newPortfolio,
            future: [],
            isDirty: true,
          };
        }),

      reorderFlowComponents: (ids) =>
        set((state) => ({
          past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
          portfolio: { ...state.portfolio, updatedAt: new Date().toISOString(), sections: rankFlowBlocks(state.portfolio.sections, ids) },
          future: [],
          isDirty: true,
        })),

      reorderSections: (fromIndex, toIndex) =>
        set((state) => {
          const sections = [...state.portfolio.sections];
          const [removed] = sections.splice(fromIndex, 1);
          sections.splice(toIndex, 0, removed);
          const newPortfolio: PortfolioData = {
            ...state.portfolio,
            updatedAt: new Date().toISOString(),
            sections,
          };
          return {
            past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
            portfolio: newPortfolio,
            future: [],
            isDirty: true,
          };
        }),

      moveSection: (sectionId, direction) =>
        set((state) => {
          const sections = [...state.portfolio.sections];
          const index = sections.findIndex((s) => s.id === sectionId);
          if (index === -1) return state;

          const targetIndex = direction === 'up' ? index - 1 : index + 1;
          if (targetIndex < 0 || targetIndex >= sections.length) return state;

          [sections[index], sections[targetIndex]] = [sections[targetIndex], sections[index]];

          const newPortfolio: PortfolioData = {
            ...state.portfolio,
            updatedAt: new Date().toISOString(),
            sections,
          };
          return {
            past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
            portfolio: newPortfolio,
            future: [],
            isDirty: true,
          };
        }),

      selectSection: (sectionId) => set({ selectedSectionId: sectionId }),

      selectElement: (sectionId, elementKey) =>
        set({ selectedElementSectionId: sectionId, selectedElementId: elementKey }),

      setTheme: (theme) =>
        set((state) => {
          const newPortfolio: PortfolioData = {
            ...state.portfolio,
            updatedAt: new Date().toISOString(),
            theme,
          };
          return {
            past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
            portfolio: newPortfolio,
            future: [],
            isDirty: true,
          };
        }),

      // Renames the website without detaching it from its saved copy, so the
      // next save updates the same record instead of creating a new one.
      renameWebsite: (name) =>
        set((state) => {
          const trimmed = name.trim();
          if (!trimmed) return {};
          const newPortfolio: PortfolioData = {
            ...state.portfolio,
            name: trimmed,
            updatedAt: new Date().toISOString(),
            metadata: { ...state.portfolio.metadata, title: trimmed },
          };
          return {
            past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
            portfolio: newPortfolio,
            draftVersion: state.draftVersion + 1,
            future: [],
            isDirty: true,
          };
        }),

      updateMetadata: (updates) =>
        set((state) => {
          const newPortfolio: PortfolioData = {
            ...state.portfolio,
            updatedAt: new Date().toISOString(),
            metadata: {
              ...state.portfolio.metadata,
              ...updates,
            },
          };
          return {
            past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
            portfolio: newPortfolio,
            future: [],
            isDirty: true,
          };
        }),

      updateNavbar: (updates) =>
        set((state) => {
          const newPortfolio: PortfolioData = {
            ...state.portfolio,
            updatedAt: new Date().toISOString(),
            navbar: { ...state.portfolio.navbar, ...updates },
          };
          return {
            past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
            portfolio: newPortfolio,
            future: [],
            isDirty: true,
          };
        }),

      updateMotion: (updates) =>
        set((state) => {
          const newPortfolio: PortfolioData = {
            ...state.portfolio,
            updatedAt: new Date().toISOString(),
            motion: { ...(state.portfolio.motion ?? {}), ...updates },
          };
          return {
            past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
            portfolio: newPortfolio,
            future: [],
            isDirty: true,
          };
        }),

      updateAvailability: (updates) =>
        set((state) => {
          const newPortfolio: PortfolioData = {
            ...state.portfolio,
            updatedAt: new Date().toISOString(),
            availability: { ...state.portfolio.availability, ...updates },
          };
          return {
            past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
            portfolio: newPortfolio,
            future: [],
            isDirty: true,
          };
        }),

      updateDarkMode: (updates) =>
        set((state) => {
          const newPortfolio: PortfolioData = {
            ...state.portfolio,
            updatedAt: new Date().toISOString(),
            darkMode: { ...state.portfolio.darkMode, ...updates },
          };
          return {
            past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
            portfolio: newPortfolio,
            future: [],
            isDirty: true,
          };
        }),

      toggleDarkMode: () =>
        set((state) => {
          const newPortfolio: PortfolioData = {
            ...state.portfolio,
            updatedAt: new Date().toISOString(),
            darkMode: {
              ...state.portfolio.darkMode,
              active: !state.portfolio.darkMode.active,
            },
          };
          return {
            past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
            portfolio: newPortfolio,
            future: [],
            isDirty: true,
          };
        }),

      updateCustomCSS: (css) =>
        set((state) => {
          const newPortfolio: PortfolioData = {
            ...state.portfolio,
            updatedAt: new Date().toISOString(),
            customCSS: css,
          };
          return {
            past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
            portfolio: newPortfolio,
            future: [],
            isDirty: true,
          };
        }),

      togglePreviewMode: () =>
        set((state) => ({
          previewMode: !state.previewMode,
        })),

      setViewMode: (mode) => set({ viewMode: mode }),

      toggleRulers: () => set((state) => ({ showRulers: !state.showRulers })),
      toggleGuides: () => set((state) => ({ showGuides: !state.showGuides })),
      toggleGrid: () => set((state) => ({ showGrid: !state.showGrid })),
      setGridColor: (color) => set({ gridColor: color }),
      addBuilderGuide: (guide) => set((state) => ({ builderGuides: [...state.builderGuides, guide] })),
      moveBuilderGuide: (id, position) => set((state) => ({ builderGuides: state.builderGuides.map((g) => (g.id === id ? { ...g, position } : g)) })),
      removeBuilderGuide: (id) => set((state) => ({ builderGuides: state.builderGuides.filter((g) => g.id !== id) })),

      resetPortfolio: () =>
        set((state) => {
          const fresh: PortfolioData = {
            ...defaultPortfolio,
            id: generateId(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            sections: [withOnlyMainElement(createDefaultSection('hero'))],
          };
          return {
            past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
            portfolio: fresh,
            cloudPortfolio: null,
            draftVersion: state.draftVersion + 1,
            pages: [{ id: 'home', slug: '', title: 'Home', themeMode: 'inherit', sections: fresh.sections }],
            currentPageId: 'home',
            selectedSectionId: null,
            selectedElementId: null,
            selectedElementSectionId: null,
            future: [],
            isDirty: false,
          };
        }),

      createBlankFlexibleSite: () =>
        set((state) => {
          // A blank site starts with a hero section, so there is always a first section to edit.
          const sections: PortfolioSection[] = [withOnlyMainElement(createDefaultSection('hero'))];
          const fresh: PortfolioData = {
            ...defaultPortfolio,
            id: generateId(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            sections,
            layoutMode: 'flexible',
          };
          return {
            past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
            portfolio: fresh,
            cloudPortfolio: null,
            draftVersion: state.draftVersion + 1,
            pages: [{ id: 'home', slug: '', title: 'Home', themeMode: 'inherit', sections }],
            currentPageId: 'home',
            selectedSectionId: null,
            selectedElementId: null,
            selectedElementSectionId: null,
            future: [],
            isDirty: false,
          };
        }),

      markClean: () => set({ isDirty: false }),

      loadCloudPortfolio: (website) => set((state) => ({
        portfolio: website.portfolio,
        pages: website.pages,
        currentPageId: website.currentPageId,
        cloudPortfolio: website.reference,
        draftVersion: state.draftVersion + 1,
        selectedSectionId: null,
        selectedElementId: null,
        selectedElementSectionId: null,
        previewMode: false,
        past: [], future: [], isDirty: false,
      })),

      completeCloudSave: (snapshot, reference) =>
        set((state) => {
          if (state.draftVersion !== snapshot.draftVersion) return state;
          return {
            cloudPortfolio: reference,
            isDirty: state.portfolio === snapshot.portfolio && state.pages === snapshot.pages
              ? false
              : state.isDirty,
          };
        }),

      // The saved record was deleted; keep the draft but make the next Save create a new one.
      detachCloudPortfolio: () => set({ cloudPortfolio: null, isDirty: true }),

      // Layout mode actions
      setLayoutMode: (mode: LayoutMode) =>
        set((state) => {
          const newPortfolio: PortfolioData = {
            ...state.portfolio,
            updatedAt: new Date().toISOString(),
            layoutMode: mode,
          };
          return {
            past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
            portfolio: newPortfolio,
            future: [],
            isDirty: true,
          };
        }),

      updateSimpleLayout: (updates: Partial<SimpleLayoutConfig>) =>
        set((state) => {
          const newPortfolio: PortfolioData = {
            ...state.portfolio,
            updatedAt: new Date().toISOString(),
            simpleLayout: { ...state.portfolio.simpleLayout, ...updates } as SimpleLayoutConfig,
          };
          return {
            past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
            portfolio: newPortfolio,
            future: [],
            isDirty: true,
          };
        }),

      // Interactive effects
      updateEffects: (updates: Partial<PortfolioEffects>) =>
        set((state) => {
          const currentEffects = state.portfolio.effects || {
            mouseColorShift: { enabled: false, startColor: '#3b82f6', endColor: '#8b5cf6', intensity: 30 },
            splashButton: { enabled: false, text: 'Click Me!', link: '#contact', color: '#3b82f6', position: 'bottom-center' as const },
            colorRibbon: { enabled: false, color: '#8b5cf6', intensity: 40 },
            rippleDistortion: { ...DEFAULT_RIPPLE_DISTORTION },
            scrollExpand: { ...DEFAULT_SCROLL_EXPAND },
            elasticMesh: { ...DEFAULT_ELASTIC_MESH },
            cipherReveal: { ...DEFAULT_CIPHER_REVEAL },
            ghostType: { ...DEFAULT_GHOST_TYPE },
            swarmCursor: { ...DEFAULT_SWARM_CURSOR },
            targetCursor: { ...DEFAULT_TARGET_CURSOR },
            ghostCursor: { ...DEFAULT_GHOST_CURSOR },
            gradualBlur: { ...DEFAULT_GRADUAL_BLUR },
            clickSpark: { ...DEFAULT_CLICK_SPARK },
            strands: { ...DEFAULT_STRANDS },
            splashCursor: { ...DEFAULT_SPLASH_CURSOR },
            stickerPeel: { ...DEFAULT_STICKER_PEEL },
            cubes: { ...DEFAULT_CUBES },
            metaBalls: { ...DEFAULT_METABALLS },
            blobCursor: { ...DEFAULT_BLOB_CURSOR },
            starBorder: { ...DEFAULT_STAR_BORDER },
            specularButton: { ...DEFAULT_SPECULAR_BUTTON },
            holoCard: { ...DEFAULT_HOLO_CARD },
            circularCarousel: { ...DEFAULT_CIRCULAR_CAROUSEL },
            flexCarousel: { ...DEFAULT_FLEX_CAROUSEL },
            infiniteSpiral: { ...DEFAULT_INFINITE_SPIRAL },
            depthCarousel: { ...DEFAULT_DEPTH_CAROUSEL },
            accordionGallery: { ...DEFAULT_ACCORDION_GALLERY },
            scrollStack: { ...DEFAULT_SCROLL_STACK },
    morphSlider: { ...DEFAULT_MORPH_SLIDER },
    magicBento: { ...DEFAULT_MAGIC_BENTO },
    cardNav: { ...DEFAULT_CARD_NAV },
    pillNav: { ...DEFAULT_PILL_NAV },
    masonry: { ...DEFAULT_MASONRY },
    chromaGrid: { ...DEFAULT_CHROMA_GRID },
    folder: { ...DEFAULT_FOLDER },
    modelBackground: { ...DEFAULT_MODEL_BACKGROUND },
    staggeredMenu: { ...DEFAULT_STAGGERED_MENU },
    glassSurface: { ...DEFAULT_GLASS_SURFACE },
    photoStack: { ...DEFAULT_PHOTO_STACK },
    driftWall: { ...DEFAULT_DRIFT_WALL },
            halftoneReveal: { ...DEFAULT_HALFTONE_REVEAL },
            pixelSwap: { ...DEFAULT_PIXEL_SWAP },
            cursorGrid: { ...DEFAULT_CURSOR_GRID },
            fadeContent: { ...DEFAULT_FADE_CONTENT },
            electricBorder: { ...DEFAULT_ELECTRIC_BORDER },
            orbitImages: { ...DEFAULT_ORBIT_IMAGES },
          };
          const newEffects: PortfolioEffects = {
            mouseColorShift: { ...currentEffects.mouseColorShift, ...(updates.mouseColorShift || {}) },
            splashButton: { ...currentEffects.splashButton, ...(updates.splashButton || {}) },
            colorRibbon: { ...currentEffects.colorRibbon, ...(updates.colorRibbon || {}) },
            rippleDistortion: { ...DEFAULT_RIPPLE_DISTORTION, ...(currentEffects.rippleDistortion || {}), ...(updates.rippleDistortion || {}) },
            scrollExpand: { ...DEFAULT_SCROLL_EXPAND, ...(currentEffects.scrollExpand || {}), ...(updates.scrollExpand || {}) },
            elasticMesh: { ...DEFAULT_ELASTIC_MESH, ...(currentEffects.elasticMesh || {}), ...(updates.elasticMesh || {}) },
            cipherReveal: { ...DEFAULT_CIPHER_REVEAL, ...(currentEffects.cipherReveal || {}), ...(updates.cipherReveal || {}) },
            ghostType: { ...DEFAULT_GHOST_TYPE, ...(currentEffects.ghostType || {}), ...(updates.ghostType || {}) },
            swarmCursor: { ...DEFAULT_SWARM_CURSOR, ...(currentEffects.swarmCursor || {}), ...(updates.swarmCursor || {}) },
            targetCursor: { ...DEFAULT_TARGET_CURSOR, ...(currentEffects.targetCursor || {}), ...(updates.targetCursor || {}) },
            ghostCursor: { ...DEFAULT_GHOST_CURSOR, ...(currentEffects.ghostCursor || {}), ...(updates.ghostCursor || {}) },
            gradualBlur: { ...DEFAULT_GRADUAL_BLUR, ...(currentEffects.gradualBlur || {}), ...(updates.gradualBlur || {}) },
            clickSpark: { ...DEFAULT_CLICK_SPARK, ...(currentEffects.clickSpark || {}), ...(updates.clickSpark || {}) },
            strands: { ...DEFAULT_STRANDS, ...(currentEffects.strands || {}), ...(updates.strands || {}) },
            splashCursor: { ...DEFAULT_SPLASH_CURSOR, ...(currentEffects.splashCursor || {}), ...(updates.splashCursor || {}) },
            stickerPeel: { ...DEFAULT_STICKER_PEEL, ...(currentEffects.stickerPeel || {}), ...(updates.stickerPeel || {}) },
            cubes: { ...DEFAULT_CUBES, ...(currentEffects.cubes || {}), ...(updates.cubes || {}) },
            metaBalls: { ...DEFAULT_METABALLS, ...(currentEffects.metaBalls || {}), ...(updates.metaBalls || {}) },
            blobCursor: { ...DEFAULT_BLOB_CURSOR, ...(currentEffects.blobCursor || {}), ...(updates.blobCursor || {}) },
            starBorder: { ...DEFAULT_STAR_BORDER, ...(currentEffects.starBorder || {}), ...(updates.starBorder || {}) },
            specularButton: { ...DEFAULT_SPECULAR_BUTTON, ...(currentEffects.specularButton || {}), ...(updates.specularButton || {}) },
            holoCard: { ...DEFAULT_HOLO_CARD, ...(currentEffects.holoCard || {}), ...(updates.holoCard || {}) },
            circularCarousel: { ...DEFAULT_CIRCULAR_CAROUSEL, ...(currentEffects.circularCarousel || {}), ...(updates.circularCarousel || {}) },
            flexCarousel: { ...DEFAULT_FLEX_CAROUSEL, ...(currentEffects.flexCarousel || {}), ...(updates.flexCarousel || {}) },
            infiniteSpiral: { ...DEFAULT_INFINITE_SPIRAL, ...(currentEffects.infiniteSpiral || {}), ...(updates.infiniteSpiral || {}) },
            depthCarousel: { ...DEFAULT_DEPTH_CAROUSEL, ...(currentEffects.depthCarousel || {}), ...(updates.depthCarousel || {}) },
            accordionGallery: { ...DEFAULT_ACCORDION_GALLERY, ...(currentEffects.accordionGallery || {}), ...(updates.accordionGallery || {}) },
            scrollStack: { ...DEFAULT_SCROLL_STACK, ...(currentEffects.scrollStack || {}), ...(updates.scrollStack || {}) },
            morphSlider: { ...DEFAULT_MORPH_SLIDER, ...(currentEffects.morphSlider || {}), ...(updates.morphSlider || {}) },
            magicBento: { ...DEFAULT_MAGIC_BENTO, ...(currentEffects.magicBento || {}), ...(updates.magicBento || {}) },
            cardNav: { ...DEFAULT_CARD_NAV, ...(currentEffects.cardNav || {}), ...(updates.cardNav || {}) },
            pillNav: { ...DEFAULT_PILL_NAV, ...(currentEffects.pillNav || {}), ...(updates.pillNav || {}) },
            masonry: { ...DEFAULT_MASONRY, ...(currentEffects.masonry || {}), ...(updates.masonry || {}) },
            chromaGrid: { ...DEFAULT_CHROMA_GRID, ...(currentEffects.chromaGrid || {}), ...(updates.chromaGrid || {}) },
            folder: { ...DEFAULT_FOLDER, ...(currentEffects.folder || {}), ...(updates.folder || {}) },
            modelBackground: { ...DEFAULT_MODEL_BACKGROUND, ...(currentEffects.modelBackground || {}), ...(updates.modelBackground || {}) },
            staggeredMenu: { ...DEFAULT_STAGGERED_MENU, ...(currentEffects.staggeredMenu || {}), ...(updates.staggeredMenu || {}) },
            glassSurface: { ...DEFAULT_GLASS_SURFACE, ...(currentEffects.glassSurface || {}), ...(updates.glassSurface || {}) },
            photoStack: { ...DEFAULT_PHOTO_STACK, ...(currentEffects.photoStack || {}), ...(updates.photoStack || {}) },
            driftWall: { ...DEFAULT_DRIFT_WALL, ...(currentEffects.driftWall || {}), ...(updates.driftWall || {}) },
            halftoneReveal: { ...DEFAULT_HALFTONE_REVEAL, ...(currentEffects.halftoneReveal || {}), ...(updates.halftoneReveal || {}), targets: { ...DEFAULT_HALFTONE_REVEAL.targets, ...(currentEffects.halftoneReveal?.targets || {}), ...(updates.halftoneReveal?.targets || {}) } },
            pixelSwap: { ...DEFAULT_PIXEL_SWAP, ...(currentEffects.pixelSwap || {}), ...(updates.pixelSwap || {}), targets: { ...DEFAULT_PIXEL_SWAP.targets, ...(currentEffects.pixelSwap?.targets || {}), ...(updates.pixelSwap?.targets || {}) } },
            cursorGrid: { ...DEFAULT_CURSOR_GRID, ...(currentEffects.cursorGrid || {}), ...(updates.cursorGrid || {}) },
            fadeContent: { ...DEFAULT_FADE_CONTENT, ...(currentEffects.fadeContent || {}), ...(updates.fadeContent || {}) },
            animatedContent: { ...DEFAULT_ANIMATED_CONTENT, ...(currentEffects.animatedContent || {}), ...(updates.animatedContent || {}) },
            pixelTransition: { ...DEFAULT_PIXEL_TRANSITION, ...(currentEffects.pixelTransition || {}), ...(updates.pixelTransition || {}) },
            electricText: { ...DEFAULT_ELECTRIC_TEXT, ...(currentEffects.electricText || {}), ...(updates.electricText || {}) },
            logoLoop: { ...DEFAULT_LOGO_LOOP, ...(currentEffects.logoLoop || {}), ...(updates.logoLoop || {}) },
            shapeBlur: { ...DEFAULT_SHAPE_BLUR, ...(currentEffects.shapeBlur || {}), ...(updates.shapeBlur || {}) },
            electricBorder: { ...DEFAULT_ELECTRIC_BORDER, ...(currentEffects.electricBorder || {}), ...(updates.electricBorder || {}), targets: { ...DEFAULT_ELECTRIC_BORDER.targets, ...(currentEffects.electricBorder?.targets || {}), ...(updates.electricBorder?.targets || {}) } },
            orbitImages: { ...DEFAULT_ORBIT_IMAGES, ...(currentEffects.orbitImages || {}), ...(updates.orbitImages || {}), targets: { ...DEFAULT_ORBIT_IMAGES.targets, ...(currentEffects.orbitImages?.targets || {}), ...(updates.orbitImages?.targets || {}) } },
          };
          // Ripple Distortion and Scroll Expand both replace the hero image
          // background: turning one on automatically turns the other off.
          if (updates.rippleDistortion?.enabled === true) {
            newEffects.scrollExpand = { ...(newEffects.scrollExpand ?? DEFAULT_SCROLL_EXPAND), enabled: false };
          }
          if (updates.scrollExpand?.enabled === true) {
            newEffects.rippleDistortion = { ...(newEffects.rippleDistortion ?? DEFAULT_RIPPLE_DISTORTION), enabled: false };
          }
          // Swarm, Target, Ghost, Splash and Blob Cursor are all full-page cursor
          // layers: enabling one automatically turns the other four off.
          if (updates.targetCursor?.enabled === true) {
            newEffects.swarmCursor = { ...DEFAULT_SWARM_CURSOR, ...newEffects.swarmCursor, enabled: false };
            newEffects.ghostCursor = { ...DEFAULT_GHOST_CURSOR, ...newEffects.ghostCursor, enabled: false };
            newEffects.splashCursor = { ...DEFAULT_SPLASH_CURSOR, ...newEffects.splashCursor, enabled: false };
            newEffects.blobCursor = { ...DEFAULT_BLOB_CURSOR, ...newEffects.blobCursor, enabled: false };
          }
          if (updates.swarmCursor?.enabled === true) {
            newEffects.targetCursor = { ...(newEffects.targetCursor ?? DEFAULT_TARGET_CURSOR), enabled: false };
            newEffects.ghostCursor = { ...DEFAULT_GHOST_CURSOR, ...newEffects.ghostCursor, enabled: false };
            newEffects.splashCursor = { ...DEFAULT_SPLASH_CURSOR, ...newEffects.splashCursor, enabled: false };
            newEffects.blobCursor = { ...DEFAULT_BLOB_CURSOR, ...newEffects.blobCursor, enabled: false };
          }
          if (updates.ghostCursor?.enabled === true) {
            newEffects.swarmCursor = { ...DEFAULT_SWARM_CURSOR, ...newEffects.swarmCursor, enabled: false };
            newEffects.targetCursor = { ...(newEffects.targetCursor ?? DEFAULT_TARGET_CURSOR), enabled: false };
            newEffects.splashCursor = { ...DEFAULT_SPLASH_CURSOR, ...newEffects.splashCursor, enabled: false };
            newEffects.blobCursor = { ...DEFAULT_BLOB_CURSOR, ...newEffects.blobCursor, enabled: false };
          }
          if (updates.splashCursor?.enabled === true) {
            newEffects.swarmCursor = { ...DEFAULT_SWARM_CURSOR, ...newEffects.swarmCursor, enabled: false };
            newEffects.targetCursor = { ...(newEffects.targetCursor ?? DEFAULT_TARGET_CURSOR), enabled: false };
            newEffects.ghostCursor = { ...DEFAULT_GHOST_CURSOR, ...newEffects.ghostCursor, enabled: false };
            newEffects.blobCursor = { ...DEFAULT_BLOB_CURSOR, ...newEffects.blobCursor, enabled: false };
          }
          if (updates.blobCursor?.enabled === true) {
            newEffects.swarmCursor = { ...DEFAULT_SWARM_CURSOR, ...newEffects.swarmCursor, enabled: false };
            newEffects.targetCursor = { ...(newEffects.targetCursor ?? DEFAULT_TARGET_CURSOR), enabled: false };
            newEffects.ghostCursor = { ...DEFAULT_GHOST_CURSOR, ...newEffects.ghostCursor, enabled: false };
            newEffects.splashCursor = { ...DEFAULT_SPLASH_CURSOR, ...newEffects.splashCursor, enabled: false };
          }
          const newPortfolio: PortfolioData = {
            ...state.portfolio,
            updatedAt: new Date().toISOString(),
            effects: newEffects,
          };
          return {
            past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
            portfolio: newPortfolio,
            future: [],
            isDirty: true,
          };
        }),

      // --- Page actions (multi-page site) ---

      addPage: (title, slug, options) =>
        set((state) => {
          const taken = new Set(state.pages.map((p) => p.slug));
          const themeMode = options?.themeMode ?? 'inherit';
          const newPage: EditorPage = {
            id: generateId(),
            slug: slug !== undefined ? slug : uniqueSlug(title, taken),
            title,
            themeMode,
            themeOverride: themeMode === 'custom' ? (options?.themeOverride ?? state.portfolio.theme) : undefined,
            sections: [withOnlyMainElement(createDefaultSection(options?.sectionType ?? 'hero'))],
          };
          // Persist the outgoing page's live sections, then switch to the new page.
          const pages = state.pages.map((p) =>
            p.id === state.currentPageId ? { ...p, sections: state.portfolio.sections } : p
          );
          return {
            pages: [...pages, newPage],
            currentPageId: newPage.id,
            portfolio: { ...state.portfolio, updatedAt: new Date().toISOString(), sections: newPage.sections },
            selectedSectionId: null,
            selectedElementId: null,
            selectedElementSectionId: null,
            // History is per-page; undoing across a page switch would restore
            // another page's sections into this one.
            past: [],
            future: [],
            isDirty: true,
          };
        }),

      removePage: (pageId) =>
        set((state) => {
          if (state.pages.length <= 1) return state;
          const remaining = state.pages.filter((p) => p.id !== pageId);
          if (remaining.length === state.pages.length) return state;
          if (pageId !== state.currentPageId) {
            return { pages: remaining, isDirty: true };
          }
          const next = remaining[0];
          return {
            pages: remaining,
            currentPageId: next.id,
            portfolio: { ...state.portfolio, updatedAt: new Date().toISOString(), sections: next.sections },
            selectedSectionId: null,
            selectedElementId: null,
            selectedElementSectionId: null,
            past: [],
            future: [],
            isDirty: true,
          };
        }),

      switchPage: (pageId) =>
        set((state) => {
          if (pageId === state.currentPageId) return state;
          const target = state.pages.find((p) => p.id === pageId);
          if (!target) return state;
          const pages = state.pages.map((p) =>
            p.id === state.currentPageId ? { ...p, sections: state.portfolio.sections } : p
          );
          return {
            pages,
            currentPageId: pageId,
            portfolio: { ...state.portfolio, sections: target.sections },
            selectedSectionId: null,
            selectedElementId: null,
            selectedElementSectionId: null,
            past: [],
            future: [],
          };
        }),

      updatePageMeta: (pageId, updates) =>
        set((state) => ({
          pages: state.pages.map((p) => (p.id === pageId ? { ...p, ...updates } : p)),
          isDirty: true,
        })),

      getSiteData: () => {
        const state = get();
        // Current page's live sections take precedence over its synced copy
        const pages = state.pages.map((p) => ({
          slug: p.slug,
          title: p.title,
          seo: p.seo,
          themeMode: p.themeMode,
          themeOverride: p.themeOverride,
          sections: p.id === state.currentPageId ? state.portfolio.sections : p.sections,
        }));
        const site = portfolioToSiteData(state.portfolio);
        return SiteDataSchema.parse({ ...site, pages });
      },

      loadSiteData: (data) =>
        set((state) => {
          const fields = siteSettingsToPortfolioFields(data.settings, data.seo);
          const pages: EditorPage[] = data.pages.map((p) => ({
            id: generateId(),
            slug: p.slug,
            title: p.title,
            seo: p.seo,
            themeMode: p.themeMode ?? 'inherit',
            themeOverride: p.themeOverride,
            sections: sectionsFromSiteData(p.sections),
          }));
          const first = pages[0];
          return {
            pages,
            cloudPortfolio: null,
            draftVersion: state.draftVersion + 1,
            currentPageId: first.id,
            portfolio: {
              ...state.portfolio,
              ...fields,
              updatedAt: new Date().toISOString(),
              sections: first.sections,
            },
            selectedSectionId: null,
            selectedElementId: null,
            selectedElementSectionId: null,
            past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
            future: [],
            isDirty: true,
          };
        }),

      // Undo: move current portfolio to future, restore from past
      undo: () =>
        set((state) => {
          if (state.past.length === 0) return state;
          const previous = state.past[state.past.length - 1];
          const newPast = state.past.slice(0, -1);
          return {
            portfolio: previous,
            past: newPast,
            future: [clonePortfolio(state.portfolio), ...state.future].slice(0, MAX_HISTORY),
            isDirty: true,
          };
        }),

      // Redo: move current portfolio to past, restore from future
      redo: () =>
        set((state) => {
          if (state.future.length === 0) return state;
          const next = state.future[0];
          const newFuture = state.future.slice(1);
          return {
            portfolio: next,
            past: [...state.past, clonePortfolio(state.portfolio)].slice(-MAX_HISTORY),
            future: newFuture,
            isDirty: true,
          };
        }),

      canUndo: () => get().past.length > 0,
      canRedo: () => get().future.length > 0,
    }),
    {
      name: 'portfolio-storage',
      version: 1,
      // Only persist the site data — not the undo/redo history
      // (past/future arrays contain up to 50 full deep clones and would overflow localStorage)
      partialize: (state) => ({
        portfolio: state.portfolio,
        cloudPortfolio: state.cloudPortfolio,
        isDirty: state.isDirty,
        pages: state.pages,
        currentPageId: state.currentPageId,
      }),
      // v0 persisted state predates multi-page: wrap its sections in a home page
      migrate: (persisted: any, version: number) => {
        if (version === 0 && persisted?.portfolio && !persisted.pages) {
          return {
            ...persisted,
            pages: [{ id: 'home', slug: '', title: 'Home', themeMode: 'inherit', sections: persisted.portfolio.sections ?? [] }],
            currentPageId: 'home',
          };
        }
        return persisted;
      },
      // Use IndexedDB for storage — handles large data (base64 images/videos)
      // Falls back to localStorage if IndexedDB is unavailable
      storage: createJSONStorage(() => createIndexedDBStorage()),
    }

  )
);

const PortfolioStoreContext = createContext<StoreApi<PortfolioState> | null>(null);

function useScopedPortfolioStore<T = PortfolioState>(selector?: (state: PortfolioState) => T): T {
  const scoped = useContext(PortfolioStoreContext);
  return useStore(scoped ?? editorPortfolioStore, selector ?? ((state) => state as unknown as T));
}

// Preserve the editor's imperative API while allowing public previews their own
// non-persisted store. Visiting a published website never replaces a local draft.
export interface BuilderGuide {
  id: string;
  type: 'horizontal' | 'vertical';
  /** % position — horizontal: % of preview scrollHeight, vertical: % of container width. */
  position: number;
}

export const usePortfolioStore = Object.assign(useScopedPortfolioStore, editorPortfolioStore);

export function PortfolioStoreProvider({ store, children }: { store: StoreApi<PortfolioState>; children: ReactNode }) {
  return createElement(PortfolioStoreContext.Provider, { value: store }, children);
}

export function createPublishedPortfolioStore(portfolio: PortfolioData, pages: EditorPage[], currentPageId: string) {
  const initial = editorPortfolioStore.getInitialState();
  const actions = Object.fromEntries(Object.entries(initial)
    .filter(([, value]) => typeof value === 'function')
    .map(([key]) => [key, () => undefined]));
  return createStore<PortfolioState>((set, get) => ({
    ...initial, ...actions, portfolio, pages, currentPageId,
    cloudPortfolio: null, previewMode: true, selectedSectionId: null,
    selectedElementId: null, selectedElementSectionId: null,
    past: [], future: [], isDirty: false,
    canUndo: () => false, canRedo: () => false,
    // Visitors may toggle appearance without changing the saved website.
    toggleDarkMode: () => {
      const current = get().portfolio;
      set({ portfolio: { ...current, darkMode: {
        ...current.darkMode, active: !current.darkMode.active,
      } } });
    },
  }));
}

// Expose store on window for debugging / test scripts (dev only)
if (typeof window !== 'undefined' && process.env.NODE_ENV !== 'production') {
  (window as any).__PORTFOLIO_STORE__ = usePortfolioStore;
}
