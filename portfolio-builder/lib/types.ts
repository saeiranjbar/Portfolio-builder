// Portfolio Section Types
export type SectionType = 
  | 'hero'
  | 'about'
  | 'projects'
  | 'skills'
  | 'experience'
  | 'education'
  | 'testimonials'
  | 'contact'
  | 'social'
  | 'footer'
  | 'ctaBanner'
  | 'services'
  | 'process'
  | 'stats'
  | 'navbar'
  | 'awards'
  | 'press'
  | 'certifications'
  | 'blog'
  | 'faq'
  | 'newsletter';




// Text Style Settings for per-field text customization
export interface TextStyleSettings {
  color?: string;
  fontFamily?: string;
  fontSize?: string;
  fontWeight?: string;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  fontStyle?: 'normal' | 'italic';
  textDecoration?: 'none' | 'underline' | 'line-through';
  textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  lineHeight?: string;
  letterSpacing?: string;
  maxWidth?: string;
  // Text animation effects
  animationType?: 'none' | 'wordColorReveal' | 'charFadeReveal' | 'wordBlurReveal' | 'wordSlideReveal' | 'charFlipReveal' | 'lineSlideReveal' | 'charBlurPulse' | 'wordSpeedBlurReveal' | 'charRollReveal' | 'textScrambleReveal' | 'textShimmer' | 'textShimmerWave' | 'splitFlapText' | 'warpText' | 'strokeText' | 'foldText' | 'echoText' | 'fuzzyText' | 'trueFocus' | 'scrambledText' | 'rotatingText' | 'morphingText' | 'letterMorph';
  animationFromColor?: string;
  animationToColor?: string;
  animationDuration?: number; // seconds
  animationStagger?: number; // seconds between each word/character
  animationDelay?: number; // seconds before the animation starts
  animationEase?: 'bounce' | 'smooth' | 'snappy'; // easing style for the roll reveal
  animationCharacterSet?: 'symbols' | 'binary' | 'blocks' | 'dots' | 'matrix'; // glyph pool for the scramble reveal
  animationWords?: string[];
  animationShimmerColor?: string; // highlight color for the shimmer sweep (CSS color)
}


// Map of field key -> text style settings
export type TextStyles = Record<string, TextStyleSettings>;

// Per-section background override
export interface SectionBackground {
  type: 'theme' | 'color' | 'gradient' | 'image';
  value?: string; // hex color, gradient string, or image URL
  overlayOpacity?: number; // 0-100, for image backgrounds to darken for text readability
}

// Background shape for free-form sections — decorative shapes placed behind text
export interface BackgroundShape {
  id: string;
  shape: 'rectangle' | 'circle' | 'triangle' | 'rounded';
  color: string;
  opacity: number; // 0-100
  width: number; // px
  height: number; // px
  position: ElementPosition; // percentage 0-100
  zIndex: number; // typically 0 (below text elements at zIndex 10)
  rotation?: number; // degrees
  borderRadius?: number; // for rounded rectangle, in px
}

// Free-form layout configuration shared by all section types
export interface FreeFormConfig {
  // Enable free-form drag mode (absolute positioning)
  freeFormEnabled?: boolean;
  // Snap guides for drag alignment
  snapEnabled?: boolean;
  // Element positions (percentage 0-100) keyed by element name
  elementPositions?: Record<string, ElementPosition>;
}


// Media block types for project content (Behance-style)
export type MediaType = 
  | 'image'
  | 'text'
  | 'video'
  | 'embed'
  | 'photoGrid'
  | 'youtube'
  | 'vimeo'
  | 'figma'
  | 'sketchfab'
  | 'spotify'
  | 'soundcloud'
  | 'giphy'
  | 'adobeXD'
  | 'adobeExpress'
  | 'instagram'
  | 'twitter'
  | 'facebook'
  | 'twitch'
  | 'codepen'
  | 'github'
  | 'dribbble'
  | 'behance'
  | 'artstation'
  | 'autodesk'
  | 'substance'
  | 'marvel'
  | 'invision'
  | 'prezi'
  | 'issuu'
  | 'slideshare'
  | 'googleMaps'
  | 'googleVR'
  | 'matterport'
  | 'kuula360'
  | 'tiled'
  | 'bandcamp'
  | 'mixcloud'
  | 'dailymotion'
  | 'imgur'
  | 'jotform'
  | 'wufoo'
  | 'mailchimp'
  | 'typeform'
  | 'lottie'
  | 'threejs'
  | 'pdf'
  | 'custom';

export interface TextBlockContent {
  text: string;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  fontSize?: 'small' | 'medium' | 'large' | 'xlarge';
  fontWeight?: 'normal' | 'bold';
  color?: string;
  fontFamily?: string;
}

export interface PhotoGridItem {
  id: string;
  url: string;
  caption?: string;
  span?: number; // Column span for grid layout
}


export interface PhotoGridContent {
  items: PhotoGridItem[];
  layout: 'grid' | 'carousel';
  columns?: number;
  gap?: 'small' | 'medium' | 'large';
  showCaptions?: boolean;
}


export interface VideoContent {
  url: string;
  type: 'youtube' | 'vimeo' | 'loom' | 'mp4' | 'webm';
  autoplay?: boolean;
  loop?: boolean;
  muted?: boolean;
  controls?: boolean;
  caption?: string;
}

export interface EmbedContent {
  embedCode: string; // iFrame embed code
  source: string; // Source platform name
  url?: string; // Original URL for reference
  caption?: string;
  aspectRatio?: '16:9' | '4:3' | '1:1' | 'custom';
  customWidth?: string;
  customHeight?: string;
}

export interface PdfContent {
  url: string; // PDF file URL or data URL
  fileName?: string; // Original file name for download
  caption?: string;
  viewerWidth?: 'small' | 'medium' | 'full';
  viewerHeight?: number; // Height in pixels for the embedded viewer
}

export interface ProjectMediaBlock {
  id: string;
  type: MediaType;
  order: number;
  // Image content
  imageUrl?: string;
  imageCaption?: string;
  // Text content
  textContent?: TextBlockContent;
  // Video content
  videoContent?: VideoContent;
  // Embed content
  embedContent?: EmbedContent;
  // Photo grid content
  photoGridContent?: PhotoGridContent;
  // PDF content
  pdfContent?: PdfContent;
  // Common caption for all block types
  caption?: string;
}

export interface ProjectImage {
  id: string;
  url: string;
  caption?: string;
}

// Gallery image for hero/about multi-image support
export interface GalleryImage {
  id: string;
  url: string;
  caption?: string;
  // Optional longer text shown in a panel under the photo (when the gallery's descriptions are on)
  description?: string;
  // Per-photo override of the section-wide "Descriptions under photos" toggle
  showDescription?: boolean;
  // Optional alternate photo the Pixel Swap effect builds in over this one
  // when the visitor hovers/clicks the tile.
  swapImage?: string;
  // Natural image dimensions (captured on upload for aspect-ratio calculations)
  naturalWidth?: number;
  naturalHeight?: number;
  // Position for free-form layout (percentage 0-100)
  position?: ElementPosition;
}

// Gallery video for hero/about multi-video support
export interface GalleryVideo {
  id: string;
  url: string; // Can be YouTube/Vimeo embed URL or uploaded video URL
  type: 'youtube' | 'vimeo' | 'uploaded'; // Video source type
  caption?: string;
  position?: ElementPosition;
  // Size for free-form layout
  size?: 'small' | 'medium' | 'large';
}



export interface ProjectCaseStudy {
  problem?: string;
  process?: string;
  solution?: string;
  results?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string; // Short description for preview
  fullDescription?: string; // Full description for detail page
  imageUrl: string; // Cover image
  images?: ProjectImage[]; // Additional images for detail page
  tags: string[];
  link?: string;
  client?: string;
  date?: string;
  category?: string;
  featured?: boolean; // Pinned/featured project
  videoUrl?: string; // YouTube, Vimeo, Loom embed URL
  videoType?: 'youtube' | 'vimeo' | 'loom';
  caseStudy?: ProjectCaseStudy;
  // Behance-style media blocks for rich project content
  mediaBlocks?: ProjectMediaBlock[];
  // Project styling options
  bgColor?: string;
  textColor?: string;
  accentColor?: string;
  layoutStyle?: string;
  contentWidth?: string;
  // Project visibility settings
  showProjectTitle?: boolean;
  showProjectDate?: boolean;
  showProjectTags?: boolean;
  showProjectCategory?: boolean;
  showProjectClient?: boolean;
  showProjectUrl?: boolean;
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 0-100
  category: string;
  yearsExperience?: number;
  icon?: string; // Icon name for tool/software icons
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
  location: string;
  companyLogo?: string;
  achievements?: string[]; // Bullet points of key achievements
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  description: string;
  logo?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  rating?: number; // 1-5 star rating
}

export interface SocialLink {
  id: string;
  platform: 'linkedin' | 'github' | 'twitter' | 'instagram' | 'facebook' | 'dribbble' | 'behance' | 'website';
  url: string;
}

export interface ElementPosition {
  x: number; // percentage 0-100
  y: number; // percentage 0-100
}

// CTA Button for hero section
export interface CTAButton {
  id: string;
  label: string;
  link: string; // URL or section anchor (e.g., "#contact")
  variant: 'primary' | 'secondary' | 'outline';
}

// One clip in a "switching" page background. Scenes are full-page layers that
// cross-fade into each other — either as the visitor scrolls (each scene owns a
// band of the page, starting at `startPercent`) or on a timer.
export interface PageBackgroundScene {
  id: string;
  type: 'image' | 'video';
  value: string; // image URL or video URL
  label?: string; // shown in the editor list only
  visible?: boolean; // hidden scenes are skipped everywhere
  overlayOpacity?: number; // 0-100 dark wash over this scene, for text legibility
  startPercent?: number; // 0-99 page-scroll point where this scene takes over
  // Where this clip takes over, in pixels from the top of the page: the switch
  // happens once the top of the viewport reaches that Y. Wins over startPercent.
  startY?: number;
  // Section the Y was snapped to, remembered for the editor label only.
  startAnchorLabel?: string;
}

