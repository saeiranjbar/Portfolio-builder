import { silkExportHTML } from './silk-export';
import { PortfolioData, PortfolioSection, HeroSection, AboutSection, ElasticMeshEffect, DEFAULT_HALFTONE_REVEAL, DEFAULT_PIXEL_SWAP, DEFAULT_CURSOR_GRID, DEFAULT_FADE_CONTENT, DEFAULT_ELECTRIC_BORDER, DEFAULT_ORBIT_IMAGES, type PixelSwapEffect, type ElectricBorderEffect, type OrbitImagesEffect } from './types';
import { safeHref, safeEmbedUrl } from './safe-url';
import { resolveTheme } from './dark-theme';
import { getPageBackgroundScenes, getPageBackgroundMode, getPageBackgroundTransition, getPageBackgroundInterval, getSceneStartPcts } from './page-background';
import { getFlowBlocks, sectionForFlowBlock, type FlowBlock } from './flow-layout';
import { availableFonts } from './templates';
import { pdfHeight, pdfSource, pdfWidth } from './hero-pdf';
import { buttonPressEnabled, buttonPressCSS } from './motion';
import { VERTEX as HT_VERTEX_SHADER, MASK as HT_MASK_SHADER, VIEW as HT_VIEW_SHADER, HALFTONE_MODES, HALFTONE_SHAPES } from '../components/builder/effects/halftoneEngine';

// Build a Google Fonts URL that loads all available fonts
function buildGoogleFontsUrl(): string {
  const fontFamilies = availableFonts
    .filter(f => !f.includes(',')) // skip font stacks like "Inter, Helvetica..."
    .map(f => `family=${f.replace(/ /g, '+')}:wght@400;500;600;700`);
  return `https://fonts.googleapis.com/css2?${fontFamilies.join('&')}&display=swap`;
}

// A "switching" page background (the background reel): several full-page clips
// stacked in a fixed backdrop that cross-fade into each other — either as the
// visitor scrolls (a clip with data-pb-start-px takes over when the viewport top
// reaches that Y; the rest split the page into bands starting at data-pb-start)
// or on a timer. Rendered at z-index:-1 so it sits above the body colour and
// below the <main> content, exactly like the preview backdrop does.
function generatePageBackgroundHTML(heroSection: HeroSection | undefined): string {
  const scenes = getPageBackgroundScenes(heroSection);
  if (scenes.length < 2) return '';
  const transition = getPageBackgroundTransition(heroSection);
  const interval = getPageBackgroundInterval(heroSection);
  const advance = heroSection?.backgroundAdvance === 'timer' ? 'timer' : 'scroll';
  const starts = getSceneStartPcts(scenes);
  const layers = scenes.map((scene, index) => {
    const media = scene.type === 'video'
      ? `<video src="${scene.value}" muted loop playsinline disablepictureinpicture preload="metadata"${index === 0 ? ' autoplay' : ''} style="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;"></video>`
      : '';
    const image = scene.type === 'image' ? `background-image:url('${scene.value}');` : '';
    const overlay = scene.overlayOpacity
      ? `<div style="position:absolute;left:0;top:0;width:100%;height:100%;background:rgba(0,0,0,${scene.overlayOpacity / 100});"></div>`
      : '';
    // A pinned switch point is an absolute Y in page pixels — the clip takes over
    // once the top of the viewport reaches it. Unpinned clips use their band.
    const pinnedY = typeof scene.startY === 'number' && Number.isFinite(scene.startY)
      ? ` data-pb-start-px="${Math.max(0, Math.round(scene.startY))}"`
      : '';
    return `<div class="pb-scene${index === 0 ? ' pb-active' : ''}" data-pb-start="${starts[index]}"${pinnedY} style="${image}">${media}${overlay}</div>`;
  }).join('\n    ');

  return `<style>
    .pb-reel { position: fixed; left: 0; top: 0; width: 100%; height: 100%; overflow: hidden; z-index: -1; pointer-events: none; background: #000; }
    .pb-scene { position: absolute; left: 0; top: 0; width: 100%; height: 100%; opacity: 0; transition: opacity ${transition}ms ease-in-out; background-color: #000; background-size: cover; background-position: center; background-repeat: no-repeat; }
    .pb-scene.pb-active { opacity: 1; }
  </style>
  <div class="pb-reel" aria-hidden="true">
    ${layers}
  </div>
  <script>
    (function () {
      var reel = document.querySelector('.pb-reel');
      if (!reel) return;
      var scenes = Array.prototype.slice.call(reel.querySelectorAll('.pb-scene'));
      if (scenes.length < 2) return;
      function apply(index) {
        for (var position = 0; position < scenes.length; position++) {
          var scene = scenes[position];
          var on = position === index;
          if (scene.className.indexOf('pb-active') >= 0 !== on) {
            scene.className = on ? scene.className + ' pb-active' : scene.className.replace(' pb-active', '');
          }
          var video = scene.querySelector('video');
          if (!video) continue;
          if (on) { if (video.play) { var playing = video.play(); if (playing && playing.catch) playing.catch(function () {}); } }
          else if (video.pause) { video.pause(); }
        }
      }
      if ('${advance}' === 'timer') {
        var index = 0;
        apply(0);
        setInterval(function () { index = (index + 1) % scenes.length; apply(index); }, ${interval * 1000});
        return;
      }
      function update() {
        var range = document.documentElement.scrollHeight - window.innerHeight;
        var y = window.scrollY || document.documentElement.scrollTop || 0;
        var progress = range > 4 ? (y / range) * 100 : 0;
        var active = 0;
        for (var i = 0; i < scenes.length; i++) {
          var pinnedY = scenes[i].getAttribute('data-pb-start-px');
          var reached = pinnedY !== null ? y >= parseFloat(pinnedY) : progress >= parseFloat(scenes[i].getAttribute('data-pb-start') || '0');
          if (reached) { active = i; } else { break; }
        }
        apply(active);
      }
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update);
      update();
    })();
  </script>`;
}

export function generateHTML(portfolio: PortfolioData): string {
  // Dark mode is applied here as well, so the exported page matches the preview.
  const theme = resolveTheme(portfolio.theme, portfolio.darkMode);
  // Photos the Halftone Reveal runtime script should paint (see halftoneImgAttr).
  const halftoneSetting = portfolio.effects?.halftoneReveal;
  halftoneExportTargets = halftoneSetting?.enabled ? { ...DEFAULT_HALFTONE_REVEAL.targets, ...(halftoneSetting.targets || {}) } : null;
  // Photos the Pixel Swap runtime script should wrap (see pixelSwapImgAttr).
  // Photos the Pixel Swap runtime script should wrap (see pixelSwapImgAttr).
  const pixelSwapSetting = portfolio.effects?.pixelSwap;
  pixelSwapPress = pixelSwapSetting?.enabled ? { ...DEFAULT_PIXEL_SWAP, ...pixelSwapSetting, targets: { ...DEFAULT_PIXEL_SWAP.targets, ...(pixelSwapSetting.targets || {}) } } : null;
  // Photos the Electric Border runtime script should frame (see electricBorderImgAttr).
  const electricBorderSetting = portfolio.effects?.electricBorder;
  electricBorderSettings = electricBorderSetting?.enabled ? { ...DEFAULT_ELECTRIC_BORDER, ...electricBorderSetting, targets: { ...DEFAULT_ELECTRIC_BORDER.targets, ...(electricBorderSetting.targets || {}) } } : null;
  // Avatar the Photo Orbit runtime script should wrap (see orbitStageAttr).
  const orbitSetting = portfolio.effects?.orbitImages;
  orbitStageSettings = orbitSetting?.enabled ? { ...DEFAULT_ORBIT_IMAGES, ...orbitSetting, targets: { ...DEFAULT_ORBIT_IMAGES.targets, ...(orbitSetting.targets || {}) } } : null;
  
  const renderSectionHTML = (section: PortfolioSection): string => {
    switch (section.type) {

      case 'hero':
        return generateHeroSection(section, theme, elasticMeshSettings(portfolio));
      case 'about':
        return generateAboutSection(section, theme);
      case 'projects':
        return generateProjectsSection(section, theme);
      case 'skills':
        return generateSkillsSection(section, theme);
      case 'experience':
        return generateExperienceSection(section, theme);
      case 'education':
        return generateEducationSection(section, theme);
      case 'testimonials':
        return generateTestimonialsSection(section, theme);
      case 'contact':
        return generateContactSection(section, theme);
      case 'social':
        return generateSocialSection(section, theme);
      case 'footer':
        return generateFooterSection(section, theme);
      case 'ctaBanner':
        return generateCTABannerSection(section, theme);
      case 'services':
        return generateServicesSection(section, theme);
      case 'process':
        return generateProcessSection(section, theme);
      case 'stats':
        return generateStatsSection(section, theme);
      case 'navbar':
        return generateNavBarSection(section, theme);
      case 'awards':
        return generateAwardsSection(section, theme);
      case 'press':
        return generatePressSection(section, theme);
      case 'certifications':
        return generateCertificationsSection(section, theme);
      case 'blog':
        return generateBlogSection(section, theme);
      case 'faq':
        return generateFAQSection(section, theme);
      case 'newsletter':
        return generateNewsletterSection(section, theme);
      default:
        return '';
    }
  };
  // Sections the Fade Content runtime script should reveal (see generateFadeContentScript).
  const fadeContentOn = !!portfolio.effects?.fadeContent?.enabled;
  const sectionsHTML = getFlowBlocks(portfolio.sections).map(block => {
    const content = block.section.type === 'hero' ? generateFlowHero(block, !!elasticMeshSettings(portfolio), !elasticMeshSettings(portfolio) && !!cipherRevealSettings(portfolio), !elasticMeshSettings(portfolio) && !cipherRevealSettings(portfolio) && !!ghostTypeSettings(portfolio))
      : block.key === 'title' ? `<h2 style="text-align:center;">${escapeFlow('title' in block.section ? block.section.title : '')}</h2>`
      : block.section.type === 'about' ? generateFlowAbout(block)
      : renderSectionHTML({ ...sectionForFlowBlock(block), title: '' } as PortfolioSection).replace(/<h2[^>]*>\s*<\/h2>/g, '');
    return `<div class="flow-component" data-flow-id="${escapeFlow(block.id)}" data-flow-key="${escapeFlow(block.key)}"${fadeContentOn && block.section.type !== 'navbar' ? ' data-fade-content' : ''}>${content}</div>`;
  }).join('\n');



  // Generate interactive effects HTML/JS
  const effectsHTML = generateEffects(portfolio);

  // Single landing background (the hero section holds the project-level
  // background). It is painted ONCE on <body> — cover, no-repeat, spanning the
  // whole document from top to bottom — and the hero blocks themselves stay
  // transparent so there is no second, differently-cropped copy to seam.
  const heroSection = portfolio.sections.find((s) => s.type === 'hero') as HeroSection | undefined;
  // A switching page background ("background reel") paints the page itself, so
  // the single background is skipped entirely and the body keeps a plain backdrop.
  const isSequenceBackground = getPageBackgroundMode(heroSection) === 'sequence';
  const pageBackgroundHTML = isSequenceBackground ? generatePageBackgroundHTML(heroSection) : '';
  const silkHTML = !isSequenceBackground && heroSection?.heroSilk && !heroSection.heroLineSpiral && !heroSection.heroNeonGlyphs && !heroSection.heroHoloMosaic && !heroSection.heroGradientAscii && !heroSection.heroFluxLines && !heroSection.heroAeroShards
    ? silkExportHTML(String(theme.colors.primary || '#7B7481'), String(theme.colors.background || '')) : ''; 
  let landingCSS = '';
  if (isSequenceBackground) {
    landingCSS = 'background: #000;';
  } else if (heroSection?.backgroundType === 'gradient' || heroSection?.backgroundType === 'color') {
    landingCSS = `background: ${heroSection.backgroundValue};`;
  } else if (heroSection?.backgroundType === 'image' && heroSection.backgroundValue) {
    landingCSS = `background-image: url('${heroSection.backgroundValue}'); background-size: cover; background-position: center top; background-repeat: no-repeat;`;
  } else if (heroSection?.backgroundType === 'video') {
    landingCSS = 'background: #000;';
  }
  if (!isSequenceBackground && !portfolio.effects?.scrollExpand?.enabled && heroSection && (heroSection.backgroundType === 'image' || heroSection.backgroundType === 'video') && heroSection.backgroundOverlayOpacity) {
    landingCSS += ` box-shadow: inset 0 0 0 100000px rgba(0,0,0,${heroSection.backgroundOverlayOpacity / 100});`;
  }
  // Scroll Expand takes over the hero image: the body keeps the plain theme
  // backdrop while the scroll-driven frame paints the expansion near the page
  // top with its own gradient scrim, so both the background image and the
  // dimming overlay are suppressed (the frame's <img> is the image).
  const scrollExpandOn = !!portfolio.effects?.scrollExpand?.enabled
    && !portfolio.effects?.rippleDistortion?.enabled
    && heroSection?.backgroundType === 'image' && !!heroSection.backgroundValue
    && !isSequenceBackground && heroSection.backgroundScope !== 'section' && !heroSection.parallaxEnabled;
  if (scrollExpandOn) landingCSS = '';
  const landingVideoHTML = !isSequenceBackground && heroSection?.backgroundType === 'video' && heroSection.backgroundValue
    ? `<div style="position:absolute;left:0;top:0;width:100%;height:100%;overflow:hidden;z-index:0;"><video autoplay muted loop playsinline style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;"><source src="${heroSection.backgroundValue}"></video></div>`
    : '';
  const landingBodyCSS = landingCSS + (landingVideoHTML ? ' position: relative;' : '');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${portfolio.metadata.title}</title>
  <meta name="description" content="${portfolio.metadata.description}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="${buildGoogleFontsUrl()}" rel="stylesheet">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: '${theme.typography.bodyFont}', sans-serif;
      font-size: ${theme.typography.baseSize}px;
      line-height: 1.6;
      color: ${theme.colors.text};
      background-color: ${theme.colors.background};
      ${landingBodyCSS}
    }
    h1, h2, h3, h4, h5, h6 {
      font-family: '${theme.typography.headingFont}', serif;
      font-weight: 700;
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 24px;
    }
    section { padding: 16px 0; }
    .flow-layout { display:flex; flex-direction:column; gap:24px; max-width:1440px; margin:0 auto; padding:32px 16px; }
    .flow-component { width:100%; min-width:0; position:relative; overflow-wrap:anywhere; }
    @media (max-width: 599px) {
      .flow-layout { padding: 16px; }
      .flow-component h1 { font-size: min(2.5rem, 8vw); line-height: 1.2; }
      .flow-component h2 { font-size: min(2rem, 7vw); line-height: 1.25; }
      .flow-component [data-hero-pdf] { width: 100% !important; }
    }
    img {
      max-width: 100%;
      height: auto;
    }
    a {
      color: ${theme.colors.primary};
      text-decoration: none;
    }
    a:hover {
      text-decoration: underline;
    }
    .btn {
      display: inline-block;
      padding: 12px 24px;
      background-color: ${theme.colors.primary};
      color: white;
      border-radius: ${theme.borderRadius}px;
      border: none;
      cursor: pointer;
      font-weight: 500;
      transition: opacity 0.2s;
    }
    .btn:hover {
      opacity: 0.9;
      text-decoration: none;
    }
    ${buttonPressEnabled(portfolio.motion) ? buttonPressCSS() : ''}
  </style>
</head>
<body${buttonPressEnabled(portfolio.motion) ? ' class="pb-press"' : ''}>
${landingVideoHTML}${pageBackgroundHTML}${silkHTML}<main class="flow-layout" style="position:relative;z-index:1;">${sectionsHTML}</main>
${effectsHTML}
</body>
</html>`;
}

// Generate interactive effects (mouse color shift + splash button) as vanilla JS/HTML
function generateEffects(portfolio: PortfolioData): string {
  const effects = portfolio.effects;
  if (!effects) return '';

  let html = '';

  // Mouse Color Shift effect
  if (effects.mouseColorShift?.enabled) {
    const { startColor, endColor, intensity } = effects.mouseColorShift;
    const opacity = Math.max(0, Math.min(100, intensity)) / 100;
    html += `
<div id="mouse-color-shift-overlay" style="position:fixed;inset:0;pointer-events:none;z-index:150;mix-blend-mode:overlay;background-color:rgba(59,130,246,${opacity});transition:background-color 0.1s linear;"></div>
<script>
(function(){
  var overlay=document.getElementById('mouse-color-shift-overlay');
  if(!overlay)return;
  var startColor='${startColor}';
  var endColor='${endColor}';
  var opacity=${opacity};
  function hexToRgb(hex){var c=hex.replace('#','');return{r:parseInt(c.substring(0,2),16)||0,g:parseInt(c.substring(2,4),16)||0,b:parseInt(c.substring(4,6),16)||0};}
  var c1=hexToRgb(startColor),c2=hexToRgb(endColor);
  var mouseX=0.5,currentT=0.5;
  function handleMove(e){mouseX=e.clientX/window.innerWidth;}
  function animate(){
    currentT+=(mouseX-currentT)*0.08;
    var r=Math.round(c1.r+(c2.r-c1.r)*currentT);
    var g=Math.round(c1.g+(c2.g-c1.g)*currentT);
    var b=Math.round(c1.b+(c2.b-c1.b)*currentT);
    overlay.style.backgroundColor='rgba('+r+','+g+','+b+','+opacity+')';
    requestAnimationFrame(animate);
  }
  window.addEventListener('mousemove',handleMove);
  requestAnimationFrame(animate);
})();
</script>`;
  }

  // Color Ribbon effect
  if (effects.colorRibbon?.enabled && !effects.mouseColorShift?.enabled) {
    const { color, intensity } = effects.colorRibbon;
    const opacity = Math.max(0, Math.min(100, intensity)) / 100;
    html += `
<div id="color-ribbon" style="position:absolute;top:0;left:0;height:100%;width:50%;background-color:${color};opacity:${opacity};pointer-events:none;z-index:4;"></div>
<script>
(function(){
  var ribbon=document.getElementById('color-ribbon');
  if(!ribbon)return;
  var targetX=50,currentX=50;
  function handleMove(e){targetX=(e.clientX/window.innerWidth)*100;}
  function animate(){
    currentX+=(targetX-currentX)*0.12;
    ribbon.style.width=currentX+'%';
    requestAnimationFrame(animate);
  }
  window.addEventListener('mousemove',handleMove);
  requestAnimationFrame(animate);
})();
</script>`;
  }

  // Ripple Distortion effect — vanilla WebGL port of the RippleDistortion
  // component (no ogl): ripples the hero image background from pointer
  // motion/clicks. Only for a plain single hero image background; the canvas
  // stays invisible (opacity 0) until WebGL and the image are ready, so the
  // body's plain background-image remains the fallback.
  if (effects.rippleDistortion?.enabled) {
    const rippleHero = portfolio.sections.find((s) => s.type === 'hero') as HeroSection | undefined;
    const rippleSrc = rippleHero && rippleHero.backgroundType === 'image' && rippleHero.backgroundValue
      && getPageBackgroundMode(rippleHero) !== 'sequence' && rippleHero.backgroundScope !== 'section' && !rippleHero.parallaxEnabled
      ? String(rippleHero.backgroundValue)
      : '';
    if (rippleSrc) {
      const cfg = effects.rippleDistortion;
      const toNum = (v: number, fallback: number) => (Number.isFinite(Number(v)) ? Number(v) : fallback);
      const hex = (v: string, fallback: string) => (typeof v === 'string' && /^#[0-9a-fA-F]{6}$/.test(v) ? v : fallback);
      const rippleTrigger = cfg.trigger === 'click' || cfg.trigger === 'both' ? cfg.trigger : 'hover';
      const rippleQuality = cfg.quality === 'high' ? '1' : cfg.quality === 'medium' ? '0.7' : '0.4';
      const rippleStrengthSafe = (Math.max(0, Math.min(100, toNum(cfg.strength, 20))) / 100).toFixed(4);
      const rippleTintAmount = (Math.max(0, Math.min(100, toNum(cfg.tintAmount, 10))) / 100).toFixed(4);
      const rippleTint = hex(cfg.tint, '#a855f7');
      const rippleSwirl = toNum(cfg.swirl, 1).toFixed(4);
      const rippleRings = toNum(cfg.rings, 4).toFixed(0);
      const rippleGrayscale = cfg.grayscale === false ? '0' : '1';
      const srcAttr = rippleSrc.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      html += `
<canvas id="pb-ripple-canvas" data-src="${srcAttr}" style="position:fixed;top:0;left:0;width:100%;height:100%;z-index:0;pointer-events:none;opacity:0;transition:opacity 0.5s linear;"></canvas>
<script>
(function(){
  var mount=document.getElementById('pb-ripple-canvas');
  if(!mount)return;
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var CFG={src:mount.getAttribute('data-src')||'',brush:150,spread:5,fade:3,spacing:15,strength:${rippleStrengthSafe},swirl:${rippleSwirl},rings:${rippleRings},tint:'${rippleTint}',tintAmount:${rippleTintAmount},grayscale:${rippleGrayscale},trigger:'${rippleTrigger}'};
  if(!CFG.src)return;
  var gl=null;
  try{gl=mount.getContext('webgl',{alpha:false,antialias:false})||mount.getContext('experimental-webgl');}catch(e){}
  if(!gl)return;
var WVS='attribute vec2 position;attribute vec2 uv;uniform vec2 uOffset;uniform vec2 uScale;uniform float uOpacity;varying vec2 vUv;varying float vOpacity;void main(){vUv=uv;vOpacity=uOpacity;gl_Position=vec4(uOffset+position*uScale,0.0,1.0);}';
  var WFS='precision highp float;varying vec2 vUv;varying float vOpacity;uniform float uRings;const float PI=3.141592653589793;const float EDGE=0.006737947;void main(){vec2 p=vUv*2.0-1.0;float r=dot(p,p);if(r>1.0)discard;float brush=(exp(-r*5.0)-EDGE)/(1.0-EDGE);brush*=0.55+0.45*cos(sqrt(r)*PI*2.0*uRings);gl_FragColor=vec4(vec3(brush*vOpacity*vOpacity),1.0);}';
  var SVS='attribute vec2 position;attribute vec2 uv;varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position,0.0,1.0);}';
  var CFS='precision highp float;varying vec2 vUv;uniform sampler2D uTexture;uniform sampler2D uDisplacement;uniform vec2 uResolution;uniform vec2 uTextureSize;uniform vec2 uTexel;uniform vec3 uTint;uniform float uStrength;uniform float uSwirl;uniform float uTintAmount;uniform float uGrayscale;const float TAU=6.283185307179586;vec2 coverUV(vec2 uv){vec2 safe=max(uTextureSize,vec2(1.0));vec2 s=uResolution/safe;vec2 scaledSize=safe*max(s.x,s.y);vec2 offset=(uResolution-scaledSize)*0.5;return (uv*uResolution-offset)/scaledSize;}void main(){float amount=texture2D(uDisplacement,vUv).r;vec2 base=coverUV(vUv);float theta=amount*uSwirl*TAU;vec2 dir=vec2(sin(theta),cos(theta));vec2 push=dir*amount*uStrength;vec3 color=texture2D(uTexture,base+push).rgb;if(uGrayscale>0.001){color=mix(color,vec3(dot(color,vec3(0.2126,0.7152,0.0722))),uGrayscale);}if(uTintAmount>0.001){color=mix(color,color*uTint*1.9,clamp(amount*1.6,0.0,1.0)*uTintAmount);}gl_FragColor=vec4(color,1.0);}';
  function mkShader(t,src){var s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);return s;}
  function mkProgram(vs,fs,unames){var p=gl.createProgram();gl.attachShader(p,mkShader(gl.VERTEX_SHADER,vs));gl.attachShader(p,mkShader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return null;var u={};for(var i=0;i<unames.length;i++){u[unames[i]]=gl.getUniformLocation(p,unames[i]);}return {p:p,u:u,ap:gl.getAttribLocation(p,'position'),au:gl.getAttribLocation(p,'uv')};}
  var wave=mkProgram(WVS,WFS,['uOffset','uScale','uOpacity','uRings']);
  var comp=mkProgram(SVS,CFS,['uTexture','uDisplacement','uResolution','uTextureSize','uTexel','uTint','uStrength','uSwirl','uTintAmount','uGrayscale']);
  if(!wave||!comp)return;
  var quad=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,quad);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
  var uvb=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,uvb);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,0,1,1,0,1,1]),gl.STATIC_DRAW);
  function bindAttrs(pr){
    gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.enableVertexAttribArray(pr.ap);gl.vertexAttribPointer(pr.ap,2,gl.FLOAT,false,0,0);
    gl.bindBuffer(gl.ARRAY_BUFFER,uvb);gl.enableVertexAttribArray(pr.au);gl.vertexAttribPointer(pr.au,2,gl.FLOAT,false,0,0);
  }
  function hexRGB(h){var n=parseInt(h.replace('#',''),16);if(isNaN(n))return [1,1,1];return [((n>>16)&255)/255,((n>>8)&255)/255,(n&255)/255];}
  var tex=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));
  var texW=1,texH=1,imageReady=false;
  var img=new Image();
  img.crossOrigin='anonymous';
  img.onload=function(){
    texW=img.naturalWidth||1;texH=img.naturalHeight||1;
    gl.bindTexture(gl.TEXTURE_2D,tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
    imageReady=true;
  };
  img.src=CFG.src;
  var fb=gl.createFramebuffer();
  var fbTex=gl.createTexture();
  var dpr=Math.min(window.devicePixelRatio||1,2);
  var QS=${rippleQuality};
  var vw=1,vh=1,fw=2,fh=2;
  function sizeFB(){
    gl.bindTexture(gl.TEXTURE_2D,fbTex);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,fw,fh,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,fbTex,0);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  }
  function resize(){
    vw=mount.clientWidth||window.innerWidth||1;
    vh=mount.clientHeight||window.innerHeight||1;
    mount.width=Math.max(2,Math.round(vw*dpr));
    mount.height=Math.max(2,Math.round(vh*dpr));
    fw=Math.max(2,Math.round(vw*QS));
    fh=Math.max(2,Math.round(vh*QS));
    sizeFB();
  }
  window.addEventListener('resize',resize);
  resize();
var MAX=100,SS=1.5,LC=Math.log(500);
  var waves=[];
  for(var wi=0;wi<MAX;wi++){waves.push({x:0,y:0,scale:SS,target:SS,size:1,opacity:0});}
  var cur=0;
  function setNewWave(x,y,power){
    var w=waves[cur];cur=(cur+1)%MAX;
    w.x=x;w.y=y;
    w.scale=SS*power;
    w.target=SS*Math.max(1,CFG.spread)*power;
    w.size=Math.max(1,CFG.brush);
    w.opacity=1;
  }
  function localPoint(cx,cy){
    var r=mount.getBoundingClientRect();
    if(r.width===0||r.height===0)return null;
    if(cx<r.left||cx>r.right||cy<r.top||cy>r.bottom)return null;
    return [cx-r.left,r.height-(cy-r.top)];
  }
  var px=0,py=0;
  window.addEventListener('pointermove',function(e){
    if(CFG.trigger==='click')return;
    var pt=localPoint(e.clientX,e.clientY);if(!pt)return;
    var step=Math.max(1,CFG.spacing);
    if(Math.abs(pt[0]-px)>step||Math.abs(pt[1]-py)>step){setNewWave(pt[0],pt[1],1);px=pt[0];py=pt[1];}
  },{passive:true});
  window.addEventListener('pointerdown',function(e){
    if(CFG.trigger==='hover')return;
    var pt=localPoint(e.clientX,e.clientY);if(!pt)return;
    setNewWave(pt[0],pt[1],2);
  },{passive:true});
  var tintRGB=hexRGB(CFG.tint);
  var prev=0;
  function loop(now){
    requestAnimationFrame(loop);
    var delta=prev?Math.min(0.05,(now-prev)/1000):0;
    prev=now;
    var growth=1-Math.exp(-delta*1.09);
    var decay=Math.exp((-delta*LC)/Math.max(0.15,CFG.fade));
    gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
    gl.viewport(0,0,fw,fh);
    gl.clearColor(0,0,0,1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE,gl.ONE);
    gl.useProgram(wave.p);
    bindAttrs(wave);
    gl.uniform1f(wave.u.uRings,CFG.rings);
    for(var i=0;i<MAX;i++){
      var w=waves[i];
      if(w.opacity<=0)continue;
      w.opacity*=decay;
      w.scale+=(w.target-w.scale)*growth;
      if(w.opacity<0.002){w.opacity=0;continue;}
      var half=(w.scale*w.size)/2;
      gl.uniform2f(wave.u.uOffset,(w.x/vw)*2-1,(w.y/vh)*2-1);
      gl.uniform2f(wave.u.uScale,(half/vw)*2,(half/vh)*2);
      gl.uniform1f(wave.u.uOpacity,w.opacity);
      gl.drawArrays(gl.TRIANGLES,0,6);
    }
    gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    gl.viewport(0,0,mount.width,mount.height);
    gl.useProgram(comp.p);
    bindAttrs(comp);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D,tex);
    gl.uniform1i(comp.u.uTexture,0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D,fbTex);
    gl.uniform1i(comp.u.uDisplacement,1);
    gl.uniform2f(comp.u.uResolution,mount.width,mount.height);
    gl.uniform2f(comp.u.uTextureSize,texW,texH);
    gl.uniform2f(comp.u.uTexel,1/fw,1/fh);
    gl.uniform3f(comp.u.uTint,tintRGB[0],tintRGB[1],tintRGB[2]);
    gl.uniform1f(comp.u.uStrength,CFG.strength);
    gl.uniform1f(comp.u.uSwirl,CFG.swirl);
    gl.uniform1f(comp.u.uTintAmount,CFG.tintAmount);
    gl.uniform1f(comp.u.uGrayscale,CFG.grayscale);
    gl.clearColor(0,0,0,1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES,0,6);
    if(imageReady&&mount.style.opacity!=='1')mount.style.opacity='1';
  }
  requestAnimationFrame(loop);
})();
</script>`;
    }
  }

  // Scroll Expand effect — vanilla port of the ScrollExpand component: the
  // hero image sits in a rounded frame pinned over the top of the page and
  // expands to full bleed as the document scrolls, holds, then releases.
  // Same gating as Ripple Distortion (plain single hero image background, and
  // ripple wins if both are somehow on); the body background-image is
  // suppressed while it's active (see landingCSS), the frame's <img> IS the
  // image, and the stage sizes itself to 100vh inline so the resting frame is
  // visible even before the script measures.
  if (effects.scrollExpand?.enabled && !effects.rippleDistortion?.enabled) {
    const seHero = portfolio.sections.find((s) => s.type === 'hero') as HeroSection | undefined;
    const seSrc = seHero && seHero.backgroundType === 'image' && seHero.backgroundValue
      && getPageBackgroundMode(seHero) !== 'sequence' && seHero.backgroundScope !== 'section' && !seHero.parallaxEnabled
      ? String(seHero.backgroundValue)
      : '';
    if (seSrc) {
      const cfg = effects.scrollExpand;
      const seNum = (v: number, fallback: number) => (Number.isFinite(Number(v)) ? Number(v) : fallback);
      const seSW = Math.max(20, Math.min(90, seNum(cfg.startWidth, 42)));
      const seSH = Math.max(30, Math.min(95, seNum(cfg.startHeight, 58)));
      const seMZ = Math.max(1, Math.min(2, seNum(cfg.mediaZoom, 1.35)));
      const seSD = Math.max(0.4, Math.min(3, seNum(cfg.scrollDistance, 1.2)));
      const seHD = Math.max(0, Math.min(1, seNum(cfg.holdDistance, 0.35)));
      const seSM = Math.max(0, Math.min(0.4, seNum(cfg.smoothing, 0.1)));
      const seScrim = seHero?.backgroundOverlayOpacity ? Math.max(0, Math.min(100, seHero.backgroundOverlayOpacity)) / 100 : 0.45;
      const seAttr = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const seSrcAttr = seAttr(seSrc);
      const seAlt = seAttr(String(seHero?.title || ''));
      html += `
<div id="pb-se-root" style="position:absolute;top:0;left:0;right:0;height:250vh;z-index:0;pointer-events:none;">
  <div id="pb-se-stage" style="position:sticky;top:0;width:100%;height:100vh;overflow:hidden;">
    <div id="pb-se-frame" style="position:absolute;inset:0;clip-path:inset(21% 29% 21% 29% round 24px);will-change:clip-path;">
      <img id="pb-se-media" src="${seSrcAttr}" alt="${seAlt}" draggable="false" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(${seMZ});transform-origin:center;user-select:none;-webkit-user-drag:none;">
      <div id="pb-se-scrim" style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.75),rgba(0,0,0,0.1) 45%,rgba(0,0,0,0.35));opacity:0;"></div>
    </div>
  </div>
</div>
<script>
(function(){
  var root=document.getElementById('pb-se-root'),stage=document.getElementById('pb-se-stage'),
      frame=document.getElementById('pb-se-frame'),media=document.getElementById('pb-se-media'),
      scrim=document.getElementById('pb-se-scrim');
  if(!root||!stage||!frame||!media||!scrim)return;
  var SW=${seSW},SH=${seSH},MZ=${seMZ},SD=${seSD},HD=${seHD},SM=${seSM},SC=${seScrim};
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function clamp(v,a,b){return v<a?a:v>b?b:v;}
  function ss(a,b,x){var t=clamp((x-a)/((b-a)||1e-6),0,1);return t*t*(3-2*t);}
  var stageH=0,current=0,target=0,running=false,raf=0;
  function measure(){
    stageH=window.innerHeight;
    stage.style.height=stageH+'px';
    root.style.height=(stageH*(1+SD+HD))+'px';
  }
  function apply(p){
    var e=ss(0,1,p);
    var w=SW+(100-SW)*e,h=SH+(100-SH)*e;
    var ix=Math.max(0,(100-w)/2),iy=Math.max(0,(100-h)/2);
    var r=24*(1-e);
    frame.style.clipPath='inset('+iy+'% '+ix+'% '+iy+'% '+ix+'% round '+r+'px)';
    media.style.transform='scale('+(MZ+(1-MZ)*e)+')';
    scrim.style.opacity=''+(SC*e);
  }
  function read(){var span=stageH*Math.max(0.01,SD);return clamp(-root.getBoundingClientRect().top/span,0,1);}
  function tick(){
    var k=SM<=0?1:1-Math.exp(-1/(60*SM));
    current+=(target-current)*k;
    if(Math.abs(target-current)<0.0004){current=target;running=false;}
    apply(current);
    raf=running?requestAnimationFrame(tick):0;
  }
  function kick(){if(running)return;running=true;if(!raf)raf=requestAnimationFrame(tick);}
  function onScroll(){
    target=read();
    if(SM<=0||reduce){current=target;apply(current);return;}
    kick();
  }
  function onResize(){measure();target=read();current=target;apply(current);}
  measure();target=read();current=target;apply(current);
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onResize);
})();
</script>`;
    }
  }

  // Splash Button effect
  if (effects.splashButton?.enabled) {
    const { text, link, color, position } = effects.splashButton;
    const posStyle = position === 'bottom-center' ? 'left:50%;transform:translateX(-50%);' : position === 'bottom-right' ? 'right:24px;' : 'left:24px;';
    html += `
<div id="splash-button-container" style="position:fixed;bottom:32px;${posStyle}z-index:200;">
  <button id="splash-cta-btn" style="position:relative;padding:16px 32px;border-radius:9999px;font-weight:600;color:white;border:none;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,0.2);background-color:${color};overflow:hidden;">
    <span style="position:relative;z-index:10;">${text}</span>
  </button>
</div>
<div id="splash-ripple" style="position:fixed;pointer-events:none;z-index:199;border-radius:50%;background-color:${color};left:50%;top:50%;width:0;height:0;opacity:0;transform:translate(-50%,-50%);"></div>
<script>
(function(){
  var btn=document.getElementById('splash-cta-btn');
  var ripple=document.getElementById('splash-ripple');
  if(!btn||!ripple)return;
  btn.addEventListener('click',function(){
    ripple.style.transition='none';
    ripple.style.width='0px';
    ripple.style.height='0px';
    ripple.style.opacity='0.6';
    void ripple.offsetWidth;
    ripple.style.transition='width 0.6s ease-out,height 0.6s ease-out,opacity 0.6s ease-out';
    ripple.style.width='300vw';
    ripple.style.height='300vw';
    ripple.style.opacity='0';
    setTimeout(function(){
      var link='${link}';
      if(link.indexOf('#')===0){
        var linkId=link.substring(1);
        var el=document.getElementById(linkId.indexOf('section-')===0?linkId:'section-'+linkId);
        if(!el){
          var sections=document.querySelectorAll('[data-section-type]');
          for(var i=0;i<sections.length;i++){
            if(sections[i].getAttribute('data-section-type')===linkId){el=sections[i];break;}
          }
        }
        if(el)el.scrollIntoView({behavior:'smooth'});
      }else{
        window.open(link,'_blank','noopener,noreferrer');
      }
    },600);
  });
  // Pulsing animation
  var scale=1,growing=true;
  function pulse(){
    if(growing){scale+=0.002;if(scale>=1.05)growing=false;}
    else{scale-=0.002;if(scale<=1)growing=true;}
    btn.style.transform='scale('+scale+')';
    requestAnimationFrame(pulse);
  }
  requestAnimationFrame(pulse);
})();
</script>`;
  }

  html += generateElasticMeshScript(portfolio);
  html += generateCipherRevealScript(portfolio);
  html += generateGhostTypeScript(portfolio);
  html += generateSwarmCursorScript(portfolio);
  html += generateHalftoneRevealScript(portfolio);
  html += generatePixelSwapScript(portfolio);
  html += generateCursorGridScript(portfolio);
  html += generateFadeContentScript(portfolio);
  html += generateElectricBorderScript(portfolio);
  html += generateOrbitImagesScript(portfolio);

  return html;
}

// Elastic Mesh: only active when the effect is on and the hero actually
// shows its name — the squishy canvas replaces the plain name text.
function elasticMeshSettings(portfolio: PortfolioData) {
  const elastic = portfolio.effects?.elasticMesh;
  const hero = portfolio.sections.find((s) => s.type === 'hero') as any;
  if (!elastic?.enabled || !hero || hero.showName === false || !hero.name) return null;
  return elastic;
}

// Cipher Reveal: same gating as Elastic Mesh (hero must show its name), and
// Elastic Mesh wins if both are on — the scramble script then never ships.
function cipherRevealSettings(portfolio: PortfolioData) {
  const cipher = portfolio.effects?.cipherReveal;
  const hero = portfolio.sections.find((s) => s.type === 'hero') as any;
  if (!cipher?.enabled || !hero || hero.showName === false || !hero.name) return null;
  return cipher;
}

// Ghost Type: same hero-name gating as the other two name-slot effects.
// Priority Elastic Mesh > Cipher Reveal > Ghost Type — earlier winners
// suppress it.
function ghostTypeSettings(portfolio: PortfolioData) {
  const ghost = portfolio.effects?.ghostType;
  const hero = portfolio.sections.find((s) => s.type === 'hero') as any;
  if (!ghost?.enabled || !hero || hero.showName === false || !hero.name) return null;
  return ghost;
}

function generateHeroSection(section: any, theme: any, elastic: ElasticMeshEffect | null = null): string {
  const source = section.showPdf ? pdfSource(section.pdf?.url) : null;
  const escape = (value: string) => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!);
  const title = escape(section.pdf?.title?.trim() || 'PDF document');
  const offsetX = Number.isFinite(section.pdf?.offset?.x) ? section.pdf.offset.x : 0;
  const offsetY = Number.isFinite(section.pdf?.offset?.y) ? section.pdf.offset.y : 0;
  const embeddedSource = source ? `${source.split('#')[0]}#toolbar=0&navpanes=0&view=FitH` : '';
  const pdfHtml = source ? `<div style="width:100%;margin-top:16px;transform:translate(${offsetX}%, ${offsetY}%);text-align:left;">
    <div style="width:${pdfWidth(section.pdf?.width)}%;margin:0 auto;padding:12px 16px;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;"><strong>${title}</strong><a href="${escape(safeHref(source))}" ${source.startsWith('data:') ? 'download="document.pdf"' : 'target="_blank" rel="noopener noreferrer"'}>${source.startsWith('data:') ? 'Download PDF' : 'Open PDF'}</a></div>
    <div style="width:${pdfWidth(section.pdf?.width)}%;margin:0 auto;"><iframe src="${escape(safeEmbedUrl(embeddedSource))}" title="${title}" style="display:block;width:100%;height:${pdfHeight(section.pdf?.height)}px;border:0;"></iframe></div>
  </div>` : '';
  // The hero no longer paints its own background band here: the page <body>
  // carries the single landing background top to bottom (see the page
  // template), so a second cover-cropped copy in the hero band would seam.
  const bgStyle = '';
  const videoBg = '';
  const overlay = '';

  return `
  <section style="${bgStyle} position: relative; min-height: 60vh; display: flex; align-items: center; justify-content: center; padding: 80px 24px; text-align: center; overflow: hidden;">
    ${videoBg}
    ${overlay}
    <div style="max-width: 800px; position: relative; z-index: 2;">
      ${section.avatar ? `<img src="${section.avatar}"${halftoneImgAttr('avatar', section.avatar)}${pixelSwapImgAttr('avatar', section.avatar, section.avatarSwapImage)}${electricBorderImgAttr('avatar', section.avatar)}${orbitStageAttr(section.avatar, section.galleryImages)} alt="${section.name}" style="width: 150px; height: 150px; border-radius: 50%; object-fit: cover; margin-bottom: 24px; border: 4px solid white; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">` : ''}
      ${elastic ? `<h1 style="font-size: 3rem; margin-bottom: 8px; color: ${theme.colors.text}; position: relative;"><span style="visibility: hidden;">${escape(String(section.name ?? ''))}</span><span id="pb-elastic-mount" style="position: absolute; inset: 0;"></span></h1>` : `<h1 style="font-size: 3rem; margin-bottom: 8px; color: ${theme.colors.text};">${section.name}</h1>`}
      <h2 style="font-size: 1.5rem; font-weight: 500; margin-bottom: 16px; color: ${theme.colors.primary};">${section.title}</h2>
      <p style="font-size: 1.25rem; margin-bottom: 16px; color: ${theme.colors.textSecondary};">${section.subtitle}</p>
      <p style="max-width: 600px; margin: 0 auto;">${section.bio}</p>
      ${pdfHtml}
    </div>
  </section>`;
}