export interface HeroSection {
  id: string;
  visible?: boolean;
  type: 'hero';
  name: string;
  title: string;
  subtitle: string;
  bio: string;
  avatar: string;
  backgroundType: 'color' | 'gradient' | 'image' | 'video';
  backgroundValue: string;
  backgroundOverlayOpacity?: number; // 0-100, for image/video backgrounds
  // How the page background is painted: one fixed background for the whole page
  // ('single', the classic behaviour) or a sequence of full-page scenes that
  // cross-fade into each other ('sequence', like a video reel).
  backgroundMode?: 'single' | 'sequence';
  // Where a single background is painted: across the whole landing page ('page', the default)
  // or only behind the hero section ('section').
  backgroundScope?: 'page' | 'section';
  backgroundScenes?: PageBackgroundScene[]; // used when backgroundMode === 'sequence'
  backgroundAdvance?: 'scroll' | 'timer'; // what moves the sequence forward
  backgroundInterval?: number; // seconds per scene when backgroundAdvance === 'timer'
  backgroundTransition?: number; // cross-fade duration in ms
  // Optional effect: an animated WebGL tunnel of winding glowing lines painted behind the
  // hero (same layer slot as the background reel). Preview only; needs WebGL2.
  heroLineSpiral?: boolean;
  // Optional effect: tilted planes of glowing, scrambling glyphs behind the hero (same layer
  // slot as the background reel; exclusive with heroLineSpiral). Preview only; needs WebGL2.
  heroNeonGlyphs?: boolean;
  // Optional effect: a wall of holographic tiles diffracting light behind the hero (same layer
  // slot; exclusive with heroLineSpiral and heroNeonGlyphs). Preview only; needs WebGL2.
  heroHoloMosaic?: boolean;
  // Optional effect: a field of ASCII characters sampling a drifting gradient of light behind
  // the hero (same layer slot; exclusive with the other hero backgrounds). Preview only; needs WebGL2.
  heroGradientAscii?: boolean;
  // Optional effect: a fluid field of glowing palette-blended lines behind the hero (same layer
  // slot; exclusive with the other hero backgrounds). Preview only; needs WebGL2.
  heroFluxLines?: boolean;
  // Optional effect: flowing ribbons of glassy WebGPU shards catching light behind the hero
  // (same layer slot; exclusive with the other hero backgrounds). Preview only; needs WebGPU.
  heroAeroShards?: boolean;
  heroSilk?: boolean;
  // Optional effect: a tunnel of light streaks plunging from a glowing sky behind the hero
  // (same layer slot; exclusive with the other hero backgrounds). Preview only; needs WebGL2.
  heroLightfall?: boolean;
  // Optional effect: a cursor-driven magnetic ring of orbiting particles behind the hero
  // (same layer slot; exclusive with the other hero backgrounds). Preview only; needs WebGL2.
  heroAntigravity?: boolean;
  // Optional effect: curtains of aurora glow in the site palette drifting along the hero's
  // top edge (same layer slot; exclusive with the other hero backgrounds). Preview only; needs WebGL2.
  heroAurora?: boolean;
  heroCrystalizedBall?: boolean;
  heroGlowCursor?: boolean;
  heroGlowCursorColor?: string;
  ditherVeilBackground?: { enabled: boolean; src: string };
  maskedHeadingBackground?: { enabled: boolean; text: string; src: string; mediaType: 'image' | 'video' };
  particleTextBackground?: { enabled: boolean; text: string };
  // Optional effect: a rotating 3D cloud of twinkling palette particles joined by
  // constellation lines behind the hero (same layer slot; exclusive with the other hero
  // backgrounds). Preview only; needs WebGL2.
  heroParticles?: boolean;
  // Optional effect: jagged lightning bolts in the site accent crawl and flicker down
  // behind the hero, bending toward the cursor and striking where clicked (same layer slot;
  // exclusive with the other hero backgrounds). Preview only; needs WebGL2.
  heroLightning?: boolean;
  // Individual element positions (percentage based)
  avatarPosition: ElementPosition;
  namePosition: ElementPosition;
  titlePosition: ElementPosition;
  subtitlePosition: ElementPosition;
  bioPosition: ElementPosition;
  ctaButtonsPosition: ElementPosition;
  galleryImagesPosition?: ElementPosition;
  galleryVideosPosition?: ElementPosition;
  // Element sizes and shapes
  avatarSize: 'small' | 'medium' | 'large';
  avatarWidth?: number; // in pixels (e.g., 80, 120, 160)
  avatarHeight?: number; // in pixels (e.g., 80, 120, 160)
  avatarShape?: 'circle' | 'rounded' | 'square'; // circle, rounded square, or square
  // Optional alternate avatar the Pixel Swap effect builds in on hover/click.
  avatarSwapImage?: string;
  // Visibility
  showName: boolean;
  showTitle: boolean;
  showSubtitle: boolean;
  showBio: boolean;
  showAvatar: boolean;
  showScrollIndicator: boolean;
  // CTA buttons
  ctaButtons: CTAButton[];
  // Layout preset
  layout: 'free' | 'centered' | 'left' | 'split';
  // Free-form drag mode toggle (when false, uses layout preset instead)
  freeFormEnabled?: boolean;
  // Per-field text styles
  textStyles?: TextStyles;
  // Per-section background
  sectionBackground?: SectionBackground;
  // Snap guides for drag alignment
  snapEnabled?: boolean;

  // Additional gallery images
  galleryImages?: GalleryImage[];
  // Additional gallery videos
  galleryVideos?: GalleryVideo[];
  // Gallery grid layout
  galleryGridCols?: number; // 1-4 columns (rows auto-calculate)
  galleryVideoGridCols?: number; // 1-3 columns for video grid
  // Opt-in particle intro that plays each time the gallery scrolls into view
  galleryParticleIntro?: boolean;
  // Opt-in hover scale on gallery tiles
  galleryTileHover?: boolean;
  // Show each photo's description in a panel under the photo
  galleryShowDescriptions?: boolean;
  // Opt-in: each gallery photo blurs in as it scrolls into view
  galleryBlurIn?: boolean;
  galleryBrowseLightbox?: boolean;
  // Optional effect: show the gallery as a coverflow carousel instead of a grid (preview only).
  galleryCoverflow?: boolean;
  // Optional effect: show the gallery one photo at a time as a sliding slideshow (preview only).
  gallerySlideshow?: boolean;
  // Optional effect: the photos pop in one by one in a random order as the gallery scrolls into view.
  galleryStaggerReveal?: boolean;
  // Optional effect: clicking a photo grows it into a large centred card over a dark overlay.
  galleryExpandCards?: boolean;
  // Optional effect: each photo is a 3D card that tilts toward the cursor, with parallax, glare and a swinging caption tag.
  galleryTiltedCards?: boolean;
  // Optional effect: the gallery becomes a WebGL wall of posters flying past the camera (preview only).
  galleryFlyingPosters?: boolean;
  // Optional effect: the gallery becomes a swipeable 3D deck of photo cards (preview only).
  galleryCardSwap?: boolean;
  // Optional effect: one large photo with an elastic scrub rail underneath (preview only).
  galleryElasticScrubber?: boolean;
  // Optional effect: the gallery becomes a spinning 3D sphere of photo tiles (preview only).
  galleryInfiniteMenu?: boolean;
  // Optional effect: the gallery becomes a fan of bouncing polaroid-style cards (preview only).
  galleryBounceCards?: boolean;
  // Optional effect: every photo sits on a card that flips over to reveal its caption (preview only).
  galleryFlipCards?: boolean;
  // Typing/rotating text animation for title (e.g., ["Designer", "Developer", "Creator"])
  typingWords?: string[];
  subtitleTypingWords?: string[];
  // Enable parallax effect on hero background
  parallaxEnabled?: boolean;
  // Background shapes (free-form decorative shapes behind text)
  backgroundShapes?: BackgroundShape[];
  showPdf?: boolean;
  pdf?: { url: string; title?: string; height?: number; width?: number; offset?: { x: number; y: number } };
}




export interface AboutQuickFact {
  id: string;
  label: string;   // e.g., "Years Experience"
  value: string;   // e.g., "5+"
  icon?: string;   // Optional icon name
}

export interface AboutLanguage {
  id: string;
  language: string;   // e.g., "English"
  proficiency: string; // e.g., "Native", "Fluent", "Intermediate"
}

export interface AboutSection {
  id: string;
  visible?: boolean;
  type: 'about';
  title: string;
  tagline?: string; // Short punchy one-liner below title
  content: string; // Main bio paragraph
  secondParagraph?: string; // Optional second paragraph (philosophy/approach)
  personalQuote?: string; // Large styled pull-quote
  imageUrl?: string;
  secondImageUrl?: string; // Optional workspace/secondary image
  imageWidth?: number; // Custom portrait image width in px
  imageHeight?: number; // Custom portrait image height in px
  secondImageWidth?: number; // Custom second image width in px
  secondImageHeight?: number; // Custom second image height in px
  resumeUrl?: string; // Downloadable resume/CV link
  resumeDisplayMode?: 'embed' | 'download'; // How to show resume: embedded viewer or download button
  resumeHeight?: number; // Height of embedded resume viewer in px
  imageShape?: 'rounded' | 'circle' | 'square';
  imageLayout?: 'left' | 'right' | 'top' | 'none' | 'fullwidth'; // Image position relative to text
  imageSize?: 'small' | 'medium' | 'large';
  imageBorder?: boolean;
  imageShadow?: boolean;
  // Quick facts / stats row
  quickFacts?: AboutQuickFact[];
  // Inline tool/skill tags
  toolTags?: string[];
  // Location & availability
  location?: string; // e.g., "San Francisco, CA"
  availabilityStatus?: string; // e.g., "Available for freelance"
  // CTA button
  ctaButtonText?: string;
  ctaButtonLink?: string;
  // Video introduction
  videoUrl?: string; // YouTube/Vimeo embed URL
  videoType?: 'youtube' | 'vimeo';
  // Languages
  languages?: AboutLanguage[];
  // Quick social links
  showSocialLinks?: boolean;
  // Text styles
  textStyles?: TextStyles;
  sectionBackground?: SectionBackground;
  // Additional gallery images
  galleryImages?: GalleryImage[];
  // Opt-in particle intro that plays each time the gallery scrolls into view
  galleryParticleIntro?: boolean;
  // Opt-in hover scale on gallery tiles
  galleryTileHover?: boolean;
  // Show each photo's description in a panel under the photo
  galleryShowDescriptions?: boolean;
  // Opt-in: each gallery photo blurs in as it scrolls into view
  galleryBlurIn?: boolean;
  galleryBrowseLightbox?: boolean;
  // Optional effect: show the gallery as a coverflow carousel instead of a grid (preview only).
  galleryCoverflow?: boolean;
  // Optional effect: show the gallery one photo at a time as a sliding slideshow (preview only).
  gallerySlideshow?: boolean;
  // Optional effect: the photos pop in one by one in a random order as the gallery scrolls into view.
  galleryStaggerReveal?: boolean;
  // Optional effect: clicking a photo grows it into a large centred card over a dark overlay.
  galleryExpandCards?: boolean;
  // Optional effect: each photo is a 3D card that tilts toward the cursor, with parallax, glare and a swinging caption tag.
  galleryTiltedCards?: boolean;
  // Optional effect: the gallery becomes a WebGL wall of posters flying past the camera (preview only).
  galleryFlyingPosters?: boolean;
  // Optional effect: the gallery becomes a swipeable 3D deck of photo cards (preview only).
  galleryCardSwap?: boolean;
  // Optional effect: one large photo with an elastic scrub rail underneath (preview only).
  galleryElasticScrubber?: boolean;
  // Optional effect: the gallery becomes a spinning 3D sphere of photo tiles (preview only).
  galleryInfiniteMenu?: boolean;
  // Optional effect: the gallery becomes a fan of bouncing polaroid-style cards (preview only).
  galleryBounceCards?: boolean;
  // Optional effect: every photo sits on a card that flips over to reveal its caption (preview only).
  galleryFlipCards?: boolean;
  // Optional effect: print the portrait photo on an ID badge hanging from a strap (preview only).
  lanyardImage?: boolean;
  // Optional effect: show the portrait as a holographic tilting profile card (preview only).
  profileCardImage?: boolean;
  // Optional effect: print the portrait on a paper sheet you can crumple and drag (preview only).
  paperCrumpleImage?: boolean;
  // Element visibility toggles
  showTitle?: boolean;
  showTagline?: boolean;
  showBio?: boolean;
  showSecondParagraph?: boolean;
  showPersonalQuote?: boolean;
  showImage?: boolean;
  showQuickFacts?: boolean;
  showToolTags?: boolean;
  showLocation?: boolean;
  showCTA?: boolean;
  showResume?: boolean;
  showVideo?: boolean;
  showLanguages?: boolean;
  showGallery?: boolean;
  // Free-form layout
  freeFormEnabled?: boolean;
  snapEnabled?: boolean;
  elementPositions?: Record<string, ElementPosition>;
  // Background shapes (free-form decorative shapes behind text)
  backgroundShapes?: BackgroundShape[];
}



export interface ProjectCategory {
  id: string;
  name: string;
  description?: string;
  imageUrl?: string;
}



export interface ProjectsSection {
  id: string;
  visible?: boolean;
  type: 'projects';
  title: string;
  categories: ProjectCategory[];
  projects: Project[];
  layout: 'grid' | 'carousel' | 'list';
  columnCount: 1 | 2;
  // Mosaic grid: three columns where every fourth project spans two columns.
  mosaic?: boolean;
  // Full-width grid: keeps single-column tiles at a wide reading size instead of hugging their content.
  fullWidth?: boolean;

  aspectRatio: '1:1' | '4:3' | '16:9' | 'original';
  textStyles?: TextStyles;
  sectionBackground?: SectionBackground;
  // Element visibility toggles
  showTitle?: boolean;
  showCategories?: boolean;
  // Free-form layout
  freeFormEnabled?: boolean;
  snapEnabled?: boolean;
  elementPositions?: Record<string, ElementPosition>;
}


export interface SkillsSection {

  id: string;
  visible?: boolean;
  type: 'skills';
  title: string;
  skills: Skill[];
  displayStyle: 'bars' | 'circles' | 'tags' | 'icons';
  /** Custom colors for the percentage bars/circles; fall back to theme colors */
  barColor?: string;
  barTrackColor?: string;
  textStyles?: TextStyles;
  sectionBackground?: SectionBackground;
  showTitle?: boolean;
  // Free-form layout
  freeFormEnabled?: boolean;
  snapEnabled?: boolean;
  elementPositions?: Record<string, ElementPosition>;
}


export interface ExperienceSection {

  id: string;
  visible?: boolean;
  type: 'experience';
  title: string;
  experiences: Experience[];
  layout: 'left' | 'alternate';
  textStyles?: TextStyles;
  sectionBackground?: SectionBackground;
  showTitle?: boolean;
  // Free-form layout
  freeFormEnabled?: boolean;
  snapEnabled?: boolean;
  elementPositions?: Record<string, ElementPosition>;
}

export interface EducationSection {
  id: string;
  visible?: boolean;
  type: 'education';
  title: string;
  educations: Education[];
  textStyles?: TextStyles;
  sectionBackground?: SectionBackground;
  showTitle?: boolean;
  // Free-form layout
  freeFormEnabled?: boolean;
  snapEnabled?: boolean;
  elementPositions?: Record<string, ElementPosition>;
}

export interface TestimonialsSection {
  id: string;
  visible?: boolean;
  type: 'testimonials';
  title: string;
  testimonials: Testimonial[];
  layout: 'grid' | 'carousel';
  textStyles?: TextStyles;
  sectionBackground?: SectionBackground;
  showTitle?: boolean;
  // Free-form layout
  freeFormEnabled?: boolean;
  snapEnabled?: boolean;
  elementPositions?: Record<string, ElementPosition>;
}

export interface ContactSection {
  id: string;
  visible?: boolean;
  type: 'contact';
  title: string;
  email: string;
  phone?: string;
  location?: string;
  showForm: boolean;
  calendlyUrl?: string; // Calendly scheduling integration
  textStyles?: TextStyles;
  sectionBackground?: SectionBackground;
  showTitle?: boolean;
  showEmail?: boolean;
  showPhone?: boolean;
  showLocation?: boolean;
  showCalendly?: boolean;
  // Social links in contact area
  showSocialLinks?: boolean;
  socialLinks?: SocialLink[];
  // Row shown as liquid-glass tiles (Interactive Effect)
  socialGlassIcons?: boolean;
  // Free-form layout
  freeFormEnabled?: boolean;
  snapEnabled?: boolean;
  elementPositions?: Record<string, ElementPosition>;
}

export interface SocialSection {
  id: string;
  visible?: boolean;
  type: 'social';
  title: string;
  links: SocialLink[];
  // Row shown as liquid-glass tiles (Interactive Effect)
  socialGlassIcons?: boolean;
  textStyles?: TextStyles;
  sectionBackground?: SectionBackground;
  showTitle?: boolean;
  // Free-form layout
  freeFormEnabled?: boolean;
  snapEnabled?: boolean;
  elementPositions?: Record<string, ElementPosition>;
}

// --- New Section Types ---

export interface FooterSection {
  id: string;
  visible?: boolean;
  type: 'footer';
  copyrightText: string;
  showQuickLinks: boolean;
  showSocialIcons: boolean;
  // Follow-Me row shown as liquid-glass tiles (Interactive Effect)
  socialGlassIcons?: boolean;
  showContactInfo: boolean;
  showBackToTop: boolean;
  // Copyright line scrambles into place when the footer scrolls into view
  scrambleReveal?: boolean;
  contactEmail?: string;
  contactPhone?: string;
  contactLocation?: string;
  textStyles?: TextStyles;
  sectionBackground?: SectionBackground;
  // Free-form layout
  freeFormEnabled?: boolean;
  snapEnabled?: boolean;
  elementPositions?: Record<string, ElementPosition>;
}

export interface CTAButtonConfig {
  id: string;
  label: string;
  link: string;
  variant: 'primary' | 'secondary' | 'outline';
}

export interface CTABannerSection {
  id: string;
  visible?: boolean;
  type: 'ctaBanner';
  title: string;
  subtitle: string;
  buttonText: string;
  buttonLink: string;
  backgroundType: 'color' | 'gradient' | 'image';
  backgroundValue: string;
  textStyles?: TextStyles;
  sectionBackground?: SectionBackground;
  showTitle?: boolean;
  showSubtitle?: boolean;
  showButton?: boolean;
  // Free-form layout
  freeFormEnabled?: boolean;
  snapEnabled?: boolean;
  elementPositions?: Record<string, ElementPosition>;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string; // Icon name from lucide-react
}

export interface ServicesSection {
  id: string;
  visible?: boolean;
  type: 'services';
  title: string;
  subtitle?: string;
  services: Service[];
  textStyles?: TextStyles;
  sectionBackground?: SectionBackground;
  showTitle?: boolean;
  showSubtitle?: boolean;
  // Free-form layout
  freeFormEnabled?: boolean;
  snapEnabled?: boolean;
  elementPositions?: Record<string, ElementPosition>;
}

export interface ProcessStep {
  id: string;
  number: number;
  title: string;
  description: string;
  icon?: string;
}

export interface ProcessSection {
  id: string;
  visible?: boolean;
  type: 'process';
  title: string;
  subtitle?: string;
  steps: ProcessStep[];
  layout: 'horizontal' | 'vertical';
  tileBackgroundColor?: string;
  tileBorderColor?: string;
  textStyles?: TextStyles;
  sectionBackground?: SectionBackground;
  showTitle?: boolean;
  showSubtitle?: boolean;
  // Free-form layout
  freeFormEnabled?: boolean;
  snapEnabled?: boolean;
  elementPositions?: Record<string, ElementPosition>;
}

export interface Stat {
  id: string;
  value: number;
  suffix: string; // e.g., "+", "%"
  label: string;
}

export interface NavBarLink {
  id: string;
  label: string;
  href: string;
}

export interface NavBarSection {
  id: string;
  visible?: boolean;
  type: 'navbar';
  logoText: string;
  links: NavBarLink[];
  ctaLabel?: string;
  ctaHref?: string;
  sticky?: boolean;
  showTitle?: boolean;
  textStyles?: TextStyles;
  sectionBackground?: SectionBackground;
  // Free-form layout
  freeFormEnabled?: boolean;
  snapEnabled?: boolean;
  elementPositions?: Record<string, ElementPosition>;
}

export interface StatsSection {
  id: string;
  visible?: boolean;
  type: 'stats';
  title: string;
  stats: Stat[];
  // Optional effect: each stat is a sloshing liquid gauge instead of a plain number (preview only).
  statsGauges?: boolean;
  // Optional effect: each stat is a comet-trail dial instead of a plain number (preview only, exclusive with statsGauges).
  statsDials?: boolean;
  textStyles?: TextStyles;
  sectionBackground?: SectionBackground;
  showTitle?: boolean;
  // Free-form layout
  freeFormEnabled?: boolean;
  snapEnabled?: boolean;
  elementPositions?: Record<string, ElementPosition>;
}

export interface Award {
  id: string;
  title: string;
  organization: string;
  year: string;
  description?: string;
  logo?: string;
}

export interface AwardsSection {
  id: string;
  visible?: boolean;
  type: 'awards';
  title: string;
  awards: Award[];
  textStyles?: TextStyles;
  sectionBackground?: SectionBackground;
  showTitle?: boolean;
  // Free-form layout
  freeFormEnabled?: boolean;
  snapEnabled?: boolean;
  elementPositions?: Record<string, ElementPosition>;
}

export interface PressItem {
  id: string;
  name: string;
  logo: string;
  link?: string;
}

export interface PressSection {
  id: string;
  visible?: boolean;
  type: 'press';
  title: string;
  subtitle?: string;
  items: PressItem[];
  textStyles?: TextStyles;
  sectionBackground?: SectionBackground;
  showTitle?: boolean;
  showSubtitle?: boolean;
  // Free-form layout
  freeFormEnabled?: boolean;
  snapEnabled?: boolean;
  elementPositions?: Record<string, ElementPosition>;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string;
  logo?: string;
}

export interface CertificationsSection {
  id: string;
  visible?: boolean;
  type: 'certifications';
  title: string;
  certifications: Certification[];
  textStyles?: TextStyles;
  sectionBackground?: SectionBackground;
  showTitle?: boolean;
  // Free-form layout
  freeFormEnabled?: boolean;
  snapEnabled?: boolean;
  elementPositions?: Record<string, ElementPosition>;
}

// Blog Post
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string; // Short preview
  content: string; // Full content (markdown or plain text)
  imageUrl?: string; // Cover image
  date: string; // e.g., "2024-01-15"
  readTime?: string; // e.g., "5 min read"
  tags?: string[];
  link?: string; // External link to full article
}

export interface BlogSection {
  id: string;
  visible?: boolean;
  type: 'blog';
  title: string;
  subtitle?: string;
  posts: BlogPost[];
  layout: 'grid' | 'list';
  textStyles?: TextStyles;
  sectionBackground?: SectionBackground;
  showTitle?: boolean;
  showSubtitle?: boolean;
  // Free-form layout
  freeFormEnabled?: boolean;
  snapEnabled?: boolean;
  elementPositions?: Record<string, ElementPosition>;
}

// FAQ Item
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FAQSection {
  id: string;
  visible?: boolean;
  type: 'faq';
  title: string;
  subtitle?: string;
  items: FAQItem[];
  layout: 'accordion' | 'grid';
  textStyles?: TextStyles;
  sectionBackground?: SectionBackground;
  showTitle?: boolean;
  showSubtitle?: boolean;
  // Free-form layout
  freeFormEnabled?: boolean;
  snapEnabled?: boolean;
  elementPositions?: Record<string, ElementPosition>;
}

// Newsletter Section
export interface NewsletterSection {
  id: string;
  visible?: boolean;
  type: 'newsletter';
  title: string;
  subtitle?: string;
  placeholder?: string; // Email input placeholder
  buttonText: string; // e.g., "Subscribe"
  provider?: 'none' | 'mailchimp' | 'convertkit'; // Email service integration
  providerUrl?: string; // Form action URL for the provider
  backgroundType: 'color' | 'gradient' | 'image';
  backgroundValue: string;
  textStyles?: TextStyles;
  sectionBackground?: SectionBackground;
  showTitle?: boolean;
  showSubtitle?: boolean;
  // Free-form layout
  freeFormEnabled?: boolean;
  snapEnabled?: boolean;
  elementPositions?: Record<string, ElementPosition>;
}



export type PortfolioSection = (
  | HeroSection
  | AboutSection
  | ProjectsSection
  | SkillsSection
  | ExperienceSection
  | EducationSection
  | TestimonialsSection
  | ContactSection
  | SocialSection
  | FooterSection
  | CTABannerSection
  | ServicesSection
  | ProcessSection
  | StatsSection
  | NavBarSection
  | AwardsSection
  | PressSection
  | CertificationsSection
  | BlogSection
  | FAQSection
  | NewsletterSection) & { flowOrder?: Record<string, number> };




// Theme Types
export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  textSecondary: string;
}

export interface ThemeTypography {
  headingFont: string;
  bodyFont: string;
  baseSize: number;
}

export interface Theme {
  id: string;
  name: string;
  colors: ThemeColors;
  typography: ThemeTypography;
  borderRadius: number;
  spacing: number;
  // Call-to-action button shape. Unset means rounded, using borderRadius.
  buttonStyle?: 'rounded' | 'square' | 'underline';
}

// Navbar Configuration
export interface NavbarConfig {
  enabled: boolean;
  logo: string; // Text or image URL
  logoType: 'text' | 'image';
  showCTAButton: boolean;
  ctaButtonText: string;
  ctaButtonLink: string;
  sticky: boolean;
  transparentOnTop: boolean; // Transparent over hero, solid on scroll
  style: 'solid' | 'transparent';
  // Navbar look. Unset means no navbar is shown (existing sites keep their layout).
  variant?: 'bar' | 'floating' | 'minimal' | 'pill' | 'dock';
  // Settings for the Dock variant — the React Bits magnifying dock as site navigation.
  dock?: DockNavbarConfig;
}

// Settings for the Dock navbar variant.
export interface DockNavbarConfig {
  position?: 'bottom' | 'top' | 'left' | 'right'; // edge of the viewport the dock sits on
  baseItemSize?: number; // px, icon size at rest (default 48)
  magnification?: number; // px, icon size under the pointer (default 70)
  autoHide?: boolean; // slide off the edge until the pointer nears it (default false)
  bounce?: boolean; // macOS-style hop when an icon is clicked (default true)
  showLabels?: boolean; // name tooltip on hover/focus (default true)
}

// Availability Status
export interface AvailabilityConfig {
  enabled: boolean;
  text: string; // e.g., "Available for work"
  color: string; // badge color
}

// Dark Mode Configuration
export interface DarkModeConfig {
  enabled: boolean; // Whether dark mode toggle is available
  active: boolean; // Whether dark mode is currently on
  darkTheme?: Theme; // Optional custom dark theme
}

// Layout Mode - determines overall portfolio layout style
// 'flexible' = free-form drag and drop, 'simple' = structured template-based layout
export type LayoutMode = 'flexible' | 'simple';

// Simple mode layout configuration (formerly Behance)
export interface SimpleLayoutConfig {
  // Show sidebar with profile
  showSidebar: boolean;
  sidebarPosition: 'left' | 'right';
  // Profile info in sidebar
  profileImage: string;
  profileName: string;
  profileTitle: string;
  profileLocation: string;
  // Availability status
  availableForWork: boolean;
  availabilityText: string;
  // Stats
  showStats: boolean;
  projectViews: number;
  appreciations: number;
  followers: number;
  following: number;
  // Social links in sidebar
  sidebarSocialLinks: SocialLink[];
  // Work experience in sidebar
  sidebarExperiences: Experience[];
  // About section in sidebar
  sidebarAbout: string;
  resumeUrl?: string;
}