function generateAboutSection(section: any, theme: any): string {
  const imageShapeClass = section.imageShape === 'circle' ? '50%' : section.imageShape === 'square' ? '0' : `${theme.borderRadius}px`;
  const imageLayout = section.imageLayout || 'left';
  const imageSize = section.imageSize || 'medium';
  const imageFlex = imageSize === 'small' ? '0 0 25%' : imageSize === 'large' ? '0 0 50%' : '0 0 33%';
  const imageShadow = section.imageShadow !== false ? `box-shadow: 0 4px 6px rgba(0,0,0,0.1);` : '';
  const imageBorder = section.imageBorder ? `border: 4px solid ${theme.colors.primary};` : '';

  const showImage = imageLayout !== 'none' && section.imageUrl;
  const isImageLeft = imageLayout === 'left' && showImage;
  const isImageRight = imageLayout === 'right' && showImage;
  const isImageTop = imageLayout === 'top' && showImage;
  const isFullWidth = imageLayout === 'fullwidth' && showImage;

  const imageHtml = showImage ? `<img src="${section.imageUrl}" alt="About" style="width: 100%; max-height: 400px; object-fit: cover; border-radius: ${imageShapeClass}; ${imageShadow} ${imageBorder}">` : '';

  // Quick facts
  const quickFactsHtml = (section.quickFacts || []).length > 0
    ? `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 16px; margin: 24px 0;">
        ${(section.quickFacts || []).map((f: any) => `<div style="text-align: center; padding: 12px; border-radius: ${theme.borderRadius}px; background-color: ${theme.colors.primary}10;">
          <div style="font-size: 1.5rem; font-weight: bold; color: ${theme.colors.primary};">${f.value}</div>
          <div style="font-size: 0.75rem; color: ${theme.colors.textSecondary}; margin-top: 4px;">${f.label}</div>
        </div>`).join('')}
      </div>`
    : '';

  // Tool tags
  const toolTagsHtml = (section.toolTags || []).length > 0
    ? `<div style="display: flex; flex-wrap: wrap; gap: 8px; margin: 16px 0;">
        ${(section.toolTags || []).map((tag: string) => `<span style="padding: 4px 12px; font-size: 0.875rem; border-radius: 999px; background-color: ${theme.colors.secondary}20; color: ${theme.colors.text};">${tag}</span>`).join('')}
      </div>`
    : '';

  // Location & availability
  const locAvailHtml = (section.location || section.availabilityStatus)
    ? `<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 16px; margin: 16px 0; font-size: 0.875rem;">
        ${section.location ? `<span style="color: ${theme.colors.textSecondary};">📍 ${section.location}</span>` : ''}
        ${section.availabilityStatus ? `<span style="display: inline-flex; align-items: center; gap: 6px; padding: 4px 12px; border-radius: 999px; font-size: 0.75rem; font-weight: 500; background-color: #10b98120; color: #10b981;">
          <span style="width: 8px; height: 8px; border-radius: 50%; background-color: #10b981; display: inline-block;"></span>${section.availabilityStatus}
        </span>` : ''}
      </div>`
    : '';

  // Languages
  const languagesHtml = (section.languages || []).length > 0
    ? `<div style="margin: 16px 0;">
        <h4 style="font-size: 0.875rem; font-weight: 600; margin-bottom: 8px; color: ${theme.colors.text};">Languages</h4>
        <div style="display: flex; flex-wrap: wrap; gap: 12px;">
          ${(section.languages || []).map((l: any) => `<span style="font-size: 0.875rem; color: ${theme.colors.textSecondary};"><strong style="color: ${theme.colors.text};">${l.language}</strong> (${l.proficiency})</span>`).join('')}
        </div>
      </div>`
    : '';

  // Personal quote
  const quoteHtml = section.personalQuote
    ? `<blockquote style="margin: 24px 0; padding: 16px 24px; border-left: 4px solid ${theme.colors.primary}; font-style: italic; font-size: 1.25rem; color: ${theme.colors.text}; background-color: ${theme.colors.primary}10;">"${section.personalQuote}"</blockquote>`
    : '';

  // Resume - embedded viewer or download button
  const resumeDisplayMode = section.resumeDisplayMode || 'embed';
  const resumeHeight = section.resumeHeight || 600;
  let resumeHtml = '';
  if (section.resumeUrl && resumeDisplayMode === 'embed') {
    resumeHtml = `<div style="margin-top: 24px; width: 100%;">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
        <h4 style="font-size: 0.875rem; font-weight: 600; color: ${theme.colors.text};">Resume</h4>
        <a href="${escapeFlow(safeHref(section.resumeUrl))}" download style="display: inline-flex; align-items: center; gap: 6px; font-size: 0.75rem; padding: 6px 12px; border-radius: ${theme.borderRadius}px; background-color: ${theme.colors.primary}; color: white; font-weight: 500; text-decoration: none;">⬇ Download</a>
      </div>
      <div style="width: 100%; border-radius: ${theme.borderRadius}px; overflow: hidden; border: 1px solid ${theme.colors.textSecondary}33;">
        <iframe src="${escapeFlow(safeEmbedUrl(section.resumeUrl))}" title="Resume" style="width: 100%; height: ${resumeHeight}px; border: 0;"></iframe>
      </div>
    </div>`;
  } else if (section.resumeUrl && resumeDisplayMode === 'download') {
    resumeHtml = `<a href="${escapeFlow(safeHref(section.resumeUrl))}" download style="display: inline-flex; align-items: center; gap: 8px; padding: 10px 20px; border-radius: ${theme.borderRadius}px; background-color: ${theme.colors.primary}; color: white; font-weight: 500; text-decoration: none; margin-right: 12px;">⬇ Download Resume</a>`;
  }
  const ctaBtnHtml = section.ctaButtonText && section.ctaButtonLink
    ? `<a href="${escapeFlow(safeHref(section.ctaButtonLink))}" style="display: inline-flex; align-items: center; gap: 8px; padding: 10px 20px; border-radius: ${theme.borderRadius}px; border: 2px solid ${theme.colors.primary}; color: ${theme.colors.primary}; font-weight: 500; text-decoration: none;">${section.ctaButtonText}</a>`
    : '';
  const buttonsHtml = (resumeDisplayMode === 'download' && (resumeHtml || ctaBtnHtml)) ? `<div style="display: flex; flex-wrap: wrap; gap: 12px; margin-top: 24px;">${resumeHtml}${ctaBtnHtml}</div>` : (ctaBtnHtml ? `<div style="display: flex; flex-wrap: wrap; gap: 12px; margin-top: 24px;">${ctaBtnHtml}</div>` : '');


  // Video embed
  let videoHtml = '';
  if (section.videoUrl && section.showVideo !== false) {
    let embedUrl: string;
    if (section.videoType === 'vimeo') {
      const vimeoMatch = section.videoUrl.match(/vimeo\.com\/(?:video\/)?([0-9]+)/);
      embedUrl = vimeoMatch
        ? `https://player.vimeo.com/video/${vimeoMatch[1]}`
        : section.videoUrl.replace('vimeo.com/', 'player.vimeo.com/video/');
    } else {
      const url = section.videoUrl.trim();
      // Handle youtu.be/VIDEO_ID format
      const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
      if (shortMatch) {
        embedUrl = `https://www.youtube.com/embed/${shortMatch[1]}`;
      } else {
        // Handle watch?v=VIDEO_ID format (strip extra params like &t=, &feature=, etc.)
        const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
        if (watchMatch) {
          embedUrl = `https://www.youtube.com/embed/${watchMatch[1]}`;
        } else if (url.includes('/embed/')) {
          // Already embeddable
          embedUrl = url;
        } else {
          // Fallback: try the old replace method
          embedUrl = url.replace('watch?v=', 'embed/').replace('youtu.be/', 'youtube.com/embed/');
        }
      }
    }
    videoHtml = `<div style="margin-top: 32px; border-radius: ${theme.borderRadius}px; overflow: hidden; position: relative; padding-bottom: 56.25%; height: 0;">
      <iframe src="${escapeFlow(safeEmbedUrl(embedUrl))}" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    </div>`;
  }


  // Second image
  const secondImageHtml = section.secondImageUrl
    ? `<div style="margin-top: 32px;"><img src="${section.secondImageUrl}" alt="Workspace" style="width: 100%; max-height: 300px; object-fit: cover; border-radius: ${theme.borderRadius}px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);"></div>`
    : '';

  // Layout assembly
  const contentHtml = `
    <div style="flex: 1; min-width: 300px;">
      <p style="white-space: pre-wrap; color: ${theme.colors.text};">${section.content}</p>
      ${section.secondParagraph ? `<p style="white-space: pre-wrap; color: ${theme.colors.textSecondary}; margin-top: 16px;">${section.secondParagraph}</p>` : ''}
      ${quoteHtml}
      ${quickFactsHtml}
      ${toolTagsHtml}
      ${locAvailHtml}
      ${languagesHtml}
      ${resumeDisplayMode === 'embed' ? resumeHtml : ''}
      ${buttonsHtml}
    </div>`;

  let layoutHtml = '';
  if (isFullWidth) {
    layoutHtml = `${imageHtml}${contentHtml}`;
  } else if (isImageTop) {
    layoutHtml = `<div style="text-align: center; margin-bottom: 32px;">${imageHtml}</div>${contentHtml}`;
  } else if (isImageLeft || isImageRight) {
    layoutHtml = `<div style="display: flex; flex-wrap: wrap; gap: 32px; align-items: flex-start;">
      ${isImageLeft ? `<div style="flex: ${imageFlex}; min-width: 250px;">${imageHtml}</div>` : ''}
      ${contentHtml}
      ${isImageRight ? `<div style="flex: ${imageFlex}; min-width: 250px;">${imageHtml}</div>` : ''}
    </div>`;
  } else {
    layoutHtml = contentHtml;
  }

  return `
  <section style="background-color: ${theme.colors.background}; padding: 80px 24px;">
    <div class="container" style="max-width: 800px; margin: 0 auto;">
      <h2 style="font-size: 2rem; text-align: center; margin-bottom: 16px; color: ${theme.colors.text};">${section.title}</h2>
      ${section.tagline ? `<p style="font-size: 1.125rem; text-align: center; margin-bottom: 32px; font-style: italic; color: ${theme.colors.textSecondary};">${section.tagline}</p>` : ''}
      ${layoutHtml}
      ${secondImageHtml}
      ${videoHtml}
    </div>
  </section>`;
}