// Interactive Effects Configuration
export interface MouseColorShiftEffect {
  enabled: boolean;
  startColor: string;   // left side color
  endColor: string;     // right side color
  intensity: number;    // 0-100 opacity
}

export interface SplashButtonEffect {
  enabled: boolean;
  text: string;
  link: string;
  color: string;
  position: 'bottom-center' | 'bottom-right' | 'bottom-left';
}

export interface ColorRibbonEffect {
  enabled: boolean;
  color: string;      // ribbon color
  intensity: number;   // 0-100 opacity
}

// Ripple Distortion: WebGL ripples (ogl) over the hero image background.
// Requires a hero section with a single ('not sequence') image background.
export interface RippleDistortionEffect {
  enabled: boolean;
  strength: number;     // 0-100, pushed as a fraction of the image size
  swirl: number;        // full turns the push direction sweeps (0 = flat push)
  rings: number;        // concentric swells inside each ripple (0 = plain blob)
  grayscale: boolean;   // drain the colour so the folds read on tone alone
  tint: string;         // colour the disturbed water takes on
  tintAmount: number;   // 0-100, how strongly the tint colours the ripples
  trigger: 'hover' | 'click' | 'both';
  quality: 'low' | 'medium' | 'high'; // displacement buffer resolution
}

export const DEFAULT_RIPPLE_DISTORTION: RippleDistortionEffect = {
  enabled: false,
  strength: 20,
  swirl: 1,
  rings: 4,
  grayscale: false,
  tint: '#a855f7',
  tintAmount: 0,
  trigger: 'hover',
  quality: 'low',
};

// Scroll Expand: the hero image starts as a small rounded frame and expands
// to full bleed as the visitor scrolls. Shares the hero image background with
// Ripple Distortion — only one of the two can be on at a time.
export interface ScrollExpandEffect {
  enabled: boolean;
  startWidth: number;   // frame width at rest, % of the stage
  startHeight: number;  // frame height at rest, % of the stage
  mediaZoom: number;    // media zoom at rest (1-2), eases back to 1
  scrollDistance: number; // expansion length, multiples of the stage height
  holdDistance: number; // extra pinned scroll at full bleed
  smoothing: number;    // follow time in seconds; 0 locks to the scrollbar
}

export const DEFAULT_SCROLL_EXPAND: ScrollExpandEffect = {
  enabled: false,
  startWidth: 42,
  startHeight: 58,
  mediaZoom: 1.35,
  scrollDistance: 1.2,
  holdDistance: 0.35,
  smoothing: 0.1,
};

// Elastic Mesh: the hero name text is inflated into a squishy WebGL object
// that presses, stretches and wobbles under the cursor. Replaces the name
// text rendering (not the background), so it composes with the other effects.
export type ElasticMeshMaterial = 'balloon' | 'chrome' | 'jelly' | 'clay';

export interface ElasticMeshEffect {
  enabled: boolean;
  material: ElasticMeshMaterial;
  color: string;      // base color of the material
  inflate: number;    // 0.2-3 puffiness, 1 gives round tubes
  stiffness: number;  // 0 soft and stretchy … 1 firm and quick
  wobble: number;     // 0-1, how long it jiggles after a poke or pull
  stretch: number;    // 0-1, how far the material can be pulled
  press: number;      // 0-1, depth of the dent under the cursor
  grabRadius: number; // px, size of the area the cursor grabs
  shadow: number;     // 0-1, strength of the soft drop shadow
  intro: boolean;     // inflate letter by letter when the hero appears
}

export const DEFAULT_ELASTIC_MESH: ElasticMeshEffect = {
  enabled: false,
  material: 'balloon',
  color: '#3b5bff',
  inflate: 1,
  stiffness: 0.5,
  wobble: 0.6,
  stretch: 0.5,
  press: 0.5,
  grabRadius: 70,
  shadow: 0.5,
  intro: true,
};

// --- Cipher Reveal (free React Bits "DecryptedText" port) ---
// The hero name headline decodes out of scrambled glyphs when it scrolls
// into view. Like Elastic Mesh it targets the hero NAME text; when both are
// enabled Elastic Mesh wins (the scramble never renders over the canvas).
export type CipherRevealDirection = 'start' | 'end' | 'center' | 'random';

export interface CipherRevealEffect {
  enabled: boolean;
  sequential: boolean;             // one letter settles per tick (decoding feel) vs all at once
  revealDirection: CipherRevealDirection; // which end of the name decodes first
  speed: number;                   // ms between scramble ticks
  scrambleColor: string;           // tint of the scrambling glyphs while unresolved
}

export const DEFAULT_CIPHER_REVEAL: CipherRevealEffect = {
  enabled: false,
  sequential: true,
  revealDirection: 'start',
  speed: 45,
  scrambleColor: '#38bdf8',
};

// --- Ghost Type (free React Bits "TextType" port) ---
// The hero name writes itself out character by character with a blinking
// cursor — a key-free take on the Pro "Ghost Type" headline. Third in the
// hero NAME slot priority chain: Elastic Mesh > Cipher Reveal > Ghost Type.
export type GhostTypeCursor = 'character' | 'bar' | 'block' | 'underscore';

export interface GhostTypeEffect {
  enabled: boolean;
  typingSpeed: number;            // ms per character
  cursorStyle: GhostTypeCursor;
}

export const DEFAULT_GHOST_TYPE: GhostTypeEffect = {
  enabled: false,
  typingSpeed: 45,
  cursorStyle: 'bar',
};

// --- Swarm Cursor effect (React Bits SwarmCursor, page-level layer) ---
// A fluid-simulated particle swarm that churns around the cursor across the
// whole page. Unlike the hero-name effects this one is independent of the
// name slot: it overlays the entire preview/exported page. Empty color or
// accentColor means "auto" — near-white on dark themes, near-black on light.
export type SwarmIdle = 'roam' | 'gather' | 'hide';
export type SwarmClickEffect = 'burst' | 'pulse' | 'none';

export type HalftoneMode = 'mono' | 'duotone' | 'color';
export type HalftoneShape = 'dot' | 'ellipse' | 'square' | 'diamond' | 'line' | 'cross';

export interface HalftoneRevealEffect {
  enabled: boolean;
  // Which photos the press paints. Background = the plain single hero image
  // background (same slot as Ripple Distortion / Scroll Expand); Avatar and
  // Gallery photos are painted in place by a shared hover-driven canvas.
  targets: { background: boolean; avatar: boolean; gallery: boolean };
  mode: HalftoneMode;
  shape: HalftoneShape;
  cellSize: number;        // 2-80 px halftone screen spacing
  angle: number;           // screen rotation, degrees
  dotScale: number;        // 0.2-2, scales every mark
  inkColor: string;        // '' = auto (dark ink on light, light ink on dark)
  accentColor: string;     // second ink used in duotone mode
  paperColor: string;      // '' = theme background
  contrast: number;        // tonal contrast before printing
  brightness: number;      // -0.5..0.5
  invert: boolean;         // print a negative
  roughness: number;       // 0-1 ragged ink-spread edges
  misregistration: number; // 0-1 misaligned press offsets
  revealRadius: number;    // px, area around the cursor that shows the photo
  softness: number;        // 0-1 width of the reveal band
  linger: number;          // seconds the trail fades back, 0 = no trail
  reverse: boolean;        // photo first, print wherever the cursor goes
  wander: boolean;         // reveal drifts while the pointer is away
  clickBurst: boolean;     // clicking sends a ring through the print
  intro: boolean;          // dots grow in from the center
}

export const DEFAULT_HALFTONE_REVEAL: HalftoneRevealEffect = {
  enabled: false,
  targets: { background: true, avatar: true, gallery: true },
  mode: 'duotone',
  shape: 'dot',
  cellSize: 6,
  angle: 45,
  dotScale: 1,
  inkColor: '',
  accentColor: '#ff4f2a',
  paperColor: '',
  contrast: 1.1,
  brightness: 0,
  invert: false,
  roughness: 0,
  misregistration: 0,
  revealRadius: 160,
  softness: 0.6,
  linger: 1.2,
  reverse: false,
  wander: false,
  clickBurst: true,
  intro: true,
};

// --- Pixel Swap (React-Bits PixelSwap integration) ---
// Photos swap to an alternate (or an auto-styled variant of themselves) as a
// wave of square pixels. Mirrors the component props in components/core/PixelSwap.
export type PixelSwapPattern =
  | 'pointer'
  | 'random'
  | 'center'
  | 'edges'
  | 'left-to-right'
  | 'right-to-left'
  | 'top-to-bottom'
  | 'bottom-to-top'
  | 'diagonal'
  | 'spiral';

// CSS filter applied to the alternate layer when a photo has no swap image.
export type PixelSwapAutoStyle = 'off' | 'grayscale' | 'sepia' | 'invert' | 'high-contrast';

export interface PixelSwapEffect {
  enabled: boolean;
  targets: { avatar: boolean; gallery: boolean };
  pattern: PixelSwapPattern;
  pixelSize: number;      // 8-160 px pixel edge
  gap: number;            // 0-12 px spacing while pixels grow
  pixelRadius: number;    // 0-50 % corner rounding while growing
  pixelScale: number;     // 0-0.9 pop-in size
  pixelSpin: number;      // -180..180 degrees rotation while growing
  duration: number;       // 0-1500 ms wave travel time
  pixelDuration: number;  // 60-1200 ms per-pixel grow time
  randomness: number;     // 0-1 noise mixed into the wave order
  bounce: number;         // 0-1 overshoot before settling
  trigger: 'hover' | 'click';
  intro: boolean;         // build the first photo in from pixels on load
  autoStyle: PixelSwapAutoStyle;
}

export const DEFAULT_PIXEL_SWAP: PixelSwapEffect = {
  enabled: false,
  targets: { avatar: true, gallery: true },
  pattern: 'pointer',
  pixelSize: 48,
  gap: 0,
  pixelRadius: 0,
  pixelScale: 0,
  pixelSpin: 0,
  duration: 400,
  pixelDuration: 350,
  randomness: 0.2,
  bounce: 0.3,
  trigger: 'hover',
  intro: true,
  autoStyle: 'grayscale',
};

// --- Cursor Grid (React-Bits CursorGrid integration) ---
// A pointer-reactive grid painted over the whole page: cells light up around
// the cursor and fade, click pulses send rings of lit cells outward. Mirrors
// the component props in components/core/CursorGrid.
export type CursorGridHighlight = 'area' | 'cell';
export type CursorGridStyle = 'lines' | 'dashed' | 'dots' | 'crosses';
export type CursorGridFalloff = 'linear' | 'smooth' | 'sharp';

export interface CursorGridEffect {
  enabled: boolean;
  color: string;            // '' = auto ink from the theme background
  gridColor: string;        // '' = auto ink from the theme background
  gridStyle: CursorGridStyle;
  highlight: CursorGridHighlight;
  falloff: CursorGridFalloff;
  cellSize: number;         // 12-160 px grid cell edge
  radius: number;           // 20-500 px cursor reach (lit area + spotlight)
  lineWidth: number;        // 0.25-4 px grid line width
  cellGap: number;          // 0-20 px inset turning lit cells into tiles
  cellRadius: number;       // 0-40 px corner radius of lit tiles
  holdTime: number;         // 0-2000 ms a cell stays lit before fading
  fadeDuration: number;     // 100-3000 ms fade-out time of a lit cell
  pulseSpeed: number;       // 100-1600 px/s click ring speed
  maxOpacity: number;       // 0-1 brightness of a fully lit cell outline
  fillOpacity: number;      // 0-1 soft fill inside lit cells
  gridOpacity: number;      // 0-1 grid line opacity at rest (0 = only lit cells)
  spotlight: number;        // 0-1 how much grid lines brighten near the cursor
  ambient: number;          // 0-1 random cells glow softly on their own
  edgeFade: number;         // 0-0.5 grid fade toward the container edges
  clickPulse: boolean;
  intro: boolean;           // draw the grid out from the center on mount
}

export const DEFAULT_CURSOR_GRID: CursorGridEffect = {
  enabled: false,
  color: '',
  gridColor: '',
  gridStyle: 'lines',
  highlight: 'area',
  falloff: 'smooth',
  cellSize: 60,
  radius: 140,
  lineWidth: 1,
  cellGap: 0,
  cellRadius: 0,
  holdTime: 400,
  fadeDuration: 800,
  pulseSpeed: 600,
  maxOpacity: 1,
  fillOpacity: 0.06,
  gridOpacity: 0.08,
  spotlight: 0.6,
  ambient: 0,
  edgeFade: 0.2,
  clickPulse: true,
  intro: true,
};

export interface SwarmCursorEffect {
  enabled: boolean;
  count: number;                  // particles, 1..2000
  size: number;                   // px per particle
  spread: number;                 // swarm radius around the cursor, px
  speed: number;                  // liveliness, 0..4
  swirl: number;                  // eddy curl, 0..1
  tail: number;                   // trailing stream length, 0..1
  idle: SwarmIdle;
  clickEffect: SwarmClickEffect;
  color: string;                  // '' = auto from theme
  accentColor: string;            // '' = follow color
  hideCursor: boolean;
}

export const DEFAULT_SWARM_CURSOR: SwarmCursorEffect = {
  enabled: false,
  count: 800,
  size: 2.6,
  spread: 90,
  speed: 1,
  swirl: 0.6,
  tail: 0.5,
  idle: 'roam',
  clickEffect: 'burst',
  color: '',
  accentColor: '',
  hideCursor: false,
};

// --- Target Cursor effect (React Bits TargetCursor, page-level layer) ---
// A bracket reticle trails the pointer and locks its four brackets onto
// gallery photos. Only plain side-by-side gallery tiles are lockable: tiles
// already animated by another photo effect (pixel swap, halftone, electric
// border, tile hover, blur-in, particle intro) or replaced by an alternate
// gallery layout (coverflow, slideshow, deck, expand cards, stagger reveal)
// are deliberately left alone so the reticle never competes with a richer
// animation. Mutually exclusive with Swarm Cursor (enforced in lib/store).
export interface TargetCursorEffect {
  enabled: boolean;
  color: string;                  // '' = auto from theme (contrast with background)
  colorOnTarget: string;          // '' = brackets keep their color while locked
  spinDuration: number;           // seconds per outer-ring revolution; 0 = stopped
  parallax: boolean;              // locked brackets lean toward the pointer
  hideCursor: boolean;            // hide the system cursor while the reticle shows
}

export const DEFAULT_TARGET_CURSOR: TargetCursorEffect = {
  enabled: false,
  color: '',
  colorOnTarget: '',
  spinDuration: 2,
  parallax: true,
  hideCursor: true,
};

// --- Ghost Cursor effect (React Bits GhostCursor, page-level layer) ---
// A plume of smoke trails the pointer, curling with noise, blooming softly
// and fading out once the cursor stops. The canvas covers the whole page;
// the glowing (dark) vs ink (light) theme follows the page background
// automatically. Mutually exclusive with the Swarm and Target cursors —
// only one full-page cursor layer can be active at a time (lib/store).
export interface GhostCursorEffect {
  enabled: boolean;
  color: string;                  // '' = default lilac (#B497CF)
  size: number;                   // ghost size, px (8..200)
  trailLength: number;            // 1..200, how long the smoke lingers
  inertia: number;                // 0..0.99, float lag behind the cursor
  turbulence: number;             // 0..2, how much the smoke swirls
  drift: number;                  // -1..1, rise speed; negative sinks
  clickPuff: boolean;             // clicking releases a puff of smoke
  intro: boolean;                 // ghost floats across once on first paint
}

export const DEFAULT_GHOST_CURSOR: GhostCursorEffect = {
  enabled: false,
  color: '',
  size: 80,
  trailLength: 50,
  inertia: 0.5,
  turbulence: 0.5,
  drift: 0.3,
  clickPuff: true,
  intro: false,
};

// --- Gradual Blur effect (React Bits GradualBlur, page-level overlay) ---
// A glassy blur ramp fixed to one viewport edge that fades content as it
// scrolls past, optionally with a tint wash. Decorative, so it composes
// with the cursor layers instead of competing with them. autoHide fades
// the ramp out once the scroll container reaches the blurred edge, so it
// only shows while there is more content to scroll into.
export type GradualBlurPosition = 'top' | 'bottom' | 'left' | 'right';
export type GradualBlurCurve = 'linear' | 'bezier' | 'ease-in' | 'ease-out' | 'ease-in-out';

export interface GradualBlurEffect {
  enabled: boolean;
  position: GradualBlurPosition;  // edge the blur grows toward
  height: number;                 // px the blur reaches in from the edge
  strength: number;               // blur at the very edge; each step adds ~12px
  layers: number;                 // 1..16 stacked blur layers, more = smoother
  curve: GradualBlurCurve;        // how the blur builds across the ramp
  exponential: boolean;           // double the blur toward the edge (gentle start)
  saturation: number;             // 1..2 glassy color boost toward the edge
  tint: string;                   // '' = transparent; e.g. rgba wash of the background
  autoHide: boolean;              // fade out when the edge is reached while scrolling
}

export const DEFAULT_GRADUAL_BLUR: GradualBlurEffect = {
  enabled: false,
  position: 'bottom',
  height: 96,
  strength: 2,
  layers: 8,
  curve: 'linear',
  exponential: true,
  saturation: 1,
  tint: '',
  autoHide: true,
};

// --- Click Spark (React Bits ClickSpark) — canvas burst on every click ---
export type ClickSparkShape = 'line' | 'streak' | 'dot' | 'star';
export type ClickSparkEasing = 'linear' | 'ease-in' | 'ease-out' | 'ease-in-out' | 'spring';

export interface ClickSparkEffect {
  enabled: boolean;
  /** Spark color; '' auto-selects for the page theme (white on dark, ink on light). */
  color: string;
  /** Look of each spark: short dash, comet with fading tail, dot, or twinkling star. */
  shape: ClickSparkShape;
  /** Sparks per burst (1–32). */
  sparkCount: number;
  /** How far sparks travel from the click, in px. */
  sparkRadius: number;
  /** Burst length in ms. */
  duration: number;
  /** How sparks slow down as they fly out; spring overshoots and settles. */
  easing: ClickSparkEasing;
  /** Soft light around each spark (0–1). */
  glow: number;
  /** Thin ring expanding from the click. */
  ring: boolean;
}

export const DEFAULT_CLICK_SPARK: ClickSparkEffect = {
  enabled: false,
  color: '',
  shape: 'streak',
  sparkCount: 8,
  sparkRadius: 30,
  duration: 500,
  easing: 'ease-out',
  glow: 0.35,
  ring: false,
};

// --- Light Orb (React Bits Strands) — glassy orb of woven light ---
export interface StrandsEffect {
  enabled: boolean;
  scope?: 'page' | 'section';
  /** Rendered size of the orb, in px (fixed, centered overlay). */
  size: number;
  /** Strands inside the bulge of light, 1–3. */
  count: number;
  /** How fast the light turns. 0 holds it still. */
  speed: number;
  /** How tall the arch rises and how deeply the ribbon curves. */
  amplitude: number;
  /** How tightly the ribbon twists along its length. */
  waviness: number;
  /** How lively the light is on its own, 0–1. */
  energy: number;
  /** How thick the edges of the light are. */
  thickness: number;
  /** How wide the ribbon opens, fanning its colors out. */
  spread: number;
  /** Strength of the soft glow around the light. */
  glow: number;
  /** Overall brightness of the light. */
  intensity: number;
  /** Rotates the colors around the color wheel, 0–1. */
  hueShift: number;
  /** Glass orb around the light; off for the light on its own. */
  glass: boolean;
  /** Animates the orb as if hearing someone speak. */
  listening: boolean;
}

export const DEFAULT_STRANDS: StrandsEffect = {
  enabled: false,
  scope: 'page',
  size: 420,
  count: 3,
  speed: 1,
  amplitude: 1,
  waviness: 1,
  energy: 0.65,
  thickness: 1,
  spread: 1,
  glow: 1,
  intensity: 1,
  hueShift: 0,
  glass: true,
  listening: false,
};

// --- Splash Cursor (React-Bits SplashCursor integration) ---
// Fluid-style ink cursor: rainbow strokes, swirl eddies, click splashes.
// A full-page cursor layer, mutually exclusive with Swarm / Target / Ghost.
// NOTE: approximated implementation (see components/core/SplashCursor.jsx).
export type SplashQuality = 'low' | 'medium' | 'high';

export interface SplashCursorEffect {
  enabled: boolean;
  quality: SplashQuality;
  rainbow: boolean;
  colorSpeed: number;
  intensity: number;
  size: number;
  force: number;
  swirl: number;
  trail: number;
  momentum: number;
  shading: number;
  glow: number;
  clickSplash: boolean;
  intro: boolean;
}

export const DEFAULT_SPLASH_CURSOR: SplashCursorEffect = {
  enabled: false,
  quality: 'high',
  rainbow: true,
  colorSpeed: 1,
  intensity: 1,
  size: 1,
  force: 1,
  swirl: 3,
  trail: 1,
  momentum: 1,
  shading: 1,
  glow: 0,
  clickSplash: true,
  intro: true,
};

// --- Sticker Peel (React-Bits StickerPeel integration) ---
// A draggable die-cut sticker floating over the page that peel-curls at the
// corner nearest the cursor and can be dragged and thrown. NOTE: approximated
// implementation (see components/core/StickerPeel.jsx).
export type StickerFinish = 'gloss' | 'matte' | 'holo';

export interface StickerPeelEffect {
  enabled: boolean;
  imageSrc: string;
  width: number;
  rotate: number;
  finish: StickerFinish;
  peelBackHoverPct: number;
  peelBackActivePct: number;
  curlRadius: number;
  backColor: string;
  lightingIntensity: number;
  shadowIntensity: number;
  draggable: boolean;
  followPointer: boolean;
  intro: boolean;
}

export const DEFAULT_STICKER_PEEL: StickerPeelEffect = {
  enabled: false,
  imageSrc: '',
  width: 190,
  rotate: -7,
  finish: 'gloss',
  peelBackHoverPct: 25,
  peelBackActivePct: 40,
  curlRadius: 12,
  backColor: '#d4d4d8',
  lightingIntensity: 0.5,
  shadowIntensity: 0.6,
  draggable: true,
  followPointer: true,
  intro: true,
};

// --- Cubes (React-Bits Cubes integration) ---
// A grid of wireframe-outlined cubes that tilt toward the cursor, spin under
// fast sweeps, drift in a gentle idle wave and flash in rings when clicked.
// Decorative full-page layer that composes freely with every other effect.
// Verbatim vendoring of the upstream component (components/core/Cubes.jsx).
export type CubesEdgeStyle = 'solid' | 'dashed' | 'dotted' | 'none';

export interface CubesEffect {
  enabled: boolean;
  gridSize: number;
  gap: number;
  /** '' = auto (match the page background for the cut-out look). */
  faceColor: string;
  /** '' = auto (ink on light pages, white on dark ones). */
  edgeColor: string;
  edgeWidth: number;
  edgeStyle: CubesEdgeStyle;
  faceOpacity: number;
  shading: number;
  maxAngle: number;
  radius: number;
  speed: number;
  bounce: number;
  brush: number;
  perspective: number;
  autoAnimate: boolean;
  rippleOnClick: boolean;
  /** '' = auto (same as the edge color). */
  rippleColor: string;
  rippleSpeed: number;
  intro: boolean;
}

export const DEFAULT_CUBES: CubesEffect = {
  enabled: false,
  gridSize: 14,
  gap: 0.18,
  faceColor: '',
  edgeColor: '',
  edgeWidth: 1,
  edgeStyle: 'solid',
  faceOpacity: 0.15,
  shading: 0.6,
  maxAngle: 45,
  radius: 3,
  speed: 1,
  bounce: 0.4,
  brush: 1,
  perspective: 0.2,
  autoAnimate: true,
  rippleOnClick: true,
  rippleColor: '',
  rippleSpeed: 1,
  intro: true,
};

// --- MetaBalls (React-Bits MetaBalls integration) ---
// A gooey metaball field: blobs merge and split with neck-snap physics,
// stretch along their motion and jiggle, follow the cursor as a blob of
// their own, and splash outward on click. Decorative full-page layer that
// composes freely with every other effect. Verbatim vendoring of the
// upstream component (components/core/MetaBalls.jsx). Rendered always
// transparent — the black-background mode would cover the page.
export type MetaBallsVariant = 'solid' | 'outline' | 'contour';
export type MetaBallsMotion = 'orbit' | 'drift' | 'lava';

export interface MetaBallsEffect {
  enabled: boolean;
  /** '' = auto (ink on light pages, white on dark ones). */
  color: string;
  /** '' = auto (same as the blob color). */
  cursorBallColor: string;
  variant: MetaBallsVariant;
  motion: MetaBallsMotion;
  speed: number;
  animationSize: number;
  ballCount: number;
  clumpFactor: number;
  gooeyness: number;
  stickiness: number;
  stretch: number;
  wobble: number;
  cursorBallSize: number;
  hoverSmoothness: number;
  clickBurst: boolean;
  lineWidth: number;
  rings: number;
  intro: boolean;
}