function generateProjectsSection(section: any, theme: any): string {
  return `
  <section style="background-color: ${theme.colors.background}; padding: 80px 24px;">
    <div class="container">
      <h2 style="font-size: 2rem; text-align: center; margin-bottom: 32px; color: ${theme.colors.text};">${section.title}</h2>
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 24px;">
        ${section.projects.map((project: any) => `
          <div style="border: 1px solid ${theme.colors.primary}; border-radius: ${theme.borderRadius}px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
            ${project.imageUrl ? `<img src="${project.imageUrl}" alt="${project.title}" style="width: 100%; height: 200px; object-fit: cover;">` : ''}
            <div style="padding: 16px;">
              <h3 style="font-size: 1.25rem; margin-bottom: 8px; color: ${theme.colors.text};">
                ${project.title}
                ${project.link ? `<a href="${escapeFlow(safeHref(project.link))}" target="_blank" rel="noopener" style="margin-left: 8px;">↗</a>` : ''}
              </h3>
              <p style="font-size: 0.875rem; margin-bottom: 12px; color: ${theme.colors.textSecondary};">${project.description}</p>
              <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                ${project.tags.map((tag: string) => `<span style="font-size: 0.75rem; padding: 4px 8px; background-color: ${theme.colors.primary}; color: white; border-radius: 4px;">${tag}</span>`).join('')}
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  </section>`;
}

function generateSkillsSection(section: any, theme: any): string {
  const categories = [...new Set(section.skills.map((s: any) => s.category))];
  const hex = (v: any, fallback: string) => (typeof v === 'string' && /^#[0-9a-fA-F]{6}$/.test(v.trim()) ? v.trim() : fallback);
  const barColor = hex(section.barColor, theme.colors.primary);
  const barTrackColor = hex(section.barTrackColor, '#e5e7eb');
  const barNum = parseInt(barColor.slice(1), 16);
  const barIsLight = !Number.isNaN(barNum) && 0.299 * ((barNum >> 16) & 255) + 0.587 * ((barNum >> 8) & 255) + 0.114 * (barNum & 255) > 160;
  
  return `
  <section style="background-color: ${theme.colors.background}; padding: 80px 24px;">
    <div class="container" style="max-width: 800px;">
      <h2 style="font-size: 2rem; text-align: center; margin-bottom: 32px; color: ${theme.colors.text};">${section.title}</h2>
      ${categories.map(category => `
        <div style="margin-bottom: 32px;">
          <h3 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 16px; color: ${theme.colors.primary};">${category}</h3>
          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 16px;">
            ${section.skills.filter((s: any) => s.category === category).map((skill: any) => `
              <div>
                <div style="margin-bottom: 4px;"><span>${skill.name}</span></div>
                <div style="position: relative; height: 24px; min-width: 160px; background-color: ${barTrackColor}; border-radius: 9999px; overflow: hidden;">
                  <div style="height: 100%; width: ${skill.level}%; background-color: ${barColor}; border-radius: 9999px;"></div>
                  <span style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 600; color: ${skill.level >= 50 && !barIsLight ? '#ffffff' : theme.colors.text};">${skill.level}%</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('')}
    </div>
  </section>`;
}

function generateExperienceSection(section: any, theme: any): string {
  return `
  <section style="background-color: ${theme.colors.background}; padding: 80px 24px;">
    <div class="container" style="max-width: 800px;">
      <h2 style="font-size: 2rem; text-align: center; margin-bottom: 32px; color: ${theme.colors.text};">${section.title}</h2>
      <div style="position: relative;">
        ${section.experiences.map((exp: any) => `
          <div style="position: relative; padding-left: 24px; margin-bottom: 32px; border-left: 2px solid ${theme.colors.primary};">
            <div style="position: absolute; left: -8px; top: 0; width: 14px; height: 14px; border-radius: 50%; background-color: ${theme.colors.primary};"></div>
            <h3 style="font-size: 1.125rem; font-weight: 600; color: #1a1a1a;">${exp.position}</h3>
            <p style="color: #333333; margin-bottom: 4px;">${exp.company}</p>
            <p style="font-size: 0.875rem; color: #555555; margin-bottom: 8px;">${exp.startDate} - ${exp.endDate || 'Present'}${exp.location ? ` • ${exp.location}` : ''}</p>
            <p>${exp.description}</p>
          </div>
        `).join('')}
      </div>
    </div>
  </section>`;
}

function generateEducationSection(section: any, theme: any): string {
  return `
  <section style="background-color: ${theme.colors.background}; padding: 80px 24px;">
    <div class="container" style="max-width: 800px;">
      <h2 style="font-size: 2rem; text-align: center; margin-bottom: 32px; color: ${theme.colors.text};">${section.title}</h2>
      <div style="position: relative;">
        ${section.educations.map((edu: any) => `
          <div style="position: relative; padding-left: 24px; margin-bottom: 32px; border-left: 2px solid ${theme.colors.primary};">
            <div style="position: absolute; left: -8px; top: 0; width: 14px; height: 14px; border-radius: 50%; background-color: ${theme.colors.primary};"></div>
            <h3 style="font-size: 1.125rem; font-weight: 600; color: #1a1a1a;">${edu.degree}${edu.field ? ` ${edu.field}` : ''}</h3>
            <p style="color: #333333; margin-bottom: 4px;">${edu.institution}</p>
            <p style="font-size: 0.875rem; color: #555555; margin-bottom: 8px;">${edu.startDate} - ${edu.endDate}</p>
            ${edu.description ? `<p>${edu.description}</p>` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  </section>`;
}

function generateTestimonialsSection(section: any, theme: any): string {
  return `
  <section style="background-color: ${theme.colors.background}; padding: 80px 24px;">
    <div class="container">
      <h2 style="font-size: 2rem; text-align: center; margin-bottom: 32px; color: ${theme.colors.text};">${section.title}</h2>
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 24px;">
        ${section.testimonials.map((t: any) => `
          <div style="padding: 24px; background: white; border-radius: ${theme.borderRadius}px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
            <p style="font-style: italic; margin-bottom: 16px;">"${t.content}"</p>
            <div style="display: flex; align-items: center; gap: 12px;">
              ${t.avatar ? `<img src="${t.avatar}" alt="${t.name}" style="width: 48px; height: 48px; border-radius: 50%; object-fit: cover;">` : ''}
              <div>
                <p style="font-weight: 600; color: ${theme.colors.text};">${t.name}</p>
                <p style="font-size: 0.875rem; color: ${theme.colors.textSecondary};">${t.role} at ${t.company}</p>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  </section>`;
}

function generateContactSection(section: any, theme: any): string {
  return `
  <section style="background-color: ${theme.colors.background}; padding: 80px 24px;">
    <div style="max-width: 600px; margin: 0 auto; text-align: center;">
      <h2 style="font-size: 2rem; margin-bottom: 32px; color: ${theme.colors.text};">${section.title}</h2>
      <div style="margin-bottom: 32px;">
        ${section.email ? `<a href="mailto:${section.email}" style="display: inline-flex; align-items: center; gap: 8px; margin: 8px;">📧 ${section.email}</a>` : ''}
        ${section.phone ? `<a href="tel:${section.phone}" style="display: inline-flex; align-items: center; gap: 8px; margin: 8px;">📞 ${section.phone}</a>` : ''}
        ${section.location ? `<span style="display: inline-flex; align-items: center; gap: 8px; margin: 8px;">📍 ${section.location}</span>` : ''}
      </div>
      ${section.showForm ? `
        <form style="text-align: left;">
          <input type="text" placeholder="Your Name" style="width: 100%; padding: 12px; margin-bottom: 16px; border: 1px solid ${theme.colors.primary}; border-radius: ${theme.borderRadius}px;">
          <input type="email" placeholder="Your Email" style="width: 100%; padding: 12px; margin-bottom: 16px; border: 1px solid ${theme.colors.primary}; border-radius: ${theme.borderRadius}px;">
          <textarea placeholder="Your Message" rows="4" style="width: 100%; padding: 12px; margin-bottom: 16px; border: 1px solid ${theme.colors.primary}; border-radius: ${theme.borderRadius}px; resize: vertical;"></textarea>
          <button type="submit" class="btn" style="width: 100%;">Send Message</button>
        </form>
      ` : ''}
    </div>
  </section>`;
}

function generateSocialSection(section: any, theme: any): string {
  const socialIcons: Record<string, string> = {
    linkedin: 'LinkedIn',
    github: 'GitHub',
    twitter: 'Twitter',
    instagram: 'Instagram',
    facebook: 'Facebook',
    dribbble: 'Dribbble',
    behance: 'Behance',
    website: 'Website',
  };

  return `
  <section style="background-color: ${theme.colors.background}; padding: 80px 24px;">
    <div style="max-width: 800px; margin: 0 auto; text-align: center;">
      <h2 style="font-size: 2rem; margin-bottom: 32px; color: ${theme.colors.text};">${section.title}</h2>
      <div style="display: flex; justify-content: center; flex-wrap: wrap; gap: 16px;">
        ${section.links.map((link: any) => `
          <a href="${escapeFlow(safeHref(link.url))}" target="_blank" rel="noopener noreferrer" style="display: inline-flex; align-items: center; justify-content: center; width: 48px; height: 48px; background-color: ${theme.colors.primary}; color: white; border-radius: 50%; transition: transform 0.2s;">
            ${socialIcons[link.platform] || link.platform}
          </a>
        `).join('')}
      </div>
    </div>
  </section>`;
}

function generateFooterSection(section: any, theme: any): string {
  const year = new Date().getFullYear();
  const copyright = (section.copyrightText || '© {year}').replace('{year}', String(year));
  return `
  <footer style="background-color: ${theme.colors.text}; color: white; padding: 48px 24px;">
    <div class="container">
      <p style="text-align: center; opacity: 0.6; font-size: 0.875rem;">${copyright}</p>
    </div>
  </footer>`;
}

function generateCTABannerSection(section: any, theme: any): string {
  const bgStyle = section.backgroundType === 'gradient' || section.backgroundType === 'color'
    ? `background: ${section.backgroundValue};`
    : section.backgroundType === 'image'
    ? `background-image: url('${section.backgroundValue}'); background-size: cover; background-position: center;`
    : '';
  return `
  <section style="${bgStyle} padding: 80px 24px; text-align: center;">
    <div style="max-width: 600px; margin: 0 auto;">
      <h2 style="font-size: 2.5rem; color: white; margin-bottom: 16px;">${section.title}</h2>
      <p style="font-size: 1.25rem; color: rgba(255,255,255,0.9); margin-bottom: 32px;">${section.subtitle}</p>
      <a href="${escapeFlow(safeHref(section.buttonLink))}" class="btn" style="background-color: ${theme.colors.primary};">${section.buttonText} →</a>
    </div>
  </section>`;
}

function generateServicesSection(section: any, theme: any): string {
  return `
  <section style="background-color: ${theme.colors.background}; padding: 80px 24px;">
    <div class="container">
      <h2 style="font-size: 2rem; text-align: center; margin-bottom: 16px; color: ${theme.colors.text};">${section.title}</h2>
      ${section.subtitle ? `<p style="text-align: center; margin-bottom: 32px; color: ${theme.colors.textSecondary};">${section.subtitle}</p>` : ''}
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 24px;">
        ${section.services.map((service: any) => `
          <div style="padding: 24px; border: 1px solid ${theme.colors.primary}33; border-radius: ${theme.borderRadius}px; text-align: center;">
            <h3 style="font-size: 1.25rem; margin-bottom: 8px; color: ${theme.colors.text};">${service.title}</h3>
            <p style="font-size: 0.875rem; color: ${theme.colors.textSecondary};">${service.description}</p>
          </div>
        `).join('')}
      </div>
    </div>
  </section>`;
}

function generateProcessSection(section: any, theme: any): string {
  return `
  <section style="background-color: ${theme.colors.background}; padding: 80px 24px;">
    <div class="container">
      <h2 style="font-size: 2rem; text-align: center; margin-bottom: 16px; color: ${theme.colors.text};">${section.title}</h2>
      ${section.subtitle ? `<p style="text-align: center; margin-bottom: 32px; color: ${theme.colors.textSecondary};">${section.subtitle}</p>` : ''}
      <div style="display: flex; flex-wrap: wrap; gap: 32px; justify-content: center;">
        ${section.steps.map((step: any, stepIndex: number) => `
          <div style="flex: 1; min-width: 200px; text-align: center;">
            <div style="width: 48px; height: 48px; border-radius: 50%; background-color: ${theme.colors.primary}; color: white; display: flex; align-items: center; justify-content: center; font-weight: bold; margin: 0 auto 16px;">${step.number}</div>
            <h3 style="font-size: 1.125rem; margin-bottom: 8px; color: ${theme.colors.text};">${step.title}</h3>
            <p style="font-size: 0.875rem; color: ${theme.colors.textSecondary};">${step.description}</p>
          </div>
        `).join('')}
      </div>
    </div>
  </section>`;
}

function generateStatsSection(section: any, theme: any): string {
  return `
  <section style="background-color: ${theme.colors.primary}; padding: 80px 24px;">
    <div class="container">
      <h2 style="font-size: 2rem; text-align: center; color: white; margin-bottom: 40px;">${section.title}</h2>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 32px; text-align: center;">
        ${section.stats.map((stat: any) => `
          <div>
            <div style="font-size: 3rem; font-weight: bold; color: white; margin-bottom: 8px;">${stat.value}${stat.suffix || ''}</div>
            <p style="font-size: 0.875rem; color: rgba(255,255,255,0.8);">${stat.label}</p>
          </div>
        `).join('')}
      </div>
    </div>
  </section>`;
}

function generateNavBarSection(section: any, theme: any): string {
  const links: any[] = section.links ?? [];
  return `
  <header style="${section.sticky !== false ? 'position: sticky; top: 0; z-index: 40;' : 'position: relative;'} background-color: ${theme.colors.background}; border-bottom: 1px solid ${theme.colors.textSecondary}33;">
    <div class="container" style="display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 16px 24px;">
      <span style="font-weight: bold; font-size: 1.125rem; color: ${theme.colors.text};">${section.logoText}</span>
      <nav style="display: flex; align-items: center; gap: 24px;">
        ${links.map((link: any) => `<a href="${link.href}" style="font-size: 0.875rem; color: ${theme.colors.textSecondary}; text-decoration: none;">${link.label}</a>`).join('')}
      </nav>
      ${section.ctaLabel ? `<a href="${section.ctaHref || '#'}" style="flex-shrink: 0; border-radius: 999px; padding: 8px 16px; font-size: 0.875rem; font-weight: 500; color: white; background-color: ${theme.colors.accent}; text-decoration: none;">${section.ctaLabel}</a>` : ''}
    </div>
  </header>`;
}

function generateAwardsSection(section: any, theme: any): string {
  return `
  <section style="background-color: ${theme.colors.background}; padding: 80px 24px;">
    <div class="container" style="max-width: 800px;">
      <h2 style="font-size: 2rem; text-align: center; margin-bottom: 32px; color: ${theme.colors.text};">${section.title}</h2>
      <div style="display: flex; flex-direction: column; gap: 16px;">
        ${section.awards.map((award: any) => `
          <div style="display: flex; align-items: center; gap: 16px; padding: 16px; border: 1px solid ${theme.colors.primary}33; border-radius: ${theme.borderRadius}px;">
            <div style="flex: 1;">
              <div style="display: flex; justify-content: space-between;">
                <h3 style="font-weight: 600; color: ${theme.colors.text};">${award.title}</h3>
                <span style="font-size: 0.875rem; color: ${theme.colors.textSecondary};">${award.year}</span>
              </div>
              <p style="font-size: 0.875rem; color: ${theme.colors.primary};">${award.organization}</p>
              ${award.description ? `<p style="font-size: 0.875rem; color: ${theme.colors.textSecondary}; margin-top: 4px;">${award.description}</p>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  </section>`;
}

function generatePressSection(section: any, theme: any): string {
  return `
  <section style="background-color: ${theme.colors.background}; padding: 80px 24px;">
    <div class="container" style="text-align: center;">
      <h2 style="font-size: 2rem; margin-bottom: 8px; color: ${theme.colors.text};">${section.title}</h2>
      ${section.subtitle ? `<p style="margin-bottom: 40px; color: ${theme.colors.textSecondary};">${section.subtitle}</p>` : ''}
      <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 32px; align-items: center;">
        ${section.items.map((item: any) => `
          ${item.link ? `<a href="${escapeFlow(safeHref(item.link))}" target="_blank" rel="noopener noreferrer" style="opacity: 0.6;">` : '<div style="opacity: 0.6;">'}
            ${item.logo ? `<img src="${item.logo}" alt="${item.name}" style="height: 48px;">` : `<span style="font-size: 1.25rem; font-weight: bold; color: ${theme.colors.text};">${item.name}</span>`}
          ${item.link ? '</a>' : '</div>'}
        `).join('')}
      </div>
    </div>
  </section>`;
}

function generateCertificationsSection(section: any, theme: any): string {
  return `
  <section style="background-color: ${theme.colors.background}; padding: 80px 24px;">
    <div class="container" style="max-width: 800px;">
      <h2 style="font-size: 2rem; text-align: center; margin-bottom: 32px; color: ${theme.colors.text};">${section.title}</h2>
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px;">
        ${section.certifications.map((cert: any) => `
          <div style="display: flex; align-items: center; gap: 16px; padding: 16px; border: 1px solid ${theme.colors.primary}33; border-radius: ${theme.borderRadius}px;">
            <div style="flex: 1;">
              <h3 style="font-weight: 600; color: ${theme.colors.text};">${cert.name}</h3>
              <p style="font-size: 0.875rem; color: ${theme.colors.primary};">${cert.issuer}</p>
              <p style="font-size: 0.75rem; color: ${theme.colors.textSecondary};">${cert.date}</p>
            </div>
            ${cert.url ? `<a href="${escapeFlow(safeHref(cert.url))}" target="_blank" rel="noopener noreferrer">↗</a>` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  </section>`;
}

function generateBlogSection(section: any, theme: any): string {
  const layout = section.layout || 'grid';
  const postsHtml = (section.posts || []).map((post: any) => {
    const dateStr = post.date ? new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : '';
    const meta = [dateStr, post.readTime].filter(Boolean).join(' • ');
    const tagsHtml = (post.tags || []).map((tag: string) => `<span style="font-size: 0.75rem; padding: 2px 8px; border-radius: 999px; background-color: ${theme.colors.primary}15; color: ${theme.colors.primary};">${tag}</span>`).join(' ');
    const linkHtml = post.link ? `<a href="${escapeFlow(safeHref(post.link))}" target="_blank" rel="noopener noreferrer" style="color: ${theme.colors.primary}; font-size: 0.875rem;">Read more →</a>` : '';

    if (layout === 'list') {
      return `<div style="display: flex; gap: 24px; padding: 16px; border: 1px solid ${theme.colors.primary}20; border-radius: ${theme.borderRadius}px; margin-bottom: 16px;">
        ${post.imageUrl ? `<img src="${post.imageUrl}" alt="${post.title}" style="width: 128px; height: 128px; object-fit: cover; border-radius: ${theme.borderRadius}px; flex-shrink: 0;">` : ''}
        <div style="flex: 1;">
          ${meta ? `<p style="font-size: 0.75rem; color: ${theme.colors.textSecondary}; margin-bottom: 4px;">${meta}</p>` : ''}
          <h3 style="font-size: 1.125rem; margin-bottom: 8px; color: ${theme.colors.text};">${post.title}</h3>
          <p style="font-size: 0.875rem; color: ${theme.colors.textSecondary}; margin-bottom: 8px;">${post.excerpt}</p>
          ${tagsHtml ? `<div style="display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 8px;">${tagsHtml}</div>` : ''}
          ${linkHtml}
        </div>
      </div>`;
    }

    return `<div style="border: 1px solid ${theme.colors.primary}20; border-radius: ${theme.borderRadius}px; overflow: hidden;">
      ${post.imageUrl ? `<img src="${post.imageUrl}" alt="${post.title}" style="width: 100%; height: 192px; object-fit: cover;">` : ''}
      <div style="padding: 20px;">
        ${meta ? `<p style="font-size: 0.75rem; color: ${theme.colors.textSecondary}; margin-bottom: 8px;">${meta}</p>` : ''}
        <h3 style="font-size: 1.125rem; margin-bottom: 8px; color: ${theme.colors.text};">${post.title}</h3>
        <p style="font-size: 0.875rem; color: ${theme.colors.textSecondary}; margin-bottom: 8px;">${post.excerpt}</p>
        ${tagsHtml ? `<div style="display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 8px;">${tagsHtml}</div>` : ''}
        ${linkHtml}
      </div>
    </div>`;
  }).join('');

  return `
  <section style="background-color: ${theme.colors.background}; padding: 80px 24px;">
    <div class="container">
      <h2 style="font-size: 2rem; text-align: center; margin-bottom: 8px; color: ${theme.colors.text};">${section.title}</h2>
      ${section.subtitle ? `<p style="text-align: center; margin-bottom: 32px; color: ${theme.colors.textSecondary};">${section.subtitle}</p>` : ''}
      ${layout === 'list' ? `<div style="max-width: 720px; margin: 0 auto;">${postsHtml}</div>` : `<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 24px;">${postsHtml}</div>`}
    </div>
  </section>`;
}

function generateFAQSection(section: any, theme: any): string {
  const layout = section.layout || 'accordion';
  const itemsHtml = (section.items || []).map((item: any) => {
    if (layout === 'grid') {
      return `<div style="padding: 20px; border: 1px solid ${theme.colors.primary}20; border-radius: ${theme.borderRadius}px;">
        <h3 style="font-size: 1rem; font-weight: 600; margin-bottom: 8px; color: ${theme.colors.text};">❓ ${item.question}</h3>
        <p style="font-size: 0.875rem; color: ${theme.colors.textSecondary};">${item.answer}</p>
      </div>`;
    }
    return `<details style="border: 1px solid ${theme.colors.primary}20; border-radius: ${theme.borderRadius}px; margin-bottom: 12px;">
      <summary style="padding: 16px; font-weight: 500; cursor: pointer; color: ${theme.colors.text};">${item.question}</summary>
      <div style="padding: 0 16px 16px; font-size: 0.875rem; color: ${theme.colors.textSecondary};">${item.answer}</div>
    </details>`;
  }).join('');

  return `
  <section style="background-color: ${theme.colors.background}; padding: 80px 24px;">
    <div class="container" style="max-width: 720px;">
      <h2 style="font-size: 2rem; text-align: center; margin-bottom: 8px; color: ${theme.colors.text};">${section.title}</h2>
      ${section.subtitle ? `<p style="text-align: center; margin-bottom: 32px; color: ${theme.colors.textSecondary};">${section.subtitle}</p>` : ''}
      ${layout === 'grid' ? `<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px;">${itemsHtml}</div>` : `<div>${itemsHtml}</div>`}
    </div>
  </section>`;
}

function generateNewsletterSection(section: any, theme: any): string {
  const bgStyle = section.backgroundType === 'gradient' || section.backgroundType === 'color'
    ? `background: ${section.backgroundValue};`
    : section.backgroundType === 'image'
    ? `background-image: url('${section.backgroundValue}'); background-size: cover; background-position: center;`
    : '';
  const formAction = section.providerUrl ? ` action="${section.providerUrl}" method="post"` : '';

  return `
  <section style="${bgStyle} padding: 80px 24px; text-align: center;">
    <div style="max-width: 480px; margin: 0 auto;">
      <h2 style="font-size: 2rem; color: white; margin-bottom: 8px;">${section.title}</h2>
      ${section.subtitle ? `<p style="font-size: 1.125rem; color: rgba(255,255,255,0.9); margin-bottom: 24px;">${section.subtitle}</p>` : ''}
      <form${formAction} style="display: flex; gap: 8px; flex-wrap: wrap; justify-content: center;">
        <input type="email" name="email" placeholder="${section.placeholder || 'Enter your email'}" required style="flex: 1; min-width: 200px; padding: 12px 16px; border: none; border-radius: ${theme.borderRadius}px; font-size: 1rem;">
        <button type="submit" class="btn" style="background-color: ${theme.colors.primary}; white-space: nowrap;">${section.buttonText}</button>
      </form>
    </div>
  </section>`;
}

export function downloadHTML(portfolio: PortfolioData) {


  const html = generateHTML(portfolio);
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'portfolio.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadJSON(portfolio: PortfolioData) {
  const json = JSON.stringify(portfolio, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'portfolio.json';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function escapeFlow(value: string): string {
  return value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!);
}

// Halftone Reveal (export): set at the top of every generateHTML() run so the
// avatar/gallery <img> emitters can stamp data-halftone-src onto the photos
// the runtime press script paints. null while the effect is off.
let halftoneExportTargets: { background: boolean; avatar: boolean; gallery: boolean } | null = null;

function halftoneImgAttr(kind: 'avatar' | 'gallery', url: string | undefined): string {
  if (!halftoneExportTargets || !url) return '';
  if (!(kind === 'avatar' ? halftoneExportTargets.avatar : halftoneExportTargets.gallery)) return '';
  return ` data-halftone-src="${escapeFlow(String(url))}"`;
}

// Pixel Swap: CSS filter burned into the overlay when a photo has no
// dedicated alternate — must match PixelSwapPhoto.tsx AUTO_FILTERS.
const PIXEL_SWAP_AUTO_FILTERS: Record<string, string> = {
  off: '',
  grayscale: 'grayscale(1) contrast(1.05)',
  sepia: 'sepia(0.9) contrast(1.05)',
  invert: 'invert(1) hue-rotate(180deg)',
  'high-contrast': 'contrast(1.7) saturate(1.5)',
};

// Set by generateHTML before any section renders (see halftoneExportTargets).
let pixelSwapPress: PixelSwapEffect | null = null;

// Set by generateHTML before any section renders (see electricBorderImgAttr).
let electricBorderSettings: ElectricBorderEffect | null = null;

// Set by generateHTML before any section renders (see orbitStageAttr).
let orbitStageSettings: OrbitImagesEffect | null = null;

function pixelSwapImgAttr(kind: 'avatar' | 'gallery', url: string | undefined, swapUrl?: string | null): string {
  if (!pixelSwapPress || !url) return '';
  if (!(kind === 'avatar' ? pixelSwapPress.targets.avatar : pixelSwapPress.targets.gallery)) return '';
  if (!swapUrl && pixelSwapPress.autoStyle === 'off') return '';
  return ` data-pixelswap="${escapeFlow(swapUrl || '')}"`;
}

// Marks a photo for the published-page Electric Border runtime: the script
// inserts a relative wrapper around every img carrying this attribute and
// frames it with the same WebGL2 current shader the React component runs.
function electricBorderImgAttr(kind: 'avatar' | 'gallery', url: string | undefined): string {
  if (!electricBorderSettings || !url) return '';
  if (!(kind === 'avatar' ? electricBorderSettings.targets.avatar : electricBorderSettings.targets.gallery)) return '';
  return ' data-electric-border';
}

// Marks the avatar for the published-page Photo Orbit runtime: the script
// wraps the avatar in an orbit container and sends the section gallery along
// the same SVG path the React OrbitImages component animates. The JSON list
// is HTML-escaped by escapeFlow and read back with getAttribute.
function orbitImageList(gallery: Array<{ url?: string | null }> | undefined): string[] {
  const seen = new Set<string>();
  const list: string[] = [];
  for (const img of gallery || []) {
    const src = img && typeof img.url === 'string' ? img.url : '';
    if (!src || seen.has(src)) continue;
    seen.add(src);
    list.push(src);
    if (list.length >= Math.max(1, orbitStageSettings!.maxImages)) break;
  }
  return list;
}

function orbitImageListAttr(list: string[]): string {
  return ' data-orbit-images="' + escapeFlow(JSON.stringify(list)) + '"';
}

function orbitStageAttr(url: string | undefined, gallery: Array<{ url?: string | null }> | undefined): string {
  if (!orbitStageSettings || !url) return '';
  if (!orbitStageSettings.targets.avatar) return '';
  const list = orbitImageList(gallery);
  if (!list.length) return '';
  return ' data-orbit-stage' + orbitImageListAttr(list);
}

// Marks a photo-grid container for the published-page Photo Orbit runtime in
// gallery mode: the script hides the grid's children in place (no-JS fallback
// keeps the photos) and builds the orbit inside the stamped container.
function orbitGalleryAttr(gallery: Array<{ url?: string | null }> | undefined, inner: string): string {
  if (!orbitStageSettings || !orbitStageSettings.targets.gallery) return inner;
  const list = orbitImageList(gallery);
  if (!list.length) return inner;
  return `<div${orbitImageListAttr(list)} data-orbit-gallery>${inner}</div>`;
}

// Full-Screen Photo Browse (published pages): replaces the photo grid when the
// gallery's full-screen browsing toggle is on. The first photo fills a
// fixed-height deck; the CSS scroll-snap container is focusable, so wheel,
// touch swipe and arrow keys all glide vertically from photo to photo.
type DeckImage = { url: string; caption?: string; description?: string; showDescription?: boolean; swapImage?: string };
function verticalDeckHtml(images: DeckImage[], showDesc: (image: DeckImage & { showDescription?: boolean }) => boolean): string {
  const slides = images.map(image => {
    const panel = showDesc(image) && (image.caption || image.description)
      ? `<figcaption style="flex-shrink:0;background:rgba(255,255,255,0.92);color:#000;padding:10px 14px;">${image.caption ? `<strong>${escapeFlow(image.caption)}</strong>` : ''}${image.description ? `<span style="display:block;font-size:0.85rem;line-height:1.5;white-space:pre-wrap;">${escapeFlow(image.description)}</span>` : ''}</figcaption>`
      : '';
    return `<figure class="pb-vdeck-slide" style="margin:0;height:100%;scroll-snap-align:start;display:flex;flex-direction:column;"><img src="${escapeFlow(image.url)}"${pixelSwapImgAttr('gallery', image.url, image.swapImage)}${electricBorderImgAttr('gallery', image.url)} alt="${escapeFlow(image.caption ?? 'Gallery image')}" style="flex:1;min-height:0;width:100%;object-fit:contain;display:block;">${panel}</figure>`;
  }).join('');
  const counter = `<div class="pb-vdeck-counter" style="position:absolute;left:50%;top:12px;transform:translateX(-50%);background:rgba(0,0,0,0.55);color:#fff;padding:2px 12px;border-radius:9999px;font-size:12px;">1 / ${images.length}</div>`;
  const script = `<script>(function(){var s=document.currentScript,d=s.parentNode,sc=d.querySelector('.pb-vdeck-scroll'),c=d.querySelector('.pb-vdeck-counter');if(!sc||!c)return;sc.addEventListener('scroll',function(){var n=${images.length};c.textContent=(Math.min(n,Math.max(1,Math.round(sc.scrollTop/sc.clientHeight)+1)))+' / '+n;},{passive:true});})();</script>`;
  return `<div class="pb-vdeck" style="position:relative;height:min(80vh,640px);overflow:hidden;"><div class="pb-vdeck-scroll" tabindex="0" style="height:100%;overflow-y:auto;scroll-snap-type:y mandatory;overscroll-behavior:contain;scrollbar-width:none;">${slides}</div>${counter}${script}</div>`;
}

function generateFlowHero(block: FlowBlock, elasticName = false, cipherName = false, ghostName = false): string {
  const section = block.section as HeroSection;
  const text = (tag: string, value: string) => `<${tag} style="text-align:center;white-space:pre-wrap;">${escapeFlow(value)}</${tag}>`;
  switch (block.key) {
    case 'name': return elasticName
      ? `<h1 style="text-align:center;position:relative;"><span style="visibility:hidden;white-space:pre-wrap;">${escapeFlow(section.name)}</span><span id="pb-elastic-mount" style="position:absolute;inset:0;"></span></h1>`
      : cipherName
      ? `<h1 data-cipher-reveal style="text-align:center;white-space:pre-wrap;">${escapeFlow(section.name)}</h1>`
      : ghostName
      ? `<h1 data-ghost-type style="text-align:center;white-space:pre-wrap;">${escapeFlow(section.name)}</h1>`
      : text('h1', section.name);
    case 'title': return text('h2', section.title);
    case 'subtitle': return text('p', section.subtitle);
    case 'bio': return text('p', section.bio);
    case 'avatar': return `<img src="${escapeFlow(section.avatar)}"${halftoneImgAttr('avatar', section.avatar)}${pixelSwapImgAttr('avatar', section.avatar, section.avatarSwapImage)}${electricBorderImgAttr('avatar', section.avatar)}${orbitStageAttr(section.avatar, section.galleryImages)} alt="${escapeFlow(section.name)}" style="display:block;margin:auto;width:${section.avatarWidth ?? 120}px;height:${section.avatarHeight ?? 120}px;object-fit:cover;border-radius:${section.avatarShape === 'square' ? '0' : section.avatarShape === 'rounded' ? '12px' : '50%'};">`;
    case 'ctaButtons': return `<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;">${section.ctaButtons.map(button => `<a class="btn" href="${escapeFlow(safeHref(button.link))}">${escapeFlow(button.label)}</a>`).join('')}</div>`;
    case 'pdf': {
      const source = pdfSource(section.pdf?.url);
      if (!source) return '';
      const title = escapeFlow(section.pdf?.title || 'PDF document');
      const embedded = escapeFlow(safeEmbedUrl(source.split('#')[0] + '#toolbar=0&navpanes=0&view=FitH'));
      return `<div data-hero-pdf style="width:${pdfWidth(section.pdf?.width)}%;margin:auto;"><div style="display:flex;gap:12px;justify-content:space-between;padding:8px 0;"><strong>${title}</strong><a href="${escapeFlow(safeHref(source))}" ${source.startsWith('data:') ? 'download="document.pdf"' : 'target="_blank" rel="noopener noreferrer"'}>Open PDF</a></div><iframe src="${embedded}" title="${title}" style="display:block;width:100%;height:${pdfHeight(section.pdf?.height)}px;border:0;"></iframe></div>`;
    }
    case 'galleryImages': { const galleryHtml = section.galleryBrowseLightbox && (section.galleryImages?.length ?? 0) > 0 ? verticalDeckHtml(section.galleryImages!, image => !!(image.showDescription ?? section.galleryShowDescriptions)) : `<div style="display:grid;gap:16px;grid-template-columns:repeat(${section.galleryGridCols ?? 2},minmax(0,1fr));">${section.galleryImages?.map(image => `<figure style="margin:0;"><img src="${escapeFlow(image.url)}"${halftoneImgAttr('gallery', image.url)}${pixelSwapImgAttr('gallery', image.url, image.swapImage)}${electricBorderImgAttr('gallery', image.url)} alt="${escapeFlow(image.caption ?? 'Gallery image')}" style="display:block;width:100%;height:auto;">${image.caption ? `<figcaption style="font-weight:600;margin-top:8px;color:#000;">${escapeFlow(image.caption)}</figcaption>` : ''}${(image.showDescription ?? section.galleryShowDescriptions) && image.description ? `<p style="margin:4px 0 0;font-size:0.875rem;line-height:1.5;color:#000;white-space:pre-wrap;">${escapeFlow(image.description)}</p>` : ''}</figure>`).join('') ?? ''}</div>`;
      return orbitGalleryAttr(section.galleryImages, galleryHtml); }
    case 'galleryVideos': return `<div style="display:grid;gap:16px;grid-template-columns:repeat(${section.galleryVideoGridCols ?? 1},minmax(0,1fr));">${section.galleryVideos?.map(video => video.type === 'uploaded' ? `<video src="${escapeFlow(video.url)}" controls style="width:100%;aspect-ratio:16/9;"></video>` : `<iframe src="${escapeFlow(safeEmbedUrl(video.url))}" title="${escapeFlow(video.caption ?? 'Video')}" allowfullscreen style="width:100%;aspect-ratio:16/9;border:0;"></iframe>`).join('') ?? ''}</div>`;
    default: return '';
  }
}

function generateFlowAbout(block: FlowBlock): string {
  const section = block.section as AboutSection;
  const paragraph = (value: string) => `<p style="text-align:center;white-space:pre-wrap;">${escapeFlow(value)}</p>`;
  switch (block.key) {
    case 'tagline': return paragraph(section.tagline ?? '');
    case 'bio': return paragraph(section.content);
    case 'secondParagraph': return paragraph(section.secondParagraph ?? '');
    case 'quote': return `<blockquote>${escapeFlow(section.personalQuote ?? '')}</blockquote>`;
    case 'image': case 'secondImage': return `<img src="${escapeFlow(block.key === 'image' ? section.imageUrl ?? '' : section.secondImageUrl ?? '')}" alt="About" style="display:block;max-width:100%;height:auto;margin:auto;">`;
    case 'quickFacts': return `<div style="display:flex;flex-wrap:wrap;gap:24px;justify-content:center;">${section.quickFacts?.map(fact => `<div><strong>${escapeFlow(fact.value)}</strong><p>${escapeFlow(fact.label)}</p></div>`).join('') ?? ''}</div>`;
    case 'toolTags': return paragraph(section.toolTags?.join(' ? ') ?? '');
    case 'location': return paragraph([section.location, section.availabilityStatus].filter(Boolean).join(' ? '));
    case 'languages': return paragraph(section.languages?.map(language => `${language.language} (${language.proficiency})`).join(' ? ') ?? '');
    case 'cta': return `<a class="btn" href="${escapeFlow(safeHref(section.ctaButtonLink ?? '#'))}">${escapeFlow(section.ctaButtonText ?? '')}</a>`;
    case 'resume': return section.resumeDisplayMode === 'download' ? `<a href="${escapeFlow(safeHref(section.resumeUrl ?? ''))}" download>Download resume</a>` : `<iframe src="${escapeFlow(safeEmbedUrl(section.resumeUrl))}" title="Resume" style="display:block;width:100%;height:${section.resumeHeight ?? 600}px;border:0;"></iframe>`;
    case 'video': return `<iframe src="${escapeFlow(safeEmbedUrl(section.videoUrl))}" title="About video" allowfullscreen style="display:block;width:100%;aspect-ratio:16/9;border:0;"></iframe>`;
    case 'gallery': { const galleryHtml = section.galleryBrowseLightbox && (section.galleryImages?.length ?? 0) > 0 ? verticalDeckHtml(section.galleryImages!, image => !!(image.showDescription ?? section.galleryShowDescriptions)) : `<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;">${section.galleryImages?.map(image => `<figure style="margin:0;"><img src="${escapeFlow(image.url)}"${halftoneImgAttr('gallery', image.url)}${pixelSwapImgAttr('gallery', image.url, image.swapImage)}${electricBorderImgAttr('gallery', image.url)} alt="${escapeFlow(image.caption ?? 'Gallery image')}" style="display:block;width:100%;height:auto;">${(image.showDescription ?? section.galleryShowDescriptions) && image.caption ? `<figcaption style="font-weight:600;margin-top:8px;color:#000;">${escapeFlow(image.caption)}</figcaption>` : ''}${(image.showDescription ?? section.galleryShowDescriptions) && image.description ? `<p style="margin:4px 0 0;font-size:0.875rem;line-height:1.5;color:#000;white-space:pre-wrap;">${escapeFlow(image.description)}</p>` : ''}</figure>`).join('') ?? ''}</div>`;
      return orbitGalleryAttr(section.galleryImages, galleryHtml); }
    default: return '';
  }
}

// ============================================================
// Elastic Mesh — vanilla WebGL2 port of the ElasticMesh component.
// The exported hero paints a visibility-hidden copy of the name so the h1
// keeps its box, and this script inflates the name into a squishy object
// (press / drag / poke with spring physics) in an overlay canvas.
// ============================================================
const EM_VERTEX = `#version 300 es
in vec2 aPosition;
in vec2 aRest;
in vec4 aStrain;
in vec3 aDent;
uniform vec2 uViewport;
uniform vec2 uOffset;
out vec2 vRest;
out vec4 vStrain;
out vec3 vDent;
void main() {
  vRest = aRest;
  vStrain = aStrain;
  vDent = aDent;
  vec2 clip = (aPosition + uOffset) / uViewport * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
}`;

const EM_SHADOW = `#version 300 es
precision highp float;
in vec2 vRest;
in vec4 vStrain;
in vec3 vDent;
uniform sampler2D uField;
uniform vec3 uShadowColor;
uniform float uShadow;
uniform vec4 uParts[64];
uniform float uClock;
float arrival(float delay) {
  float t = max(uClock - delay, 0.0);
  float omega = 15.0;
  float zeta = 0.38;
  float damped = omega * sqrt(1.0 - zeta * zeta);
  return 1.0 - exp(-zeta * omega * t) * (cos(damped * t) + zeta * omega / damped * sin(damped * t));
}
float owner(vec2 rest) {
  ivec2 size = textureSize(uField, 0);
  ivec2 texel = clamp(ivec2(rest * vec2(size)), ivec2(0), size - 1);
  return floor(texelFetch(uField, texel, 0).w + 0.5);
}
vec3 settle(vec2 rest) {
  if (uClock > 9.0) return vec3(rest, 1.0);
  float id = owner(rest);
  if (id < 0.5 || id > 64.5) return vec3(rest, 1.0);
  vec4 part = uParts[int(id) - 1];
  float presence = arrival(part.z);
  float size = max(mix(0.5, 1.0, presence), 0.05);
  vec2 moved = part.xy + (rest - part.xy) / size;
  return vec3(moved, presence * step(abs(owner(moved) - id), 0.5));
}
out vec4 outColor;
void main() {
  vec3 arrived = settle(vRest);
  float shade = texture(uField, arrived.xy).z * uShadow * clamp(arrived.z, 0.0, 1.0) * (1.0 - 0.35 * clamp(vDent.x, 0.0, 1.0));
  outColor = vec4(uShadowColor * shade, shade);
}`;
const EM_SURFACE = `#version 300 es
precision highp float;
in vec2 vRest;
in vec4 vStrain;
in vec3 vDent;
uniform sampler2D uField;
uniform sampler2D uSlope;
uniform sampler2D uPaint;
uniform vec3 uColor;
uniform float uPaintMix;
uniform float uMaterial;
uniform float uLight;
uniform float uInflate;
uniform mat3 uTurn;
uniform vec4 uParts[64];
uniform float uClock;
out vec4 outColor;
float arrival(float delay) {
  float t = max(uClock - delay, 0.0);
  float omega = 15.0;
  float zeta = 0.38;
  float damped = omega * sqrt(1.0 - zeta * zeta);
  return 1.0 - exp(-zeta * omega * t) * (cos(damped * t) + zeta * omega / damped * sin(damped * t));
}
float owner(vec2 rest) {
  ivec2 size = textureSize(uField, 0);
  ivec2 texel = clamp(ivec2(rest * vec2(size)), ivec2(0), size - 1);
  return floor(texelFetch(uField, texel, 0).w + 0.5);
}
vec3 settle(vec2 rest) {
  if (uClock > 9.0) return vec3(rest, 1.0);
  float id = owner(rest);
  if (id < 0.5 || id > 64.5) return vec3(rest, 1.0);
  vec4 part = uParts[int(id) - 1];
  float presence = arrival(part.z);
  float size = max(mix(0.5, 1.0, presence), 0.05);
  vec2 moved = part.xy + (rest - part.xy) / size;
  return vec3(moved, presence * step(abs(owner(moved) - id), 0.5));
}
vec4 cubic(float v) {
  vec4 n = vec4(1.0, 2.0, 3.0, 4.0) - v;
  vec4 s = n * n * n;
  float x = s.x;
  float y = s.y - 4.0 * s.x;
  float z = s.z - 4.0 * s.y + 6.0 * s.x;
  return vec4(x, y, z, 6.0 - x - y - z) / 6.0;
}
vec2 smoothSlope(vec2 uv) {
  vec2 size = vec2(textureSize(uSlope, 0));
  vec2 cell = uv * size - 0.5;
  vec2 f = fract(cell);
  cell -= f;
  vec4 xc = cubic(f.x);
  vec4 yc = cubic(f.y);
  vec4 corner = cell.xxyy + vec2(-0.5, 1.5).xyxy;
  vec4 sum = vec4(xc.xz + xc.yw, yc.xz + yc.yw);
  vec4 offset = (corner + vec4(xc.yw, yc.yw) / sum) / size.xxyy;
  vec2 a = texture(uSlope, offset.xz).xy;
  vec2 b = texture(uSlope, offset.yz).xy;
  vec2 c = texture(uSlope, offset.xw).xy;
  vec2 d = texture(uSlope, offset.yw).xy;
  float sx = sum.x / (sum.x + sum.y);
  float sy = sum.z / (sum.z + sum.w);
  return mix(mix(d, c, sx), mix(b, a, sx), sy);
}
float panel(vec3 r, vec3 center, vec2 size, float soft) {
  vec3 forward = normalize(center);
  vec3 side = normalize(cross(vec3(0.0, 1.0, 0.0), forward));
  vec3 lift = cross(forward, side);
  float facing = dot(r, forward);
  vec2 local = vec2(dot(r, side), dot(r, lift)) / max(facing, 0.1);
  vec2 q = abs(local) - size;
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  return smoothstep(soft, -soft, d) * smoothstep(0.05, 0.3, facing);
}
vec3 studio(vec3 r, float blur) {
  float y = r.y;
  vec3 skyLow = mix(vec3(0.92, 0.95, 1.0), vec3(1.0), uLight);
  vec3 skyHigh = mix(vec3(0.1, 0.11, 0.14), vec3(0.62, 0.64, 0.7), uLight);
  vec3 groundNear = mix(vec3(0.12, 0.11, 0.1), vec3(0.3, 0.29, 0.28), uLight);
  vec3 groundFar = mix(vec3(0.005), vec3(0.1), uLight);
  vec3 sky = mix(skyLow, skyHigh, smoothstep(0.0, 0.75, y));
  vec3 ground = mix(groundNear, groundFar, smoothstep(0.0, -0.4, y));
  float edge = 0.004 + blur;
  vec3 c = mix(ground, sky, smoothstep(-edge, edge, y));
  float glow = 0.035 + blur;
  c += vec3(2.2) * exp(-pow((y - 0.02) / glow, 2.0)) * (0.035 / glow);
  c += vec3(7.0) * panel(r, vec3(-0.55, 0.55, 0.62), vec2(0.36, 0.2), 0.025 + blur);
  c += vec3(4.5) * panel(r, vec3(0.9, 0.18, 0.4), vec2(0.045, 0.85), 0.01 + blur) * (0.045 / (0.045 + blur));
  c += vec3(3.2) * panel(r, vec3(-0.95, 0.1, 0.32), vec2(0.035, 0.7), 0.01 + blur) * (0.035 / (0.035 + blur));
  c += vec3(2.4) * panel(r, vec3(0.0, 0.92, 0.38), vec2(1.1, 0.045), 0.01 + blur) * (0.045 / (0.045 + blur));
  return c;
}
vec3 tone(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}
void main() {
  vec3 arrived = settle(vRest);
  vec2 rest = arrived.xy;
  float presence = arrived.z;
  vec4 field = texture(uField, rest);
  float edge = field.y;
  float edgeWidth = max(fwidth(edge), 0.0001);
  if (edge < -3.0 * edgeWidth || presence <= 0.001) discard;
  float cover = clamp(edge / edgeWidth + 0.5, 0.0, 1.0);
  vec2 slope = smoothSlope(rest);
  mat2 strain = mat2(vStrain.xy, vStrain.zw);
  float area = max(determinant(strain), 0.2);
  float lift = uInflate * presence * inversesqrt(area);
  float keep = clamp(1.0 - vDent.x, 0.15, 1.6);
  vec2 restGradient = (slope * keep - field.x * vDent.yz) * lift;
  vec2 gradient = inverse(transpose(strain)) * restGradient;
  vec3 normal = normalize(vec3(-gradient.x, gradient.y, 1.0));
  float depth = field.x * keep * lift;
  vec3 turned = uTurn * normal;
  vec3 reflected = uTurn * reflect(vec3(0.0, 0.0, -1.0), normal);
  float footprint = length(fwidth(reflected));
  float facing = max(normal.z, 0.0);
  float fresnel = pow(1.0 - facing, 5.0);
  vec3 lightDir = normalize(vec3(-0.5, 0.62, 0.62));
  float wrap = max((dot(turned, lightDir) + 0.45) / 1.45, 0.0);
  float key = max(dot(turned, lightDir), 0.0);
  float occlusion = mix(0.55, 1.0, smoothstep(0.0, 12.0, depth));
  vec3 paint = texture(uPaint, rest).rgb;
  vec3 base = mix(uColor, paint, uPaintMix);
  vec3 color;
  if (uMaterial < 0.5) {
    vec3 env = studio(reflected, 0.04 + footprint * 0.6);
    float reflectance = 0.045 + 0.955 * fresnel;
    vec3 deep = base * base * 0.55;
    vec3 body = mix(deep, base * 1.08, wrap) * occlusion;
    body += base * pow(1.0 - facing, 2.0) * 0.18;
    color = body * (1.0 - reflectance) + tone(env * reflectance * 0.9);
  } else if (uMaterial < 1.5) {
    vec3 env = studio(reflected, footprint * 0.6);
    vec3 tint = mix(vec3(1.0), base, 0.6) * 0.92;
    vec3 reflectance = tint + (1.0 - tint) * fresnel;
    color = tone(env * reflectance * mix(0.55, 1.0, occlusion) * 1.1);
  } else if (uMaterial < 2.5) {
    vec3 env = studio(reflected, 0.03 + footprint * 0.6);
    float core = smoothstep(0.0, 1.0, facing);
    vec3 glow = mix(base * base * 0.35, min(base * 1.45 + 0.08, vec3(1.0)), core * core);
    vec3 body = glow * mix(0.7, 1.0, occlusion) + base * wrap * 0.18;
    float reflectance = 0.03 + 0.97 * fresnel;
    color = body * (1.0 - reflectance) + tone(env * reflectance * 0.85);
  } else {
    vec3 env = studio(reflected, 0.35 + footprint * 0.6);
    vec3 body = base * (0.3 + 0.7 * wrap) * mix(0.68, 1.0, occlusion);
    body += base * key * 0.12;
    color = body + tone(env * (0.012 + 0.18 * fresnel)) * 0.5;
  }
  float alpha = cover * smoothstep(0.0, 0.18, presence);
  outColor = vec4(color * alpha, alpha);
}`;
function generateElasticMeshScript(portfolio: PortfolioData): string {
  const elastic = elasticMeshSettings(portfolio);
  if (!elastic) return '';
  const theme = resolveTheme(portfolio.theme, portfolio.darkMode);
  const materials: Record<string, number> = { balloon: 0, chrome: 1, jelly: 2, clay: 3 };
  const clampN = (value: number, min: number, max: number) => {
    const number = Number(value);
    return Math.min(max, Math.max(min, Number.isFinite(number) ? number : max));
  };
  const bgMatch = /^#?([0-9a-fA-F]{6})$/.exec(String(theme.colors.background || '').trim());
  const background = bgMatch ? parseInt(bgMatch[1], 16) : 0x101010;
  const light = 0.299 * ((background >> 16) & 255) + 0.587 * ((background >> 8) & 255) + 0.114 * (background & 255) > 160;
  const hero = portfolio.sections.find((s) => s.type === 'hero') as any;
  const config = {
    text: String(hero?.name ?? ''),
    fontFamily: String(theme.typography.headingFont),
    fontWeight: 700,
    color: String(elastic.color),
    material: materials[elastic.material] ?? 0,
    inflate: clampN(elastic.inflate, 0.1, 3),
    stiffness: clampN(elastic.stiffness, 0, 1),
    wobble: clampN(elastic.wobble, 0, 1),
    grabRadius: clampN(elastic.grabRadius, 10, 400),
    stretch: clampN(elastic.stretch, 0, 1),
    press: clampN(elastic.press, 0, 1),
    shadow: clampN(elastic.shadow, 0, 1),
    intro: !!elastic.intro,
    light
  };
  return `
<script>
(function(){
var mount=document.getElementById('pb-elastic-mount');
if(!mount)return;
var S=${JSON.stringify(config)};
var VERTEX=${JSON.stringify(EM_VERTEX)};
var SHADOW=${JSON.stringify(EM_SHADOW)};
var SURFACE=${JSON.stringify(EM_SURFACE)};
var container=document.createElement('div');
container.style.cssText='position:absolute;inset:0;overflow:hidden;touch-action:pan-y;user-select:none;-webkit-user-select:none';
var canvas=document.createElement('canvas');
canvas.style.cssText='position:absolute;inset:0;display:block;width:100%;height:100%';
container.appendChild(canvas);
mount.appendChild(container);
var gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false});
if(!gl)return;
var MAX_FIELD=720,MAX_NODES=5200,STEP=1/480;
function clamp(v,a,b){return Math.min(b,Math.max(a,v));}
function compile(type,source){var sh=gl.createShader(type);if(!sh)return null;gl.shaderSource(sh,source);gl.compileShader(sh);if(gl.getShaderParameter(sh,gl.COMPILE_STATUS))return sh;gl.deleteShader(sh);return null;}
function link(fragmentSource){var vertex=compile(gl.VERTEX_SHADER,VERTEX),fragment=compile(gl.FRAGMENT_SHADER,fragmentSource),program=gl.createProgram();if(!vertex||!fragment||!program)return null;gl.attachShader(program,vertex);gl.attachShader(program,fragment);gl.bindAttribLocation(program,0,'aPosition');gl.bindAttribLocation(program,1,'aRest');gl.bindAttribLocation(program,2,'aStrain');gl.bindAttribLocation(program,3,'aDent');gl.linkProgram(program);gl.deleteShader(vertex);gl.deleteShader(fragment);if(gl.getProgramParameter(program,gl.LINK_STATUS))return program;gl.deleteProgram(program);return null;}
function locate(program,names){var r={};for(var i=0;i<names.length;i++)r[names[i]]=gl.getUniformLocation(program,names[i]);return r;}
function distance1d(f,n,d,v,z){var k=0;v[0]=0;z[0]=-Infinity;z[1]=Infinity;for(var q=1;q<n;q++){var s=(f[q]+q*q-(f[v[k]]+v[k]*v[k]))/(2*q-2*v[k]);while(s<=z[k]){k--;s=(f[q]+q*q-(f[v[k]]+v[k]*v[k]))/(2*q-2*v[k]);}k++;v[k]=q;z[k]=s;z[k+1]=Infinity;}k=0;for(var q2=0;q2<n;q2++){while(z[k+1]<q2)k++;d[q2]=(q2-v[k])*(q2-v[k])+f[v[k]];}}
function distanceField(grid,width,height){var n=Math.max(width,height),f=new Float64Array(n),d=new Float64Array(n),v=new Int32Array(n),z=new Float64Array(n+1);var x,y,i;for(x=0;x<width;x++){for(y=0;y<height;y++)f[y]=grid[y*width+x];distance1d(f,height,d,v,z);for(y=0;y<height;y++)grid[y*width+x]=d[y];}for(y=0;y<height;y++){for(x=0;x<width;x++)f[x]=grid[y*width+x];distance1d(f,width,d,v,z);for(x=0;x<width;x++)grid[y*width+x]=Math.sqrt(d[x]);}return grid;}
function nearestLabels(labels,width,height){var far=1e20,column=new Float64Array(width*height),site=new Int32Array(width*height),x,y,i,last;for(x=0;x<width;x++){last=-1;for(y=0;y<height;y++){i=y*width+x;if(labels[i])last=y;site[i]=last;column[i]=last>=0?(y-last)*(y-last):far;}last=-1;for(y=height-1;y>=0;y--){i=y*width+x;if(labels[i])last=y;if(last>=0&&(last-y)*(last-y)<column[i]){column[i]=(last-y)*(last-y);site[i]=last;}}}var out=new Float32Array(width*height),f=new Float64Array(width),v=new Int32Array(width),z=new Float64Array(width+1);for(y=0;y<height;y++){for(x=0;x<width;x++)f[x]=column[y*width+x];var k=0;v[0]=0;z[0]=-Infinity;z[1]=Infinity;for(var q=1;q<width;q++){var cut=(f[q]+q*q-(f[v[k]]+v[k]*v[k]))/(2*q-2*v[k]);while(cut<=z[k]){k--;cut=(f[q]+q*q-(f[v[k]]+v[k]*v[k]))/(2*q-2*v[k]);}k++;v[k]=q;z[k]=cut;z[k+1]=Infinity;}k=0;for(x=0;x<width;x++){while(z[k+1]<x)k++;var sx=v[k],sy=site[y*width+sx];out[y*width+x]=sy>=0?labels[sy*width+sx]:0;}}return out;}
function inflateField(mask,width,height){var levels=[{width:width,height:height,mask:mask}];while(Math.max(levels[levels.length-1].width,levels[levels.length-1].height)>48){var prev=levels[levels.length-1],w=Math.ceil(prev.width/2),h=Math.ceil(prev.height/2),next=new Float32Array(w*h);for(var y=0;y<h;y++)for(var x=0;x<w;x++){var sum=0,count=0;for(var dy=0;dy<2;dy++)for(var dx=0;dx<2;dx++){var sx=x*2+dx,sy=y*2+dy;if(sx<prev.width&&sy<prev.height){sum+=prev.mask[sy*prev.width+sx];count++;}}next[y*w+x]=sum/count;}levels.push({width:w,height:h,mask:next});}var solution=null;for(var level=levels.length-1;level>=0;level--){var w2=levels[level].width,h2=levels[level].height,m=levels[level].mask,current=new Float32Array(w2*h2);if(solution){var pw=levels[level+1].width,ph=levels[level+1].height;for(var y2=0;y2<h2;y2++)for(var x2=0;x2<w2;x2++){var fx=clamp((x2+0.5)/2-0.5,0,pw-1),fy=clamp((y2+0.5)/2-0.5,0,ph-1),x0=Math.floor(fx),y0=Math.floor(fy),x1=Math.min(pw-1,x0+1),y1=Math.min(ph-1,y0+1),tx=fx-x0,ty=fy-y0,top=solution[y0*pw+x0]*(1-tx)+solution[y0*pw+x1]*tx,bottom=solution[y1*pw+x0]*(1-tx)+solution[y1*pw+x1]*tx;current[y2*w2+x2]=top*(1-ty)+bottom*ty;}}var source=4<<0;source=Math.pow(4,level);var iterations=level===levels.length-1?300:60;for(var iteration=0;iteration<iterations;iteration++){for(var y3=0;y3<h2;y3++)for(var x3=0;x3<w2;x3++){var i=y3*w2+x3;if(m[i]<0.5){current[i]=0;continue;}var l=x3>0?current[i-1]:0,r=x3<w2-1?current[i+1]:0,u=y3>0?current[i-w2]:0,d=y3<h2-1?current[i+w2]:0;current[i]+=((l+r+u+d+source)*0.25-current[i])*1.85;}}solution=current;}return solution;}
function blurField(source,width,height,radius){var r=Math.max(1,Math.round(radius)),sigma=r/2.5,kernel=[],total=0,i;for(i=-r;i<=r;i++){var weight=Math.exp(-(i*i)/(2*sigma*sigma));kernel.push(weight);total+=weight;}for(i=0;i<kernel.length;i++)kernel[i]/=total;var temp=new Float32Array(width*height),out=new Float32Array(width*height),x,y,sum;for(y=0;y<height;y++)for(x=0;x<width;x++){sum=0;for(i=-r;i<=r;i++)sum+=source[y*width+clamp(x+i,0,width-1)]*kernel[i+r];temp[y*width+x]=sum;}for(y=0;y<height;y++)for(x=0;x<width;x++){sum=0;for(i=-r;i<=r;i++)sum+=temp[clamp(y+i,0,height-1)*width+x]*kernel[i+r];out[y*width+x]=sum;}return out;}
var surfaceProgram=link(SURFACE),shadowProgram=link(SHADOW);
if(!surfaceProgram||!shadowProgram)return;
var surface=locate(surfaceProgram,['uViewport','uOffset','uField','uPaint','uSlope','uColor','uPaintMix','uMaterial','uLight','uInflate','uTurn','uClock','uParts']);
var shade=locate(shadowProgram,['uViewport','uOffset','uField','uShadowColor','uShadow','uClock','uParts']);
var fieldTexture=gl.createTexture(),paintTexture=gl.createTexture(),slopeTexture=gl.createTexture();
[fieldTexture,paintTexture,slopeTexture].forEach(function(texture){gl.bindTexture(gl.TEXTURE_2D,texture);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));});
var vao=gl.createVertexArray(),restBuffer=gl.createBuffer(),dynamicBuffer=gl.createBuffer(),indexBuffer=gl.createBuffer();
gl.bindVertexArray(vao);
gl.bindBuffer(gl.ARRAY_BUFFER,restBuffer);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,0,0);
gl.bindBuffer(gl.ARRAY_BUFFER,dynamicBuffer);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,36,0);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,4,gl.FLOAT,false,36,8);gl.enableVertexAttribArray(3);gl.vertexAttribPointer(3,3,gl.FLOAT,false,36,24);
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indexBuffer);gl.bindVertexArray(null);
var probe=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
var reduce=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
var partData=new Float32Array(256),turnMatrix=new Float32Array([1,0,0,0,1,0,0,0,1]);
var mesh={cols:0,rows:0,spacing:1,count:0,indices:0,restX:new Float32Array(0),restY:new Float32Array(0),x:new Float32Array(0),y:new Float32Array(0),vx:new Float32Array(0),vy:new Float32Array(0),dent:new Float32Array(0),dentV:new Float32Array(0),grip:new Float32Array(0),gripX:new Float32Array(0),gripY:new Float32Array(0),active:new Uint8Array(0),neighbors:new Int32Array(0),dynamic:new Float32Array(0),anchorX:new Float32Array(0),anchorY:new Float32Array(0),indexType:gl.UNSIGNED_SHORT,activeCount:0,width:1,height:1};
var state={width:1,height:1,ready:false,fieldWidth:1,fieldHeight:1,fieldScale:1,sdf:new Float32Array(0),parts:[],clock:S.intro&&!reduce?0:10,colorKey:'',color:[0.31,0.42,1],pointer:{x:0,y:0,inside:false,down:false,startX:0,startY:0,startTime:0,dragging:false},hover:{x:0,y:0,vx:0,vy:0,power:0},turn:{x:0,y:0,vx:0,vy:0},accumulator:0,energy:1,buildToken:0};
var raf=0,last=0,visible=true,resizeTimer=0,resizePending=false;
function toRgb(value){if(!probe||!value)return[0.31,0.42,1];probe.fillStyle='#000000';probe.fillStyle=/^[0-9a-f]{3,8}$/i.test(value)?'#'+value:value;probe.fillRect(0,0,1,1);var d=probe.getImageData(0,0,1,1).data;return[d[0]/255,d[1]/255,d[2]/255];}
function sampleSdf(px,py){var fx=clamp(Math.round(px*state.fieldScale),0,state.fieldWidth-1),fy=clamp(Math.round(py*state.fieldScale),0,state.fieldHeight-1);return state.sdf[fy*state.fieldWidth+fx]||-1e6;}
function buildMesh(){var width=state.width,height=state.height,spacing=Math.max(7,Math.sqrt(width*height/MAX_NODES)),cols=Math.ceil(width/spacing)+1,rows=Math.ceil(height/spacing)+1,count=cols*rows,sx=width/(cols-1),sy=height/(rows-1);mesh.cols=cols;mesh.rows=rows;mesh.width=width;mesh.height=height;mesh.spacing=(sx+sy)/2;mesh.count=count;mesh.restX=new Float32Array(count);mesh.restY=new Float32Array(count);mesh.x=new Float32Array(count);mesh.y=new Float32Array(count);mesh.vx=new Float32Array(count);mesh.vy=new Float32Array(count);mesh.dent=new Float32Array(count);mesh.dentV=new Float32Array(count);mesh.grip=new Float32Array(count);mesh.gripX=new Float32Array(count);mesh.gripY=new Float32Array(count);mesh.active=new Uint8Array(count);mesh.dynamic=new Float32Array(count*9);var rest=new Float32Array(count*2),reach=-2.5*mesh.spacing,j,i,k;for(j=0;j<rows;j++)for(i=0;i<cols;i++){k=j*cols+i;var px=i*sx,py=j*sy;mesh.restX[k]=px;mesh.restY[k]=py;mesh.x[k]=px;mesh.y[k]=py;rest[k*2]=px/width;rest[k*2+1]=py/height;mesh.active[k]=state.ready&&sampleSdf(px,py)>reach?1:0;}var neighbors=new Int32Array(count*8).fill(-1),offsets=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]];for(j=0;j<rows;j++)for(i=0;i<cols;i++){k=j*cols+i;if(!mesh.active[k])continue;for(var n=0;n<8;n++){var ni=i+offsets[n][0],nj=j+offsets[n][1];if(ni<0||nj<0||ni>=cols||nj>=rows)continue;var nk=nj*cols+ni;if(mesh.active[nk])neighbors[k*8+n]=nk;}}mesh.neighbors=neighbors;var total=0;for(k=0;k<count;k++)total+=mesh.active[k];mesh.activeCount=total;var margin=-(Math.min(width,height)*0.14+mesh.spacing*3),near=new Uint8Array(count);for(k=0;k<count;k++)near[k]=state.ready&&sampleSdf(mesh.restX[k],mesh.restY[k])>margin?1:0;var quads=[];for(j=0;j<rows-1;j++)for(i=0;i<cols-1;i++){var a=j*cols+i,b=a+1,c=a+cols,d=c+1;if(near[a]||near[b]||near[c]||near[d])quads.push(a,c,b,b,c,d);}var indexData=count>65535?new Uint32Array(quads):new Uint16Array(quads);mesh.indexType=count>65535?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT;mesh.indices=quads.length;gl.bindBuffer(gl.ARRAY_BUFFER,restBuffer);gl.bufferData(gl.ARRAY_BUFFER,rest,gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indexBuffer);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indexData,gl.STATIC_DRAW);writeDynamic();}
function writeDynamic(){var cols=mesh.cols,rows=mesh.rows,x=mesh.x,y=mesh.y,dent=mesh.dent,dynamic=mesh.dynamic,spacing=mesh.spacing,sx=mesh.width/Math.max(1,cols-1),sy=mesh.height/Math.max(1,rows-1);for(var j=0;j<rows;j++)for(var i=0;i<cols;i++){var k=j*cols+i,l=i>0?k-1:k,r=i<cols-1?k+1:k,u=j>0?k-cols:k,d=j<rows-1?k+cols:k,spanX=(r-l)*sx||spacing,spanY=(d-u)/cols*sy||spacing,o=k*9;dynamic[o]=x[k];dynamic[o+1]=y[k];dynamic[o+2]=(x[r]-x[l])/spanX;dynamic[o+3]=(y[r]-y[l])/spanX;dynamic[o+4]=(x[d]-x[u])/spanY;dynamic[o+5]=(y[d]-y[u])/spanY;dynamic[o+6]=dent[k];dynamic[o+7]=(dent[r]-dent[l])/spanX;dynamic[o+8]=(dent[d]-dent[u])/spanY;}gl.bindBuffer(gl.ARRAY_BUFFER,dynamicBuffer);gl.bufferData(gl.ARRAY_BUFFER,dynamic,gl.DYNAMIC_DRAW);}
async function rasterize(){var token=++state.buildToken,width=state.width,height=state.height,scale=Math.min(1,MAX_FIELD/Math.max(width,height)),fw=Math.max(8,Math.round(width*scale)),fh=Math.max(8,Math.round(height*scale));var canvas2d=document.createElement('canvas');canvas2d.width=fw;canvas2d.height=fh;var ctx=canvas2d.getContext('2d',{willReadFrequently:true});if(!ctx)return;if(document.fonts)await document.fonts.load(S.fontWeight+' 100px '+S.fontFamily).catch(function(){return null;});if(token!==state.buildToken)return;var lines=String(S.text).split('\\n');ctx.font=S.fontWeight+' 100px '+S.fontFamily;var widest=1,ascent=0,descent=0,line;for(var li=0;li<lines.length;li++){line=ctx.measureText(lines[li]||' ');widest=Math.max(widest,line.actualBoundingBoxLeft+line.actualBoundingBoxRight);ascent=Math.max(ascent,line.actualBoundingBoxAscent);descent=Math.max(descent,line.actualBoundingBoxDescent);}var lineHeight=102,blockHeight=ascent+descent+lineHeight*(lines.length-1),size=Math.min(fw*0.8/widest,fh*0.7/blockHeight)*100;ctx.font=S.fontWeight+' '+size+'px '+S.fontFamily;ctx.fillStyle='#ffffff';ctx.textAlign='center';ctx.textBaseline='alphabetic';var k2=size/100,top=(fh-blockHeight*k2)/2+ascent*k2;for(var li2=0;li2<lines.length;li2++){line=ctx.measureText(lines[li2]||' ');var shift=(line.actualBoundingBoxLeft-line.actualBoundingBoxRight)/2;ctx.fillText(lines[li2],fw/2+shift,top+li2*lineHeight*k2);}var pixels=ctx.getImageData(0,0,fw,fh).data,count=fw*fh,mask=new Float32Array(count),inside=new Float64Array(count),outside=new Float64Array(count),i;for(i=0;i<count;i++){var a=pixels[i*4+3]/255;mask[i]=a;inside[i]=a>0.5?1e10:0;outside[i]=a>0.5?0:1e10;}distanceField(inside,fw,fh);distanceField(outside,fw,fh);var binary=new Float32Array(count),signed=new Float32Array(count);for(i=0;i<count;i++){binary[i]=mask[i]>0.5?1:0;signed[i]=mask[i]>0.02&&mask[i]<0.98?mask[i]-0.5:inside[i]>0?inside[i]-0.5:0.5-outside[i];}var labels=new Int32Array(count),parts=[],queue=new Int32Array(count);for(var start=0;start<count;start++){if(!binary[start]||labels[start])continue;var id=parts.length+1,head=0,tail=0,sumX=0,sumY=0,minX=Infinity;queue[tail++]=start;labels[start]=id;while(head<tail){var q=queue[head++],qx=q%fw,qy=(q-qx)/fw;sumX+=qx;sumY+=qy;if(qx<minX)minX=qx;if(qx>0&&binary[q-1]&&!labels[q-1]){labels[q-1]=id;queue[tail++]=q-1;}if(qx<fw-1&&binary[q+1]&&!labels[q+1]){labels[q+1]=id;queue[tail++]=q+1;}if(qy>0&&binary[q-fw]&&!labels[q-fw]){labels[q-fw]=id;queue[tail++]=q-fw;}if(qy<fh-1&&binary[q+fw]&&!labels[q+fw]){labels[q+fw]=id;queue[tail++]=q+fw;}}parts.push({x:sumX/tail/scale,y:sumY/tail/scale,left:minX,size:tail,delay:0});}var order=parts.slice().sort(function(p2,q2){return p2.left-q2.left;}),gap=order.length>1?Math.min(0.07,0.5/(order.length-1)):0;for(var oi=0;oi<order.length;oi++)order[oi].delay=oi*gap;var owners=parts.length<=64?nearestLabels(labels,fw,fh):new Float32Array(count),solution=blurField(inflateField(binary,fw,fh),fw,fh,2),edges=blurField(signed,fw,fh,2),shadowMask=blurField(binary,fw,fh,Math.max(4,Math.min(fw,fh)*0.045));var field=new Float32Array(count*4),sdf=new Float32Array(count),heights=new Float32Array(count);for(i=0;i<count;i++){var distance=edges[i]/scale;sdf[i]=distance;heights[i]=Math.sqrt(Math.max(0,2*solution[i]))/scale;field[i*4]=heights[i];field[i*4+1]=distance;field[i*4+2]=shadowMask[i];field[i*4+3]=owners[i];}var slopes=new Float32Array(count*2);for(var y=0;y<fh;y++)for(var x=0;x<fw;x++){var idx=y*fw+x,gx=(heights[y*fw+Math.min(fw-1,x+1)]-heights[y*fw+Math.max(0,x-1)])*0.5*scale,gy=(heights[Math.min(fh-1,y+1)*fw+x]-heights[Math.max(0,y-1)*fw+x])*0.5*scale,steep=Math.sqrt(gx*gx+gy*gy);if(steep>7){gx*=7/steep;gy*=7/steep;}slopes[idx*2]=gx;slopes[idx*2+1]=gy;}gl.bindTexture(gl.TEXTURE_2D,fieldTexture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,fw,fh,0,gl.RGBA,gl.FLOAT,field);gl.bindTexture(gl.TEXTURE_2D,slopeTexture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RG16F,fw,fh,0,gl.RG,gl.FLOAT,slopes);gl.bindTexture(gl.TEXTURE_2D,paintTexture);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,canvas2d);state.fieldWidth=fw;state.fieldHeight=fh;state.fieldScale=scale;state.sdf=sdf;state.parts=parts;partData.fill(0);for(var pi=0;pi<Math.min(64,parts.length);pi++){partData[pi*4]=parts[pi].x/width;partData[pi*4+1]=parts[pi].y/height;partData[pi*4+2]=parts[pi].delay;}state.ready=true;buildMesh();wake();}
function solve(dt){var s=S,count=mesh.count,x=mesh.x,y=mesh.y,vx=mesh.vx,vy=mesh.vy,restX=mesh.restX,restY=mesh.restY,dent=mesh.dent,dentV=mesh.dentV,active=mesh.active,neighbors=mesh.neighbors,grip=mesh.grip,gripX=mesh.gripX,gripY=mesh.gripY,spacing=mesh.spacing,firm=0.4+s.stiffness*1.2,anchor=350*firm*firm,couple=anchor*Math.pow(52/Math.sqrt(firm)/spacing,2),ratio=reduce?0.8:0.5-s.wobble*0.42,damping=2*ratio*Math.sqrt(anchor),dentAnchor=anchor*1.4,dentCouple=dentAnchor*Math.pow(18/spacing,2),dentDamping=2*(ratio+0.06)*Math.sqrt(dentAnchor),gripStiffness=anchor*30,gripDamping=1.2*Math.sqrt(gripStiffness),brush=state.pointer.dragging?0:10,hover=state.hover,pressRadius=s.grabRadius*0.32,pressInv=1/(2*pressRadius*pressRadius),pressPower=hover.power*s.press,pressDepth=state.pointer.dragging?1.6:1,energy=0;for(var k=0;k<count;k++){if(!active[k])continue;var ux=x[k]-restX[k],uy=y[k]-restY[k],ax=-anchor*ux-damping*vx[k],ay=-anchor*uy-damping*vy[k],ad=-dentAnchor*dent[k]-dentDamping*dentV[k],base=k*8;for(var n=0;n<8;n++){var m=neighbors[base+n];if(m<0)continue;var weight=n<4?1:0.5;ax+=couple*weight*(x[m]-restX[m]-ux);ay+=couple*weight*(y[m]-restY[m]-uy);ad+=dentCouple*weight*(dent[m]-dent[k]);}if(pressPower>0.001){var dx=x[k]-hover.x,dy=y[k]-hover.y,falloff=Math.exp(-(dx*dx+dy*dy)*pressInv);ad+=dentAnchor*2.6*pressDepth*pressPower*falloff;ax+=(anchor*0.3*dx+brush*hover.vx)*pressPower*falloff;ay+=(anchor*0.3*dy+brush*hover.vy)*pressPower*falloff;}if(grip[k]>0){ax+=grip[k]*(gripStiffness*(gripX[k]-x[k])-gripDamping*vx[k]);ay+=grip[k]*(gripStiffness*(gripY[k]-y[k])-gripDamping*vy[k]);}vx[k]+=ax*dt;vy[k]+=ay*dt;dentV[k]+=ad*dt;energy+=Math.abs(vx[k])+Math.abs(vy[k])+Math.abs(dentV[k])*spacing;}for(var k2=0;k2<count;k2++){if(!active[k2])continue;x[k2]+=vx[k2]*dt;y[k2]+=vy[k2]*dt;dent[k2]=clamp(dent[k2]+dentV[k2]*dt,-0.6,0.85);}return energy;}
function updateGrip(){var pointer=state.pointer,count=mesh.count,grip=mesh.grip,gripX=mesh.gripX,gripY=mesh.gripY;if(!pointer.dragging)return;var limit=Math.max(20,Math.min(state.width,state.height)*(0.08+S.stretch*0.32)),dx=pointer.x-pointer.startX,dy=pointer.y-pointer.startY,length=Math.sqrt(dx*dx+dy*dy),eased=length>0?limit*Math.tanh(length/limit)/length:0;for(var k=0;k<count;k++){if(grip[k]<=0)continue;gripX[k]=mesh.anchorX[k]+dx*eased;gripY[k]=mesh.anchorY[k]+dy*eased;}}
function grab(px,py){var count=mesh.count,x=mesh.x,y=mesh.y,grip=mesh.grip,active=mesh.active,radius=S.grabRadius*0.3,inv=1/(2*radius*radius);mesh.anchorX=new Float32Array(count);mesh.anchorY=new Float32Array(count);var total=0;for(var k=0;k<count;k++){if(!active[k])continue;var dx=x[k]-px,dy=y[k]-py,weight=Math.exp(-(dx*dx+dy*dy)*inv);grip[k]=weight>0.03?weight:0;mesh.anchorX[k]=x[k];mesh.anchorY[k]=y[k];total+=grip[k];}return total>0;}
function release(){mesh.grip.fill(0);state.pointer.dragging=false;}
function poke(px,py){var count=mesh.count,x=mesh.x,y=mesh.y,vx=mesh.vx,vy=mesh.vy,dentV=mesh.dentV,active=mesh.active,radius=S.grabRadius,inv=1/(2*radius*radius),strength=0.4+S.press;for(var k=0;k<count;k++){if(!active[k])continue;var dx=x[k]-px,dy=y[k]-py,falloff=Math.exp(-(dx*dx+dy*dy)*inv);dentV[k]+=9*strength*falloff;vx[k]+=dx*9*strength*falloff;vy[k]+=dy*9*strength*falloff;}}
function onSurface(px,py){var cols=mesh.cols,rows=mesh.rows,x=mesh.x,y=mesh.y,active=mesh.active,spacing=mesh.spacing,best=Infinity,bestK=-1,range=Math.ceil(80/spacing),ci=clamp(Math.round(px/(mesh.width/Math.max(1,cols-1))),0,cols-1),cj=clamp(Math.round(py/(mesh.height/Math.max(1,rows-1))),0,rows-1);for(var j=Math.max(0,cj-range);j<=Math.min(rows-1,cj+range);j++)for(var i=Math.max(0,ci-range);i<=Math.min(cols-1,ci+range);i++){var k=j*cols+i;if(!active[k])continue;var d=Math.sqrt(Math.pow(x[k]-px,2)+Math.pow(y[k]-py,2));if(d<best){best=d;bestK=k;}}if(bestK<0)return false;return sampleSdf(mesh.restX[bestK]+(px-x[bestK]),mesh.restY[bestK]+(py-y[bestK]))>-4;}
function applyResize(){var width=Math.max(1,container.clientWidth),height=Math.max(1,container.clientHeight),ratio=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.max(1,Math.round(width*ratio));canvas.height=Math.max(1,Math.round(height*ratio));if(width!==state.width||height!==state.height){var first=!state.ready&&!state.buildToken;state.width=width;state.height=height;window.clearTimeout(resizeTimer);if(first)rasterize();else resizeTimer=window.setTimeout(rasterize,160);}}
function resize(){resizePending=true;wake();}
function render(){var colorKey=S.color;if(colorKey!==state.colorKey){state.colorKey=colorKey;state.color=toRgb(S.color);}gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);if(!state.ready||!mesh.indices)return;gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.bindVertexArray(vao);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,fieldTexture);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,paintTexture);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,slopeTexture);if(S.shadow>0){gl.useProgram(shadowProgram);gl.uniform2f(shade.uViewport,mesh.width,mesh.height);var drop=Math.min(mesh.width,mesh.height)*0.035*S.inflate;gl.uniform2f(shade.uOffset,drop*0.25,drop);gl.uniform1i(shade.uField,0);if(S.light)gl.uniform3f(shade.uShadowColor,0.08,0.08,0.14);else gl.uniform3f(shade.uShadowColor,0,0,0);gl.uniform1f(shade.uShadow,S.shadow*(S.light?0.35:0.7));gl.uniform1f(shade.uClock,state.clock);gl.uniform4fv(shade.uParts,partData);gl.drawElements(gl.TRIANGLES,mesh.indices,mesh.indexType,0);}gl.useProgram(surfaceProgram);gl.uniform2f(surface.uViewport,mesh.width,mesh.height);gl.uniform2f(surface.uOffset,0,0);gl.uniform1i(surface.uField,0);gl.uniform1i(surface.uPaint,1);gl.uniform1i(surface.uSlope,2);var yaw=state.turn.x,pitch=state.turn.y,cy=Math.cos(yaw),sy2=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);turnMatrix[0]=cy;turnMatrix[1]=sy2*sp;turnMatrix[2]=-sy2*cp;turnMatrix[3]=0;turnMatrix[4]=cp;turnMatrix[5]=sp;turnMatrix[6]=sy2;turnMatrix[7]=-cy*sp;turnMatrix[8]=cy*cp;gl.uniformMatrix3fv(surface.uTurn,false,turnMatrix);gl.uniform3f(surface.uColor,state.color[0],state.color[1],state.color[2]);gl.uniform1f(surface.uPaintMix,0);gl.uniform1f(surface.uMaterial,S.material);gl.uniform1f(surface.uLight,S.light?1:0);gl.uniform1f(surface.uInflate,S.inflate);gl.uniform1f(surface.uClock,state.clock);gl.uniform4fv(surface.uParts,partData);gl.drawElements(gl.TRIANGLES,mesh.indices,mesh.indexType,0);gl.bindVertexArray(null);}
function frame(now){raf=0;if(resizePending){resizePending=false;applyResize();}if(!visible||document.hidden)return;var dt=last?Math.min(0.05,(now-last)/1000):1/60;last=now;if(reduce||!S.intro)state.clock=10;else if(state.ready&&state.clock<10)state.clock=state.clock+dt>1.8?10:state.clock+dt;var hover=state.hover,pointer=state.pointer,pressing=state.ready&&(pointer.dragging||(pointer.inside&&!pointer.down&&onSurface(pointer.x,pointer.y))),follow=1-Math.exp(-dt/0.05),nextX=hover.x+(pointer.x-hover.x)*follow,nextY=hover.y+(pointer.y-hover.y)*follow,blend=1-Math.exp(-dt/0.04);hover.vx+=((nextX-hover.x)/Math.max(dt,0.001)-hover.vx)*blend;hover.vy+=((nextY-hover.y)/Math.max(dt,0.001)-hover.vy)*blend;hover.x=nextX;hover.y=nextY;var goal=pressing?1:0;hover.power+=(goal-hover.power)*(1-Math.exp(-dt/(pressing?0.12:0.25)));var turn=state.turn,aimX=pointer.inside&&!reduce?(pointer.x/Math.max(1,mesh.width)-0.5)*0.7:0,aimY=pointer.inside&&!reduce?(pointer.y/Math.max(1,mesh.height)-0.5)*0.4:0;turn.vx+=(28*(aimX-turn.x)-10*turn.vx)*dt;turn.vy+=(28*(aimY-turn.y)-10*turn.vy)*dt;turn.x+=turn.vx*dt;turn.y+=turn.vy*dt;var turning=Math.abs(aimX-turn.x)>0.0005||Math.abs(aimY-turn.y)>0.0005||Math.abs(turn.vx)>0.001||Math.abs(turn.vy)>0.001,energy=0;if(state.ready){updateGrip();state.accumulator+=dt;var steps=0;while(state.accumulator>=STEP&&steps<40){energy=solve(STEP);state.accumulator-=STEP;steps++;}if(steps===40)state.accumulator=0;writeDynamic();}state.energy=energy;render();var settling=!state.ready||state.clock<10||Math.abs(goal-hover.power)>0.002||turning||Math.sqrt(Math.pow(pointer.x-hover.x,2)+Math.pow(pointer.y-hover.y,2))>0.1||pointer.dragging||energy>0.05*Math.max(1,mesh.activeCount);if(settling)raf=requestAnimationFrame(frame);else last=0;}
function wake(){if(!raf&&visible&&!document.hidden)raf=requestAnimationFrame(frame);}
function locatePointer(event){var rect=container.getBoundingClientRect();state.pointer.x=event.clientX-rect.left;state.pointer.y=event.clientY-rect.top;state.pointer.inside=state.pointer.x>=0&&state.pointer.y>=0&&state.pointer.x<=rect.width&&state.pointer.y<=rect.height;}
function onPointerMove(event){locatePointer(event);wake();}
function onPointerDown(event){locatePointer(event);if(!state.ready||!onSurface(state.pointer.x,state.pointer.y))return;state.pointer.down=true;state.pointer.startX=state.pointer.x;state.pointer.startY=state.pointer.y;state.pointer.startTime=performance.now();state.pointer.dragging=grab(state.pointer.x,state.pointer.y);if(container.setPointerCapture)container.setPointerCapture(event.pointerId);wake();}
function onPointerUp(event){if(!state.pointer.down)return;locatePointer(event);var moved=Math.sqrt(Math.pow(state.pointer.x-state.pointer.startX,2)+Math.pow(state.pointer.y-state.pointer.startY,2)),quick=performance.now()-state.pointer.startTime<260;release();if(moved<8&&quick)poke(state.pointer.x,state.pointer.y);state.pointer.down=false;wake();}
function onPointerLeave(){state.pointer.inside=false;wake();}
function onVisibility(){last=0;wake();}
var resizeObserver=new ResizeObserver(resize);resizeObserver.observe(container);
var intersection=new IntersectionObserver(function(entries){visible=entries.some(function(entry){return entry.isIntersecting;});if(visible){last=0;wake();}});intersection.observe(container);
container.addEventListener('pointerdown',onPointerDown);
window.addEventListener('pointermove',onPointerMove,{passive:true});
window.addEventListener('pointerup',onPointerUp);
window.addEventListener('pointercancel',onPointerUp);
container.addEventListener('pointerleave',onPointerLeave);
document.addEventListener('visibilitychange',onVisibility);
resize();
})();
</script>`;
}

// Cipher Reveal static port: no libraries, no framework — a plain interval
// loop over the [data-cipher-reveal] headline. The real text ships in the
// HTML (readable without JS), then the script re-scrambles it and decodes
// letter by letter honouring the panel's direction / sequential / speed
// settings, with the glyph tint while unresolved. Mirrors the in-builder
// DecryptedText component; skipped when Elastic Mesh owns the name slot.
function generateCipherRevealScript(portfolio: PortfolioData): string {
  const cipher = cipherRevealSettings(portfolio);
  if (!cipher || elasticMeshSettings(portfolio)) return '';
  const cfg = {
    speed: Math.max(16, Math.round(cipher.speed)),
    seq: cipher.sequential,
    dir: cipher.revealDirection,
    color: /^#[0-9a-fA-F]{3,8}$/.test(cipher.scrambleColor || '') ? cipher.scrambleColor : '',
  };
  const script = `
// Cipher Reveal (static port of the React Bits DecryptedText component):
// the [data-cipher-reveal] headline decodes out of scrambled glyphs.
(function () {
  var el = document.querySelector('[data-cipher-reveal]');
  if (!el) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var C = __CR_CONFIG__;
  var chars = Array.from(el.textContent || '');
  var pool = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+';
  var order = chars.map(function (c, i) { return i; });
  if (C.dir === 'end') order.reverse();
  else if (C.dir === 'center') {
    var mid = (chars.length - 1) / 2;
    order.sort(function (a, b) { return Math.abs(a - mid) - Math.abs(b - mid) || a - b; });
  } else if (C.dir === 'random') {
    for (var s = order.length - 1; s > 0; s--) {
      var r = Math.floor(Math.random() * (s + 1));
      var t = order[s]; order[s] = order[r]; order[r] = t;
    }
  }
  var settle = [];
  order.forEach(function (idx, k) { settle[idx] = C.seq ? k + 1 : 1 + Math.floor(Math.random() * 10); });
  function esc(g) { return g === '&' ? '&amp;' : g === '<' ? '&lt;' : g === '>' ? '&gt;' : g; }
  var tick = 0;
  function frame() {
    tick++;
    var out = '';
    var done = true;
    for (var i = 0; i < chars.length; i++) {
      var ch = chars[i];
      if (/\\s/.test(ch) || tick >= settle[i]) { out += esc(ch); continue; }
      done = false;
      var g = pool.charAt(Math.floor(Math.random() * pool.length));
      out += C.color ? '<span style="color:' + C.color + '">' + esc(g) + '</span>' : esc(g);
    }
    el.innerHTML = out;
    if (!done) setTimeout(frame, C.speed);
  }
  frame();
})();
`;
  return '<script>\n' + script.replace('__CR_CONFIG__', () => JSON.stringify(cfg)) + '\n</script>';
}
// Ghost Type static port: a plain typewriter over the [data-ghost-type]
// headline. The full name ships in the HTML (readable without JS), the
// script empties the element, appends a blinking cursor, then re-types the
// name character by character at the panel's speed. Mirrors the in-builder
// TextType component; skipped when Elastic Mesh or Cipher Reveal owns the
// name slot. The typing cursor is rendered with a matching glyph per style.
function generateGhostTypeScript(portfolio: PortfolioData): string {
  const ghost = ghostTypeSettings(portfolio);
  if (!ghost || elasticMeshSettings(portfolio) || cipherRevealSettings(portfolio)) return '';
  const cursorGlyphs: Record<string, string> = { bar: '|', block: '▮', underscore: '_', character: '|' };
  const cfg = {
    speed: Math.max(15, Math.round(ghost.typingSpeed)),
    delay: 250,
    cursor: cursorGlyphs[ghost.cursorStyle] || '|',
  };
  const script = `
// Ghost Type (static port of the React Bits TextType component):
// the [data-ghost-type] headline writes itself out with a blinking cursor.
(function () {
  var el = document.querySelector('[data-ghost-type]');
  if (!el) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var C = __GT_CONFIG__;
  var chars = Array.from(el.textContent || '');
  var caret = document.createElement('span');
  caret.setAttribute('aria-hidden', 'true');
  caret.textContent = C.cursor;
  caret.style.cssText = 'display:inline-block;margin-left:0.08em;animation:pb-gt-blink 1s step-end infinite;';
  el.textContent = '';
  el.appendChild(caret);
  var i = 0;
  function tick() {
    if (i < chars.length) {
      el.insertBefore(document.createTextNode(chars[i]), caret);
      i++;
      setTimeout(tick, C.speed);
    }
  }
  setTimeout(tick, C.delay);
})();
`;
  return '<style>@keyframes pb-gt-blink{0%,100%{opacity:1}50%{opacity:0}}</style>\n<script>\n'
    + script.replace('__GT_CONFIG__', () => JSON.stringify(cfg)) + '\n</script>';
}

// Halftone Reveal static port: a faithful vanilla-JS transcription of the
// halftoneEngine used by the React preview. Mounts up to two fixed, pointer-
// events-none canvases: a viewport-sized background press (only for a plain
// single hero image background — ripple/scroll-expand win that slot) and a
// hover stage that jumps over whichever <img data-halftone-src> the cursor
// rests on (avatar + gallery photos, one shared WebGL context for all of
// them). Quietly bails when WebGL2 is unavailable or the visitor prefers
// reduced motion — the page itself is never affected.
function generateHalftoneRevealScript(portfolio: PortfolioData): string {
  const press = portfolio.effects?.halftoneReveal;
  if (!press?.enabled) return '';
  const targets = { ...DEFAULT_HALFTONE_REVEAL.targets, ...(press.targets || {}) };
  if (!targets.background && !targets.avatar && !targets.gallery) return '';
  const theme = resolveTheme(portfolio.theme, portfolio.darkMode);
  const hero = portfolio.sections.find((s) => s.type === 'hero') as HeroSection | undefined;
  const bgSrc = targets.background
    && hero?.backgroundType === 'image'
    && !!hero?.backgroundValue
    && getPageBackgroundMode(hero) !== 'sequence'
    && hero?.backgroundScope !== 'section'
    && !hero?.parallaxEnabled
    && !portfolio.effects?.rippleDistortion?.enabled
    && !portfolio.effects?.scrollExpand?.enabled
    ? String(hero!.backgroundValue)
    : '';
  if (!bgSrc && !targets.avatar && !targets.gallery) return '';
  const d = DEFAULT_HALFTONE_REVEAL;
  const num = (v: unknown, fb: number, min: number, max: number) => (Number.isFinite(Number(v)) ? Math.min(max, Math.max(min, Number(v))) : fb);
  const bgHex = /^#[0-9a-fA-F]{6}$/.test(String(theme.colors?.background || '').trim()) ? String(theme.colors.background).trim() : '#ffffff';
  const bgLum = (0.2126 * parseInt(bgHex.slice(1, 3), 16) + 0.7152 * parseInt(bgHex.slice(3, 5), 16) + 0.0722 * parseInt(bgHex.slice(5, 7), 16)) / 255;
  const cfg = {
    src: bgSrc,
    ink: press.inkColor || (bgLum > 0.5 ? '#18181b' : '#f4f1ea'),
    accent: press.accentColor || d.accentColor,
    paper: press.paperColor || bgHex,
    mode: HALFTONE_MODES[press.mode ?? d.mode] ?? 1,
    shape: HALFTONE_SHAPES[press.shape ?? d.shape] ?? 0,
    cellSize: num(press.cellSize, d.cellSize, 2, 80),
    angle: num(press.angle, d.angle, 0, 180),
    dotScale: num(press.dotScale, d.dotScale, 0.2, 2),
    contrast: num(press.contrast, d.contrast, 0.4, 2.2),
    brightness: num(press.brightness, d.brightness, -0.5, 0.5),
    invert: !!press.invert,
    roughness: num(press.roughness, d.roughness, 0, 1),
    misregistration: num(press.misregistration, d.misregistration, 0, 1),
    revealRadius: num(press.revealRadius, d.revealRadius, 24, 520),
    softness: num(press.softness, d.softness, 0, 1),
    linger: num(press.linger, d.linger, 0, 6),
    reverse: !!press.reverse,
    wander: !!press.wander,
    clickBurst: press.clickBurst !== false,
    intro: press.intro !== false,
    avatar: !!targets.avatar,
    gallery: !!targets.gallery,
  };
  const script = `
(function(){
'use strict';
if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var probe=document.createElement('canvas'),ok=false;
try{ok=!!probe.getContext('webgl2');}catch(e){}
if(!ok)return;
var S=__HT_CONFIG__;
var VS=__HT_VS__,MS=__HT_MASK__,VWS=__HT_VIEW__;
var MAXB=4,BSEC=1.3,ISEC=1.4,MSK=0.5;
function wanderAt(t,w,h){return[w*(0.5+0.32*Math.sin(t*0.53)+0.08*Math.sin(t*1.31+0.6)),h*(0.5+0.27*Math.sin(t*0.71+1.1)+0.07*Math.cos(t*1.57))];}
function makePress(canvas){
  var gl=null;
  try{gl=canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:false});}catch(e){return null;}
  if(!gl)return null;
  function mkShader(t,src){var s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(gl.getShaderParameter(s,gl.COMPILE_STATUS))return s;gl.deleteShader(s);return null;}
  function mkProgram(fs,unames){
    var v=mkShader(gl.VERTEX_SHADER,VS),f=mkShader(gl.FRAGMENT_SHADER,fs),p=gl.createProgram();
    if(!v||!f)return null;
    gl.attachShader(p,v);gl.attachShader(p,f);gl.bindAttribLocation(p,0,'aPosition');gl.linkProgram(p);
    gl.deleteShader(v);gl.deleteShader(f);
    if(!gl.getProgramParameter(p,gl.LINK_STATUS)){gl.deleteProgram(p);return null;}
    var u={};
    for(var i=0;i<unames.length;i++)u[unames[i]]=gl.getUniformLocation(p,unames[i]);
    return{p:p,u:u};
  }
  var mp=mkProgram(MS,['uPrevious','uTexture','uView','uFrom','uTo','uRadius','uSoftness','uStrength','uFade']);
  var vp=mkProgram(VWS,['uImage','uMask','uResolution','uView','uDpr','uFrame','uTexels','uMode','uShape','uCell','uAngle','uScale','uInk','uAccent','uPaper','uContrast','uBrightness','uInvert','uRough','uShift','uMatte','uKey','uReverse','uIntro','uBursts','uBurstWidth']);
  if(!mp||!vp)return null;
  var floatMask=!!gl.getExtension('EXT_color_buffer_float');
  function mkMask(w,h){
    var tex=gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D,tex);
    if(floatMask)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,h,0,gl.RGBA,gl.HALF_FLOAT,null);
    else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    var fb=gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);
    gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    return{tex:tex,fb:fb,w:w,h:h};
  }
  function dropMask(m){gl.deleteFramebuffer(m.fb);gl.deleteTexture(m.tex);}
  var masks=[mkMask(2,2),mkMask(2,2)];
  var vao=gl.createVertexArray(),buf=gl.createBuffer();
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER,buf);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  gl.bindVertexArray(null);
  var imgTex=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,imgTex);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  var pctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
  var colorCache={};
  function toRgb(h){
    if(colorCache[h])return colorCache[h];
    var rgb=[0,0,0];
    if(h){
      pctx.canvas.width=1;pctx.canvas.height=1;
      pctx.clearRect(0,0,1,1);pctx.fillStyle='#000000';pctx.fillStyle=h;pctx.fillRect(0,0,1,1);
      var d=pctx.getImageData(0,0,1,1).data;
      rgb=[d[0]/255,d[1]/255,d[2]/255];
    }
    colorCache[h]=rgb;return rgb;
  }
var P={x:0,y:0,inside:false,fresh:true,placed:false};
  var brush={x:0,y:0,px:0,py:0};
  var W=1,H=1,image=null,matte=[0,0,0],key=0,introStart=0,presence=0,drift=0,trailUntil=0;
  var bursts=[],burstData=new Float32Array(16),raf=0,last=0;
  function frameRect(){
    if(!image)return[0,0,W,H];
    var sc=Math.max(W/image.naturalWidth,H/image.naturalHeight);
    var w=image.naturalWidth*sc,h=image.naturalHeight*sc;
    return[(W-w)/2,(H-h)/2,w,h];
  }
  function setSize(cw,ch){
    W=Math.max(1,cw);H=Math.max(1,ch);
    var dpr=Math.min(window.devicePixelRatio||1,2);
    canvas.width=Math.max(1,Math.round(W*dpr));
    canvas.height=Math.max(1,Math.round(H*dpr));
    var mw=Math.max(2,Math.round(W*MSK)),mh=Math.max(2,Math.round(H*MSK));
    if(mw!==masks[0].w||mh!==masks[0].h){
      var prev=masks;
      masks=[mkMask(mw,mh),mkMask(mw,mh)];
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER,prev[0].fb);
      gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,masks[0].fb);
      gl.blitFramebuffer(0,0,prev[0].w,prev[0].h,0,0,mw,mh,gl.COLOR_BUFFER_BIT,gl.NEAREST);
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);
      prev.forEach(dropMask);
    }
    wake();
  }
  function setImage(im){
    try{
      gl.bindTexture(gl.TEXTURE_2D,imgTex);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    }catch(e){return;}
    image=im;introStart=performance.now();
    try{
      var size=32;
      pctx.canvas.width=size;pctx.canvas.height=size;
      pctx.clearRect(0,0,size,size);
      pctx.drawImage(im,0,0,size,size);
      var data=pctx.getImageData(0,0,size,size).data;
      var sum=[0,0,0],sq=[0,0,0],count=0,clearC=0;
      for(var y=0;y<size;y++)for(var x=0;x<size;x++){
        if(x>0&&y>0&&x<size-1&&y<size-1)continue;
        var i4=(y*size+x)*4;
        if(data[i4+3]<250)clearC++;
        for(var c=0;c<3;c++){var vv=data[i4+c]/255;sum[c]+=vv;sq[c]+=vv*vv;}
        count++;
      }
      matte=[sum[0]/count,sum[1]/count,sum[2]/count];
      var spread=0;
      for(var c2=0;c2<3;c2++){var mean=matte[c2];spread+=Math.sqrt(Math.max(0,sq[c2]/count-mean*mean));}
      key=(clearC<count*0.5&&spread/3<0.06)?1:0;
    }catch(e2){key=0;}
    wake();
  }
  function setPointer(x,y,inside){P.x=x;P.y=y;if(inside&&!P.inside)P.fresh=true;P.inside=inside;P.placed=true;wake();}
  function click(x,y){if(!S.clickBurst)return;bursts.push({x:x,y:y,start:performance.now()});if(bursts.length>MAXB)bursts.shift();wake();}
function drawMask(dt){
    var minimum=floatMask?0:1.5/255;
    gl.bindFramebuffer(gl.FRAMEBUFFER,masks[1].fb);
    gl.viewport(0,0,masks[1].w,masks[1].h);
    gl.useProgram(mp.p);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D,masks[0].tex);
    gl.uniform1i(mp.u.uPrevious,0);
    gl.uniform2f(mp.u.uTexture,masks[1].w,masks[1].h);
    gl.uniform2f(mp.u.uView,W,H);
    gl.uniform2f(mp.u.uFrom,brush.px,brush.py);
    gl.uniform2f(mp.u.uTo,brush.x,brush.y);
    gl.uniform1f(mp.u.uRadius,S.revealRadius*(0.45+0.55*presence));
    gl.uniform1f(mp.u.uSoftness,S.softness);
    gl.uniform1f(mp.u.uStrength,presence);
    gl.uniform1f(mp.u.uFade,Math.max(S.linger>0?dt/S.linger:1,minimum));
    gl.bindVertexArray(vao);
    gl.drawArrays(gl.TRIANGLES,0,3);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    masks.reverse();
  }
  function drawView(now){
    var fr=frameRect(),fx=fr[0],fy=fr[1],fw=fr[2],fh=fr[3];
    var intro=!image?0:(!S.intro?1:Math.min(1,(now-introStart)/1000/ISEC));
    gl.viewport(0,0,canvas.width,canvas.height);
    gl.useProgram(vp.p);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D,imgTex);
    gl.uniform1i(vp.u.uImage,0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D,masks[0].tex);
    gl.uniform1i(vp.u.uMask,1);
    gl.uniform2f(vp.u.uResolution,canvas.width,canvas.height);
    gl.uniform2f(vp.u.uView,W,H);
    gl.uniform1f(vp.u.uDpr,canvas.width/W);
    gl.uniform4f(vp.u.uFrame,fx,fy,fw,fh);
    gl.uniform1f(vp.u.uTexels,image&&fw?image.naturalWidth/fw:1);
    gl.uniform1f(vp.u.uMode,S.mode);
    gl.uniform1f(vp.u.uShape,S.shape);
    gl.uniform1f(vp.u.uCell,S.cellSize);
    gl.uniform1f(vp.u.uAngle,S.angle*Math.PI/180);
    gl.uniform1f(vp.u.uScale,S.dotScale);
    gl.uniform3fv(vp.u.uInk,toRgb(S.ink));
    gl.uniform3fv(vp.u.uAccent,toRgb(S.accent));
    gl.uniform3fv(vp.u.uPaper,toRgb(S.paper));
    gl.uniform1f(vp.u.uContrast,S.contrast);
    gl.uniform1f(vp.u.uBrightness,S.brightness);
    gl.uniform1f(vp.u.uInvert,S.invert?1:0);
    gl.uniform1f(vp.u.uRough,S.roughness);
    gl.uniform1f(vp.u.uShift,S.misregistration*S.cellSize*0.35);
    gl.uniform3fv(vp.u.uMatte,matte);
    gl.uniform1f(vp.u.uKey,key);
    gl.uniform1f(vp.u.uReverse,S.reverse?1:0);
    gl.uniform1f(vp.u.uIntro,1-(1-intro)*(1-intro));
    gl.uniform4fv(vp.u.uBursts,burstData);
    gl.uniform1f(vp.u.uBurstWidth,Math.max(60,S.revealRadius*0.9));
    gl.bindVertexArray(vao);
    gl.drawArrays(gl.TRIANGLES,0,3);
    gl.bindVertexArray(null);
    return intro;
  }
  function frame(now){
    raf=0;
    if(document.hidden)return;
    var dt=last?Math.min(0.05,Math.max(0,(now-last)/1000)):1/60;
    last=now;
    var wandering=S.wander;
    var tx=P.x,ty=P.y;
    if(!P.inside&&wandering){
      drift=Math.min(1,drift+dt/1.2);
      var wp=wanderAt(now/1000,W,H);
      var k=drift*drift*(3-2*drift);
      tx+=(wp[0]-tx)*k;ty+=(wp[1]-ty)*k;
    }else{drift=0;}
    var engaged=P.inside||wandering;
    presence+=((engaged?1:0)-presence)*(1-Math.exp(-dt/0.16));
    if(P.fresh){brush.x=brush.px=tx;brush.y=brush.py=ty;P.fresh=false;}
    else{
      var follow=1-Math.exp(-dt/0.035);
      brush.x+=(tx-brush.x)*follow;
      brush.y+=(ty-brush.y)*follow;
    }
    burstData.fill(0);
    for(var i=bursts.length-1;i>=0;i--)if((now-bursts[i].start)/1000>=BSEC)bursts.splice(i,1);
    bursts.forEach(function(b,idx){
      var kk=Math.max(0,(now-b.start)/1000/BSEC);
      var reach=Math.hypot(Math.max(b.x,W-b.x),Math.max(b.y,H-b.y))+80;
      burstData[idx*4]=b.x;burstData[idx*4+1]=b.y;
      burstData[idx*4+2]=reach*Math.sin((kk*Math.PI)/2);
      burstData[idx*4+3]=1-kk*kk*kk;
    });
    if(presence>0.002)trailUntil=now+S.linger*1000+200;
    drawMask(dt);
    brush.px=brush.x;brush.py=brush.y;
    var intro=drawView(now);
    var busy=engaged||presence>0.002||bursts.length>0||now<trailUntil||(image&&intro<1);
    if(busy)raf=requestAnimationFrame(frame);
    else last=0;
  }
  function wake(){if(!raf&&!document.hidden)raf=requestAnimationFrame(frame);}
  return{setSize:setSize,setImage:setImage,setPointer:setPointer,click:click};
}
function mountBackground(){
  var c=document.createElement('canvas');
  c.style.cssText='position:fixed;top:0;left:0;width:100%;height:100%;z-index:0;pointer-events:none;opacity:0;transition:opacity 0.5s linear';
  document.body.appendChild(c);
  var press=makePress(c);
  if(!press){c.parentNode.removeChild(c);return;}
  var fit=function(){press.setSize(window.innerWidth,window.innerHeight);};
  fit();
  window.addEventListener('resize',fit);
  var img=new Image();
  img.crossOrigin='anonymous';
  img.onload=function(){press.setImage(img);c.style.opacity='1';};
  img.src=S.src;
  window.addEventListener('pointermove',function(e){press.setPointer(e.clientX,e.clientY,true);},{passive:true});
  window.addEventListener('pointerdown',function(e){press.click(e.clientX,e.clientY);},{passive:true});
}
function mountStage(){
  var c=document.createElement('canvas');
  c.style.cssText='position:fixed;top:0;left:0;width:0;height:0;z-index:2;pointer-events:none;opacity:0;transition:opacity 0.18s ease';
  document.body.appendChild(c);
  var press=makePress(c);
  if(!press){c.parentNode.removeChild(c);return;}
  var cache={},target=null,px=0,py=0,lw=0,lh=0;
  var deactivate=function(){target=null;c.style.opacity='0';};
  var activate=function(el){
    target=el;lw=0;lh=0;
    c.style.borderRadius=getComputedStyle(el).borderRadius||'0px';
    var src=el.getAttribute('data-halftone-src')||'';
    if(!src)return;
    if(cache[src]){press.setImage(cache[src]);return;}
    var im=new Image();
    im.crossOrigin='anonymous';
    im.onload=function(){cache[src]=im;if(target===el)press.setImage(im);};
    im.src=src;
  };
  var tick=function(){
    requestAnimationFrame(tick);
    if(!target)return;
    if(!document.contains(target)){deactivate();return;}
    var r=target.getBoundingClientRect();
    if(r.width<1||r.height<1)return;
    c.style.left=r.left+'px';c.style.top=r.top+'px';c.style.width=r.width+'px';c.style.height=r.height+'px';
    var w=Math.round(r.width),h=Math.round(r.height);
    if(w!==lw||h!==lh){lw=w;lh=h;press.setSize(w,h);}
    press.setPointer(px-r.left,py-r.top,px>=r.left&&px<=r.right&&py>=r.top&&py<=r.bottom);
  };
  document.addEventListener('pointermove',function(e){
    px=e.clientX;py=e.clientY;
    var el=document.elementFromPoint(px,py);
    var found=el&&el.closest?el.closest('[data-halftone-src]'):null;
    if(found!==target){if(found)activate(found);else deactivate();}
  },{passive:true});
  document.addEventListener('pointerdown',function(e){
    if(!target)return;
    var r=target.getBoundingClientRect();
    if(px<r.left||px>r.right||py<r.top||py>r.bottom)return;
    press.click(px-r.left,py-r.top);
  },{passive:true});
  requestAnimationFrame(tick);
}
if(S.src)mountBackground();
if(S.avatar||S.gallery)mountStage();
})();`;
  return '\n<script>\n'
    + script
        .replace('__HT_CONFIG__', () => JSON.stringify(cfg).replace(/</g, '\\u003c'))
        .replace('__HT_VS__', () => JSON.stringify(HT_VERTEX_SHADER))
        .replace('__HT_MASK__', () => JSON.stringify(HT_MASK_SHADER))
        .replace('__HT_VIEW__', () => JSON.stringify(HT_VIEW_SHADER))
    + '\n</script>\n';
}

// Swarm Cursor: page-level effect, ships whenever it is enabled — it does
// not share the hero name slot with the other three effects.
function swarmCursorSettings(portfolio: PortfolioData) {
  const swarm = portfolio.effects?.swarmCursor;
  if (!swarm?.enabled) return null;
  return swarm;
}

// Swarm Cursor static port: a faithful vanilla-JS transcription of the
// React Bits SwarmCursor engine (fluid sim + instanced WebGL2 particles).
// It builds its own fixed pointer-events-none overlay above the page, then
// runs the same simulation. Bails quietly when WebGL2 is unavailable or the
// visitor prefers reduced motion — the page itself is never affected.
function generateSwarmCursorScript(portfolio: PortfolioData): string {
  const swarm = swarmCursorSettings(portfolio);
  if (!swarm) return '';
  const theme = resolveTheme(portfolio.theme, portfolio.darkMode);
  const clampN = (value: number, min: number, max: number) => {
    const number = Number(value);
    return Math.min(max, Math.max(min, Number.isFinite(number) ? number : max));
  };
  const bgMatch = /^#?([0-9a-fA-F]{6})$/.exec(String(theme.colors.background || '').trim());
  const background = bgMatch ? parseInt(bgMatch[1], 16) : 0x101010;
  const light = 0.299 * ((background >> 16) & 255) + 0.587 * ((background >> 8) & 255) + 0.114 * (background & 255) > 160;
  const hexOk = (value: string) => /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(String(value || '').trim());
  const autoColor = light ? '#18181b' : '#ffffff';
  const color = hexOk(swarm.color) ? String(swarm.color).trim() : autoColor;
  const accentColor = hexOk(swarm.accentColor) ? String(swarm.accentColor).trim() : color;
  const cfg = {
    count: Math.round(clampN(swarm.count, 1, 2000)),
    size: clampN(swarm.size, 0.5, 16),
    shape: 0,
    color,
    accentColor,
    spread: clampN(swarm.spread, 20, 400),
    speed: clampN(swarm.speed, 0, 4),
    swirl: clampN(swarm.swirl, 0, 1),
    tail: clampN(swarm.tail, 0, 1),
    trail: 0.6,
    wander: 0.5,
    depth: 0.7,
    targets: '',
    idle: swarm.idle === 'gather' || swarm.idle === 'hide' ? swarm.idle : 'roam',
    clickEffect: swarm.clickEffect === 'pulse' || swarm.clickEffect === 'none' ? swarm.clickEffect : 'burst',
    hideCursor: !!swarm.hideCursor,
    intro: true,
    enabled: true,
    lightMode: light,
    dpr: null,
  };
  const script = `
// Swarm Cursor (static port of the React Bits SwarmCursor component).
(function () {
  if (!document.body) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var S = __SC_CONFIG__;
  var MAX_PARTICLES = 2000;
  var INTRO_SECONDS = 1.4;
  var HIDDEN = 'pb-swarm-hide';
  var CELL = 16;
  var MAX_COLS = 72;
  var MAX_ROWS = 48;
  var PRESSURE_STEPS = 12;
  var canvas = document.createElement('canvas');
  var gl = null;
  try {
    gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false });
  } catch (e) {
    gl = null;
  }
  if (!gl) return;
var VERTEX = [
    '#version 300 es',
    'layout(location = 0) in vec2 aCorner;',
    'layout(location = 1) in vec4 aAgent;',
    'layout(location = 2) in vec4 aLook;',
    'layout(location = 3) in vec2 aExtra;',
    'uniform vec2 uView;',
    'out vec2 vLocal;',
    'out vec2 vHalf;',
    'out float vAlpha;',
    'out float vTint;',
    'out float vSoft;',
    'out float vShape;',
    'void main() {',
    '  vec2 dir = aAgent.zw;',
    '  vec2 side = vec2(-dir.y, dir.x);',
    '  vec2 extent = aLook.xy * 0.5;',
    '  vec2 pad = extent + 1.0 + aExtra.x * 1.5;',
    '  vec2 local = aCorner * pad;',
    '  vec2 center = aAgent.xy - dir * (extent.x - extent.y);',
    '  vec2 pos = center + dir * local.x + side * local.y;',
    '  vLocal = local;',
    '  vHalf = extent;',
    '  vAlpha = aLook.z;',
    '  vTint = aLook.w;',
    '  vSoft = aExtra.x;',
    '  vShape = aExtra.y;',
    '  vec2 clip = pos / uView * 2.0 - 1.0;',
    '  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);',
    '}'
  ].join('\\n');
  var FRAGMENT = [
    '#version 300 es',
    'precision highp float;',
    'uniform vec3 uColor;',
    'uniform vec3 uAccent;',
    'uniform float uRatio;',
    'in vec2 vLocal;',
    'in vec2 vHalf;',
    'in float vAlpha;',
    'in float vTint;',
    'in float vSoft;',
    'in float vShape;',
    'out vec4 outColor;',
    'void main() {',
    '  float d;',
    '  if (vShape > 0.5 && vShape < 1.5) {',
    '    float corner = vHalf.y * 0.3;',
    '    vec2 q = abs(vLocal) - vHalf + corner;',
    '    d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - corner;',
    '  } else {',
    '    vec2 q = vLocal;',
    '    q.x = max(abs(q.x) - (vHalf.x - vHalf.y), 0.0);',
    '    d = length(q) - vHalf.y;',
    '  }',
    '  float edge = 0.6 / uRatio + vSoft;',
    '  float cover = 1.0 - smoothstep(-edge, edge, d);',
    '  float stretch = clamp(1.0 - vHalf.y / max(vHalf.x, 0.001), 0.0, 1.0);',
    '  float head = clamp((vLocal.x + vHalf.x) / max(2.0 * vHalf.x, 0.001), 0.0, 1.0);',
    '  cover *= mix(1.0, 0.12 + 0.88 * head * head, stretch);',
    '  float alpha = cover * vAlpha;',
    '  outColor = vec4(mix(uColor, uAccent, vTint) * alpha, alpha);',
    '}'
  ].join('\\n');
  function clamp(value, min, max) { return Math.min(max, Math.max(min, value)); }
  function compile(type, source) {
    var shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
    gl.deleteShader(shader);
    return null;
  }
  var program = null;
  var uniforms = {};
  (function () {
    var vertex = compile(gl.VERTEX_SHADER, VERTEX);
    var fragment = compile(gl.FRAGMENT_SHADER, FRAGMENT);
    program = gl.createProgram();
    if (!vertex || !fragment || !program) { program = null; return; }
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { gl.deleteProgram(program); program = null; return; }
    var count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
    for (var i = 0; i < count; i++) {
      var info = gl.getActiveUniform(program, i);
      if (info) uniforms[info.name] = gl.getUniformLocation(program, info.name);
    }
  })();
  if (!program) return;
  var container = document.createElement('div');
  container.id = 'pb-swarm';
  container.setAttribute('aria-hidden', 'true');
  container.style.cssText = 'position:fixed;inset:0;z-index:5;overflow:hidden;pointer-events:none;';
  canvas.style.cssText = 'position:absolute;inset:0;display:block;width:100%;height:100%;';
  container.appendChild(canvas);
  document.body.appendChild(container);
  if (S.hideCursor) {
    var hideStyle = document.createElement('style');
    hideStyle.textContent = '.' + HIDDEN + ', .' + HIDDEN + ' * { cursor: none !important; }';
    document.head.appendChild(hideStyle);
  }
  var slots = MAX_PARTICLES + 1;
  var vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  var cornerBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, cornerBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  var agentData = new Float32Array(slots * 4);
  var lookData = new Float32Array(slots * 4);
  var extraData = new Float32Array(slots * 2);
  function instanced(location, width, data) {
    var buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, width, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(location, 1);
    return buffer;
  }
  var agentBuffer = instanced(1, 4, agentData);
  var lookBuffer = instanced(2, 4, lookData);
  var extraBuffer = instanced(3, 2, extraData);
  gl.bindVertexArray(null);
  var probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  var colorCache = {};
  function parse(value) {
    var key = String(value);
    if (colorCache[key]) return colorCache[key];
    var rgb = new Float32Array([1, 1, 1]);
    if (probe) {
      probe.clearRect(0, 0, 1, 1);
      probe.fillStyle = '#000000';
      probe.fillStyle = key;
      probe.fillRect(0, 0, 1, 1);
      var data = probe.getImageData(0, 0, 1, 1).data;
      rgb = new Float32Array([data[0] / 255, data[1] / 255, data[2] / 255]);
    }
    colorCache[key] = rgb;
    return rgb;
  }
var view = { width: 1, height: 1, ratio: 1 };
  var px = new Float32Array(MAX_PARTICLES);
  var py = new Float32Array(MAX_PARTICLES);
  var pz = new Float32Array(MAX_PARTICLES);
  var vx = new Float32Array(MAX_PARTICLES);
  var vy = new Float32Array(MAX_PARTICLES);
  var vz = new Float32Array(MAX_PARTICLES);
  var home = new Float32Array(MAX_PARTICLES);
  var heft = new Float32Array(MAX_PARTICLES);
  var bob = new Float32Array(MAX_PARTICLES);
  var bobRate = new Float32Array(MAX_PARTICLES);
  var grain = new Float32Array(MAX_PARTICLES);
  var glint = new Float32Array(MAX_PARTICLES);
  var order = new Int32Array(MAX_PARTICLES);
  var field = [0, 0, 0];
  var cols = 1;
  var rows = 1;
  var cell = CELL;
  var flowX = new Float32Array(1);
  var flowY = new Float32Array(1);
  var lastX = new Float32Array(1);
  var lastY = new Float32Array(1);
  var pressure = new Float32Array(1);
  var divergence = new Float32Array(1);
  var curl = new Float32Array(1);
  var pointer = { x: 0, y: 0, inside: false };
  var anchor = { x: 0, y: 0, lastX: 0, lastY: 0, moveX: 0, moveY: 0 };
  var ring = { active: false, x: 0, y: 0, hx: 0, hy: 0, corner: 0, spin: 1 };
  var burst = { age: 10 };
  var ping = { age: 10, x: 0, y: 0 };
  var hovered = null;
  var time = 0;
  var presence = 1;
  var introClock = S.intro ? 0 : 1;
  var raf = 0;
  var last = 0;
  var seeded = false;
  var hidden = false;
  var sorted = 0;
  function setHidden(value) {
    if (value === hidden) return;
    hidden = value;
    document.documentElement.classList.toggle(HIDDEN, value);
  }
  function random(seed) {
    var state = seed >>> 0 || 1;
    return function () {
      state ^= state << 13;
      state ^= state >>> 17;
      state ^= state << 5;
      return (state >>> 0) / 4294967296;
    };
  }
  function rectField(x, y, hx, hy, r, out) {
    var sx = x < 0 ? -1 : 1;
    var sy = y < 0 ? -1 : 1;
    var qx = Math.abs(x) - (hx - r);
    var qy = Math.abs(y) - (hy - r);
    if (qx > 0 && qy > 0) {
      var l = Math.hypot(qx, qy) || 1;
      out[0] = l - r;
      out[1] = (qx / l) * sx;
      out[2] = (qy / l) * sy;
    } else if (qx > qy) {
      out[0] = qx - r;
      out[1] = sx;
      out[2] = 0;
    } else {
      out[0] = qy - r;
      out[1] = 0;
      out[2] = sy;
    }
    return out;
  }
  function allocate() {
    var nextCols = clamp(Math.round(view.width / CELL), 8, MAX_COLS);
    var nextRows = clamp(Math.round(view.height / CELL), 8, MAX_ROWS);
    cell = Math.max(view.width / nextCols, view.height / nextRows);
    if (nextCols === cols && nextRows === rows) return;
    cols = nextCols;
    rows = nextRows;
    var total = cols * rows;
    flowX = new Float32Array(total);
    flowY = new Float32Array(total);
    lastX = new Float32Array(total);
    lastY = new Float32Array(total);
    pressure = new Float32Array(total);
    divergence = new Float32Array(total);
    curl = new Float32Array(total);
  }
  function sample(values, x, y) {
    var gx = x / cell - 0.5;
    var gy = y / cell - 0.5;
    if (gx < 0) gx = 0;
    else if (gx > cols - 1.001) gx = cols - 1.001;
    if (gy < 0) gy = 0;
    else if (gy > rows - 1.001) gy = rows - 1.001;
    var i = gx | 0;
    var j = gy | 0;
    var fx = gx - i;
    var fy = gy - j;
    var k = i + j * cols;
    return (
      (values[k] * (1 - fx) + values[k + 1] * fx) * (1 - fy) +
      (values[k + cols] * (1 - fx) + values[k + cols + 1] * fx) * fy
    );
  }
  function walls(values, axis) {
    var j, i, left, right, bottom;
    for (j = 1; j < rows - 1; j++) {
      left = j * cols;
      right = left + cols - 1;
      values[left] = axis === 1 ? -values[left + 1] : values[left + 1];
      values[right] = axis === 1 ? -values[right - 1] : values[right - 1];
    }
    for (i = 1; i < cols - 1; i++) {
      bottom = i + (rows - 1) * cols;
      values[i] = axis === 2 ? -values[i + cols] : values[i + cols];
      values[bottom] = axis === 2 ? -values[bottom - cols] : values[bottom - cols];
    }
    values[0] = 0.5 * (values[1] + values[cols]);
    values[cols - 1] = 0.5 * (values[cols - 2] + values[2 * cols - 1]);
    values[(rows - 1) * cols] = 0.5 * (values[(rows - 2) * cols] + values[(rows - 1) * cols + 1]);
    values[rows * cols - 1] = 0.5 * (values[rows * cols - 2] + values[(rows - 1) * cols - 1]);
  }
function stir(dt, ease) {
    var radius = S.spread;
    var reach = radius * 2.2;
    var i0 = Math.max(1, Math.floor((anchor.x - reach) / cell));
    var i1 = Math.min(cols - 2, Math.ceil((anchor.x + reach) / cell));
    var j0 = Math.max(1, Math.floor((anchor.y - reach) / cell));
    var j1 = Math.min(rows - 2, Math.ceil((anchor.y + reach) / cell));
    var inv = 1 / (radius * radius * 0.55);
    var moving = Math.hypot(anchor.moveX, anchor.moveY);
    var grab = (1 - Math.exp(-dt * 20)) * clamp(moving / 240, 0, 1) * presence;
    var whirl = ring.active ? 0 : radius * (0.5 + 4 * (1 - ease)) * (0.35 + 0.65 * S.speed);
    var churn = S.wander * radius * 14 * (0.4 + 0.6 * S.speed);
    var fk = 1.4 / radius;
    var ft = time * 0.75 * (0.4 + 0.6 * S.speed);
    for (var j = j0; j <= j1; j++) {
      for (var i = i0; i <= i1; i++) {
        var k = i + j * cols;
        var x = (i + 0.5) * cell;
        var y = (j + 0.5) * cell;
        var rx = x - anchor.x;
        var ry = y - anchor.y;
        var d2 = rx * rx + ry * ry;
        var w = Math.exp(-d2 * inv);
        if (w < 0.003) continue;
        var d = Math.sqrt(d2) + 0.001;
        flowX[k] += (anchor.moveX - flowX[k]) * w * grab;
        flowY[k] += (anchor.moveY - flowY[k]) * w * grab;
        var reachOut = Math.min(1, d / (radius * 0.45));
        flowX[k] += (-ry / d) * whirl * reachOut * w * dt;
        flowY[k] += (rx / d) * whirl * reachOut * w * dt;
        var a1 = x * fk + ft;
        var b1 = y * fk * 1.1 - ft * 0.8;
        var a2 = y * fk * 1.7 + ft * 1.2 + 1.3;
        var b2 = x * fk * 1.3 - 0.7;
        var curlX = -Math.sin(a1) * Math.sin(b1) * 1.1 + 1.02 * Math.cos(a2) * Math.cos(b2);
        var curlY = -(Math.cos(a1) * Math.cos(b1) - 0.78 * Math.sin(a2) * Math.sin(b2));
        flowX[k] += curlX * churn * w * dt;
        flowY[k] += curlY * churn * w * dt;
      }
    }
    if (!ring.active) return;
    var band = Math.max(4, radius * 0.16);
    var margin = band + 24;
    var circulate = 230 * (0.4 + 0.6 * S.speed) * ring.spin;
    var r0 = Math.max(1, Math.floor((ring.x - ring.hx - margin) / cell));
    var r1 = Math.min(cols - 2, Math.ceil((ring.x + ring.hx + margin) / cell));
    var c0 = Math.max(1, Math.floor((ring.y - ring.hy - margin) / cell));
    var c1 = Math.min(rows - 2, Math.ceil((ring.y + ring.hy + margin) / cell));
    var rate = 1 - Math.exp(-dt * 6);
    for (var j2 = c0; j2 <= c1; j2++) {
      for (var i2 = r0; i2 <= r1; i2++) {
        var k2 = i2 + j2 * cols;
        rectField((i2 + 0.5) * cell - ring.x, (j2 + 0.5) * cell - ring.y, ring.hx, ring.hy, ring.corner, field);
        var off = field[0] - (5 + band * 0.5);
        var w2 = Math.exp(-(off * off) / (margin * margin * 0.35));
        if (w2 < 0.01) continue;
        flowX[k2] += (-field[2] * circulate - flowX[k2]) * w2 * rate;
        flowY[k2] += (field[1] * circulate - flowY[k2]) * w2 * rate;
      }
    }
  }
function flow(dt) {
    var total = cols * rows;
    var j, i, k;
    for (j = 1; j < rows - 1; j++) {
      for (i = 1; i < cols - 1; i++) {
        k = i + j * cols;
        curl[k] = (flowY[k + 1] - flowY[k - 1] - flowX[k + cols] + flowX[k - cols]) * (0.5 / cell);
      }
    }
    var confine = S.swirl * cell * 9;
    for (j = 2; j < rows - 2; j++) {
      for (i = 2; i < cols - 2; i++) {
        k = i + j * cols;
        var gx = Math.abs(curl[k + 1]) - Math.abs(curl[k - 1]);
        var gy = Math.abs(curl[k + cols]) - Math.abs(curl[k - cols]);
        var len = Math.hypot(gx, gy) + 1e-5;
        flowX[k] += (gy / len) * curl[k] * confine * dt;
        flowY[k] -= (gx / len) * curl[k] * confine * dt;
      }
    }
    lastX.set(flowX);
    lastY.set(flowY);
    var back = dt / cell;
    var fade = Math.exp(-dt / (0.35 + 1.5 * S.swirl));
    for (j = 1; j < rows - 1; j++) {
      for (i = 1; i < cols - 1; i++) {
        k = i + j * cols;
        var x = i - back * lastX[k];
        var y = j - back * lastY[k];
        if (x < 0.5) x = 0.5;
        else if (x > cols - 1.5) x = cols - 1.5;
        if (y < 0.5) y = 0.5;
        else if (y > rows - 1.5) y = rows - 1.5;
        var i0 = x | 0;
        var j0 = y | 0;
        var fx = x - i0;
        var fy = y - j0;
        var a = i0 + j0 * cols;
        flowX[k] =
          ((lastX[a] * (1 - fx) + lastX[a + 1] * fx) * (1 - fy) +
            (lastX[a + cols] * (1 - fx) + lastX[a + cols + 1] * fx) * fy) *
          fade;
        flowY[k] =
          ((lastY[a] * (1 - fx) + lastY[a + 1] * fx) * (1 - fy) +
            (lastY[a + cols] * (1 - fx) + lastY[a + cols + 1] * fx) * fy) *
          fade;
      }
    }
    walls(flowX, 1);
    walls(flowY, 2);
    var h2 = cell * cell;
    for (j = 1; j < rows - 1; j++) {
      for (i = 1; i < cols - 1; i++) {
        k = i + j * cols;
        divergence[k] = (flowX[k + 1] - flowX[k - 1] + flowY[k + cols] - flowY[k - cols]) * (0.5 / cell);
      }
    }
    pressure.fill(0, 0, total);
    walls(divergence, 0);
    for (var step = 0; step < PRESSURE_STEPS; step++) {
      for (j = 1; j < rows - 1; j++) {
        for (i = 1; i < cols - 1; i++) {
          k = i + j * cols;
          pressure[k] =
            (pressure[k - 1] + pressure[k + 1] + pressure[k - cols] + pressure[k + cols] - h2 * divergence[k]) * 0.25;
        }
      }
      walls(pressure, 0);
    }
    for (j = 1; j < rows - 1; j++) {
      for (i = 1; i < cols - 1; i++) {
        k = i + j * cols;
        flowX[k] -= (pressure[k + 1] - pressure[k - 1]) * (0.5 / cell);
        flowY[k] -= (pressure[k + cols] - pressure[k - cols]) * (0.5 / cell);
      }
    }
    walls(flowX, 1);
    walls(flowY, 2);
  }

  var crowd = new Int32Array(MAX_PARTICLES);
  var crowdHeads = new Int32Array(1);
  var crowdRows = 1;
  function push(n, h) {
    var gc = Math.max(1, Math.ceil(view.width / h) + 2);
    var gr = Math.max(1, Math.ceil(view.height / h) + 2);
    if (crowdHeads.length < gc * gr) crowdHeads = new Int32Array(gc * gr);
    crowdHeads.fill(-1, 0, gc * gr);
    crowdRows = gr;
    for (var i = 0; i < n; i++) {
      var cx = clamp(Math.floor(px[i] / h) + 1, 0, gc - 1);
      var cy = clamp(Math.floor(py[i] / h) + 1, 0, gr - 1);
      var key = cy * gc + cx;
      crowd[i] = crowdHeads[key];
      crowdHeads[key] = i;
    }
    return gc;
  }
function move(dt, ease) {
    var n = S.count;
    var radius = S.spread;
    var loose = 1 - 0.6 * S.tail;
    var gather = 12 * loose * (0.2 + 0.8 * ease);
    var pull = 30 * loose * (0.2 + 0.8 * ease);
    var band = Math.max(4, radius * 0.16);
    var w = view.width;
    var h = view.height;
    var gap = radius * Math.sqrt(Math.PI / Math.max(n, 1)) * 1.6;
    var repel = 4000;
    var gc = push(n, gap);
    for (var p = 0; p < n; p++) {
      var x = px[p];
      var y = py[p];
      var kk = 10 * (1 - 0.6 * S.tail * heft[p]);
      var ax = (sample(flowX, x, y) - vx[p]) * kk;
      var ay = (sample(flowY, x, y) - vy[p]) * kk;
      var cx = clamp(Math.floor(x / gap) + 1, 0, gc - 1);
      var cy = clamp(Math.floor(y / gap) + 1, 0, crowdRows - 1);
      for (var oy = -1; oy <= 1; oy++) {
        var row = cy + oy;
        if (row < 0 || row >= crowdRows) continue;
        for (var ox = -1; ox <= 1; ox++) {
          var col = cx + ox;
          if (col < 0 || col >= gc) continue;
          for (var q = crowdHeads[row * gc + col]; q !== -1; q = crowd[q]) {
            if (q === p) continue;
            var dx = x - px[q];
            var dy = y - py[q];
            var d2 = dx * dx + dy * dy;
            if (d2 >= gap * gap || d2 < 1e-6) continue;
            var d = Math.sqrt(d2);
            var wq = 1 - d / gap;
            ax += (dx / d) * wq * wq * repel;
            ay += (dy / d) * wq * wq * repel;
          }
        }
      }
      if (ring.active) {
        rectField(x - ring.x, y - ring.y, ring.hx, ring.hy, ring.corner, field);
        var e = field[0] - (5 + band * home[p] * home[p]);
        var hold = e > 0 ? 70 : 140;
        ax -= field[1] * e * hold;
        ay -= field[2] * e * hold;
      } else {
        var ddx = anchor.x - x;
        var ddy = anchor.y - y;
        var dd = Math.hypot(ddx, ddy) + 0.001;
        var over = Math.max(0, dd - radius);
        ax += (ddx / dd) * (dd * gather + over * pull);
        ay += (ddy / dd) * (dd * gather + over * pull);
      }
      if (introClock >= 1) {
        if (x < 8) ax += (8 - x) * 30;
        else if (x > w - 8) ax -= (x - w + 8) * 30;
        if (y < 8) ay += (8 - y) * 30;
        else if (y > h - 8) ay -= (y - h + 8) * 30;
      }
      var lift = Math.sin(time * bobRate[p] + bob[p]) * radius * (ring.active ? 0.15 : 0.55);
      var az = (lift - pz[p]) * 36 - vz[p] * 9;
      vx[p] += ax * dt;
      vy[p] += ay * dt;
      vz[p] += az * dt;
      px[p] += vx[p] * dt;
      py[p] += vy[p] * dt;
      pz[p] += vz[p] * dt;
    }
  }

  function seed() {
    var rand = random(7);
    for (var i = 0; i < MAX_PARTICLES; i++) {
      home[i] = 0.08 + 0.92 * Math.sqrt(rand());
      heft[i] = rand() * rand();
      bob[i] = rand() * Math.PI * 2;
      bobRate[i] = 0.5 + rand() * 1.1;
      grain[i] = 0.55 + rand() * 0.9;
      glint[i] = rand() * 100;
    }
    seeded = true;
  }

  function place(gathered) {
    var rand = random(11);
    var reachOut = Math.hypot(view.width, view.height) * 0.5;
    for (var i = 0; i < MAX_PARTICLES; i++) {
      var a = rand() * Math.PI * 2;
      var r = gathered ? home[i] * S.spread : (0.35 + 0.65 * Math.sqrt(rand())) * reachOut;
      px[i] = anchor.x + Math.cos(a) * r;
      py[i] = anchor.y + Math.sin(a) * r;
      pz[i] = Math.sin(bob[i]) * S.spread * 0.55;
      vx[i] = 0;
      vy[i] = 0;
      vz[i] = 0;
    }
  }

  function findTarget() {
    if (!S.targets || !pointer.inside) return null;
    var rect = container.getBoundingClientRect();
    var element = document.elementFromPoint(rect.left + pointer.x, rect.top + pointer.y);
    if (!element || !container.contains(element)) return null;
    var match = null;
    try {
      match = element.closest(S.targets);
    } catch (e) {
      match = null;
    }
    return match && container.contains(match) ? match : null;
  }

  function updateAnchor(dt) {
    var w = view.width;
    var h = view.height;
    if (hovered && hovered.isConnected) {
      var box = hovered.getBoundingClientRect();
      var frameRect = container.getBoundingClientRect();
      var radius = parseFloat(getComputedStyle(hovered).borderTopLeftRadius) || 0;
      ring.x = box.left - frameRect.left + box.width / 2;
      ring.y = box.top - frameRect.top + box.height / 2;
      ring.hx = box.width / 2;
      ring.hy = box.height / 2;
      ring.corner = Math.min(radius, ring.hx, ring.hy);
      if (!ring.active) {
        var turning = 0;
        for (var i = 0; i < S.count; i++) turning += (px[i] - ring.x) * vy[i] - (py[i] - ring.y) * vx[i];
        ring.spin = turning < 0 ? -1 : 1;
      }
      ring.active = true;
    } else {
      ring.active = false;
    }
    var goal = 1;
    if (pointer.inside) {
      anchor.x = pointer.x;
      anchor.y = pointer.y;
    } else if (S.idle === 'gather') {
      anchor.x = w * 0.5;
      anchor.y = h * 0.5;
    } else if (S.idle === 'hide') {
      goal = 0;
    } else {
      anchor.x = w * (0.5 + 0.3 * Math.sin(time * 0.21) + 0.06 * Math.sin(time * 0.53 + 1.7));
      anchor.y = h * (0.5 + 0.24 * Math.sin(time * 0.29 + 0.8) + 0.05 * Math.sin(time * 0.71));
    }
    if (dt > 0) {
      var moveX = clamp((anchor.x - anchor.lastX) / dt, -4000, 4000);
      var moveY = clamp((anchor.y - anchor.lastY) / dt, -4000, 4000);
      var blend = 1 - Math.exp(-dt * 30);
      anchor.moveX += (moveX - anchor.moveX) * blend;
      anchor.moveY += (moveY - anchor.moveY) * blend;
    }
    anchor.lastX = anchor.x;
    anchor.lastY = anchor.y;
    presence += (goal - presence) * (1 - Math.exp(-dt / 0.25));
  }
function draw() {
    var n = S.count;
    var fade = introClock * introClock * (3 - 2 * introClock) * presence;
    var zr = Math.max(S.spread * 0.55, 10);
    if (sorted !== n) {
      for (var a0 = 0; a0 < n; a0++) order[a0] = a0;
      sorted = n;
    }
    for (var a = 1; a < n; a++) {
      var value = order[a];
      var key = pz[value];
      var b = a - 1;
      while (b >= 0 && pz[order[b]] > key) {
        order[b + 1] = order[b];
        b--;
      }
      order[b + 1] = value;
    }
    var flash = burst.age < 1.2 ? Math.exp(-burst.age / 0.3) : 0;
    var front = ping.age * 520;
    var written = 0;
    for (var ai = 0; ai < n; ai++) {
      var i3 = order[ai];
      var near = clamp(pz[i3] / zr, -1, 1);
      var scale = 1 + S.depth * 0.6 * near;
      var body = S.size * grain[i3] * scale;
      var soft = S.depth * S.size * (S.lightMode ? 0.35 : 1.4) * Math.pow(Math.abs(near), 1.6);
      var flat = Math.hypot(vx[i3], vy[i3]);
      var dirx = flat > 0.001 ? vx[i3] / flat : 1;
      var diry = flat > 0.001 ? vy[i3] / flat : 0;
      var wave = 0;
      if (ping.age < 1.6) {
        var offset = (Math.hypot(px[i3] - ping.x, py[i3] - ping.y) - front) / 40;
        wave = Math.exp(-offset * offset) * (1 - ping.age / 1.6);
      }
      var tint = Math.max(clamp((flat - 380) / 900, 0, 1), flash, wave);
      var width = body * (1 + wave * 0.8);
      var length = width + Math.min(flat * S.trail * 0.02, body * 14);
      if (S.shape === 2) length = width * 2.6 + Math.min(flat * S.trail * 0.03, body * 18);
      var twinkle = 0.86 + 0.14 * Math.sin(time * 3.1 + glint[i3]);
      var dim = 1 - S.depth * 0.45 * Math.max(0, -near);
      var o = written * 4;
      agentData[o] = px[i3];
      agentData[o + 1] = py[i3];
      agentData[o + 2] = dirx;
      agentData[o + 3] = diry;
      lookData[o] = length;
      lookData[o + 1] = width;
      lookData[o + 2] = clamp(0.95 * dim * (body / (body + soft)) * twinkle * (1 + wave * 0.4), 0, 1) * fade;
      lookData[o + 3] = tint;
      extraData[written * 2] = soft;
      extraData[written * 2 + 1] = S.shape;
      written++;
    }
    if (S.hideCursor && pointer.inside) {
      var o2 = written * 4;
      agentData[o2] = pointer.x;
      agentData[o2 + 1] = pointer.y;
      agentData[o2 + 2] = 1;
      agentData[o2 + 3] = 0;
      lookData[o2] = 6;
      lookData[o2 + 1] = 6;
      lookData[o2 + 2] = 1;
      lookData[o2 + 3] = 0;
      extraData[written * 2] = 0;
      extraData[written * 2 + 1] = 0;
      written++;
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (!S.enabled || !written) return;
    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, agentBuffer);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, agentData, 0, written * 4);
    gl.bindBuffer(gl.ARRAY_BUFFER, lookBuffer);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, lookData, 0, written * 4);
    gl.bindBuffer(gl.ARRAY_BUFFER, extraBuffer);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, extraData, 0, written * 2);
    gl.uniform2f(uniforms.uView, view.width, view.height);
    gl.uniform3fv(uniforms.uColor, parse(S.color));
    gl.uniform3fv(uniforms.uAccent, parse(S.accentColor));
    gl.uniform1f(uniforms.uRatio, view.ratio);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, written);
    gl.bindVertexArray(null);
  }

  function resize() {
    view.width = Math.max(1, container.clientWidth);
    view.height = Math.max(1, container.clientHeight);
    view.ratio = Math.min(S.dpr || window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(view.width * view.ratio));
    canvas.height = Math.max(1, Math.round(view.height * view.ratio));
    allocate();
    if (!seeded) {
      seed();
      updateAnchor(0);
      place(introClock >= 1);
    }
    draw();
    wake();
  }
function frame(now) {
    raf = 0;
    if (document.hidden) return;
    var dt = last ? clamp((now - last) / 1000, 0.001, 1 / 30) : 1 / 60;
    last = now;
    if (!S.enabled) {
      setHidden(false);
      draw();
      return;
    }
    time += dt;
    burst.age += dt;
    ping.age += dt;
    if (introClock < 1) introClock = Math.min(1, introClock + dt / INTRO_SECONDS);
    var ease = introClock * introClock * (3 - 2 * introClock);
    hovered = findTarget();
    updateAnchor(dt);
    setHidden(S.hideCursor && pointer.inside);
    stir(dt, ease);
    flow(dt);
    move(dt / 2, ease);
    move(dt / 2, ease);
    draw();
    raf = requestAnimationFrame(frame);
  }

  function wake() {
    if (!raf && !document.hidden) raf = requestAnimationFrame(frame);
  }

  function locate(event) {
    var rect = container.getBoundingClientRect();
    var x = event.clientX - rect.left;
    var y = event.clientY - rect.top;
    return { x: x, y: y, inside: x >= 0 && y >= 0 && x <= rect.width && y <= rect.height };
  }

  window.addEventListener('pointermove', function (event) {
    var at = locate(event);
    pointer.x = at.x;
    pointer.y = at.y;
    pointer.inside = at.inside;
  }, { passive: true });
  window.addEventListener('pointerup', function (event) {
    if (event.pointerType !== 'mouse') pointer.inside = false;
  }, { passive: true });
  window.addEventListener('pointercancel', function (event) {
    if (event.pointerType !== 'mouse') pointer.inside = false;
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', function () {
    pointer.inside = false;
  });
  document.addEventListener('visibilitychange', function () {
    last = 0;
    wake();
  });
  window.addEventListener('resize', resize);
  window.addEventListener('pointerdown', function (event) {
    var at = locate(event);
    if (!at.inside || !S.enabled || S.clickEffect === 'none') return;
    var x = at.x;
    var y = at.y;
    var reachOut = S.spread * 2.2;
    if (S.clickEffect === 'pulse') {
      ping.x = x;
      ping.y = y;
      ping.age = 0;
    } else {
      burst.age = 0;
    }
    var kick = S.clickEffect === 'pulse' ? 160 : 780;
    for (var i = 0; i < S.count; i++) {
      var dx = px[i] - x;
      var dy = py[i] - y;
      var d = Math.hypot(dx, dy) || 1;
      if (d > reachOut) continue;
      var k = (1 - d / reachOut) * kick * (0.6 + 0.4 * grain[i]);
      vx[i] += (dx / d) * k;
      vy[i] += (dy / d) * k;
    }
    if (S.clickEffect === 'pulse') return;
    var twist = 520 * (time % 2 < 1 ? 1 : -1);
    var inv = 1 / (S.spread * S.spread);
    for (var j = 1; j < rows - 1; j++) {
      for (var i2 = 1; i2 < cols - 1; i2++) {
        var k2 = i2 + j * cols;
        var rx = (i2 + 0.5) * cell - x;
        var ry = (j + 0.5) * cell - y;
        var d2 = rx * rx + ry * ry;
        var w = (Math.sqrt(d2) / S.spread) * Math.exp(-d2 * inv);
        if (w < 0.003) continue;
        var d3 = Math.sqrt(d2) + 0.001;
        flowX[k2] += (-ry / d3) * twist * w;
        flowY[k2] += (rx / d3) * twist * w;
      }
    }
  }, { passive: true });
  resize();
})();
`;
  return '<script>\n' + script.replace('__SC_CONFIG__', () => JSON.stringify(cfg)) + '\n</script>';
}

// ============================================================
// Pixel Swap — a standalone twin of components/core/PixelSwap.jsx for the
// exported static site. Every <img data-pixelswap> gets an overlay holding
// the alternate photo (or a CSS-filtered copy of itself); hover/click rebuilds
// the overlay as a spring-physics wave of square pixels via animated
// clip-path: path() masks — the same math the React component runs.
// ============================================================
function generatePixelSwapScript(portfolio: PortfolioData): string {
  const fx = portfolio.effects?.pixelSwap;
  if (!fx?.enabled) return '';
  const cfg = {
    pattern: fx.pattern,
    pixelSize: fx.pixelSize,
    gap: fx.gap,
    pixelRadius: fx.pixelRadius,
    pixelScale: fx.pixelScale,
    pixelSpin: fx.pixelSpin,
    duration: fx.duration,
    pixelDuration: fx.pixelDuration,
    randomness: fx.randomness,
    bounce: fx.bounce,
    trigger: fx.trigger,
    intro: fx.intro,
    filter: PIXEL_SWAP_AUTO_FILTERS[fx.autoStyle] ?? PIXEL_SWAP_AUTO_FILTERS.grayscale,
  };
  const script = `
(function(){
  var S=__PS_CONFIG__;
  if(!S)return;
  try{if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;}catch(e){}
  var PATTERNS=['pointer','random','center','edges','left-to-right','right-to-left','top-to-bottom','bottom-to-top','diagonal','spiral'];
  if(PATTERNS.indexOf(S.pattern)<0)S.pattern='pointer';
  var MAXP=600,STEP=1/240;
  function clamp(v,a,b){return Math.min(b,Math.max(a,v));}
  function smoothstep(e0,e1,v){var t=clamp((v-e0)/(e1-e0),0,1);return t*t*(3-2*t);}
  function hash(i){var h=Math.imul(i+1,0x27d4eb2d);h=Math.imul(h^(h>>>15),0x85ebca6b);h=Math.imul(h^(h>>>13),0xc2b2ae35);return((h^(h>>>16))>>>0)/4294967296;}
  function rd(v){return Math.round(v*10)/10;}
  function buildGrid(width,height,pixelSize,gap){
    var size=pixelSize;
    var columns=Math.max(1,Math.ceil((width+gap)/(size+gap)));
    var rows=Math.max(1,Math.ceil((height+gap)/(size+gap)));
    if(columns*rows>MAXP){
      size=Math.ceil(size*Math.sqrt((columns*rows)/MAXP));
      columns=Math.max(1,Math.ceil((width+gap)/(size+gap)));
      rows=Math.max(1,Math.ceil((height+gap)/(size+gap)));
    }
    var stride=size+gap;
    var startX=(width-(columns*stride-gap))/2;
    var startY=(height-(rows*stride-gap))/2;
    var count=columns*rows;
    var cx=new Float32Array(count),cy=new Float32Array(count),gx=new Float32Array(count),gy=new Float32Array(count);
    for(var row=0;row<rows;row++)for(var col=0;col<columns;col++){
      var idx=row*columns+col;
      cx[idx]=startX+col*stride+size/2;
      cy[idx]=startY+row*stride+size/2;
      gx[idx]=columns>1?col/(columns-1):0.5;
      gy[idx]=rows>1?row/(rows-1):0.5;
    }
    return{count:count,size:size,stride:stride,gap:gap,width:width,height:height,cx:cx,cy:cy,gx:gx,gy:gy};
  }
  function orderOf(grid,index,pattern,point){
    var x=grid.gx[index],y=grid.gy[index];
    if(pattern==='random')return hash(index+11);
    if(pattern==='center')return Math.hypot(x-0.5,y-0.5)/Math.SQRT1_2;
    if(pattern==='edges')return 1-Math.min(x,1-x,y,1-y)*2;
    if(pattern==='left-to-right')return x;
    if(pattern==='right-to-left')return 1-x;
    if(pattern==='top-to-bottom')return y;
    if(pattern==='bottom-to-top')return 1-y;
    if(pattern==='diagonal')return(x+y)/2;
    if(pattern==='spiral'){
      var angle=(Math.atan2(y-0.5,x-0.5)+Math.PI)/(Math.PI*2);
      return(angle+Math.hypot(x-0.5,y-0.5)/Math.SQRT1_2)/2;
    }
    var px=point?point.x:grid.width/2;
    var py=point?point.y:grid.height/2;
    var reach=Math.max(Math.hypot(px,py),Math.hypot(grid.width-px,py),Math.hypot(px,grid.height-py),Math.hypot(grid.width-px,grid.height-py),1);
    return Math.hypot(grid.cx[index]-px,grid.cy[index]-py)/reach;
  }
function pixelPath(x,y,half,radius,angle){
    var x0,x1,y0,y1,r;
    if(!angle){
      x0=rd(x-half);x1=rd(x+half);y0=rd(y-half);y1=rd(y+half);
      if(radius<0.2)return'M'+x0+' '+y0+'H'+x1+'V'+y1+'H'+x0+'Z';
      r=rd(radius);
      return'M'+rd(x0+r)+' '+y0+'H'+rd(x1-r)+'A'+r+' '+r+' 0 0 1 '+x1+' '+rd(y0+r)+'V'+rd(y1-r)+'A'+r+' '+r+' 0 0 1 '+rd(x1-r)+' '+y1+'H'+rd(x0+r)+'A'+r+' '+r+' 0 0 1 '+x0+' '+rd(y1-r)+'V'+rd(y0+r)+'A'+r+' '+r+' 0 0 1 '+rd(x0+r)+' '+y0+'Z';
    }
    var cos=Math.cos(angle),sin=Math.sin(angle);
    function at(u,v){return rd(x+u*cos-v*sin)+' '+rd(y+u*sin+v*cos);}
    var h=half;
    if(radius<0.2)return'M'+at(-h,-h)+'L'+at(h,-h)+'L'+at(h,h)+'L'+at(-h,h)+'Z';
    r=rd(radius);
    var k=h-radius;
    return'M'+at(-k,-h)+'L'+at(k,-h)+'A'+r+' '+r+' 0 0 1 '+at(h,-k)+'L'+at(h,k)+'A'+r+' '+r+' 0 0 1 '+at(k,h)+'L'+at(-k,h)+'A'+r+' '+r+' 0 0 1 '+at(-h,k)+'L'+at(-h,-k)+'A'+r+' '+r+' 0 0 1 '+at(-k,-h)+'Z';
  }
  function init(el){
    if(el.__pixSwap)return;
    el.__pixSwap=true;
    var parent=el.parentElement;
    if(!parent)return;
    var alt=el.getAttribute('data-pixelswap')||'';
    try{if(window.getComputedStyle(parent).position==='static')parent.style.position='relative';}catch(e){}
    var pr=parent.getBoundingClientRect(),er=el.getBoundingClientRect();
    if(er.width<4||er.height<4)return;
    var overlay=document.createElement('div');
    overlay.style.cssText='position:absolute;overflow:hidden;pointer-events:none;visibility:hidden;left:'+(er.left-pr.left)+'px;top:'+(er.top-pr.top)+'px;width:'+er.width+'px;height:'+er.height+'px';
    var second=document.createElement('img');
    second.src=alt||el.src;
    second.alt='';
    second.style.cssText='display:block;width:100%;height:100%;object-fit:cover'+(alt?'':(';filter:'+S.filter));
    overlay.appendChild(second);
    parent.appendChild(overlay);
    var set={pixelSize:Math.max(8,Math.round(S.pixelSize)),gap:Math.max(0,S.gap||0),pixelRadius:clamp(S.pixelRadius,0,50),pixelScale:clamp(S.pixelScale,0,0.9),pixelSpin:clamp(S.pixelSpin,-360,360)*Math.PI/180,duration:Math.max(0,S.duration),pixelDuration:Math.max(60,S.pixelDuration),randomness:clamp(S.randomness,0,1),bounce:clamp(S.bounce,0,1)};
    var eng=null,shown=false,desired=false,waiting=true,point=null;
    function setLayer(idx,visible,clip){
      var t=idx===0?el:overlay;
      t.style.clipPath=clip||'';
      t.style.visibility=visible?'visible':'hidden';
    }
    function finish(){
      if(!eng)return;
      eng.running=false;
      if(eng.mode==='intro'){
        setLayer(0,!shown,'');
        eng.mode='swap';
        if(desired!==shown)request(desired,point);
        return;
      }
      var target=eng.desired===1;
      setLayer(1,target,'');
      setLayer(0,!target,'');
      shown=target;
    }
function frame(now){
      if(!eng)return;
      var grid=eng.grid;
      var elapsed=clamp((now-eng.last)/1000,0,1/20);
      eng.last=now;
      var omega=(Math.PI*2)/(set.pixelDuration/1000);
      var zeta=clamp(1-set.bounce,0.15,1);
      var steps=Math.max(1,Math.ceil(elapsed/STEP));
      var dt=elapsed/steps;
      var pop=set.pixelScale;
      var half=grid.size/2;
      var cover=grid.gap/2+0.5;
      var moving=false,path='',i,n;
      for(i=0;i<grid.count;i++){
        if(now>=eng.flipAt[i]&&eng.target[i]!==eng.desired){
          eng.target[i]=eng.desired;
          if(eng.target[i]===1&&eng.value[i]<pop)eng.value[i]=pop;
        }
        var x=eng.value[i],v=eng.velocity[i],goal=eng.target[i];
        for(n=0;n<steps;n++){v+=(-omega*omega*(x-goal)-2*zeta*omega*v)*dt;x+=v*dt;}
        if(goal===0&&x<=pop){x=0;v=0;}
        if(Math.abs(x-goal)>0.001||Math.abs(v)>0.01||now<eng.flipAt[i])moving=true;else{x=goal;v=0;}
        eng.value[i]=x;eng.velocity[i]=v;
        if(x<=0.002)continue;
        var size=Math.min(x*1.08,1.25)*(half+cover*smoothstep(0.6,0.93,x));
        var radius=Math.min(size,(set.pixelRadius/50)*size*(1-smoothstep(0.6,0.93,x)));
        path+=pixelPath(grid.cx[i],grid.cy[i],size,radius,set.pixelSpin*(1-x));
      }
      var layer=eng.mode==='intro'?0:1;
      setLayer(layer,path!=='',path?"path('"+path+"')":'');
      if(moving)eng.raf=requestAnimationFrame(frame);else finish();
    }
    function launch(mode,to,pt){
      var width=el.offsetWidth,height=el.offsetHeight;
      if(!width||!height)return false;
      var now=performance.now(),i;
      if(!eng||!eng.running){
        var g=buildGrid(width,height,set.pixelSize,set.gap);
        var start=mode==='intro'?0:(shown?1:0);
        eng={mode:mode,grid:g,value:new Float32Array(g.count).fill(start),velocity:new Float32Array(g.count),flipAt:new Float64Array(g.count),target:new Uint8Array(g.count).fill(start),desired:start,last:now,running:true,raf:eng?eng.raf:0};
      }
      eng.desired=to?1:0;
      var grid=eng.grid;
      var orders=new Float32Array(grid.count);
      var first=Infinity;
      for(i=0;i<grid.count;i++){
        orders[i]=orderOf(grid,i,S.pattern,pt)*(1-set.randomness)+hash(i)*set.randomness;
        var settled=eng.target[i]===eng.desired&&Math.abs(eng.value[i]-eng.desired)<0.001;
        if(!settled)first=Math.min(first,orders[i]);
      }
      if(first===Infinity)first=0;
      for(i=0;i<grid.count;i++)eng.flipAt[i]=now+Math.max(0,orders[i]-first)*set.duration;
      if(mode==='swap')setLayer(0,true,'');
      cancelAnimationFrame(eng.raf);
      eng.raf=requestAnimationFrame(frame);
      return true;
    }
    function request(to,pt){
      if(waiting||(eng&&eng.running&&eng.mode==='intro'))return;
      if((!eng||!eng.running)&&shown===to)return;
      if(launch('swap',to,pt))return;
      setLayer(1,to,'');
      setLayer(0,!to,'');
      shown=to;
    }
    function ask(next,pt){desired=next;point=pt;request(next,pt);}
    function pointOf(e){
      var r=el.getBoundingClientRect();
      if(e.detail===0&&e.clientX===0&&e.clientY===0)return null;
      return{x:e.clientX-r.left,y:e.clientY-r.top};
    }
    if(S.trigger==='hover'){
      parent.addEventListener('pointerenter',function(e){if(e.pointerType!=='touch')ask(true,pointOf(e));});
      parent.addEventListener('pointerleave',function(e){if(e.pointerType!=='touch')ask(false,pointOf(e));});
      parent.addEventListener('click',function(e){var t=e.pointerType==='touch';if(e.detail===0||t)ask(!desired,pointOf(e));});
    }else{
      parent.addEventListener('click',function(e){e.stopPropagation();ask(!desired,pointOf(e));});
    }
    if(S.intro&&!shown){
      var started=false,timer=0;
      var begin=function(){
        if(started)return;
        started=true;
        clearTimeout(timer);
        waiting=false;
        if(launch('intro',true,null))return;
        setLayer(0,true,'');
        if(desired!==shown)request(desired,point);
      };
      if(el.complete&&el.naturalWidth)begin();
      else{
        setLayer(0,false,'');
        el.addEventListener('load',begin,{once:true});
        el.addEventListener('error',begin,{once:true});
        timer=setTimeout(begin,3000);
      }
    }
  }
  function boot(){
    var els=document.querySelectorAll('img[data-pixelswap]');
    for(var i=0;i<els.length;i++)init(els[i]);
  }
  if(document.readyState==='complete')boot();
  else window.addEventListener('load',boot);
})();
`;
  return '<script>\n' + script.replace('__PS_CONFIG__', () => JSON.stringify(cfg)) + '\n</script>';
}

// Cursor Grid static port: a faithful vanilla-JS transcription of the React
// Bits CursorGrid engine (WebGL2 grid renderer + CPU cell simulation). It
// builds its own fixed pointer-events-none overlay above the page, then runs
// the same lighting/fading loop. Bails quietly when WebGL2 is unavailable.
// Reduced-motion visitors get no intro and no ambient glow but keep the
// hover lighting, exactly like the React component.
function generateCursorGridScript(portfolio: PortfolioData): string {
  const grid = portfolio.effects?.cursorGrid;
  if (!grid?.enabled) return '';
  const gridFx = { ...DEFAULT_CURSOR_GRID, ...grid };
  const theme = resolveTheme(portfolio.theme, portfolio.darkMode);
  const clampN = (value: number, min: number, max: number) => {
    const number = Number(value);
    return Math.min(max, Math.max(min, Number.isFinite(number) ? number : max));
  };
  const bgMatch = /^#?([0-9a-fA-F]{6})$/.exec(String(theme.colors.background || '').trim());
  const background = bgMatch ? parseInt(bgMatch[1], 16) : 0x101010;
  const light = 0.299 * ((background >> 16) & 255) + 0.587 * ((background >> 8) & 255) + 0.114 * (background & 255) > 160;
  const hexOk = (value: string) => /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(String(value || '').trim());
  const ink = light ? '#18181b' : '#ffffff';
  const styleIds: Record<string, number> = { lines: 0, dashed: 1, dots: 2, crosses: 3 };
  const cfg = {
    cellSize: Math.round(clampN(gridFx.cellSize, 12, 160)),
    color: hexOk(gridFx.color) ? String(gridFx.color).trim() : ink,
    gridColor: hexOk(gridFx.gridColor) ? String(gridFx.gridColor).trim() : ink,
    radius: clampN(gridFx.radius, 20, 600),
    falloff: gridFx.falloff === 'linear' || gridFx.falloff === 'sharp' ? gridFx.falloff : 'smooth',
    highlight: gridFx.highlight === 'cell' ? 'cell' : 'area',
    holdTime: clampN(gridFx.holdTime, 0, 3000),
    fadeDuration: clampN(gridFx.fadeDuration, 100, 4000),
    lineWidth: clampN(gridFx.lineWidth, 0.25, 8),
    maxOpacity: clampN(gridFx.maxOpacity, 0, 1),
    fillOpacity: clampN(gridFx.fillOpacity, 0, 1),
    gridOpacity: clampN(gridFx.gridOpacity, 0, 1),
    gridStyle: styleIds[gridFx.gridStyle] ?? 0,
    cellRadius: clampN(gridFx.cellRadius, 0, 80),
    cellGap: clampN(gridFx.cellGap, 0, 40),
    spotlight: clampN(gridFx.spotlight, 0, 1),
    clickPulse: gridFx.clickPulse !== false,
    pulseSpeed: clampN(gridFx.pulseSpeed, 50, 2000),
    ambient: clampN(gridFx.ambient, 0, 1),
    edgeFade: clampN(gridFx.edgeFade, 0, 0.5),
    intro: gridFx.intro !== false,
  };
  const script = `
// Cursor Grid (static port of the React Bits CursorGrid component).
(function () {
  if (!document.body) return;
  var S = __CG_CONFIG__;
  var INTRO_SECONDS = 1.4;
  var FALLOFF = {
    linear: function (t) { return t; },
    smooth: function (t) { return t * t * (3 - 2 * t); },
    sharp: function (t) { return t * t * t; }
  };
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  var VERTEX = [
    '#version 300 es',
    'void main() {',
    '  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));',
    '  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);',
    '}'
  ].join('\n');
  var FRAGMENT = [
    "#version 300 es",
    "precision highp float;",
    "precision highp int;",
    "",
    "uniform vec2 uResolution;",
    "uniform vec2 uOffset;",
    "uniform float uCellSize;",
    "uniform sampler2D uState;",
    "uniform ivec2 uCells;",
    "uniform vec3 uColor;",
    "uniform vec3 uGridColor;",
    "uniform float uLineWidth;",
    "uniform float uMaxOpacity;",
    "uniform float uFillOpacity;",
    "uniform float uGridOpacity;",
    "uniform float uCellRadius;",
    "uniform float uCellGap;",
    "uniform int uGridStyle;",
    "uniform vec2 uMouse;",
    "uniform float uRadius;",
    "uniform float uSpotlight;",
    "uniform float uPresence;",
    "uniform float uEdgeFade;",
    "uniform float uReveal;",
    "",
    "out vec4 outColor;",
    "",
    "float level(vec2 cell) {",
    "  if (cell.x < 0.0 || cell.y < 0.0 || cell.x >= float(uCells.x) || cell.y >= float(uCells.y)) return 0.0;",
    "  float v = texelFetch(uState, ivec2(cell), 0).r;",
    "  return v * v * (3.0 - 2.0 * v);",
    "}",
    "",
    "float line(float d, float width) {",
    "  float w = max(width, 1.0);",
    "  return clamp(w * 0.5 + 0.5 - d, 0.0, 1.0) * (width / w);",
    "}",
    "",
    "float roundBox(vec2 p, vec2 b, float r) {",
    "  vec2 q = abs(p) - b + r;",
    "  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;",
    "}",
    "",
    "void main() {",
    "  vec2 pos = vec2(gl_FragCoord.x, uResolution.y - gl_FragCoord.y);",
    "  vec2 g = (pos - uOffset) / uCellSize;",
    "  vec2 cell = floor(g);",
    "  vec2 f = g - cell;",
    "  vec2 edge = min(f, 1.0 - f) * uCellSize;",
    "",
    "  float vx = line(edge.x, uLineWidth);",
    "  float vy = line(edge.y, uLineWidth);",
    "  if (uGridStyle == 1) {",
    "    float dash = uCellSize / 6.0;",
    "    vx *= step(0.5, fract((pos.y - uOffset.y) / dash + 0.25));",
    "    vy *= step(0.5, fract((pos.x - uOffset.x) / dash + 0.25));",
    "  } else if (uGridStyle == 2) {",
    "    float r = max(uLineWidth * 1.25, 1.2);",
    "    float d = length(edge);",
    "    vx = clamp(r + 0.5 - d, 0.0, 1.0);",
    "    vy = 0.0;",
    "  } else if (uGridStyle == 3) {",
    "    float arm = uCellSize * 0.1 + uLineWidth;",
    "    vx *= step(edge.y, arm);",
    "    vy *= step(edge.x, arm);",
    "  }",
    "  float mark = max(vx, vy);",
    "",
    "  vec2 toMouse = pos - uMouse;",
    "  float spot = exp(-dot(toMouse, toMouse) / max(uRadius * uRadius, 1.0) * 1.6) * uSpotlight * uPresence;",
    "",
    "  vec2 center = uResolution * 0.5;",
    "  float reach = length(center);",
    "  float shown = smoothstep(uReveal * (reach + uCellSize * 2.0), uReveal * (reach + uCellSize * 2.0) - uCellSize * 2.0, length(pos - center));",
    "  shown = uReveal >= 1.0 ? 1.0 : shown;",
    "",
    "  float fade = 1.0;",
    "  if (uEdgeFade > 0.0) {",
    "    vec2 norm = pos / uResolution;",
    "    vec2 a = clamp(norm / uEdgeFade, 0.0, 1.0);",
    "    vec2 b = clamp((1.0 - norm) / uEdgeFade, 0.0, 1.0);",
    "    vec2 sa = a * a * a * (a * (a * 6.0 - 15.0) + 10.0);",
    "    vec2 sb = b * b * b * (b * (b * 6.0 - 15.0) + 10.0);",
    "    fade = sa.x * sa.y * sb.x * sb.y;",
    "  }",
    "",
    "  float own = level(cell);",
    "  float gridAlpha = mark * min(uGridOpacity + spot * 0.45, 1.0) * fade * shown;",
    "  float litAlpha = 0.0;",
    "  float fillAlpha = 0.0;",
    "",
    "  if (uCellGap <= 0.0 && uCellRadius <= 0.0) {",
    "    vec2 side = step(0.5, f) * 2.0 - 1.0;",
    "    float nx = level(cell + vec2(side.x, 0.0));",
    "    float ny = level(cell + vec2(0.0, side.y));",
    "    float nc = level(cell + side);",
    "    float ex = max(own, nx);",
    "    float ey = max(own, ny);",
    "    float joint = max(max(ex, ey), nc);",
    "    float lit;",
    "    if (uGridStyle == 2) lit = vx * joint;",
    "    else if (uGridStyle == 3) lit = max(vx * (edge.y < uLineWidth ? joint : ex), vy * (edge.x < uLineWidth ? joint : ey));",
    "    else lit = max(vx * (edge.y < uLineWidth ? joint : ex), vy * (edge.x < uLineWidth ? joint : ey));",
    "    litAlpha = lit * uMaxOpacity;",
    "    fillAlpha = own * uFillOpacity;",
    "  } else if (own > 0.0) {",
    "    vec2 local = (f - 0.5) * uCellSize;",
    "    float halfSize = uCellSize * 0.5 - max(uCellGap, 0.0);",
    "    float radius = min(uCellRadius, halfSize);",
    "    float sd = roundBox(local, vec2(halfSize), radius);",
    "    float inside = clamp(0.5 - sd, 0.0, 1.0);",
    "    float border = line(abs(sd + uLineWidth * 0.5), uLineWidth) * inside;",
    "    litAlpha = border * own * uMaxOpacity;",
    "    fillAlpha = inside * own * uFillOpacity;",
    "  }",
    "  litAlpha *= fade;",
    "  fillAlpha *= fade;",
    "",
    "  float cellAlpha = clamp(max(litAlpha, fillAlpha), 0.0, 1.0);",
    "  float alpha = cellAlpha + gridAlpha * (1.0 - cellAlpha);",
    "  vec3 premul = uColor * cellAlpha + uGridColor * gridAlpha * (1.0 - cellAlpha);",
    "  outColor = vec4(premul, alpha);",
    "}"
  ].join('\n');
  function compileShader(type, source) {
    var sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, source);
    gl.compileShader(sh);
    if (gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return sh;
    gl.deleteShader(sh);
    return null;
  }
  var canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:5;display:block';
  document.body.appendChild(canvas);
  var gl = null;
  try {
    gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false });
  } catch (e) {
    gl = null;
  }
  if (!gl) return;
  var vs = compileShader(gl.VERTEX_SHADER, VERTEX);
  var fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT);
  var program = gl.createProgram();
  if (!vs || !fs || !program) return;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  var u = {};
  var uCount = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
  for (var ui = 0; ui < uCount; ui++) {
    var info = gl.getActiveUniform(program, ui);
    if (info) u[info.name] = gl.getUniformLocation(program, info.name);
  }
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var vao = gl.createVertexArray();
  var stateTexture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, stateTexture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  var colorCache = {};
  function parseHex(hex) {
    var h = String(hex || '#ffffff').replace('#', '').trim();
    if (h.length === 3 || h.length === 4) h = h.slice(0, 3).split('').map(function (c) { return c + c; }).join('');
    var num = parseInt(h.slice(0, 6), 16);
    if (isNaN(num)) return [1, 1, 1];
    return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
  }
  function hexToRgb(hex) {
    var key = String(hex);
    if (colorCache[key]) return colorCache[key];
    var rgb = parseHex(hex);
    colorCache[key] = rgb;
    return rgb;
  }
  var view = { width: 1, height: 1, ratio: 1, cellSize: 0 };
  var grid = { cols: 0, rows: 0, offX: 0, offY: 0 };
  var pointer = { x: 0, y: 0, inside: false };
  var mouse = { x: 0, y: 0 };
  var pulses = [];
  var levels = new Float32Array(0);
  var waves = new Float32Array(0);
  var targets = new Float32Array(0);
  var touched = new Float32Array(0);
  var pixels = new Uint8Array(0);
  var presence = 0;
  var clock = 0;
  var introClock = S.intro && !reduce ? 0 : 1;
  var raf = 0;
  var last = 0;
  var visible = true;
  var dirty = true;
  function rebuild() {
    view.width = Math.max(1, canvas.clientWidth);
    view.height = Math.max(1, canvas.clientHeight);
    view.ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(view.width * view.ratio));
    canvas.height = Math.max(1, Math.round(view.height * view.ratio));
    var size = S.cellSize;
    var cols = Math.ceil(view.width / size) + 1;
    var rows = Math.ceil(view.height / size) + 1;
    var resized = cols !== grid.cols || rows !== grid.rows || size !== view.cellSize;
    grid.cols = cols;
    grid.rows = rows;
    grid.offX = (view.width - cols * size) / 2;
    grid.offY = (view.height - rows * size) / 2;
    view.cellSize = size;
    if (resized) {
      levels = new Float32Array(cols * rows);
      waves = new Float32Array(cols * rows);
      targets = new Float32Array(cols * rows);
      touched = new Float32Array(cols * rows);
      for (var ti = 0; ti < touched.length; ti++) touched[ti] = -1e9;
      pixels = new Uint8Array(cols * rows);
      gl.bindTexture(gl.TEXTURE_2D, stateTexture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, cols, rows, 0, gl.RED, gl.UNSIGNED_BYTE, pixels);
    }
    dirty = true;
  }
  function light(index, value) {
    if (value > targets[index]) targets[index] = value;
    touched[index] = clock;
  }
  function energize(x, y) {
    var size = S.cellSize;
    if (S.highlight === 'cell') {
      var scol = Math.floor((x - grid.offX) / size);
      var srow = Math.floor((y - grid.offY) / size);
      if (scol >= 0 && srow >= 0 && scol < grid.cols && srow < grid.rows) light(srow * grid.cols + scol, 1);
      return;
    }
    var r = S.radius;
    var ease = FALLOFF[S.falloff] || FALLOFF.linear;
    var minCol = Math.max(0, Math.floor((x - r - grid.offX) / size));
    var maxCol = Math.min(grid.cols - 1, Math.floor((x + r - grid.offX) / size));
    var minRow = Math.max(0, Math.floor((y - r - grid.offY) / size));
    var maxRow = Math.min(grid.rows - 1, Math.floor((y + r - grid.offY) / size));
    for (var row = minRow; row <= maxRow; row++) {
      for (var col = minCol; col <= maxCol; col++) {
        var cx = grid.offX + col * size + size / 2;
        var cy = grid.offY + row * size + size / 2;
        var dist = Math.hypot(cx - x, cy - y);
        if (dist > r) continue;
        var value = ease(1 - dist / r);
        if (value > 0) light(row * grid.cols + col, value);
      }
    }
  }
  function sweepPulses() {
    var size = S.cellSize;
    var ahead = size * 0.6;
    var behind = size * 1.4;
    var far = Math.hypot(view.width, view.height);
    waves.fill(0);
    for (var k = pulses.length - 1; k >= 0; k--) {
      var pulse = pulses[k];
      var ringR = (clock - pulse.t0) * S.pulseSpeed;
      if (ringR - behind * 2 > far) {
        pulses.splice(k, 1);
        continue;
      }
      if (ringR < 0) continue;
      var envelope = pulse.strength * Math.pow(Math.max(0, 1 - ringR / (far + behind)), 0.6);
      var outer = ringR + ahead * 2;
      var minCol = Math.max(0, Math.floor((pulse.x - outer - grid.offX) / size));
      var maxCol = Math.min(grid.cols - 1, Math.floor((pulse.x + outer - grid.offX) / size));
      var minRow = Math.max(0, Math.floor((pulse.y - outer - grid.offY) / size));
      var maxRow = Math.min(grid.rows - 1, Math.floor((pulse.y + outer - grid.offY) / size));
      for (var row = minRow; row <= maxRow; row++) {
        for (var col = minCol; col <= maxCol; col++) {
          var cx = grid.offX + col * size + size / 2;
          var cy = grid.offY + row * size + size / 2;
          var off = Math.hypot(cx - pulse.x, cy - pulse.y) - ringR;
          if (off > ahead * 2 || off < -behind * 2) continue;
          var t = off > 0 ? off / ahead : off / behind;
          var value = envelope * Math.exp(-t * t);
          var index = row * grid.cols + col;
          if (value > waves[index]) waves[index] = value;
        }
      }
    }
    dirty = true;
  }
  function draw() {
    var ratio = view.ratio;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(program);
    gl.bindVertexArray(vao);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, stateTexture);
    if (dirty) {
      for (var i = 0; i < levels.length; i++)
        pixels[i] = Math.round(clamp(Math.max(levels[i], waves[i]), 0, 1) * 255);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, grid.cols, grid.rows, gl.RED, gl.UNSIGNED_BYTE, pixels);
      dirty = false;
    }
    var lineDevice = S.lineWidth * ratio;
    var snap = Math.round(lineDevice) % 2 === 1 ? 0.5 : 0;
    gl.uniform1i(u.uState, 0);
    gl.uniform2f(u.uResolution, canvas.width, canvas.height);
    gl.uniform2f(u.uOffset, Math.round(grid.offX * ratio) + snap, Math.round(grid.offY * ratio) + snap);
    gl.uniform1f(u.uCellSize, S.cellSize * ratio);
    gl.uniform2i(u.uCells, grid.cols, grid.rows);
    gl.uniform3fv(u.uColor, hexToRgb(S.color));
    gl.uniform3fv(u.uGridColor, hexToRgb(S.gridColor));
    gl.uniform1f(u.uLineWidth, lineDevice);
    gl.uniform1f(u.uMaxOpacity, S.maxOpacity);
    gl.uniform1f(u.uFillOpacity, S.fillOpacity);
    gl.uniform1f(u.uGridOpacity, S.gridOpacity);
    gl.uniform1f(u.uCellRadius, S.cellRadius * ratio);
    gl.uniform1f(u.uCellGap, S.cellGap * ratio);
    gl.uniform1i(u.uGridStyle, S.gridStyle);
    gl.uniform2f(u.uMouse, mouse.x * ratio, mouse.y * ratio);
    gl.uniform1f(u.uRadius, S.radius * ratio);
    gl.uniform1f(u.uSpotlight, S.spotlight);
    gl.uniform1f(u.uPresence, presence);
    gl.uniform1f(u.uEdgeFade, S.edgeFade);
    gl.uniform1f(u.uReveal, introClock >= 1 ? 1 : 1 - Math.pow(1 - introClock, 2.2));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindVertexArray(null);
  }
  function frame(now) {
    raf = 0;
    if (!visible || document.hidden) return;
    var dt = last ? clamp((now - last) / 1000, 0, 1 / 20) : 1 / 60;
    last = now;
    clock += dt;
    if (introClock < 1) introClock = Math.min(1, introClock + dt / INTRO_SECONDS);
    var follow = 1 - Math.exp(-dt / 0.07);
    mouse.x += (pointer.x - mouse.x) * follow;
    mouse.y += (pointer.y - mouse.y) * follow;
    var presenceGoal = pointer.inside ? 1 : 0;
    presence += (presenceGoal - presence) * (1 - Math.exp(-dt / 0.25));
    if (S.ambient > 0 && !reduce && levels.length) {
      var chance = S.ambient * dt * levels.length * 0.04;
      var spawns = Math.floor(chance) + (Math.random() < chance % 1 ? 1 : 0);
      while (spawns-- > 0) light(Math.floor(Math.random() * levels.length), 0.25 + Math.random() * 0.45);
    }
    if (pulses.length) sweepPulses();
    else if (waves.length && waves.some(function (value) { return value > 0; })) {
      waves.fill(0);
      dirty = true;
    }
    var holdSeconds = S.holdTime / 1000;
    var fadeStep = dt / (S.fadeDuration / 1000);
    var attack = 1 - Math.exp(-dt / 0.045);
    var active = pulses.length > 0 || introClock < 1 || Math.abs(presence - presenceGoal) > 0.002;
    for (var li = 0; li < levels.length; li++) {
      var target = targets[li];
      if (target <= 0 && levels[li] <= 0) continue;
      if (clock - touched[li] > holdSeconds) target = Math.max(0, target - fadeStep);
      targets[li] = target;
      var before = levels[li];
      var next = target > before ? before + (target - before) * attack : target;
      levels[li] = next < 0.002 ? 0 : next;
      if (levels[li] !== before) dirty = true;
      if (levels[li] > 0 || targets[li] > 0) active = true;
    }
    if (Math.abs(mouse.x - pointer.x) + Math.abs(mouse.y - pointer.y) > 0.05 && presence > 0.002) active = true;
    if (S.ambient > 0 && !reduce) active = true;
    draw();
    if (active) raf = requestAnimationFrame(frame);
  }
  function wake() {
    if (!raf && visible && !document.hidden) {
      last = 0;
      raf = requestAnimationFrame(frame);
    }
  }
  function locate(event) {
    var rect = canvas.getBoundingClientRect();
    var x = event.clientX - rect.left;
    var y = event.clientY - rect.top;
    return { x: x, y: y, inside: x >= 0 && y >= 0 && x <= rect.width && y <= rect.height };
  }
  function onPointerMove(event) {
    var at = locate(event);
    var was = pointer.inside;
    pointer.inside = at.inside;
    if (!at.inside) {
      if (was) wake();
      return;
    }
    pointer.x = at.x;
    pointer.y = at.y;
    if (!was) {
      mouse.x = at.x;
      mouse.y = at.y;
    }
    energize(at.x, at.y);
    wake();
  }
  function onPointerDown(event) {
    var at = locate(event);
    if (!at.inside || !S.clickPulse || reduce) return;
    pulses.push({ x: at.x, y: at.y, t0: clock, strength: 1 });
    wake();
  }
  function onPointerLeave() {
    pointer.inside = false;
    wake();
  }
  var resizeObserver = new ResizeObserver(function () {
    rebuild();
    draw();
    wake();
  });
  resizeObserver.observe(document.documentElement);
  var intersection = new IntersectionObserver(function (entries) {
    visible = entries.some(function (entry) { return entry.isIntersecting; });
    if (visible) wake();
  });
  intersection.observe(canvas);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerdown', onPointerDown, { passive: true });
  document.documentElement.addEventListener('pointerleave', onPointerLeave);
  document.addEventListener('visibilitychange', wake);
  rebuild();
  if (introClock < 1) pulses.push({ x: view.width / 2, y: view.height / 2, t0: 0.15, strength: 0.6 });
  draw();
  wake();
})();
`;
  return '<script>\n' + script.replace('__CG_CONFIG__', () => JSON.stringify(cfg)) + '\n</script>';
}

// --- Fade Content static twin ------------------------------------------------
// Re-creates components/core/FadeContent in dependency-free ES5 for the static
// export: the same SVG turbulence masks for dissolve/mist/pixel, the same look
// tracks for fade/focus/develop, and a small rAF tween + scroll engine that
// mirrors the GSAP timeline + ScrollTrigger behavior (threshold start, exit,
// once, stagger from, scrub with smoothing, disappear-after). Sections carry a
// data-fade-content marker on their flow wrapper; the navbar and reduced-motion
// visitors are skipped, so no-JS and reduced-motion pages stay fully visible.
function generateFadeContentScript(portfolio: PortfolioData): string {
  const cfg = { ...DEFAULT_FADE_CONTENT, ...(portfolio.effects?.fadeContent || {}) };
  if (!cfg.enabled) return '';
  const num = (v: unknown, min: number, max: number, fallback: number): number => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.min(Math.max(n, min), max) : fallback;
  };
  const easeName = (v: unknown, fallback: string): string => String(v || fallback).replace(/[^a-zA-Z0-9.]/g, '') || fallback;
  const config = JSON.stringify({
    effect: ['fade', 'focus', 'develop', 'dissolve', 'mist', 'pixel'].includes(cfg.effect) ? cfg.effect : 'fade',
    blur: num(cfg.blur, 0, 20, 0),
    duration: num(cfg.duration, 0.2, 10, 1),
    ease: easeName(cfg.ease, 'power2.out'),
    delay: num(cfg.delay, 0, 5, 0),
    threshold: num(cfg.threshold, 0, 1, 0.1),
    initialOpacity: num(cfg.initialOpacity, 0, 1, 0),
    stagger: num(cfg.stagger, 0, 1, 0),
    staggerFrom: ['start', 'end', 'center', 'edges', 'random'].includes(cfg.staggerFrom) ? cfg.staggerFrom : 'start',
    trigger: cfg.trigger === 'mount' ? 'mount' : 'scroll',
    once: cfg.once !== false,
    exit: !!cfg.exit,
    scrub: num(cfg.scrub, 0, 2, 0),
    disappearAfter: num(cfg.disappearAfter, 0, 60, 0),
    disappearDuration: num(cfg.disappearDuration, 0.05, 5, 0.5),
    disappearEase: easeName(cfg.disappearEase, 'power2.in'),
  });
  const script = `
(function(){
var els=document.querySelectorAll('[data-fade-content]');
if(!els.length)return;
var C=__FC_CONFIG__;
var reduce=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
if(reduce)return;
var SVG_NS='http://www.w3.org/2000/svg';
var NOISY={dissolve:1,mist:1,pixel:1};
var LEVELS=[];for(var qi=0;qi<33;qi++)LEVELS.push(1/(1+Math.exp(-10.8*(qi/32-0.5))));
var maskSeq=0;
function clamp01(v){return v<0?0:v>1?1:v;}
function smoothstep(a,b,v){var t=clamp01((v-a)/(b-a));return t*t*(3-2*t);}
function noiseFor(kind,size){
  if(kind==='mist')return{frequency:Math.min(Math.max(4/size,0.004),0.02),octaves:3,edge:0.35,blur:10,block:0};
  if(kind==='pixel'){var block=2*Math.round(Math.min(Math.max(size/32,6),24)/2);return{frequency:0.5/block,octaves:1,edge:0.06,blur:0,block:block};}
  return{frequency:0.6,octaves:1,edge:0.15,blur:0,block:0};
}
function attrNode(name,attrs,parent){var child=document.createElementNS(SVG_NS,name);for(var k in attrs)child.setAttribute(k,String(attrs[k]));parent.appendChild(child);return child;}
function createNoiseMask(target,kind,floor,extraBlur){
  var box=target.getBoundingClientRect();
  var spec=noiseFor(kind,Math.sqrt(Math.max(box.width*box.height,1)));
  var svg=attrNode('svg',{width:0,height:0,'aria-hidden':'true'},document.body);
  svg.style.cssText='position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
  var id='fade-content-mask-'+(maskSeq+=1);
  var filter=attrNode('filter',{id:id,x:'-10%',y:'-10%',width:'120%',height:'120%','color-interpolation-filters':'sRGB'},svg);
  attrNode('feTurbulence',{type:'fractalNoise',baseFrequency:spec.frequency,numOctaves:spec.octaves,seed:Math.floor(Math.random()*1000),result:'noise'},filter);
  var source='noise';
  if(spec.block>0){
    var dot=spec.block/2-1;
    attrNode('feColorMatrix',{'in':'noise',type:'matrix',values:'1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 0 0 0 1',result:'gray'},filter);
    attrNode('feFlood',{x:dot,y:dot,width:2,height:2,'flood-color':'#000',result:'dot'},filter);
    attrNode('feComposite',{'in':'dot','in2':'dot',width:spec.block,height:spec.block,result:'cell'},filter);
    attrNode('feTile',{'in':'cell',result:'grid'},filter);
    attrNode('feComposite',{'in':'gray','in2':'grid',operator:'in',result:'samples'},filter);
    attrNode('feMorphology',{'in':'samples',operator:'dilate',radius:dot,result:'blocks'},filter);
    source='blocks';
  }
  attrNode('feColorMatrix',{'in':source,type:'matrix',values:'0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.43 0 0 0 -0.21'},filter);
  var curve=attrNode('feFuncA',{type:'table'},attrNode('feComponentTransfer',{result:'mask'},filter));
  attrNode('feComposite',{'in':'SourceGraphic','in2':'mask',operator:'in'},filter);
  var url='url(#'+id+')';
  var blurFrom=spec.blur+extraBlur;
  var state={progress:0};
  var drawn=-1;
  function render(){
    var progress=state.progress;
    if(progress===drawn)return;
    drawn=progress;
    if(progress>=1){target.style.filter='';target.style.visibility='inherit';return;}
    var front=progress*(1+2*spec.edge)-spec.edge;
    var table=[];
    for(var li=0;li<LEVELS.length;li++)table.push((floor+(1-floor)*(1-smoothstep(front-spec.edge,front+spec.edge,LEVELS[li]))).toFixed(3));
    curve.setAttribute('tableValues',table.join(' '));
    target.style.filter=blurFrom>0?url+' blur('+(blurFrom*(1-progress)).toFixed(2)+'px)':url;
    target.style.visibility=progress<=0&&floor<=0?'hidden':'inherit';
  }
  render();
  return{state:state,render:render,remove:function(){if(svg.parentNode)svg.parentNode.removeChild(svg);target.style.filter='';}};
}
function pw(n){return{i:function(t){return Math.pow(t,n);},o:function(t){return 1-Math.pow(1-t,n);},io:function(t){return t<0.5?Math.pow(2*t,n)/2:1-Math.pow(2-2*t,n)/2;}};}
var P1=pw(2),P2=pw(3),P3=pw(4),P4=pw(5);
var EASES={
'none':function(t){return t;},'linear':function(t){return t;},
'power1.in':P1.i,'power1.out':P1.o,'power1.inOut':P1.io,
'power2.in':P2.i,'power2.out':P2.o,'power2.inOut':P2.io,
'power3.in':P3.i,'power3.out':P3.o,'power3.inOut':P3.io,
'power4.in':P4.i,'power4.out':P4.o,'power4.inOut':P4.io,
'sine.in':function(t){return 1-Math.cos(t*Math.PI/2);},
'sine.out':function(t){return Math.sin(t*Math.PI/2);},
'sine.inOut':function(t){return -(Math.cos(Math.PI*t)-1)/2;},
'expo.in':function(t){return t<=0?0:Math.pow(2,10*t-10);},
'expo.out':function(t){return t>=1?1:1-Math.pow(2,-10*t);},
'expo.inOut':function(t){return t<=0?0:t>=1?1:t<0.5?Math.pow(2,20*t-10)/2:(2-Math.pow(2,-20*t+10))/2;},
'back.out':function(t){var c1=1.70158,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2);}
};
function easeFn(name){return EASES[name]||EASES['power2.out'];}
function getLooks(effect,blur,op){
  if(effect==='focus')return[{keys:['opacity'],from:[op],to:[1],share:0.6},{keys:['blurPx','scale'],from:[12+blur,0.97],to:[0,1],share:1}];
  if(effect==='develop')return[{keys:['opacity'],from:[op],to:[1],share:0.5},{keys:['gray','contrast','bright','blurPx'],from:[1,0.55,1.3,blur],to:[0,1,1,0],share:1}];
  if(blur>0)return[{keys:['opacity','blurPx'],from:[op,blur],to:[1,0],share:1}];
  return[{keys:['opacity'],from:[op],to:[1],share:1}];
}
var tweens=[],rafId=0;
function loop(){
  rafId=0;var now=+new Date(),keep=[],i,tw,t;
  for(i=0;i<tweens.length;i++){tw=tweens[i];
    if(tw.dead)continue;
    t=(now-tw.start)/tw.dur;
    if(t<0){keep.push(tw);continue;}
    if(t>1)t=1;
    tw.step(t);
    if(t<1)keep.push(tw);else if(tw.done)tw.done();
  }
  tweens=keep;
  if(tweens.length)rafId=requestAnimationFrame(loop);
}
function addTween(seconds,delay,step,done){
  var tw={dur:Math.max(seconds*1000,10),start:+new Date()+Math.max(delay,0)*1000,step:step,done:done,dead:false};
  tweens.push(tw);
  if(!rafId)rafId=requestAnimationFrame(loop);
  return tw;
}
function stopTween(tw){if(tw)tw.dead=true;}
function scrollPos(){return window.scrollY||window.pageYOffset||0;}
function viewInfo(){return{height:window.innerHeight,limit:Math.max(document.documentElement.scrollHeight-window.innerHeight,0)};}
function setup(el){
  var targets=(C.stagger>0&&el.children.length>0)?Array.prototype.slice.call(el.children):[el];
  var noisy=!!NOISY[C.effect];
  var seconds=Math.max(C.duration,0.01);
  var startOpacity=clamp01(C.initialOpacity||0);
  var looks=noisy?[]:getLooks(C.effect,Math.max(C.blur||0,0),startOpacity);
  var ef=easeFn(C.ease);
  var n=targets.length,order=[],i,k;
  for(i=0;i<n;i++)order.push(i);
  if(C.stagger>0&&n>1){
    var mid=(n-1)/2;
    if(C.staggerFrom==='end')order.reverse();
    else if(C.staggerFrom==='center')order.sort(function(a,b){return Math.abs(a-mid)-Math.abs(b-mid);});
    else if(C.staggerFrom==='edges')order.sort(function(a,b){return Math.abs(b-mid)-Math.abs(a-mid);});
    else if(C.staggerFrom==='random'){for(i=n-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),tmp=order[i];order[i]=order[j];order[j]=tmp;}}
  }
  var states=[];
  for(i=0;i<n;i++)states.push({el:targets[i],opacity:1,blurPx:0,scale:1,gray:0,contrast:1,bright:1,delay:0,mask:null});
  for(k=0;k<n;k++)states[order[k]].delay=k*C.stagger;
  if(noisy)for(i=0;i<n;i++)states[i].mask=createNoiseMask(targets[i],C.effect,startOpacity,Math.max(C.blur||0,0));
  function applyState(st){
    var f=[];
    if(st.blurPx>0.01)f.push('blur('+st.blurPx.toFixed(2)+'px)');
    if(st.gray>0.01)f.push('grayscale('+st.gray.toFixed(3)+')');
    if(Math.abs(st.contrast-1)>0.01)f.push('contrast('+st.contrast.toFixed(3)+')');
    if(Math.abs(st.bright-1)>0.01)f.push('brightness('+st.bright.toFixed(3)+')');
    st.el.style.filter=f.join(' ');
    st.el.style.transform=Math.abs(st.scale-1)>0.002?'scale('+st.scale.toFixed(4)+')':'';
    st.el.style.opacity=st.opacity.toFixed(3);
    st.el.style.visibility=st.opacity<=0.001?'hidden':'inherit';
  }
  var cur=0;
  function master(p){
    cur=p;
    var span=seconds+(n-1)*C.stagger,t=p*(span||seconds);
    for(var i2=0;i2<n;i2++){
      var st=states[i2],localT=t-st.delay;
      if(noisy){if(st.mask){st.mask.state.progress=ef(clamp01(localT/seconds));st.mask.render();}}
      else{
        for(var li=0;li<looks.length;li++){
          var look=looks[li],e=ef(clamp01(localT/(seconds*look.share)));
          for(var ki=0;ki<look.keys.length;ki++)st[look.keys[ki]]=look.from[ki]+(look.to[ki]-look.from[ki])*e;
        }
        applyState(st);
      }
    }
  }
  function settle(){
    for(var i2=0;i2<n;i2++){
      var st=states[i2];
      if(st.mask){st.mask.remove();st.mask=null;}
      st.el.style.filter='';st.el.style.transform='';st.el.style.opacity='';st.el.style.visibility='';
    }
  }
  var run=null,hideTimer=0,revealed=false;
  var replaying=!C.once||C.exit;
  var scrubbing=C.scrub>0&&C.trigger!=='mount';
  var disappearing=C.disappearAfter>0&&!replaying&&!scrubbing;
  function onDone(){
    if(scrubbing)return;
    if(disappearing){
      hideTimer=window.setTimeout(function(){to(false,C.disappearDuration);},C.disappearAfter*1000);
      return;
    }
    if(!replaying||!noisy)settle();
  }
  function to(shown,durOverride){
    stopTween(run);
    if(shown)window.clearTimeout(hideTimer);
    var from=cur;
    if((shown&&from>=0.999)||(!shown&&from<=0.001))return;
    var span2=Math.abs((shown?1:0)-from);
    var dur=Math.max((durOverride||seconds)*span2,0.05);
    run=addTween(dur,shown&&from<=0.001?C.delay:0,function(lin){master(from+(shown?1:-1)*span2*lin);},function(){run=null;if(shown&&!revealed){revealed=true;onDone();}});
  }
  if(C.trigger==='mount'){master(0);to(true);return;}
  var docTop=0,docBottom=0,vh=0,limit=0,zone=0;
  function measure(){
    var info=viewInfo();vh=info.height;limit=info.limit;
    var rect=el.getBoundingClientRect(),sc=scrollPos();
    docTop=rect.top+sc;docBottom=rect.bottom+sc;
    zone=vh*Math.min(Math.max((1-2*C.threshold)*0.4,0.05),0.4);
  }
  if(scrubbing){
    var update=function(){
      measure();
      var sc=scrollPos();
      var revealedAt=Math.min(docTop-vh*(1-C.threshold)+zone,limit);
      var visible=clamp01((sc-revealedAt)/zone+1);
      if(C.exit){
        var outStart=Math.max(docBottom-vh*C.threshold-zone,0);
        var outEnd=Math.max(docBottom-vh*C.threshold,outStart+zone/2);
        visible=Math.min(visible,1-clamp01((sc-outStart)/(outEnd-outStart)));
      }
      visible=Math.round(visible*1000)/1000;
      if(C.scrub>0){
        var from=cur,ef2=easeFn('power3.out');
        stopTween(run);
        run=addTween(C.scrub,0,function(lin){master(from+(visible-from)*ef2(lin));},function(){run=null;});
      }else master(visible);
    };
    master(0);update();
    window.addEventListener('scroll',update,{passive:true});
    window.addEventListener('resize',update);
    return;
  }
  var shown=false;
  var onScroll=function(){
    measure();
    var sc=scrollPos();
    var start=docTop-vh*(1-C.threshold);
    if(start>limit)start=limit-1;
    var end=docBottom-vh*C.threshold;
    var want=sc>=start&&(!C.exit||sc<=end);
    if(want&&!shown){
      shown=true;to(true);
      if(!replaying){window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);}
    }else if(!want&&shown&&replaying){shown=false;to(false);}
  };
  master(0);onScroll();
  if(!shown||replaying){
    window.addEventListener('scroll',onScroll,{passive:true});
    window.addEventListener('resize',onScroll);
  }
}
for(var xi=0;xi<els.length;xi++){try{setup(els[xi]);}catch(err){}}
})();
`;
  return '<script>\n' + script.replace('__FC_CONFIG__', () => config) + '\n</script>';
}

// Electric Border (published pages): frames every img[data-electric-border]
// with the same crackling current the React component (components/
// core/ElectricBorder) renders. The GLSL below is that component's shader,
// embedded verbatim with the PULSES=3 / ARCS=4 template constants resolved to
// literals, and the geometry helpers mirror the component code line for line.
// Each marked photo gets a position:relative wrapper that copies the photo's
// outer box, an oversized canvas for the glow bleed, and its own WebGL2
// context; a single shared pointer/visibility listener feeds all instances.
function generateElectricBorderScript(portfolio: PortfolioData): string {
  const cfg = electricBorderSettings;
  if (!cfg) return '';
  const theme = resolveTheme(portfolio.theme, portfolio.darkMode);
  const bgMatch = /^#?([0-9a-fA-F]{6})$/.exec(String(theme.colors.background || '').trim());
  const background = bgMatch ? parseInt(bgMatch[1], 16) : 0x101010;
  const pageIsLight = 0.299 * ((background >> 16) & 255) + 0.587 * ((background >> 8) & 255) + 0.114 * (background & 255) > 160;
  const light = cfg.theme === 'light' ? true : cfg.theme === 'dark' ? false : pageIsLight;
  const config = JSON.stringify({
    color: cfg.color || '#7df9ff',
    glowColor: cfg.glowColor || '',
    speed: Math.max(0, cfg.speed),
    chaos: Math.min(2, Math.max(0, cfg.chaos)),
    spread: Math.min(2, Math.max(0, cfg.spread)),
    thickness: Math.max(0.25, cfg.thickness),
    strands: Math.min(6, Math.max(1, Math.round(cfg.strands))),
    glow: Math.min(3, Math.max(0, cfg.glow)),
    intensity: Math.max(0, cfg.intensity),
    arcs: Math.max(0, cfg.arcs),
    flicker: Math.min(1, Math.max(0, cfg.flicker)),
    borderRadius: cfg.borderRadius,
    offset: cfg.offset || 0,
    intro: !!cfg.intro,
    interactive: !!cfg.interactive,
    cursorRadius: Math.max(1, cfg.cursorRadius),
    light,
  });
  const script = `(function(){
if(!window.WebGL2RenderingContext)return;
var C=__EB_CONFIG__;
var imgs=[].slice.call(document.querySelectorAll('img[data-electric-border]'));
if(!imgs.length)return;
var ARCS=4,PULSES=3,MARGIN=64,PIXEL_BUDGET=3e6,SURGE_SPEED=560,HALF_PI=Math.PI/2;
var reduce=false;
try{reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(err){}
var VERTEX='#version 300 es\\nconst vec2 corners[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\\nvoid main() {\\n  gl_Position = vec4(corners[gl_VertexID], 0.0, 1.0);\\n}';
var FRAGMENT=[
'#version 300 es',
'precision highp float;',
'precision highp int;',
'',
'uniform vec2 uSize;',
'uniform float uRatio;',
'uniform vec2 uCenter;',
'uniform vec2 uHalf;',
'uniform float uRadius;',
'uniform vec3 uParam;',
'uniform float uPerimeter;',
'uniform vec4 uCells;',
'uniform vec2 uSoft;',
'uniform float uTime;',
'uniform float uPower;',
'uniform float uReveal;',
'uniform vec3 uHover;',
'uniform float uHoverRadius;',
'uniform vec4 uPulses[3];',
'uniform vec3 uCore;',
'uniform vec3 uGlowColor;',
'uniform float uIntensity;',
'uniform float uGlow;',
'uniform float uThickness;',
'uniform float uStrands;',
'uniform float uChaos;',
'uniform float uSpread;',
'uniform float uFlicker;',
'uniform float uInk;',
'uniform vec4 uArcEnds[4];',
'uniform vec4 uArcShape[4];',
'',
'out vec4 fragColor;',
'',
'uint scramble(uint x) {',
'  x ^= x >> 16u;',
'  x *= 0x7feb352du;',
'  x ^= x >> 15u;',
'  x *= 0x846ca68bu;',
'  x ^= x >> 16u;',
'  return x;',
'}',
'',
'vec2 slant(uint x, uint y, uint seed) {',
'  uint h = scramble(x * 0x8da6b343u + y * 0xd8163841u + seed * 0xcb1ab31fu);',
'  return vec2(uvec2(h, h >> 8u) & 255u) / 127.5 - 1.0;',
'}',
'vec2 ring(vec2 p, float period, uint seed) {',
'  vec2 i = floor(p);',
'  vec2 f = p - i;',
'  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);',
'  float du = 30.0 * f.x * f.x * (f.x * (f.x - 2.0) + 1.0);',
'  uint x0 = uint(mod(i.x, period));',
'  uint x1 = uint(mod(i.x + 1.0, period));',
'  uint y0 = uint(i.y + 65536.0);',
'  vec2 ga = slant(x0, y0, seed);',
'  vec2 gb = slant(x1, y0, seed);',
'  vec2 gc = slant(x0, y0 + 1u, seed);',
'  vec2 gd = slant(x1, y0 + 1u, seed);',
'  float va = dot(ga, f);',
'  float vb = dot(gb, f - vec2(1.0, 0.0));',
'  float vc = dot(gc, f - vec2(0.0, 1.0));',
'  float vd = dot(gd, f - vec2(1.0, 1.0));',
'  float k = va - vb - vc + vd;',
'  float value = va + u.x * (vb - va) + u.y * (vc - va) + u.x * u.y * k;',
'  float gx = ga.x + u.x * (gb.x - ga.x) + u.y * (gc.x - ga.x) + u.x * u.y * (ga.x - gb.x - gc.x + gd.x);',
'  return vec2(value, gx + du * (vb - va + u.y * k));',
'}',
'',
'float wobble(float x, uint seed) {',
'  return ring(vec2(x, 0.5), 1048576.0, seed).x;',
'}',
'',
'vec2 frameAt(vec2 p) {',
'  vec2 inner = max(uHalf - uRadius, 0.0);',
'  vec2 q = abs(p) - inner;',
'  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRadius;',
'  float quarter = uPerimeter * 0.25;',
'  vec2 v = abs(p) - uParam.xy;',
'  float t;',
'  if (v.x > 0.0 && v.y > 0.0) t = uParam.x + uParam.z * atan(v.x, v.y);',
'  else if (v.x > v.y) t = uParam.x + 1.5707963 * uParam.z + uParam.y - abs(p.y);',
'  else t = abs(p.x);',
'  t = clamp(t, 0.0, quarter);',
'  float s = p.x >= 0.0 ? (p.y < 0.0 ? t : 2.0 * quarter - t) : (p.y < 0.0 ? 4.0 * quarter - t : 2.0 * quarter + t);',
'  return vec2(s, d);',
'}',
'',
'vec2 glowShape(float line, float spread, float w) {',
'  float x = abs(line);',
'  float y = abs(spread);',
'  return vec2(exp(-x * x / (w * w * 0.5)) + exp(-y / (w * 2.2)) * 0.6, exp(-y / (w * 4.5)) * 0.5);',
'}',
'void addArc(vec2 p, vec4 ends, vec4 info, float t, inout vec3 light, inout float energy, inout float hot) {',
'  if (info.y < 0.002) return;',
'  vec2 ab = ends.zw - ends.xy;',
'  float len = max(length(ab), 1.0);',
'  vec2 dir = ab / len;',
'  vec2 rel = p - ends.xy;',
'  float along = dot(rel, dir);',
'  float side = dot(rel, vec2(-dir.y, dir.x));',
'  float margin = abs(info.x) + (0.6 + uChaos) * (2.0 + len * 0.08) + uThickness * 12.0 + 10.0;',
'  if (along < -margin || along > len + margin || abs(side) > margin) return;',
'  float u = clamp(along / len, 0.0, 1.0);',
'  float taper = sin(3.14159265 * u);',
'  float settle = smoothstep(0.0, 0.15, u) * smoothstep(1.0, 0.85, u);',
'  float bendSlope = 3.14159265 / len * cos(3.14159265 * u) * settle;',
'  float beyond = max(-along, 0.0) + max(along - len, 0.0);',
'  for (int c = 0; c < 2; c++) {',
'    uint seed = uint(info.z * 131.0) + uint(c) * 29u + 7u;',
'    float jag = 0.0;',
'    float jagSlope = 0.0;',
'    float wave = max(len * 0.3, 14.0);',
'    float weight = (0.6 + uChaos) * (1.5 + len * 0.05) * (c == 0 ? 1.0 : 1.5);',
'    for (int o = 0; o < 3; o++) {',
'      vec2 n = ring(vec2(along / wave + info.z * 3.0, t * (1.4 + float(o) * 1.1)), 1048576.0, seed + uint(o));',
'      jag += n.x * weight;',
'      jagSlope += n.y * weight / wave;',
'      wave *= 0.42;',
'      weight *= 0.4;',
'    }',
'    float offset = (info.x + jag) * taper;',
'    float offsetSlope = (info.x + jag) * bendSlope + jagSlope * taper * settle;',
'    float across = (side - offset) / sqrt(1.0 + offsetSlope * offsetSlope);',
'    float gap = length(vec2(beyond, across));',
'    float w = uThickness * (c == 0 ? 0.9 : 0.6);',
'    vec2 g = glowShape(gap, gap, w);',
'    float k = info.y * (c == 0 ? 1.0 : 0.45);',
'    light += (uCore * g.x + uGlowColor * g.y * uGlow) * k;',
'    energy += (g.x + g.y * uGlow) * k;',
'    hot += exp(-gap * gap / (w * w * 0.16)) * k * (c == 0 ? 1.0 : 0.0);',
'  }',
'}',
'void main() {',
'  vec2 p = vec2(gl_FragCoord.x / uRatio, uSize.y - gl_FragCoord.y / uRatio);',
'  vec2 frame = frameAt(p - uCenter);',
'  float s = frame.x;',
'  float d = frame.y;',
'  float t = uTime;',
'  vec3 light = vec3(0.0);',
'  float energy = 0.0;',
'  float hot = 0.0;',
'',
'  float along = min(s, uPerimeter - s);',
'  float front = uReveal * (uPerimeter * 0.5 + 80.0);',
'  float shown = smoothstep(front, front - 70.0, along) * uPower;',
'  float flare = uReveal < 1.0 ? exp(-pow((along - front + 30.0) / 26.0, 2.0)) * uPower : 0.0;',
'',
'  vec2 toHover = p - uHover.xy;',
'  float heat = uHover.z * exp(-dot(toHover, toHover) / (uHoverRadius * uHoverRadius));',
'  float surge = 0.0;',
'  for (int i = 0; i < 3; i++) {',
'    vec4 pulse = uPulses[i];',
'    if (pulse.z <= 0.0) continue;',
'    float gap = abs(s - pulse.x);',
'    gap = min(gap, uPerimeter - gap);',
'    float wave = (gap - pulse.y * 560.0) / 46.0;',
'    surge += exp(-wave * wave) * pulse.z * exp(-pulse.y * 1.2);',
'  }',
'  heat = min(heat * 0.7 + surge * 0.8 + flare * 0.6, 1.2);',
'  vec2 inset = min(p, uSize - p);',
'  float frameFade = smoothstep(0.0, 14.0, min(inset.x, inset.y));',
'',
'  float edge = abs(d);',
'  float inward = d < 0.0 ? exp(d / 14.0) : 1.0;',
'  float bloom = (exp(-edge / 3.0) * 0.1 + exp(-edge / 16.0) * 0.05 * inward) * uGlow * (1.0 + heat * 0.6) * shown;',
'  light += uGlowColor * bloom;',
'  energy += bloom;',
'',
'  float bendAmp = uSpread * 16.0 * (1.0 + heat * 0.35);',
'  float rippleAmp = uSpread * 6.0 * (1.0 + heat * 0.3);',
'  float crinkleAmp = uChaos * 4.5 * (1.0 + heat * 0.3);',
'  float squeeze = min(1.0, 34.0 / max((bendAmp + rippleAmp) * 1.6 + crinkleAmp, 1e-3));',
'  bendAmp *= squeeze;',
'  rippleAmp *= squeeze;',
'  crinkleAmp *= squeeze;',
'  float reach = (bendAmp * 1.9 + rippleAmp + crinkleAmp * 1.6) * 1.3 + uThickness * 14.0 + 8.0;',
'  if (edge < reach && shown > 0.0) {',
'    float fade = smoothstep(reach, reach * 0.55, edge);',
'    float count = min(uStrands + heat * 1.2, 6.0);',
'    float slopeScale = 1.0 / uPerimeter;',
'    for (int i = 0; i < 6; i++) {',
'      float fi = float(i);',
'      if (fi >= ceil(count)) break;',
'      float present = clamp(count - fi, 0.0, 1.0);',
'      uint seed = uint(i) * 7u + 3u;',
'      float lead = i == 0 ? 1.0 : 0.0;',
'      float range = mix(1.35 + fi * 0.18, 0.7, lead);',
'      float x = s * slopeScale;',
'      vec2 a = ring(vec2(x * uCells.x, t * 0.7 + fi * 3.1), uCells.x, seed);',
'      vec2 b = ring(vec2(x * uCells.y, t * 1.9 + fi * 1.7), uCells.y, seed + 1u);',
'      vec2 c = ring(vec2(x * uCells.z, t * 4.6 + fi * 0.9), uCells.z, seed + 2u);',
'      vec2 e = ring(vec2(x * uCells.w, t * 6.8), uCells.w, seed + 3u);',
'      float offset = (a.x * bendAmp + b.x * rippleAmp) * range + (c.x + e.x * 0.35) * crinkleAmp;',
'      float slope =',
'        ((a.y * uCells.x * bendAmp + b.y * uCells.y * rippleAmp) * range +',
'          (c.y * uCells.z + e.y * 0.35 * uCells.w) * crinkleAmp) *',
'        slopeScale;',
'      float drift = lead > 0.5 ? 0.0 : wobble(fi * 7.3, seed + 9u) * 2.5 * uSpread;',
'      offset += drift;',
'      float across = (d - offset) / sqrt(1.0 + slope * slope);',
'      float spread = d - a.x * bendAmp * range - drift;',
'      float swell = 0.5 + 0.5 * ring(vec2(x * uSoft.y, t * 2.0 + fi * 5.1), uSoft.y, seed + 8u).x;',
'      float w = uThickness * mix(0.55, 1.0, lead) * (0.5 + swell);',
'      float vis = mix(0.3 + 0.45 * smoothstep(-0.25, 0.2, ring(vec2(x * uSoft.x, t * 0.5 + fi * 3.7), uSoft.x, seed + 5u).x), 1.0, lead);',
'      float spark = 1.0 - uFlicker * 0.3 * (0.5 + 0.5 * wobble(t * 13.0 + fi * 2.3, seed + 6u));',
'      float weight = max(vis, heat * 0.6) * spark * fade * present * (0.7 + 0.6 * swell);',
'      vec2 g = glowShape(across, spread, w) * weight;',
'      g.y *= inward;',
'      float haze = uGlow * (1.0 + heat * 0.5) * (1.0 - uInk * 0.7);',
'      light += uCore * g.x + uGlowColor * g.y * haze;',
'      energy += g.x + g.y * haze;',
'      hot += exp(-across * across / (w * w * 0.16)) * lead * weight;',
'    }',
'    light *= shown;',
'    energy *= shown;',
'    hot *= shown;',
'  }',
'',
'  for (int i = 0; i < 4; i++) addArc(p, uArcEnds[i], uArcShape[i], t, light, energy, hot);',
'',
'  float breath = 1.0 + uFlicker * 0.5 * wobble(t * 4.6 + 7.0, 3u);',
'  float gain = uIntensity * breath * (1.0 + heat * 0.25) * 1.4;',
'  light *= frameFade;',
'  energy *= frameFade;',
'  hot *= frameFade;',
'  float alpha = 1.0 - exp(-energy * gain);',
'  vec3 color = mix(1.0 - exp(-light * gain), alpha * light / max(energy, 1e-4), uInk);',
'  color = mix(color, vec3(alpha), clamp(hot, 0.0, 1.0) * uInk * 0.85);',
'  float grain = (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;',
'  alpha = clamp(alpha + grain, 0.0, 1.0);',
'  fragColor = vec4(clamp(color + grain, 0.0, alpha), alpha);',
'}'
].join(String.fromCharCode(10));
const base = parseColor(C.color);
const S = {
  core: base.map(function(channel){ return channel + (1 - channel) * 0.55; }),
  glowColor: C.glowColor ? parseColor(C.glowColor) : base,
  speed: C.speed,
  chaos: C.chaos,
  spread: C.spread,
  thickness: C.thickness,
  strands: C.strands,
  glow: C.glow,
  intensity: C.intensity,
  arcs: C.arcs,
  flicker: C.flicker,
  cursorRadius: C.cursorRadius,
  light: C.light
};

function clamp(value, min, max){ return Math.min(max, Math.max(min, value)); }

function parseColor(value){
  var text=String(value||'').trim();
  var hex=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text);
  if(hex){
    var full=hex[1].length===3?hex[1].replace(/./g,function(d){return d+d;}):hex[1];
    return [0,2,4].map(function(index){return parseInt(full.slice(index,index+2),16)/255;});
  }
  var rgb=/^rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(text);
  if(rgb) return [rgb[1],rgb[2],rgb[3]].map(function(channel){return clamp(parseFloat(channel)/255,0,1);});
  if(typeof document!=='undefined'){
    var context=document.createElement('canvas').getContext('2d');
    if(context){
      context.fillStyle='#000000';
      context.fillStyle=text;
      var normal=String(context.fillStyle);
      if(normal!=='#000000'||/^(#0{3}|#0{6}|black)$/i.test(text)) return parseColor(normal);
    }
  }
  return [0.49,0.98,1];
}

function compile(gl,type,source){
  var shader=gl.createShader(type);
  if(!shader)return null;
  gl.shaderSource(shader,source);
  gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){
    console.error(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function linkProgram(gl){
  var vertex=compile(gl,gl.VERTEX_SHADER,VERTEX);
  var fragment=compile(gl,gl.FRAGMENT_SHADER,FRAGMENT);
  var program=(vertex&&fragment)?gl.createProgram():null;
  if(!vertex||!fragment||!program){
    if(vertex)gl.deleteShader(vertex);
    if(fragment)gl.deleteShader(fragment);
    return null;
  }
  gl.attachShader(program,vertex);
  gl.attachShader(program,fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)){
    console.error(gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }
  var uniforms={};
  var count=gl.getProgramParameter(program,gl.ACTIVE_UNIFORMS);
  for(var index=0;index<count;index++){
    var info=gl.getActiveUniform(program,index);
    if(info)uniforms[info.name.replace(/\\[0\\]$/,'')]=gl.getUniformLocation(program,info.name);
  }
  return {program:program,uniforms:uniforms};
}

function roundBox(x,y,hx,hy,r){
  var qx=Math.abs(x)-(hx-r);
  var qy=Math.abs(y)-(hy-r);
  return Math.hypot(Math.max(qx,0),Math.max(qy,0))+Math.min(Math.max(qx,qy),0)-r;
}

function pathOf(width,height,radius,offset){
  var hx=Math.max(1,width/2+offset);
  var hy=Math.max(1,height/2+offset);
  var r=clamp(radius+offset,0,Math.min(hx,hy));
  var vr=Math.min(r+48,Math.min(hx,hy));
  var ax=hx-vr;
  var ay=hy-vr;
  var quarter=ax+ay+HALF_PI*vr;
  return {hx:hx,hy:hy,r:r,vr:vr,ax:ax,ay:ay,quarter:quarter,perimeter:quarter*4};
}

function pointOn(path,s){
  var hx=path.hx,hy=path.hy,r=path.r,vr=path.vr,ax=path.ax,ay=path.ay,quarter=path.quarter,perimeter=path.perimeter;
  var u=((s%perimeter)+perimeter)%perimeter;
  var part=Math.min(3,Math.floor(u/quarter));
  var rest=u-part*quarter;
  var local=part%2?quarter-rest:rest;
  var x,y;
  if(local<=ax){
    x=local;y=-hy;
  }else if(local<=ax+HALF_PI*vr){
    var angle=vr>0?(local-ax)/vr:0;
    var dx=Math.sin(angle);
    var dy=-Math.cos(angle);
    var low=0;
    var high=vr+r+2;
    for(var step=0;step<18;step++){
      var mid=(low+high)/2;
      if(roundBox(ax+dx*mid,-ay+dy*mid,hx,hy,r)<0)low=mid;
      else high=mid;
    }
    x=ax+dx*low;
    y=-ay+dy*low;
  }else{
    x=hx;
    y=-ay+(local-ax-HALF_PI*vr);
  }
  var flipX=part>=2?-1:1;
  var flipY=(part===1||part===2)?-1:1;
  var px=x*flipX;
  var py=y*flipY;
  var nx=roundBox(px+0.5,py,hx,hy,r)-roundBox(px-0.5,py,hx,hy,r);
  var ny=roundBox(px,py+0.5,hx,hy,r)-roundBox(px,py-0.5,hx,hy,r);
  var length=Math.hypot(nx,ny)||1;
  return {x:px,y:py,nx:nx/length,ny:ny/length};
}

function nearestOn(path,x,y){
  var ax=path.ax,ay=path.ay,vr=path.vr,quarter=path.quarter;
  var qx=Math.abs(x)-ax;
  var qy=Math.abs(y)-ay;
  var t;
  if(qx>0&&qy>0)t=ax+vr*Math.atan2(qx,qy);
  else if(qx>qy)t=ax+HALF_PI*vr+ay-Math.abs(y);
  else t=Math.abs(x);
  t=clamp(t,0,quarter);
  if(x>=0)return y<0?t:2*quarter-t;
  return y<0?4*quarter-t:2*quarter+t;
}
// A framed photo: wrapper box, canvas, and all runtime state.
const instances=[];

function radiusPx(img,host){
  if(C.borderRadius>=0)return C.borderRadius;
  var cs=window.getComputedStyle(img);
  var rect=host.getBoundingClientRect();
  var best=0;
  [cs.borderTopLeftRadius,cs.borderTopRightRadius,cs.borderBottomRightRadius,cs.borderBottomLeftRadius].forEach(function(raw){
    var value=parseFloat(raw);
    if(!isFinite(value))return;
    best=Math.max(best,/%$/.test(raw.trim())?(value/100)*Math.min(rect.width,rect.height):value);
  });
  return best;
}

function attach(img){
  // Mirror the photo's outer box in a relative wrapper (same job the React
  // component's container div does), keeping responsive width rules and
  // flex sizing intact.
  var computed=window.getComputedStyle(img);
  var styleAttr=(img.getAttribute('style')||'').replace(/\\s+/g,'');
  var rect=img.getBoundingClientRect();
  var wTok=/;\\s*width\\s*:([^;]+)/i.exec(';'+styleAttr);
  var hTok=/;\\s*height\\s*:([^;]+)/i.exec(';'+styleAttr);
  var fTok=/;\\s*flex\\s*:([^;]+)/i.exec(';'+styleAttr);
  var wrap=document.createElement('div');
  wrap.style.position='relative';
  wrap.style.display=computed.display==='block'?'block':'inline-block';
  wrap.style.width=wTok?wTok[1].trim():Math.max(1,Math.round(rect.width))+'px';
  if(hTok)wrap.style.height=hTok[1].trim();
  if(fTok){wrap.style.flex=fTok[1].trim();wrap.style.minHeight='0';}
  wrap.style.marginTop=computed.marginTop;
  wrap.style.marginRight=computed.marginRight;
  wrap.style.marginBottom=computed.marginBottom;
  wrap.style.marginLeft=computed.marginLeft;
  wrap.style.verticalAlign='top';
  img.style.margin='0';
  if(!wTok)img.style.width='100%';
  img.style.height='100%';
  img.parentNode.insertBefore(wrap,img);
  wrap.appendChild(img);
  var canvas=document.createElement('canvas');
  canvas.style.position='absolute';
  canvas.style.zIndex='1';
  canvas.style.pointerEvents='none';
  canvas.style.top=(-MARGIN)+'px';
  canvas.style.left=(-MARGIN)+'px';
  canvas.setAttribute('aria-hidden','true');
  wrap.appendChild(canvas);
  var gl=null;
  try{
    gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,powerPreference:'default'});
  }catch(err){}
  var program=gl?linkProgram(gl):null;
  if(!gl||!program)return null;
  var vao=gl.createVertexArray();
  var arcEnds=new Float32Array(ARCS*4);
  var arcShape=new Float32Array(ARCS*4);
  var pulseData=new Float32Array(PULSES*4);
  var size={width:1,height:1,ratio:1};
  var pointer={x:0,y:0,over:false,near:false};
  var hover={x:0,y:0,vx:0,vy:0,power:0};
  var sparks=[];
  var pulses=[];
  var power=(C.intro&&!reduce)?0:1;
  var reveal=power;
  var ink=S.light?1:0;
  var path=pathOf(1,1,0,0);
  var time=Math.random()*100;
  var raf=0;
  var last=0;
  var visible=true;
  var pageVisible=document.visibilityState!=='hidden';
  var lost=false;
  var resizePending=false;

  var applyResize=function(){
    var width=Math.max(1,wrap.offsetWidth);
    var height=Math.max(1,wrap.offsetHeight);
    var canvasWidth=width+MARGIN*2;
    var canvasHeight=height+MARGIN*2;
    var ratio=Math.min(window.devicePixelRatio||1,2,Math.sqrt(PIXEL_BUDGET/(canvasWidth*canvasHeight)));
    var pixelWidth=Math.max(1,Math.round(canvasWidth*ratio));
    var pixelHeight=Math.max(1,Math.round(canvasHeight*ratio));
    if(canvas.width!==pixelWidth||canvas.height!==pixelHeight){
      canvas.width=pixelWidth;
      canvas.height=pixelHeight;
    }
    canvas.style.width=canvasWidth+'px';
    canvas.style.height=canvasHeight+'px';
    size.width=width;size.height=height;size.ratio=pixelWidth/canvasWidth;
    path=pathOf(width,height,radiusPx(img,wrap),C.offset);
  };

  var resize=function(){
    resizePending=true;
    wake();
  };

  var spawnArc=function(now,near){
    var span=Math.min(path.perimeter*0.3,60+Math.random()*90);
    var start=near==null?Math.random()*path.perimeter:near;
    var from=start-span*(0.2+Math.random()*0.6);
    var to=from+span;
    var a=pointOn(path,from);
    var b=pointOn(path,to);
    var mid=pointOn(path,(from+to)/2);
    var dx=b.x-a.x;
    var dy=b.y-a.y;
    var length=Math.hypot(dx,dy)||1;
    var side=(-dy/length)*mid.nx+(dx/length)*mid.ny;
    var bow=Math.min(MARGIN-30,length*(0.14+Math.random()*0.16)+5);
    return {
      ax:a.x,ay:a.y,bx:b.x,by:b.y,
      bow:side>=0?bow:-bow,
      seed:1+Math.random()*60,
      born:now,
      life:0.35+Math.random()*0.45
    };
  };
var render=function(s,heatPower){
    var u=program.uniforms;
    var width=size.width+MARGIN*2;
    var height=size.height+MARGIN*2;
    gl.viewport(0,0,canvas.width,canvas.height);
    gl.clearColor(0,0,0,0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if(power<=0.001&&!sparks.length)return;
    gl.useProgram(program.program);
    gl.uniform2f(u.uSize,width,height);
    gl.uniform1f(u.uRatio,size.ratio);
    gl.uniform2f(u.uCenter,width/2,height/2);
    gl.uniform2f(u.uHalf,path.hx,path.hy);
    gl.uniform1f(u.uRadius,path.r);
    gl.uniform3f(u.uParam,path.ax,path.ay,path.vr);
    gl.uniform1f(u.uPerimeter,path.perimeter);
    gl.uniform4f(
      u.uCells,
      Math.max(1,Math.round(path.perimeter/75)),
      Math.max(2,Math.round(path.perimeter/25)),
      Math.max(3,Math.round(path.perimeter/9)),
      Math.max(4,Math.round(path.perimeter/4))
    );
    gl.uniform2f(
      u.uSoft,
      Math.max(1,Math.round(path.perimeter/150)),
      Math.max(1,Math.round(path.perimeter/50))
    );
    gl.uniform1f(u.uTime,time);
    gl.uniform1f(u.uPower,power*power*(3-2*power));
    gl.uniform1f(u.uReveal,reveal);
    gl.uniform3f(u.uHover,hover.x+MARGIN,hover.y+MARGIN,heatPower);
    gl.uniform1f(u.uHoverRadius,s.cursorRadius);
    gl.uniform4fv(u.uPulses,pulseData);
    gl.uniform3fv(u.uCore,s.core);
    gl.uniform3fv(u.uGlowColor,s.glowColor);
    gl.uniform1f(u.uIntensity,s.intensity);
    gl.uniform1f(u.uGlow,s.glow);
    gl.uniform1f(u.uThickness,s.thickness);
    gl.uniform1f(u.uStrands,s.strands);
    gl.uniform1f(u.uChaos,s.chaos);
    gl.uniform1f(u.uSpread,s.spread);
    gl.uniform1f(u.uFlicker,reduce?0:s.flicker);
    gl.uniform1f(u.uInk,ink);
    gl.uniform4fv(u.uArcEnds,arcEnds);
    gl.uniform4fv(u.uArcShape,arcShape);
    gl.bindVertexArray(vao);
    gl.drawArrays(gl.TRIANGLES,0,3);
  };

  var frame=function(now){
    raf=0;
    if(resizePending){
      resizePending=false;
      applyResize();
    }
    if(lost)return;
    var s=S;
    var dt=clamp((now-last)/1000||0,0,0.05);
    last=Math.max(last,now);
    var motion=reduce?0.2:1;
    time+=dt*s.speed*motion;

    power+=(1-power)*(1-Math.exp(-dt/0.28));
    reveal=reduce?1:Math.min(1,reveal+dt/0.9);
    ink+=((s.light?1:0)-ink)*(1-Math.exp(-dt/0.25));

    var engaged=s.interactive&&pointer.near;
    if(engaged&&hover.power<0.01){
      hover.x=pointer.x;
      hover.y=pointer.y;
      hover.vx=0;
      hover.vy=0;
    }
    hover.vx+=((pointer.x-hover.x)*120-hover.vx*19)*dt;
    hover.vy+=((pointer.y-hover.y)*120-hover.vy*19)*dt;
    hover.x+=hover.vx*dt;
    hover.y+=hover.vy*dt;
    hover.power+=((engaged?1:0)-hover.power)*(1-Math.exp(-dt/(engaged?0.3:0.55)));

    for(var index=sparks.length-1;index>=0;index--){
      if(time-sparks[index].born>sparks[index].life)sparks.splice(index,1);
    }
    if(!reduce&&reveal>=1&&s.arcs>0&&sparks.length<ARCS){
      var chance=dt*s.speed*s.arcs;
      if(Math.random()<chance*5*hover.power){
        sparks.push(spawnArc(time,nearestOn(path,hover.x-size.width/2,hover.y-size.height/2)));
      }else if(Math.random()<chance*(0.6+path.perimeter/2400)){
        sparks.push(spawnArc(time,null));
      }
    }
    var fit=power*power*(3-2*power);
    for(var ai=0;ai<ARCS;ai++){
      var ao=ai*4;
      var spark=sparks[ai];
      if(!spark){
        arcShape[ao+1]=0;
        continue;
      }
      var k=clamp((time-spark.born)/spark.life,0,1);
      arcEnds[ao]=spark.ax+size.width/2+MARGIN;
      arcEnds[ao+1]=spark.ay+size.height/2+MARGIN;
      arcEnds[ao+2]=spark.bx+size.width/2+MARGIN;
      arcEnds[ao+3]=spark.by+size.height/2+MARGIN;
      arcShape[ao]=spark.bow;
      arcShape[ao+1]=Math.sin(Math.PI*k)*fit;
      arcShape[ao+2]=spark.seed;
    }

    for(var pi=pulses.length-1;pi>=0;pi--){
      if(now-pulses[pi].born>2200)pulses.splice(pi,1);
    }
    for(var ci=0;ci<PULSES;ci++){
      var po=ci*4;
      var pulse=pulses[ci];
      if(!pulse){
        pulseData[po+2]=0;
        continue;
      }
      pulseData[po]=pulse.s;
      pulseData[po+1]=(now-pulse.born)/1000;
      pulseData[po+2]=1;
    }

    render(s,hover.power*(s.interactive?1:0));

    if(visible&&pageVisible)raf=requestAnimationFrame(frame);
  };
var wake=function(){
    if(raf||lost||!visible||!pageVisible)return;
    last=performance.now();
    raf=requestAnimationFrame(frame);
  };

  var locate=function(event){
    var box=wrap.getBoundingClientRect();
    pointer.x=event.clientX-box.left;
    pointer.y=event.clientY-box.top;
    pointer.over=pointer.x>=0&&pointer.y>=0&&pointer.x<=box.width&&pointer.y<=box.height;
    pointer.near=
      pointer.x>=-MARGIN/2&&
      pointer.y>=-MARGIN/2&&
      pointer.x<=box.width+MARGIN/2&&
      pointer.y<=box.height+MARGIN/2;
  };

  var onMove=function(event){
    locate(event);
    if(pointer.near)wake();
  };

  var onDown=function(event){
    locate(event);
    if(!pointer.over||!S.interactive||reduce)return;
    var along=nearestOn(path,pointer.x-size.width/2,pointer.y-size.height/2);
    pulses.push({s:along,born:performance.now()});
    if(pulses.length>PULSES)pulses.shift();
    if(sparks.length<ARCS)sparks.push(spawnArc(time,along));
    wake();
  };

  var onLeave=function(){
    pointer.over=false;
    pointer.near=false;
  };

  var onLost=function(event){
    event.preventDefault();
    lost=true;
    cancelAnimationFrame(raf);
    raf=0;
  };
  var onRestored=function(){
    if(gl.isContextLost())return;
    program=linkProgram(gl);
    if(!program)return;
    vao=gl.createVertexArray();
    resizePending=true;
    wake();
  };
  canvas.addEventListener('webglcontextlost',onLost);
  canvas.addEventListener('webglcontextrestored',onRestored);

  var resizeObserver=new ResizeObserver(function(){
    resize();
    wake();
  });
  resizeObserver.observe(wrap);

  var intersection=new IntersectionObserver(function(entries){
    visible=entries.some(function(entry){return entry.isIntersecting;});
    wake();
  });
  intersection.observe(wrap);

  var onVisibility=function(){
    pageVisible=document.visibilityState!=='hidden';
    wake();
  };
  document.addEventListener('visibilitychange',onVisibility);

  // Photos with unknown intrinsic sizes settle their height on load.
  if(!img.complete)img.addEventListener('load',function(){resize();wake();},{once:true});

  resize();
  wake();

  instances.push({move:onMove,down:onDown,leave:onLeave});
};

for(var ei=0;ei<imgs.length;ei++){
  try{attach(imgs[ei]);}catch(err){}
}
window.addEventListener('pointermove',function(event){
  for(var k=0;k<instances.length;k++){try{instances[k].move(event);}catch(err){}}
},{passive:true});
window.addEventListener('pointerdown',function(event){
  for(var k=0;k<instances.length;k++){try{instances[k].down(event);}catch(err){}}
},{passive:true});
document.documentElement.addEventListener('pointerleave',function(){
  for(var k=0;k<instances.length;k++){try{instances[k].leave();}catch(err){}}
});
})();
`;
  return '<script>\n' + script.replace('__EB_CONFIG__', () => config) + '\n</script>';
}

// Photo Orbit (published pages): wraps every img[data-orbit-stage] in an
// orbit container, drops the avatar into the center, builds the same SVG path
// the React OrbitImages component uses, and animates the section gallery
// along it — depth, intro fan-out, drag/fling, hover slowdown and
// click-to-front included. DOM is built with createElement so images keep the
// page's own loading behavior.
function generateOrbitImagesScript(portfolio: PortfolioData): string {
  const fx = portfolio.effects?.orbitImages;
  if (!fx?.enabled) return '';
  const targets = { ...DEFAULT_ORBIT_IMAGES.targets, ...(fx.targets || {}) };
  if (!targets.avatar && !targets.gallery) return '';
  const resolved = { ...DEFAULT_ORBIT_IMAGES, ...fx, targets: { ...DEFAULT_ORBIT_IMAGES.targets, ...(fx.targets || {}) } };
  const config = JSON.stringify({
    baseWidth: 1400,
    shape: resolved.shape,
    radiusX: resolved.radiusX,
    radiusY: resolved.radiusY,
    radius: resolved.radius,
    starPoints: 5,
    starInnerRatio: 0.5,
    rotation: resolved.rotation,
    duration: resolved.duration,
    itemSize: resolved.itemSize,
    direction: resolved.direction,
    fill: resolved.fill,
    depth: Math.min(1, Math.max(0, resolved.depth)),
    itemRadius: resolved.itemRadius,
    shadow: Math.min(1, Math.max(0, resolved.shadow)),
    hoverScale: resolved.hoverScale,
    hoverSpeed: resolved.hoverSpeed,
    draggable: resolved.draggable,
    clickToFront: resolved.clickToFront,
    alignToPath: false,
    intro: resolved.intro,
    paused: resolved.paused,
    easing: resolved.easing,
    showPath: resolved.showPath,
    pathColor: resolved.pathColor,
    pathWidth: resolved.pathWidth,
    pathDash: resolved.pathDash,
  });
  const script = `(function(){
"use strict";
var CFG = __ORBIT_CONFIG__;
var imgs = [].slice.call(document.querySelectorAll('img[data-orbit-stage], [data-orbit-gallery]'));
if (!imgs.length) return;
var SAMPLES = 720, FRONT_GROW = 0.3, BACK_SHRINK = 0.45, BACK_DIM = 0.55, INTRO_SPREAD = 1.3, INTRO_FADE = 0.45, DRAG_THRESHOLD = 5;
var NS = 'http://www.w3.org/2000/svg';
function clamp(v, a, b){ return Math.min(b, Math.max(a, v)); }
function wrapSigned(v){ return v - Math.round(v); }
function cubicBezier(x1, y1, x2, y2){
  function sample(a1, a2, t){ return ((1 - 3 * a2 + 3 * a1) * t + (3 * a2 - 6 * a1)) * t * t + 3 * a1 * t; }
  function slope(a1, a2, t){ return 3 * (1 - 3 * a2 + 3 * a1) * t * t + 2 * (3 * a2 - 6 * a1) * t + 3 * a1; }
  return function(x){
    if (x <= 0 || x >= 1) return x;
    var t = x, i, sl;
    for (i = 0; i < 8; i++) {
      sl = slope(x1, x2, t);
      if (Math.abs(sl) < 1e-6) break;
      t = clamp(t - (sample(x1, x2, t) - x) / sl, 0, 1);
    }
    return sample(y1, y2, t);
  };
}
var EASINGS = {
  linear: function(t){ return t; },
  easeIn: cubicBezier(0.42, 0, 1, 1),
  easeOut: cubicBezier(0, 0, 0.58, 1),
  easeInOut: cubicBezier(0.42, 0, 0.58, 1)
};
function easeOutQuint(t){ return 1 - Math.pow(1 - t, 5); }
function isWide(){
  return CFG.shape === 'ellipse' || CFG.shape === 'rectangle' || CFG.shape === 'infinity' || CFG.shape === 'wave';
}
function estimateAspect(){
  var w = (isWide() ? CFG.radiusX : CFG.radius) * 2 + CFG.itemSize * 1.6;
  var h = (isWide() ? CFG.radiusY : CFG.radius) * 2 + CFG.itemSize * 1.6;
  return w > 0 && h > 0 ? w / h : 1;
}
function pathD(){
  var cx = CFG.baseWidth / 2, cy = cx, sh = CFG.shape;
  var rx, ry, hw, hh, h, hs, height, s, step, out = '', i, r, ang, x, y, segs, pts;
  if (sh === 'circle') {
    rx = CFG.radius; ry = CFG.radius;
    return 'M ' + (cx - rx) + ' ' + cy + ' A ' + rx + ' ' + ry + ' 0 1 0 ' + (cx + rx) + ' ' + cy + ' A ' + rx + ' ' + ry + ' 0 1 0 ' + (cx - rx) + ' ' + cy;
  }
  if (sh === 'square') {
    h = CFG.radius;
    return 'M ' + (cx - h) + ' ' + (cy - h) + ' L ' + (cx + h) + ' ' + (cy - h) + ' L ' + (cx + h) + ' ' + (cy + h) + ' L ' + (cx - h) + ' ' + (cy + h) + ' Z';
  }
  if (sh === 'rectangle') {
    hw = CFG.radiusX; hh = CFG.radiusY;
    return 'M ' + (cx - hw) + ' ' + (cy - hh) + ' L ' + (cx + hw) + ' ' + (cy - hh) + ' L ' + (cx + hw) + ' ' + (cy + hh) + ' L ' + (cx - hw) + ' ' + (cy + hh) + ' Z';
  }
  if (sh === 'triangle') {
    height = (CFG.radius * 2 * Math.sqrt(3)) / 2; hs = CFG.radius;
    return 'M ' + cx + ' ' + (cy - height / 1.5) + ' L ' + (cx + hs) + ' ' + (cy + height / 3) + ' L ' + (cx - hs) + ' ' + (cy + height / 3) + ' Z';
  }
  if (sh === 'star') {
    step = Math.PI / CFG.starPoints;
    for (i = 0; i < 2 * CFG.starPoints; i++) {
      r = i % 2 === 0 ? CFG.radius : CFG.radius * CFG.starInnerRatio;
      ang = i * step - Math.PI / 2;
      x = cx + r * Math.cos(ang);
      y = cy + r * Math.sin(ang);
      out += i === 0 ? 'M ' + x + ' ' + y : ' L ' + x + ' ' + y;
    }
    return out + ' Z';
  }
  if (sh === 'heart') {
    s = (CFG.radius * 2) / 30;
    return 'M ' + cx + ' ' + (cy + 12 * s) + ' C ' + (cx - 20 * s) + ' ' + (cy - 5 * s) + ', ' + (cx - 12 * s) + ' ' + (cy - 18 * s) + ', ' + cx + ' ' + (cy - 8 * s) + ' C ' + (cx + 12 * s) + ' ' + (cy - 18 * s) + ', ' + (cx + 20 * s) + ' ' + (cy - 5 * s) + ', ' + cx + ' ' + (cy + 12 * s);
  }
  if (sh === 'infinity') {
    hw = CFG.radiusX; hh = CFG.radiusY;
    return 'M ' + cx + ' ' + cy + ' C ' + (cx + hw * 0.5) + ' ' + (cy - hh) + ', ' + (cx + hw) + ' ' + (cy - hh) + ', ' + (cx + hw) + ' ' + cy + ' C ' + (cx + hw) + ' ' + (cy + hh) + ', ' + (cx + hw * 0.5) + ' ' + (cy + hh) + ', ' + cx + ' ' + cy + ' C ' + (cx - hw * 0.5) + ' ' + (cy + hh) + ', ' + (cx - hw) + ' ' + (cy + hh) + ', ' + (cx - hw) + ' ' + cy + ' C ' + (cx - hw) + ' ' + (cy - hh) + ', ' + (cx - hw * 0.5) + ' ' + (cy - hh) + ', ' + cx + ' ' + cy;
  }
  if (sh === 'wave') {
    segs = 60; hw = CFG.radiusX; pts = [];
    for (i = 0; i <= segs; i++) {
      x = cx - hw + (CFG.radiusX * 2 * i) / segs;
      y = cy + Math.sin((i / segs) * 3 * 2 * Math.PI) * CFG.radiusY;
      pts.push(i === 0 ? 'M ' + x + ' ' + y : 'L ' + x + ' ' + y);
    }
    for (i = segs; i >= 0; i--) {
      x = cx - hw + (CFG.radiusX * 2 * i) / segs;
      y = cy - Math.sin((i / segs) * 3 * 2 * Math.PI) * CFG.radiusY;
      pts.push('L ' + x + ' ' + y);
    }
    return pts.join(' ') + ' Z';
  }
  rx = CFG.radiusX; ry = CFG.radiusY;
  return 'M ' + (cx - rx) + ' ' + cy + ' A ' + rx + ' ' + ry + ' 0 1 0 ' + (cx + rx) + ' ' + cy + ' A ' + rx + ' ' + ry + ' 0 1 0 ' + (cx - rx) + ' ' + cy;
}
function createEngine(root){
  var query = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var st = {
    lut: null, length: 0, front: 0, yMid: 0, yHalf: 1, bbox: [0, 0, 1, 1],
    width: 0, height: 0, scale: 0, size: 0, items: [], strokes: [],
    lap: 0, manual: 0, glide: 0, speed: 1, drag: null, seek: null,
    hovered: false, hoverIndex: -1, suppressUntil: 0, introStart: -1,
    introDone: !CFG.intro, visible: typeof IntersectionObserver === 'undefined',
    reduced: !!(query && query.matches), raf: 0, last: 0, destroyed: false
  };
  st.speed = st.reduced || CFG.paused ? 0 : 1;
  function collect(){
    st.items = [].slice.call(root.querySelectorAll('[data-orbit-item]')).map(function(el){ return { el: el, t: '', o: '', z: '' }; });
    st.strokes = [].slice.call(root.querySelectorAll('[data-orbit-stroke]'));
  }
  function setAspect(a){ root.style.aspectRatio = String(a); }
  function build(){
    var path = root.querySelector('[data-orbit-path]');
    var length = 0;
    try { length = path ? path.getTotalLength() : 0; } catch (err) { length = 0; }
    if (!path || !length || !isFinite(length)) { st.lut = null; return; }
    var lut = new Float32Array(SAMPLES * 2);
    var angle = (CFG.rotation * Math.PI) / 180;
    var cos = Math.cos(angle), sin = Math.sin(angle);
    var origin = CFG.baseWidth / 2;
    var x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity, front = 0;
    for (var i = 0; i < SAMPLES; i++) {
      var point = path.getPointAtLength((i / SAMPLES) * length);
      var dx = point.x - origin, dy = point.y - origin;
      var x = origin + dx * cos - dy * sin;
      var y = origin + dx * sin + dy * cos;
      lut[i * 2] = x;
      lut[i * 2 + 1] = y;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
      if (y > lut[front * 2 + 1] + 1e-6) front = i;
    }
    st.lut = lut;
    st.length = length;
    st.front = front / SAMPLES;
    st.yMid = (y0 + y1) / 2;
    st.yHalf = Math.max(1e-3, (y1 - y0) / 2);
    var margin = (CFG.itemSize / 2) * (1 + CFG.depth * FRONT_GROW) * Math.max(1, CFG.hoverScale) + 2;
    st.bbox = [x0 - margin, y0 - margin, x1 + margin, y1 + margin];
    setAspect((x1 - x0 + margin * 2) / (y1 - y0 + margin * 2));
  }
  function applyDash(reveal){
    var dash = CFG.pathDash > 0 && st.scale ? CFG.pathDash / st.scale : 0;
    for (var i = 0; i < st.strokes.length; i++) {
      var stroke = st.strokes[i];
      if (reveal < 1 && !dash) {
        stroke.style.strokeDasharray = st.length + ' ' + st.length;
        stroke.style.strokeDashoffset = String(st.length * (1 - reveal));
        stroke.style.opacity = '';
      } else {
        stroke.style.strokeDasharray = dash ? dash + ' ' + dash * 1.6 : '';
        stroke.style.strokeDashoffset = '';
        stroke.style.opacity = reveal < 1 ? String(reveal) : '';
      }
    }
  }
  function layout(){
    st.width = root.clientWidth;
    st.height = root.clientHeight;
    if (!st.lut) return;
    var bx0 = st.bbox[0], by0 = st.bbox[1], bx1 = st.bbox[2], by1 = st.bbox[3];
    var scale = Math.min(st.width / (bx1 - bx0), st.height / (by1 - by0));
    st.scale = scale > 0 && isFinite(scale) ? scale : 0;
    st.size = CFG.itemSize * st.scale;
    var i, it;
    for (i = 0; i < st.items.length; i++) {
      it = st.items[i];
      it.el.style.width = st.size + 'px';
      it.el.style.height = st.size + 'px';
    }
    if (!st.scale) return;
    var vw = st.width / st.scale, vh = st.height / st.scale;
    var cx = (bx0 + bx1) / 2, cy = (by0 + by1) / 2;
    var svgs = [].slice.call(root.querySelectorAll('[data-orbit-svg]'));
    for (i = 0; i < svgs.length; i++) {
      svgs[i].setAttribute('viewBox', (cx - vw / 2) + ' ' + (cy - vh / 2) + ' ' + vw + ' ' + vh);
    }
    var clip = root.querySelector('[data-orbit-clip]');
    if (clip) {
      clip.setAttribute('x', String(cx - vw));
      clip.setAttribute('y', String(st.yMid));
      clip.setAttribute('width', String(vw * 2));
      clip.setAttribute('height', String(vh * 2));
    }
    for (i = 0; i < st.strokes.length; i++) {
      st.strokes[i].style.strokeWidth = String(CFG.pathWidth / st.scale);
    }
    applyDash(1);
  }
  function sample(u){
    var f = (((u % 1) + 1) % 1) * SAMPLES;
    var i0 = Math.floor(f) % SAMPLES;
    var i1 = (i0 + 1) % SAMPLES;
    var t = f - Math.floor(f);
    var lut = st.lut;
    return [lut[i0 * 2] + (lut[i1 * 2] - lut[i0 * 2]) * t, lut[i0 * 2 + 1] + (lut[i1 * 2 + 1] - lut[i0 * 2 + 1]) * t];
  }
  function heading(u){
    var a = sample(u - 2 / SAMPLES), b = sample(u + 2 / SAMPLES);
    return (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  }
  function progress(){
    var ease = EASINGS[CFG.easing] || EASINGS.linear;
    var whole = Math.floor(st.lap);
    return (whole + ease(st.lap - whole)) * (CFG.direction === 'reverse' ? -1 : 1) + st.manual;
  }
  function offsetOf(index, count){
    if (CFG.fill) return index / Math.max(1, count);
    return (-index * CFG.itemSize * 1.3) / Math.max(1, st.length);
  }
  function write(it, key, prop, value){
    if (it[key] !== value) { it[key] = value; it.el.style[prop] = value; }
  }
function render(now){
    if (!st.lut || !st.scale) return;
    var p = progress();
    var count = st.items.length;
    var depth = clamp(CFG.depth, 0, 1);
    var cx = (st.bbox[0] + st.bbox[2]) / 2;
    var cy = (st.bbox[1] + st.bbox[3]) / 2;
    var half = st.size / 2;
    var introRunning = st.introStart >= 0;
    var elapsed = introRunning ? (now - st.introStart) / 1000 : 0;
    var spread = introRunning ? easeOutQuint(clamp(elapsed / INTRO_SPREAD, 0, 1)) : 1;
    var appear = introRunning ? clamp(elapsed / INTRO_FADE, 0, 1) : 1;
    for (var i = 0; i < count; i++) {
      var it = st.items[i];
      var u = p + offsetOf(i, count);
      if (introRunning) u = st.front + wrapSigned(u - st.front) * spread;
      var pt = sample(u);
      var d = clamp((pt[1] - st.yMid) / st.yHalf, -1, 1);
      var w = (d + 1) / 2;
      var sc = 1 + depth * (FRONT_GROW * w - BACK_SHRINK * (1 - w));
      var op = 1 - depth * BACK_DIM * (1 - w);
      if (introRunning) {
        sc *= 0.7 + 0.3 * appear;
        op *= appear * appear * (3 - 2 * appear);
      }
      var sx = (pt[0] - cx) * st.scale + st.width / 2 - half;
      var sy = (pt[1] - cy) * st.scale + st.height / 2 - half;
      var rot = CFG.alignToPath ? heading(u) : 0;
      var z = depth > 0 ? (d <= 0 ? 10 + Math.round((d + 1) * 80) : 110 + Math.round(d * 80)) : 1;
      if (i === st.hoverIndex) z += 200;
      write(it, 't', 'transform', 'translate3d(' + sx.toFixed(2) + 'px, ' + sy.toFixed(2) + 'px, 0px)' + (rot ? ' rotate(' + rot.toFixed(2) + 'deg)' : '') + ' scale(' + sc.toFixed(4) + ')');
      write(it, 'o', 'opacity', op > 0.999 ? '' : op.toFixed(3));
      write(it, 'z', 'zIndex', String(z));
    }
    if (introRunning) applyDash(easeOutQuint(clamp(elapsed / INTRO_SPREAD, 0, 1)));
  }
  function frame(now){
    st.raf = 0;
    if (st.destroyed) return;
    var dt = st.last ? clamp((now - st.last) / 1000, 0, 0.1) : 0;
    st.last = now;
    var busy = false;
    if (st.lut && st.scale && st.introStart === -1 && !st.introDone && st.visible) {
      if (CFG.intro && !st.reduced) {
        st.introStart = now;
      } else {
        st.introDone = true;
      }
      root.removeAttribute('data-intro');
    }
    if (st.introStart >= 0) {
      if ((now - st.introStart) / 1000 >= INTRO_SPREAD) {
        st.introStart = -2;
        st.introDone = true;
        applyDash(1);
      } else {
        busy = true;
      }
    }
    var want = CFG.paused || st.reduced ? 0 : st.hovered ? clamp(CFG.hoverSpeed, 0, 1) : 1;
    if (st.speed !== want) {
      st.speed += (want - st.speed) * (1 - Math.exp(-dt / 0.35));
      if (Math.abs(st.speed - want) < 0.002) st.speed = want;
      busy = true;
    }
    if (st.speed > 0 && CFG.duration > 0) {
      st.lap += (dt * st.speed) / CFG.duration;
      busy = true;
    }
    if (st.drag && st.drag.active) {
      busy = true;
    } else if (st.seek) {
      st.seek.t = Math.min(1, st.seek.t + dt / st.seek.dur);
      var e = st.seek.t < 0.5 ? 4 * Math.pow(st.seek.t, 3) : 1 - Math.pow(-2 * st.seek.t + 2, 3) / 2;
      st.manual = st.seek.from + st.seek.delta * e;
      if (st.seek.t >= 1) st.seek = null;
      busy = true;
    } else if (st.glide) {
      st.manual += st.glide * dt;
      st.glide *= Math.exp(-dt / 0.7);
      if (Math.abs(st.glide) < 0.0004) st.glide = 0;
      busy = true;
    }
    render(now);
    var whole = Math.floor(st.lap);
    if (whole) st.lap -= whole;
    if (!st.drag && !st.seek) st.manual -= Math.floor(st.manual);
    if (busy && st.visible && !st.destroyed) st.raf = requestAnimationFrame(frame);
  }
  function wake(){
    if (st.raf || st.destroyed || !st.visible) return;
    st.last = 0;
    st.raf = requestAnimationFrame(frame);
  }
  function local(e){
    var r = root.getBoundingClientRect();
    var k = root.offsetWidth ? r.width / root.offsetWidth || 1 : 1;
    return [(e.clientX - r.left) / k, (e.clientY - r.top) / k];
  }
  function dragRate(){
    if (!st.lut || !st.scale) return 0;
    var a = sample(st.front - 3 / SAMPLES);
    var b = sample(st.front + 3 / SAMPLES);
    var along = ((b[0] - a[0]) / (6 / SAMPLES)) * st.scale;
    var floor = st.length * st.scale * 0.35;
    return Math.abs(along) < floor ? Math.sign(along || 1) * floor : along;
  }
  function itemIndex(target){
    var el = target instanceof Element ? target.closest('[data-orbit-item]') : null;
    return el && root.contains(el) ? Number(el.getAttribute('data-orbit-item')) : -1;
  }
  function bringToFront(index){
    if (!st.lut || index < 0) return;
    var u = progress() + offsetOf(index, st.items.length);
    var delta = wrapSigned(st.front - u);
    st.glide = 0;
    st.seek = { from: st.manual, delta: delta, t: 0, dur: 0.45 + Math.abs(delta) * 1.4 };
    wake();
  }
function onEnter(){ st.hovered = true; wake(); }
  function onLeave(){ st.hovered = false; st.hoverIndex = -1; wake(); }
  function onOver(e){
    var index = itemIndex(e.target);
    if (index !== st.hoverIndex) {
      st.hoverIndex = index;
      if (st.lut) render(performance.now());
    }
  }
  function onDown(e){
    if (!CFG.draggable || (e.pointerType === 'mouse' && e.button !== 0)) return;
    if (e.target instanceof Element && e.target.closest('[data-orbit-center]')) return;
    var pos = local(e);
    st.drag = { id: e.pointerId, x: pos[0], y: pos[1], active: false, samples: [], rate: dragRate(), anchor: 0, manual: 0 };
  }
  function onMove(e){
    var d = st.drag;
    if (!d || e.pointerId !== d.id) return;
    var pos = local(e);
    var along = pos[0] - d.x;
    if (!d.active) {
      if (Math.abs(along) < DRAG_THRESHOLD) return;
      if (Math.abs(pos[1] - d.y) > Math.abs(along)) { st.drag = null; return; }
      d.active = true;
      d.anchor = along;
      d.manual = st.manual;
      st.seek = null;
      st.glide = 0;
      try { root.setPointerCapture(e.pointerId); } catch (err) {}
      root.setAttribute('data-dragging', '');
    }
    if (d.rate) st.manual = d.manual + (along - d.anchor) / d.rate;
    var now = performance.now();
    d.samples.push([now, along]);
    while (d.samples.length > 2 && now - d.samples[0][0] > 100) d.samples.shift();
    wake();
  }
  function endDrag(e, cancelled){
    var d = st.drag;
    if (!d || e.pointerId !== d.id) return;
    st.drag = null;
    if (!d.active) return;
    root.removeAttribute('data-dragging');
    try { root.releasePointerCapture(e.pointerId); } catch (err) {}
    var now = performance.now();
    st.suppressUntil = now + 400;
    var s = d.samples;
    if (!cancelled && s.length > 1 && d.rate) {
      var t0 = s[0][0], a0 = s[0][1], t1 = s[s.length - 1][0], a1 = s[s.length - 1][1];
      if (t1 > t0 && now - t1 < 80) st.glide = clamp((((a1 - a0) / (t1 - t0)) * 1000) / d.rate, -3, 3);
    }
    wake();
  }
  function onUp(e){ endDrag(e, false); }
  function onCancel(e){ endDrag(e, true); }
  function activate(index){
    if (index < 0) return;
    if (CFG.clickToFront) bringToFront(index);
  }
  function onClick(e){
    if (performance.now() < st.suppressUntil) {
      e.preventDefault();
      e.stopPropagation();
      st.suppressUntil = 0;
      return;
    }
    activate(itemIndex(e.target));
  }
  function onMotion(){
    st.reduced = !!(query && query.matches);
    wake();
  }
  root.addEventListener('pointerenter', onEnter);
  root.addEventListener('pointerleave', onLeave);
  root.addEventListener('pointerover', onOver);
  root.addEventListener('pointerdown', onDown);
  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerup', onUp);
  root.addEventListener('pointercancel', onCancel);
  root.addEventListener('lostpointercapture', onCancel);
  root.addEventListener('click', onClick);
  if (query && query.addEventListener) query.addEventListener('change', onMotion);
  if (typeof ResizeObserver !== 'undefined') {
    var resizeObserver = new ResizeObserver(function(){
      layout();
      render(performance.now());
      wake();
    });
    resizeObserver.observe(root);
  }
  if (typeof IntersectionObserver !== 'undefined') {
    var intersection = new IntersectionObserver(function(entries){
      st.visible = entries[entries.length - 1].isIntersecting;
      if (st.visible) wake();
    }, { threshold: 0.05 });
    intersection.observe(root);
  }
  document.addEventListener('visibilitychange', function(){ if (!document.hidden) wake(); });
  window.addEventListener('resize', wake);
  function refresh(){
    collect();
    build();
    layout();
    render(performance.now());
    wake();
  }
  return { refresh: refresh, wake: wake };
}
function attach(node, index){
  var srcs = [];
  try { srcs = JSON.parse(node.getAttribute('data-orbit-images') || '[]'); } catch (err) { srcs = []; }
  if (!srcs.length) return;
  var avatar = node.getAttribute('data-orbit-stage') !== null;
  var root;
  if (avatar) {
    var parent = node.parentNode;
    if (!parent) return;
    root = document.createElement('div');
    parent.insertBefore(root, node);
    var center = document.createElement('div');
    center.className = 'orbit-center-content';
    center.setAttribute('data-orbit-center', '');
    center.appendChild(node);
    root.appendChild(center);
  } else {
    root = node;
    var fallback = document.createElement('div');
    fallback.setAttribute('data-orbit-hidden', '');
    fallback.style.display = 'none';
    var kids = [].slice.call(root.children);
    for (var q = 0; q < kids.length; q++) fallback.appendChild(kids[q]);
    root.appendChild(fallback);
  }
  root.className = 'orbit-container';
  root.setAttribute('aria-hidden', 'true');
  if (CFG.draggable) root.setAttribute('data-draggable', '');
  if (CFG.intro) root.setAttribute('data-intro', '');
  root.style.width = Math.round((isWide() ? CFG.radiusX : CFG.radius) * 2 + CFG.itemSize * 1.6) + 'px';
  root.style.aspectRatio = String(estimateAspect());
  root.style.setProperty('--orbit-radius', (CFG.itemRadius / Math.max(1, CFG.itemSize)) * 100 + '%');
  root.style.setProperty('--orbit-shadow', String(CFG.shadow));
  root.style.setProperty('--orbit-hover-scale', String(CFG.hoverScale));
  var rot = 'rotate(' + CFG.rotation + ' ' + CFG.baseWidth / 2 + ' ' + CFG.baseWidth / 2 + ')';
  var svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'orbit-path-svg');
  svg.setAttribute('data-orbit-svg', '');
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.style.zIndex = '0';
  if (!CFG.showPath) svg.style.visibility = 'hidden';
  var pth = document.createElementNS(NS, 'path');
  pth.setAttribute('data-orbit-path', '');
  pth.setAttribute('data-orbit-stroke', '');
  pth.setAttribute('d', pathD());
  pth.setAttribute('fill', 'none');
  pth.setAttribute('stroke', CFG.pathColor);
  pth.setAttribute('stroke-linecap', 'round');
  pth.setAttribute('transform', rot);
  svg.appendChild(pth);
  root.appendChild(svg);
  if (CFG.showPath && CFG.depth > 0) {
    var clipId = 'pb-orbit-clip-' + index;
    var svg2 = document.createElementNS(NS, 'svg');
    svg2.setAttribute('class', 'orbit-path-svg');
    svg2.setAttribute('data-orbit-svg', '');
    svg2.setAttribute('preserveAspectRatio', 'none');
    svg2.style.zIndex = '105';
    var defs = document.createElementNS(NS, 'defs');
    var clip = document.createElementNS(NS, 'clipPath');
    clip.setAttribute('id', clipId);
    clip.setAttribute('clipPathUnits', 'userSpaceOnUse');
    var rect = document.createElementNS(NS, 'rect');
    rect.setAttribute('data-orbit-clip', '');
    clip.appendChild(rect);
    defs.appendChild(clip);
    svg2.appendChild(defs);
    var g = document.createElementNS(NS, 'g');
    g.setAttribute('clip-path', 'url(#' + clipId + ')');
    var pth2 = document.createElementNS(NS, 'path');
    pth2.setAttribute('data-orbit-stroke', '');
    pth2.setAttribute('d', svg.getAttribute('d') || pathD());
    pth2.setAttribute('fill', 'none');
    pth2.setAttribute('stroke', CFG.pathColor);
    pth2.setAttribute('stroke-linecap', 'round');
    pth2.setAttribute('transform', rot);
    g.appendChild(pth2);
    svg2.appendChild(g);
    root.appendChild(svg2);
  }
  for (var i = 0; i < srcs.length; i++) {
    var item = document.createElement('div');
    item.className = 'orbit-item';
    item.setAttribute('data-orbit-item', String(i));
    if (CFG.clickToFront) item.setAttribute('data-clickable', '');
    var inner = document.createElement('div');
    inner.className = 'orbit-item-inner';
    var pic = document.createElement('img');
    pic.setAttribute('src', String(srcs[i]));
    pic.setAttribute('alt', 'Orbiting gallery photo ' + (i + 1));
    pic.setAttribute('draggable', 'false');
    pic.setAttribute('decoding', 'async');
    pic.className = 'orbit-image';
    inner.appendChild(pic);
    item.appendChild(inner);
    root.appendChild(item);
  }
  createEngine(root).refresh();
}
var styleTag = document.createElement('style');
styleTag.textContent = [
  '.orbit-container{position:relative;margin-left:auto;margin-right:auto;isolation:isolate;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;max-width:100%}',
  '.orbit-container[data-draggable]{cursor:grab;touch-action:pan-y pinch-zoom}',
  '.orbit-container[data-dragging],.orbit-container[data-dragging] *{cursor:grabbing}',
  '.orbit-path-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}',
  '.orbit-item{position:absolute;top:0;left:0;will-change:transform,opacity}',
  '.orbit-container[data-intro] .orbit-item{opacity:0}',
  '.orbit-item[data-clickable]{cursor:pointer}',
  '.orbit-item-inner{width:100%;height:100%;overflow:hidden;border-radius:var(--orbit-radius,0px);box-shadow:0 calc(var(--orbit-shadow,0) * 16px) calc(var(--orbit-shadow,0) * 36px) rgba(0,0,0,calc(var(--orbit-shadow,0) * 0.45));transition:transform .45s cubic-bezier(0.2,0.8,0.2,1)}',
  '.orbit-item:hover .orbit-item-inner,.orbit-item:focus-visible .orbit-item-inner{transform:scale(var(--orbit-hover-scale,1))}',
  '.orbit-image{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none}',
  '.orbit-center-content{position:absolute;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;pointer-events:none}',
  '.orbit-center-content > *{pointer-events:auto}',
  '@media (prefers-reduced-motion: reduce){.orbit-item-inner{transition:none}}'
].join(String.fromCharCode(10));
if (document.head) document.head.appendChild(styleTag);
for (var k = 0; k < imgs.length; k++) { try { attach(imgs[k], k); } catch (err) {} }
})();
`;
  return '<script>\n' + script.replace('__ORBIT_CONFIG__', () => config) + '\n</script>';
}