export const DEFAULT_METABALLS: MetaBallsEffect = {
  enabled: false,
  color: '',
  cursorBallColor: '',
  variant: 'contour',
  motion: 'orbit',
  speed: 0.3,
  animationSize: 30,
  ballCount: 12,
  clumpFactor: 1,
  gooeyness: 0.5,
  stickiness: 0.5,
  stretch: 0.5,
  wobble: 0.5,
  cursorBallSize: 3,
  hoverSmoothness: 0.1,
  clickBurst: true,
  lineWidth: 1.5,
  rings: 4,
  intro: true,
};

// --- Blob Cursor (React-Bits BlobCursor integration) ---
// A Three.js liquid-metal cursor: a gooey 3D blob with a physics tail that
// follows the pointer, drips on fast moves, splashes on click and takes the
// place of the system cursor. Full-page cursor layer — mutually exclusive
// with Swarm, Target, Ghost and Splash Cursor via the store. Verbatim
// vendoring of the upstream component (components/core/BlobCursor.jsx),
// which requires the `three` dependency.
export type BlobMaterial = 'chrome' | 'jelly' | 'pearl' | 'ink';
export type BlobBlend = 'normal' | 'difference' | 'exclusion' | 'multiply' | 'screen' | 'overlay';

export interface BlobCursorEffect {
  enabled: boolean;
  material: BlobMaterial;
  color: string;
  blend: BlobBlend;
  size: number;
  morph: number;
  morphSpeed: number;
  depth: number;
  trail: number;
  lag: number;
  goo: number;
  stretch: number;
  wobble: number;
  drip: number;
  splash: boolean;
  splashCount: number;
  splashSpeed: number;
  splashSize: number;
  splashGravity: number;
  regrow: number;
  shine: number;
  shadow: boolean;
  hideCursor: boolean;
}

export const DEFAULT_BLOB_CURSOR: BlobCursorEffect = {
  enabled: false,
  material: 'chrome',
  color: '#3B82F6',
  blend: 'normal',
  size: 140,
  morph: 0,
  morphSpeed: 0.4,
  depth: 1,
  trail: 16,
  lag: 0.55,
  goo: 1,
  stretch: 0.6,
  wobble: 1,
  drip: 0,
  splash: true,
  splashCount: 6,
  splashSpeed: 0.5,
  splashSize: 0.5,
  splashGravity: 0,
  regrow: 0.5,
  shine: 1,
  shadow: false,
  hideCursor: true,
};

// --- Star Border CTA (React-Bits StarBorder integration) ---
// A floating call-to-action button with a star of light orbiting its
// border: glowing trail, optional sparkle + stardust, hover lap /
// brighten / reveal behaviors and a click pulse that races light from
// the pressed point. Canvas 2D only — no WebGL needed. Verbatim
// vendoring of the upstream component (components/core/StarBorder.jsx);
// the portfolio-level wrapper renders it as a fixed anchor like the
// Floating CTA effect.
export type StarBorderHover = 'lap' | 'brighten' | 'reveal' | 'none';
export type StarBorderDirection = 'clockwise' | 'counterclockwise';
export type StarBorderPosition = 'bottom-center' | 'bottom-right' | 'bottom-left';

export interface StarBorderEffect {
  enabled: boolean;
  text: string;
  link: string;
  position: StarBorderPosition;
  /** '' = theme default (white on dark, ink on light). */
  color: string;
  /** '' = follow the star color. */
  trailColor: string;
  duration: number;
  direction: StarBorderDirection;
  stars: number;
  trailLength: number;
  thickness: number;
  radius: number;
  glow: number;
  sparkle: boolean;
  hover: StarBorderHover;
  clickPulse: boolean;
  /** '' = theme default. */
  backgroundColor: string;
  /** '' = theme default. */
  textColor: string;
  /** '' = theme default. */
  borderColor: string;
}

export const DEFAULT_STAR_BORDER: StarBorderEffect = {
  enabled: false,
  text: 'Get started',
  link: '#contact',
  position: 'bottom-center',
  color: '',
  trailColor: '',
  duration: 4,
  direction: 'clockwise',
  stars: 1,
  trailLength: 0.3,
  thickness: 1,
  radius: 12,
  glow: 0.6,
  sparkle: false,
  hover: 'lap',
  clickPulse: true,
  backgroundColor: '',
  textColor: '',
  borderColor: '',
};

// --- Specular Button (React-Bits SpecularButton integration) ---
// NOTE: verbatim vendoring of reactbits.dev (components/core/SpecularButton.jsx).
// A glass CTA button whose edge catches a WebGL2 rim light: the light hugs the
// nearest point of the border to the cursor, brightens on approach, flashes on
// press, and can keep circling when idle. Needs WebGL2 - without it the button
// still renders as plain glass, just without the lit edge.
export type SpecularButtonSize = 'sm' | 'md' | 'lg';

export interface SpecularButtonEffect {
  enabled: boolean;
  text: string;
  link: string;
  position: StarBorderPosition;   // same three floating anchors as the other CTAs
  size: SpecularButtonSize;
  radius: number;                 // corner radius px (half the height = pill)
  tint: string;                   // glass body color; '' = theme
  tintOpacity: number;            // 0 clear glass - 1 solid
  blur: number;                   // backdrop blur px
  textColor: string;              // '' = theme
  lineColor: string;              // edge light color; '' = theme
  baseColor: string;              // resting hairline edge color; '' = theme
  intensity: number;              // edge light brightness
  idleIntensity: number;          // 0-1 light level while the cursor is away
  shineSize: number;              // degrees of edge lit at full strength
  shineFade: number;              // degrees the light fades out past that
  thickness: number;              // lit edge width px
  glow: number;                   // soft light around the edge + inside glass
  speed: number;                  // circles/sec when autoAnimate is on
  followMouse: boolean;
  proximity: number;              // px distance where the light starts tracking
  autoAnimate: boolean;
}

export const DEFAULT_SPECULAR_BUTTON: SpecularButtonEffect = {
  enabled: false,
  text: 'Get started',
  link: '#contact',
  position: 'bottom-center',
  size: 'lg',
  radius: 18,
  tint: '',
  tintOpacity: 0.04,
  blur: 0,
  textColor: '',
  lineColor: '',
  baseColor: '',
  intensity: 1,
  idleIntensity: 0.35,
  shineSize: 10,
  shineFade: 34,
  thickness: 1.2,
  glow: 1,
  speed: 0.35,
  followMouse: true,
  proximity: 250,
  autoAnimate: false,
};

// --- Holo Card (React-Bits HoloCard integration) ---
// A collectible trading-card render of one of your images: a WebGL2 shader
// paints a holographic foil (eight presets) over the artwork, the card
// tilts toward the cursor on springs, light sweeps the foil into rainbow
// bands, the silver border sparkles, and an optional back image lets
// visitors click to flip the card. NOTE: verbatim vendoring of
// reactbits.dev (components/core/HoloCard.jsx); needs WebGL2 - without it
// the card shows the plain image with no foil.
export type HoloPreset =
  | 'bursts'
  | 'stars'
  | 'shards'
  | 'cosmos'
  | 'rainbow'
  | 'swirl'
  | 'glitter'
  | 'gold';

export type HoloCardPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

export interface HoloCardEffect {
  gallery?: boolean;
  enabled: boolean;
  imageSrc: string;
  backImage: string;
  alt: string;
  position: HoloCardPosition;
  preset: HoloPreset;
  foilColor: string;
  intensity: number;
  scale: number;
  edgeSparkle: number;
  frame: number;
  glare: number;
  width: number;
  radius: number;
  tiltMax: number;
  hoverScale: number;
  idle: boolean;
  shadow: boolean;
}

export const DEFAULT_HOLO_CARD: HoloCardEffect = {
  enabled: false,
  imageSrc: '',
  backImage: '',
  alt: '',
  position: 'top-right',
  preset: 'stars',
  foilColor: '#e2e6ec',
  intensity: 0.85,
  scale: 1,
  edgeSparkle: 0.8,
  frame: 4,
  glare: 0.5,
  width: 240,
  radius: 14,
  tiltMax: 14,
  hoverScale: 1.04,
  idle: true,
  shadow: true,
};

// --- Circular Carousel (React-Bits CircularCarousel integration) ---
// The section's gallery photos are re-born as a ring of 3D cards: four
// stage shapes (cylinder/orbit/wheel/panorama), entrance intros, drift or
// step autoplay, grab-and-throw with fling and snap, click-to-front and
// optional captions with a rolling counter. It replaces the photo grid
// while enabled (takes priority over Photo Orbit's grid replacement).
// NOTE: verbatim vendoring of reactbits.dev (components/core/CircularCarousel.jsx).
export type CarouselPreset = 'cylinder' | 'orbit' | 'wheel' | 'panorama';
export type CarouselIntro = 'assemble' | 'rise' | 'spin' | 'none';
export type CarouselAutoplay = 'drift' | 'step' | 'off';

export interface CircularCarouselEffect {
  enabled: boolean;
  preset: CarouselPreset;
  intro: CarouselIntro;
  cardWidth: number;
  aspectRatio: number;
  gap: number;
  maxImages: number;
  autoplay: CarouselAutoplay;
  speed: number;
  interval: number;
  direction: 'left' | 'right';
  draggable: boolean;
  momentum: number;
  snap: boolean;
  pauseOnHover: boolean;
  focusOnClick: boolean;
  parallax: number;
  stretch: number;
  depthFade: number;
  fadeColor: string; // '' = match the page background automatically
  innerShade: number;
  cornerRadius: number;
  captions: boolean;
  height: number;
}

export const DEFAULT_CIRCULAR_CAROUSEL: CircularCarouselEffect = {
  enabled: false,
  preset: 'cylinder',
  intro: 'rise',
  cardWidth: 200,
  aspectRatio: 1,
  gap: 25,
  maxImages: 10,
  autoplay: 'drift',
  speed: 14,
  interval: 3,
  direction: 'left',
  draggable: true,
  momentum: 0.6,
  snap: true,
  pauseOnHover: true,
  focusOnClick: true,
  parallax: 0.3,
  stretch: 0.5,
  depthFade: 0.55,
  fadeColor: '',
  innerShade: 0.6,
  cornerRadius: 12,
  captions: true,
  height: 460,
};

// --- Flex Carousel (React-Bits FlexCarousel integration) ---
// NOTE: verbatim vendoring of reactbits.dev (components/core/FlexCarousel.jsx).
// The gallery photos form a horizontal row that flexes as it passes an
// invisible WebGL "glass lens": the bend, curl and rainbow dispersion only
// appear where the lens edge crosses the images. Requires WebGL2 (ogl).
export type FlexPreset = 'liquid' | 'ribbon' | 'vortex' | 'arch';
export type FlexIntro = 'rise' | 'bloom' | 'spin' | 'deal' | 'none';
export type FlexFit = 'natural' | 'portrait' | 'square' | 'landscape';

export interface FlexCarouselEffect {
  enabled: boolean;
  preset: FlexPreset;
  intro: FlexIntro;
  fit: FlexFit;
  height: number;          // stage height in px (cardHeight is a fraction of it)
  cardHeight: number;      // 0.05-1 fraction of stage height
  gap: number;             // px between cards
  radius: number;          // card corner radius in px
  squeeze: number;         // 0-1 shrink while the row moves fast
  maxImages: number;       // cap on gallery photos used (component needs >= 2)
  autoplay: boolean;
  interval: number;        // seconds between autoplay steps
  focusOnClick: boolean;   // click centers + opens the card (and the lightbox)
  captions: boolean;       // centered title above the row + counter below
  captureWheel: boolean;   // vertical mouse wheel scrolls the row
  followCursor: boolean;   // lens drifts after the cursor like a loupe
  advancedLens: boolean;   // when true the four lens sliders below override the preset
  bend: number;            // 0-1 how far the row flexes at the lens edge
  tilt: number;            // 0-90 deg rotation of the lens
  reach: number;           // 0.05-1 width of the curved lens edge
  dispersion: number;      // 0-1.5 rainbow splitting at the bend
}

export const DEFAULT_FLEX_CAROUSEL: FlexCarouselEffect = {
  enabled: false,
  preset: 'liquid',
  intro: 'rise',
  fit: 'natural',
  height: 420,
  cardHeight: 0.5,
  gap: 12,
  radius: 0,
  squeeze: 0.2,
  maxImages: 12,
  autoplay: false,
  interval: 4,
  focusOnClick: true,
  captions: true,
  captureWheel: true,
  followCursor: false,
  advancedLens: false,
  bend: 0.34,
  tilt: 0,
  reach: 0.35,
  dispersion: 0.4,
};

// --- Infinite Spiral (React-Bits InfiniteSpiral integration) ---
// NOTE: verbatim vendoring of reactbits.dev (components/core/InfiniteSpiral.jsx).
// The gallery photos spiral endlessly around a vertical 3D helix: cards rise
// (or fall) through the center of the viewport, nearest cards scale up, far
// ones blur and fade. Pure CSS 3D — no WebGL needed.
export type SpiralAnimationMode = 'auto' | 'drag' | 'scroll' | 'all';
export type SpiralDirection = 'up' | 'down';
export type SpiralImageFit = 'cover' | 'contain';

export interface InfiniteSpiralEffect {
  enabled: boolean;
  animationMode: SpiralAnimationMode; // auto travel, pointer drag, page-scroll control or all
  direction: SpiralDirection;
  speed: number;           // cards per second + scroll sensitivity
  radius: number;          // depth radius of the helix in px
  cardWidth: number;       // px
  cardHeight: number;      // px
  verticalSpacing: number; // px between neighboring cards
  perspective: number;     // CSS perspective px
  cardsPerTurn: number;    // cards per full revolution
  rotation: number;        // global angular offset in deg
  cardTilt: number;        // clockwise card tilt in deg
  cardRadius: number;      // card corner radius in px
  centerScale: number;     // scale multiplier for the centermost cards
  edgeFade: number;        // 0-0.9 fraction of the range used for fading
  edgeBlur: number;        // max blur near the edges in px
  pauseOnHover: boolean;
  imageFit: SpiralImageFit;
  grayscale: number;       // 0-1 grayscale on every photo
  maxImages: number;       // cap on gallery photos used (component needs >= 2)
  height: number;          // stage height in px
}

export const DEFAULT_INFINITE_SPIRAL: InfiniteSpiralEffect = {
  enabled: false,
  animationMode: 'auto',
  direction: 'up',
  speed: 0.55,
  radius: 170,
  cardWidth: 110,
  cardHeight: 130,
  verticalSpacing: 60,
  perspective: 1000,
  cardsPerTurn: 7,
  rotation: 0,
  cardTilt: 0,
  cardRadius: 10,
  centerScale: 1.2,
  edgeFade: 0.3,
  edgeBlur: 6,
  pauseOnHover: true,
  imageFit: 'cover',
  grayscale: 0,
  maxImages: 14,
  height: 480,
};

// --- Depth Carousel (React-Bits DepthCarousel integration) ---
// NOTE: verbatim vendoring of reactbits.dev (components/core/DepthCarousel.jsx).
// A stack of photo cards receding along a depth rail: the focused card sits
// front, the rest fan out sideways with perspective tilt, brightness falloff
// and blur with depth. GSAP-tweened navigation, drag/wheel/keyboard/autoplay.
export type DepthTiltDirection = 'left' | 'right';

export interface DepthCarouselEffect {
  enabled: boolean;
  cardWidth: number;       // px
  cardHeight: number;      // px
  radius: number;          // card corner radius in px
  tint: string;            // color multiplied over receding cards
  depth: number;           // z distance per card in px
  spread: number;          // lateral offset per card in px
  tilt: number;            // rotateY per receding card in deg
  tiltDirection: DepthTiltDirection;
  perspective: number;     // CSS perspective in px
  visibleCards: number;    // how many cards deep stay visible
  falloff: number;         // brightness/tint ramp per card
  blur: number;            // max blur px on the furthest visible card
  duration: number;        // advance transition in ms
  ease: string;            // GSAP ease name
  autoplay: boolean;
  autoplayDelay: number;   // ms between auto-advances
  loop: boolean;
  showControls: boolean;
  showIndicators: boolean;
  maxImages: number;       // cap on gallery photos used (component needs >= 2)
  height: number;          // stage height in px
}

export const DEFAULT_DEPTH_CAROUSEL: DepthCarouselEffect = {
  enabled: false,
  cardWidth: 260,
  cardHeight: 330,
  radius: 18,
  tint: '#05060a',
  depth: 220,
  spread: 90,
  tilt: 22,
  tiltDirection: 'right',
  perspective: 1400,
  visibleCards: 4,
  falloff: 0.2,
  blur: 6,
  duration: 700,
  ease: 'power3.out',
  autoplay: false,
  autoplayDelay: 3200,
  loop: true,
  showControls: true,
  showIndicators: true,
  maxImages: 10,
  height: 460,
};

// --- Accordion Gallery (React-Bits AccordionGallery integration) ---
// NOTE: verbatim vendoring of reactbits.dev (components/core/AccordionGallery.jsx).
// A row (or column) of photo panels that expand like an accordion: the active
// panel glides open with 3D tilt easing flat, a caption bar + label reveal,
// parallax drift on the imagery, and grayscale collapsed panels. GSAP-driven.
export type AccordionTrigger = 'hover' | 'click';
export type AccordionOrientation = 'horizontal' | 'vertical';

export interface AccordionGalleryEffect {
  enabled: boolean;
  defaultIndex: number;    // panel expanded on load (clamped to photo count)
  accentColor: string;     // caption accent bar + focus ring color
  overlayColor: string;    // bottom gradient + collapsed-panel dim color
  textColor: string;       // caption text color
  grayscale: boolean;      // desaturate collapsed panels
  showLabels: boolean;     // reveal captions on the expanded panel
  duration: number;        // expand/collapse transition in seconds
  ease: string;            // GSAP ease name
  parallax: number;        // internal image drift strength (0 disables)
  tilt: number;            // 3D rotation deg on collapsed panels
  stagger: number;         // bar-then-text caption reveal delay in seconds
  trigger: AccordionTrigger;
  height: number;          // row height in px (column width basis when vertical)
  gap: number;             // px between panels
  radius: number;          // panel corner radius in px
  expandRatio: number;     // 0.2-0.9 fraction of the row the open panel takes
  orientation: AccordionOrientation;
  maxImages: number;       // cap on gallery photos used (component needs >= 2)
}

export const DEFAULT_ACCORDION_GALLERY: AccordionGalleryEffect = {
  enabled: false,
  defaultIndex: 2,
  accentColor: '#ffffff',
  overlayColor: '#060010',
  textColor: '#ffffff',
  grayscale: true,
  showLabels: true,
  duration: 0.6,
  ease: 'power3.out',
  parallax: 0.5,
  tilt: 8,
  stagger: 0.06,
  trigger: 'hover',
  height: 460,
  gap: 10,
  radius: 16,
  expandRatio: 0.52,
  orientation: 'horizontal',
  maxImages: 6,
};

// --- Scroll Stack Effect (React Bits ScrollStack) ---
// Photo cards scroll up and pin into a pile — each buried card shrinks,
// dims, blurs and leans back as newer cards land on top. Runs inside its
// own scroll region (contained mode) so multiple stacks never fight over
// the page scroll; the wheel hands back to the page once the pile is done.
export interface ScrollStackEffect {
  enabled: boolean;
  /** Gap in px between cards before they stack. */
  itemDistance: number;
  /** How far px each card rests below the one before it in the pile. */
  itemStackDistance: number;
  /** Where the pile pins from the top of the stage, in % of stage height. */
  stackPosition: number;
  /** Shrink per buried card (0.05 = 5%). */
  itemScale: number;
  /** Floor for how small buried cards can get (0.8 = 80%). */
  baseScale: number;
  /** Darkening per buried card, 0-1. */
  dimAmount: number;
  /** Blur px added per buried card. */
  blurAmount: number;
  /** Backward 3D lean in degrees for buried cards. */
  tiltAmount: number;
  /** Alternating left/right rotation in degrees for buried cards. */
  rotationAmount: number;
  /** Px of scrolling the finished pile stays pinned before scrolling away. */
  holdDistance: number;
  /** Glide wheel scrolling inside the stage smoothly. */
  smoothScroll: boolean;
  /** Snap to the nearest card when scrolling stops. */
  snap: boolean;
  /** Photo cards in the stack. */
  maxImages: number;
  /** Card height in px. */
  cardHeight: number;
  /** Card corner radius in px. */
  cardRadius: number;
  /** Scroll region height in px. */
  stageHeight: number;
}

export const DEFAULT_SCROLL_STACK: ScrollStackEffect = {
  enabled: false,
  itemDistance: 100,
  itemStackDistance: 24,
  stackPosition: 15,
  itemScale: 0.05,
  baseScale: 0.8,
  dimAmount: 0.2,
  blurAmount: 0,
  tiltAmount: 0,
  rotationAmount: 0,
  holdDistance: 200,
  smoothScroll: true,
  snap: false,
  maxImages: 6,
  cardHeight: 320,
  cardRadius: 20,
  stageHeight: 480
};

// --- Fade Content (React-Bits FadeContent integration) ---
// Section-level scroll-driven entrances: content fades in as it enters the
// viewport, optionally out of focus, out of gray, through noise grain,
// drifting mist, or block by block. Mirrors the component props in
// components/core/FadeContent. All time values are seconds.
export type FadeContentEffectKind = 'fade' | 'focus' | 'develop' | 'dissolve' | 'mist' | 'pixel';
export type FadeContentStaggerFrom = 'start' | 'end' | 'center' | 'edges' | 'random';

export interface FadeContentEffect {
  enabled: boolean;
  effect: FadeContentEffectKind;
  blur: number;              // 0-20 px starting blur (0 = off)
  duration: number;          // 0.2-6 s fade length
  ease: string;              // GSAP ease name, e.g. 'power2.out'
  delay: number;             // 0-3 s wait before the fade starts
  threshold: number;         // 0-1 viewport depth before the fade starts
  initialOpacity: number;    // 0-1 opacity the content starts from
  stagger: number;           // 0-0.5 s between children (0 = fade as one)
  staggerFrom: FadeContentStaggerFrom;
  trigger: 'scroll' | 'mount';
  once: boolean;             // stay shown after the first reveal
  exit: boolean;             // fade back out when scrolled off the top
  scrub: number;             // 0 = play; > 0 ties the fade to scroll, value = smoothing s
  disappearAfter: number;    // 0 = keep shown; else fade out this many s after appearing
  disappearDuration: number; // 0.1-2 s fade-out length
  disappearEase: string;     // GSAP ease for the fade out
}

export const DEFAULT_FADE_CONTENT: FadeContentEffect = {
  enabled: false,
  effect: 'fade',
  blur: 0,
  duration: 1,
  ease: 'power2.out',
  delay: 0,
  threshold: 0.1,
  initialOpacity: 0,
  stagger: 0,
  staggerFrom: 'start',
  trigger: 'scroll',
  once: true,
  exit: false,
  scrub: 0,
  disappearAfter: 0,
  disappearDuration: 0.5,
  disappearEase: 'power2.in',
};

// --- Electric Border (React-Bits ElectricBorder integration) ---
// Crackling current frames a photo: lightning strands crawl along the edges,
// sparks leap off the border, the current surges near the cursor and clicks
// send a jolt racing around the frame. Mirrors the component props in
// components/core/ElectricBorder. Each framed photo owns a WebGL2 canvas, so
// the gallery target is opt-in: framing many photos at once is GPU-heavy.
export type ElectricBorderTheme = 'auto' | 'dark' | 'light';

export interface ElectricBorderEffect {
  enabled: boolean;
  targets: { avatar: boolean; gallery: boolean };
  color: string;         // strand color; '' falls back to the cyan default
  glowColor: string;     // glow color; '' follows color
  theme: ElectricBorderTheme; // auto derives from the page background
  speed: number;         // 0-3 current speed
  chaos: number;         // 0-2 strand jaggedness
  spread: number;        // 0-2 how far strands wander from the edge
  thickness: number;     // 0.25-6 px strand thickness
  strands: number;       // 1-6 strands along the edge
  glow: number;          // 0-3 glow strength
  intensity: number;     // 0-3 overall brightness
  arcs: number;          // 0-3 how often sparks leap off (0 = off)
  flicker: number;       // 0-1 flicker amount
  borderRadius: number;  // -1 follows the photo's own corners, else px
  offset: number;        // -20..40 px border moved outward/inward
  intro: boolean;        // race the current around the edge on mount
  interactive: boolean;  // cursor surge + click jolts
  cursorRadius: number;  // 20-300 px surge area around the cursor
}

// --- Photo Orbit (React-Bits OrbitImages) ---
export type OrbitShape =
  | 'ellipse'
  | 'circle'
  | 'square'
  | 'rectangle'
  | 'triangle'
  | 'star'
  | 'heart'
  | 'infinity'
  | 'wave';

export interface OrbitImagesEffect {
  enabled: boolean;
  targets: { avatar: boolean; gallery: boolean };  // orbit around the hero avatar / replace the photo grid
  shape: OrbitShape;
  radiusX: number;       // 80-700 horizontal radius (ellipse/rectangle/infinity/wave)
  radiusY: number;       // 30-500 vertical radius (ellipse/rectangle/infinity/wave)
  radius: number;        // 40-500 radius (circle/square/triangle/star/heart)
  rotation: number;      // -180..180 deg tilt of the whole path
  duration: number;      // 5-120 seconds per lap
  itemSize: number;      // 24-200 orbiting photo size
  direction: 'normal' | 'reverse';
  fill: boolean;         // spread evenly around the path (off: single train)
  depth: number;         // 0-1 back/front scale + dim + pass behind the avatar
  itemRadius: number;    // 0-100 photo corner radius (half itemSize = circle)
  shadow: number;        // 0-1 soft shadow under each photo
  hoverScale: number;    // 1-1.5 grow on hover
  hoverSpeed: number;    // 0-1 speed while hovered (0 pauses)
  draggable: boolean;    // drag/swipe to spin + fling
  clickToFront: boolean; // clicking a photo glides it to the front
  intro: boolean;        // fan out from the front when first in view
  paused: boolean;       // stop the orbit (dragging still works)
  easing: 'linear' | 'easeIn' | 'easeOut' | 'easeInOut';
  showPath: boolean;     // draw the orbit line
  pathColor: string;     // orbit line color
  pathWidth: number;     // 0-10 px line width
  pathDash: number;      // 0-40 dash length (0 = solid)
  maxImages: number;     // 1-20 photos used from the section gallery
}

export const DEFAULT_ORBIT_IMAGES: OrbitImagesEffect = {
  enabled: false,
  targets: { avatar: true, gallery: true },
  shape: 'ellipse',
  radiusX: 340,
  radiusY: 110,
  radius: 170,
  rotation: -8,
  duration: 30,
  itemSize: 88,
  direction: 'normal',
  fill: true,
  depth: 0.6,
  itemRadius: 12,
  shadow: 0.3,
  hoverScale: 1.08,
  hoverSpeed: 0.3,
  draggable: true,
  clickToFront: true,
  intro: true,
  paused: false,
  easing: 'linear',
  showPath: false,
  pathColor: 'rgba(128,128,128,0.35)',
  pathWidth: 2,
  pathDash: 0,
  maxImages: 8,
};

export const DEFAULT_ELECTRIC_BORDER: ElectricBorderEffect = {
  enabled: false,
  targets: { avatar: true, gallery: false },
  color: '#7df9ff',
  glowColor: '',
  theme: 'auto',
  speed: 1,
  chaos: 0.5,
  spread: 0.6,
  thickness: 1.5,
  strands: 3,
  glow: 0.6,
  intensity: 0.8,
  arcs: 1,
  flicker: 0.5,
  borderRadius: -1,
  offset: 0,
  intro: true,
  interactive: true,
  cursorRadius: 90,
};

export interface AnimatedContentEffect {
  enabled: boolean;
  distance: number;
  duration: number;
  direction: 'vertical' | 'horizontal';
}
export const DEFAULT_ANIMATED_CONTENT: AnimatedContentEffect = { enabled: false, distance: 100, duration: 0.8, direction: 'vertical' };

export interface PixelTransitionEffect { enabled: boolean; color: string; trigger: 'hover' | 'click'; }
export const DEFAULT_PIXEL_TRANSITION: PixelTransitionEffect = { enabled: false, color: '#ffffff', trigger: 'hover' };
export interface ElectricTextEffect { enabled: boolean; color: string; fields: ('name' | 'title' | 'subtitle' | 'bio')[]; }
export const DEFAULT_ELECTRIC_TEXT: ElectricTextEffect = { enabled: false, color: '#7df9ff', fields: ['name'] };
export interface LogoLoopEffect { enabled: boolean; speed: number; direction: 'left' | 'right'; }
export const DEFAULT_LOGO_LOOP: LogoLoopEffect = { enabled: false, speed: 100, direction: 'left' };

export interface ShapeBlurEffect { enabled: boolean; color: string; shape: 'rect' | 'circle' | 'polygon' | 'star'; }
export const DEFAULT_SHAPE_BLUR: ShapeBlurEffect = { enabled: false, color: '#ffffff', shape: 'rect' };

export interface MorphSliderEffect { enabled: boolean; transition: 'melt' | 'ripple' | 'shear' | 'swirl'; autoplay: boolean; }
export const DEFAULT_MORPH_SLIDER: MorphSliderEffect = { enabled: false, transition: 'melt', autoplay: true };
export interface DriftWallEffect { enabled: boolean; speed: number; }
export const DEFAULT_DRIFT_WALL: DriftWallEffect = { enabled: false, speed: 42 };

export interface MagicBentoEffect { enabled: boolean; glowColor: string; }
export const DEFAULT_MAGIC_BENTO: MagicBentoEffect = { enabled: false, glowColor: '#aeeed3' };

export interface CardNavEffect { enabled: boolean; cardEffect: 'rise' | 'unfold' | 'fade'; }
export const DEFAULT_CARD_NAV: CardNavEffect = { enabled: false, cardEffect: 'rise' };
export interface PhotoStackEffect { enabled: boolean; layout: 'fan' | 'cascade' | 'deck' | 'pile'; }
export const DEFAULT_PHOTO_STACK: PhotoStackEffect = { enabled: false, layout: 'fan' };
export interface PillNavEffect {
  enabled: boolean;
  layout: 'split' | 'joined';
  hoverEffect: 'fill' | 'glide' | 'none';
}
export const DEFAULT_PILL_NAV: PillNavEffect = { enabled: false, layout: 'split', hoverEffect: 'fill' };
export interface MasonryEffect { enabled: boolean; hoverEffect: 'zoom' | 'lift' | 'tilt' | 'none'; captions: 'hover' | 'always' | 'none'; }
export const DEFAULT_MASONRY: MasonryEffect = { enabled: false, hoverEffect: 'zoom', captions: 'hover' };
export interface GlassSurfaceEffect { enabled: boolean; backgroundOpacity: number; }
export const DEFAULT_GLASS_SURFACE: GlassSurfaceEffect = { enabled: false, backgroundOpacity: 0.12 };
export interface ChromaGridEffect { enabled: boolean; reveal: 'spotlight' | 'card'; accentColor: string; }
export const DEFAULT_CHROMA_GRID: ChromaGridEffect = { enabled: false, reveal: 'spotlight', accentColor: '#aeeed3' };
export interface FolderEffect { enabled: boolean; color: string; mode: 'flap' | 'book'; }
export const DEFAULT_FOLDER: FolderEffect = { enabled: false, color: '#3d8bff', mode: 'flap' };
export interface StaggeredMenuEffect { enabled: boolean; position: 'left' | 'right'; }
export const DEFAULT_STAGGERED_MENU: StaggeredMenuEffect = { enabled: false, position: 'right' };
export interface ModelBackgroundEffect { enabled: boolean; url: string; autoRotate: boolean; }
export const DEFAULT_MODEL_BACKGROUND: ModelBackgroundEffect = { enabled: false, url: '', autoRotate: true };
export interface PortfolioEffects {
  noiseBackground?: { enabled: boolean; speed: number; grain: number };
  wavyBackground?: { enabled: boolean; speed: "slow" | "fast" };
  vortex?: { enabled: boolean; speed: number };
  hoverVideoPlayer?: { enabled: boolean };
  haloInput?: { enabled: boolean };
  hyperspeed?: { enabled: boolean; color: string };
  galaxy?: { enabled: boolean; color: string };
  lightRays?: { enabled: boolean; color: string; origin: 'top-center' | 'top-left' | 'top-right' | 'left' | 'right' | 'bottom-center' | 'bottom-left' | 'bottom-right' };
  sideRays?: { enabled: boolean; color1: string; color2: string };
  ghostFibers?: { enabled: boolean; color: string };
  paperCrumpleText?: { enabled: boolean; fields: ('name' | 'title' | 'subtitle' | 'bio')[] };
  decayCard?: { enabled: boolean };
  borderGlow?: { enabled: boolean };
  modelBackground?: ModelBackgroundEffect;
  folder?: FolderEffect;
  staggeredMenu?: StaggeredMenuEffect;
  chromaGrid?: ChromaGridEffect;
  masonry?: MasonryEffect;
  glassSurface?: GlassSurfaceEffect;
  pillNav?: PillNavEffect;
  cardNav?: CardNavEffect;
  photoStack?: PhotoStackEffect;
  magicBento?: MagicBentoEffect;
  morphSlider?: MorphSliderEffect;
  driftWall?: DriftWallEffect;
  mouseColorShift: MouseColorShiftEffect;
  splashButton: SplashButtonEffect;
  colorRibbon: ColorRibbonEffect;
  // Optional so portfolios saved before this effect existed stay valid.
  rippleDistortion?: RippleDistortionEffect;
  scrollExpand?: ScrollExpandEffect;
  elasticMesh?: ElasticMeshEffect;
  cipherReveal?: CipherRevealEffect;
  ghostType?: GhostTypeEffect;
  swarmCursor?: SwarmCursorEffect;
  halftoneReveal?: HalftoneRevealEffect;
  pixelSwap?: PixelSwapEffect;
  cursorGrid?: CursorGridEffect;
  fadeContent?: FadeContentEffect;
  animatedContent?: AnimatedContentEffect;
  pixelTransition?: PixelTransitionEffect;
  electricText?: ElectricTextEffect;
  logoLoop?: LogoLoopEffect;
  shapeBlur?: ShapeBlurEffect;
  electricBorder?: ElectricBorderEffect;
  orbitImages?: OrbitImagesEffect;
  targetCursor?: TargetCursorEffect;
  ghostCursor?: GhostCursorEffect;
  gradualBlur?: GradualBlurEffect;
  clickSpark?: ClickSparkEffect;
  strands?: StrandsEffect;
  splashCursor?: SplashCursorEffect;
  stickerPeel?: StickerPeelEffect;
  cubes?: CubesEffect;
  metaBalls?: MetaBallsEffect;
  blobCursor?: BlobCursorEffect;
  starBorder?: StarBorderEffect;
  specularButton?: SpecularButtonEffect;
  holoCard?: HoloCardEffect;
  circularCarousel?: CircularCarouselEffect;
  flexCarousel?: FlexCarouselEffect;
  infiniteSpiral?: InfiniteSpiralEffect;
  depthCarousel?: DepthCarouselEffect;
  accordionGallery?: AccordionGalleryEffect;
  scrollStack?: ScrollStackEffect;
}

// --- Motion settings (builder preview + exported sites) ---
// Portfolio-level motion settings. Unset fields keep the code defaults.
export interface MotionSettings {
  // Global kill switch: false disables every motion feature.
  enabled?: boolean;
  // Springy press-down on every site button/CTA. Opt-in; true enables.
  // Respects the enabled kill switch and reduced motion.
  buttonPress?: boolean;
  // Opt-in: double-tap a gallery or project photo for a heart burst.
  doubleTapHeart?: boolean;
  // Opt-in: the navigation bar slides out of view while the visitor scrolls down, and returns on scroll up.
  headerHideOnScroll?: boolean;
  // Opt-in: the builder's top bar collapses while the Preview is scrolled down, and returns on scroll up.
  builderBarHideOnScroll?: boolean;
  // Starting like count shown on photo like bars. The site has no shared database,
  // so this is the owner's number; a visitor's own like adds one.
  doubleTapLikeBase?: number;
}

// Portfolio Data
export interface PortfolioData {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  sections: PortfolioSection[];
  theme: Theme;
  metadata: {
    title: string;
    description: string;
    favicon?: string;
  };
  navbar: NavbarConfig;
  availability: AvailabilityConfig;
  darkMode: DarkModeConfig;
  customCSS?: string;
  // Layout mode configuration
  layoutMode: LayoutMode;
  simpleLayout?: SimpleLayoutConfig;
  // Interactive effects
  effects?: PortfolioEffects;
  // Scroll-reveal motion defaults for sections without their own setting.
  motion?: MotionSettings;
}

// Template Types
export interface Template {
  id: string;
  name: string;
  description: string;
  preview: string;
  theme: Theme;
  defaultSections: PortfolioSection[];
  // Optional per-template navigation and motion. Unset fields keep the builder defaults.
  navbar?: Partial<NavbarConfig>;
  effects?: PortfolioEffects;
  // Optional structural layout: 'simple' draws a left sidebar with the profile block.
  layoutMode?: LayoutMode;
  simpleLayout?: Partial<SimpleLayoutConfig>;
}
