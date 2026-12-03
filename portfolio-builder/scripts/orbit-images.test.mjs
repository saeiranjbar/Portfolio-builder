// Photo Orbit export parity: the emitted HTML stamps the avatar and gallery
// grid, inlines a valid standalone twin, and the twin wires both targets in a
// fake DOM (avatar moves into the orbit center; the grid is hidden in place).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'path';
import vm from 'node:vm';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = fileURLToPath(new URL('../', import.meta.url));

// lib/export.ts pulls in sibling modules; transpile the chain as CommonJS and
// wire a tiny require (same harness as electric-border.test.mjs).
function loadExporter() {
  const loaded = {};
  const requireShim = (request) => {
    if (!request.startsWith('./') && !request.startsWith('../')) throw new Error('unexpected builtin require: ' + request);
    const rel = request.replace(/^(\.\/|\.\.\/)+/, '');
    const candidates = ['lib/' + rel, rel, rel + '.ts', rel + '.tsx', 'lib/' + rel + '.ts', 'lib/' + rel + '.tsx', 'components/builder/effects/' + rel, 'components/builder/effects/' + rel + '.ts', 'components/builder/effects/' + rel + '.tsx'];
    const filename = candidates.map((c) => path.join(root, c)).find((c) => fs.existsSync(c) && fs.statSync(c).isFile());
    if (!filename) throw new Error('cannot resolve ' + request);
    if (loaded[filename]) return loaded[filename].exports;
    const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true, jsx: ts.JsxEmit.React },
    }).outputText;
    const mod = { exports: {} };
    loaded[filename] = mod;
    const fn = new Function('exports', 'require', 'module', '__filename', '__dirname', compiled);
    fn(mod.exports, requireShim, mod, filename, path.dirname(filename));
    return mod.exports;
  };
  return requireShim('./export');
}

const exporter = loadExporter();

const orbitFx = (targets) => ({
  enabled: true,
  targets,
  shape: 'ellipse',
  radiusX: 340,
  radiusY: 150,
  radius: 220,
  rotation: 0,
  duration: 24,
  itemSize: 88,
  maxImages: 8,
  direction: 'forward',
  fill: true,
  depth: 0.6,
  itemRadius: 44,
  shadow: 0.35,
  hoverScale: 1.12,
  hoverSpeed: 0.25,
  draggable: true,
  clickToFront: true,
  easing: 'linear',
  intro: true,
  paused: false,
  showPath: false,
  pathColor: '',
  pathWidth: 2,
  pathDash: 0,
});

const fixture = (effects) => ({
  name: 'Smoke',
  metadata: { title: 'Smoke', description: 'Photo Orbit fixture' },
  settings: { darkMode: { enabled: false } },
  theme: { id: 'default', name: 'Default', colors: { primary: '#333333', secondary: '#666666', accent: '#0ea5e9', background: '#ffffff', text: '#111111', textSecondary: '#555555' }, typography: { headingFont: 'Inter', bodyFont: 'Inter', baseSize: 16 }, borderRadius: 12, spacing: 24 },
  sections: [
    { type: 'hero', name: 'Jane', title: 'Dev', subtitle: 'Hi', bio: 'Bio', avatar: 'https://cdn.test/me.png', avatarSwapImage: null, galleryImages: [{ id: 'g1', url: 'https://cdn.test/g1.png', caption: 'One' }, { id: 'g2', url: 'https://cdn.test/g2.png', caption: 'Two' }] },
    { type: 'about', content: 'About', galleryImages: [{ id: 'g1', url: 'https://cdn.test/g1.png', caption: 'One' }, { id: 'g2', url: 'https://cdn.test/g2.png', caption: 'Two' }] },
  ],
  effects,
});

const html = exporter.generateHTML(fixture({ orbitImages: orbitFx({ avatar: true, gallery: true }) }));
const scriptMatch = html.match(/<script>\n\(function\(\)\{\r?\n"use strict";[\s\S]*?var CFG = \{[\s\S]*?\n<\/script>/);
const orbitScript = scriptMatch ? scriptMatch[0].replace(/^<script>\n/, '').replace(/\n<\/script>$/, '') : '';

test('avatar and gallery are stamped and the twin script is inlined with config', () => {
  assert.ok((html.match(/data-orbit-stage/g) || []).length >= 1, 'avatar carries data-orbit-stage');
  assert.ok((html.match(/data-orbit-gallery>/g) || []).length >= 1, 'a photo grid carries data-orbit-gallery');
  const images = JSON.parse(/data-orbit-images="([^"]*)"/.exec(html)[1].replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&'));
  assert.deepEqual(images, ['https://cdn.test/g1.png', 'https://cdn.test/g2.png']);
  assert.ok(scriptMatch, 'orbit script emitted');
  assert.ok(!orbitScript.includes('__ORBIT_CONFIG__'), 'config placeholder replaced');
  const cfg = JSON.parse(/var CFG = (\{.*\});/.exec(orbitScript)[1]);
  assert.equal(cfg.shape, 'ellipse');
  assert.equal(cfg.radiusX, 340);
  assert.equal(cfg.itemSize, 88);
});

// Minimal fake DOM: enough surface for the twin's attach() (element building,
// attribute stamping, child moving). createEngine may bail inside attach's
// try/catch — the DOM work happens before the engine starts.
function makeStyle() {
  return { setProperty() {}, removeProperty() {} };
}
function el(tag) {
  return {
    tagName: tag, children: [], parentNode: null, className: '',
    style: makeStyle(), attrs: {}, textContent: '',
    offsetWidth: 800, offsetHeight: 500, clientWidth: 800, clientHeight: 500,
    getAttribute(k) { return this.attrs[k] !== undefined ? this.attrs[k] : null; },
    setAttribute(k, v) { this.attrs[k] = String(v); },
    removeAttribute(k) { delete this.attrs[k]; },
    getBoundingClientRect() { return { left: 0, top: 0, width: 800, height: 500, right: 800, bottom: 500 }; },
    appendChild(child) { child.parentNode = this; this.children.push(child); return child; },
    insertBefore(child, ref) {
      const i = ref ? this.children.indexOf(ref) : this.children.length;
      child.parentNode = this;
      this.children.splice(i < 0 ? 0 : i, 0, child);
      return child;
    },
    addEventListener() {}, removeEventListener() {},
    setPointerCapture() {}, releasePointerCapture() {},
    closest() { return null; },
    querySelectorAll(sel) {
      const out = [];
      const attr = /\[data-([a-z-]+)\]/.exec(sel);
      const walk = (n) => { for (const c of n.children) { if (!attr || (c.attrs && c.attrs[attr[1]] !== undefined)) out.push(c); walk(c); } };
      walk(this);
      return out;
    },
    querySelector(sel) { return this.querySelectorAll(sel)[0] || null; },
    getTotalLength() { return 1000; },
    getPointAtLength(l) { return { x: l % 800, y: 250 + 100 * Math.sin(l / 60) }; },
  };
}
function buildWorld() {
  const head = el('head');
  // Avatar with its stamped attributes, inside a plain parent div.
  const avatar = el('img');
  avatar.attrs['data-orbit-stage'] = '';
  avatar.attrs['data-orbit-images'] = JSON.stringify(['https://cdn.test/g1.png', 'https://cdn.test/g2.png']);
  const avatarParent = el('div');
  avatarParent.appendChild(avatar);
  // Gallery mount with a grid child holding the fallback figures.
  const mount = el('div');
  mount.attrs['data-orbit-gallery'] = '';
  mount.attrs['data-orbit-images'] = JSON.stringify(['https://cdn.test/g1.png', 'https://cdn.test/g2.png']);
  const grid = el('div');
  grid.appendChild(el('figure'));
  grid.appendChild(el('figure'));
  mount.appendChild(grid);
  const targets = [avatar, mount];
  const doc = {
    head, hidden: false,
    createElement: (tag) => el(tag),
    createElementNS: (ns, tag) => el(tag),
    querySelectorAll: () => targets.slice(),
    querySelector: () => null,
    addEventListener() {}, removeEventListener() {},
  };
  const sandbox = {
    document: doc,
    console,
    JSON, Math, Date, String, Number, Object, Array, parseFloat, parseInt, isNaN, isFinite, RegExp, Error, Symbol, Proxy, Reflect,
    performance: { now: () => 0 },
    requestAnimationFrame: () => 0,
    cancelAnimationFrame: () => {},
    setTimeout: () => 0,
    clearTimeout: () => {},
    getComputedStyle: () => ({ getPropertyValue: () => '0px' }),
    ResizeObserver: class { observe() {} disconnect() {} },
    IntersectionObserver: class { observe() {} disconnect() {} },
    matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
    Element: function () {},
  };
  sandbox.window = Object.assign(sandbox, {
    addEventListener() {}, removeEventListener() {},
    scrollY: 0,
  });
  vm.createContext(sandbox);
  vm.runInContext(orbitScript, sandbox);
  return { avatar, avatarParent, mount, grid, head };
}
test('twin wraps the avatar in an orbit and builds the gallery orbit in place', () => {
  const { avatar, mount, grid, head } = buildWorld();
  // Avatar: moved into a center layer inside a fresh orbit-container root.
  assert.equal(avatar.parentNode?.className, 'orbit-center-content', 'avatar lives in the center layer');
  const avatarRoot = avatar.parentNode?.parentNode;
  assert.equal(avatarRoot?.className, 'orbit-container', 'center sits inside the orbit container');
  assert.ok(avatarRoot?.children.some((c) => c.attrs['data-orbit-svg'] !== undefined), 'path svg added');
  // Style tag injected into head.
  assert.ok(head.children.length > 0, 'scoped style tag injected');
  // Gallery: the stamped mount itself became the orbit container, the original
  // grid was moved into a hidden fallback layer, and orbit items were added.
  assert.equal(mount.className, 'orbit-container', 'grid mount became the orbit container');
  const fallback = mount.children.find((c) => c.attrs['data-orbit-hidden'] !== undefined);
  assert.ok(fallback && fallback.style.display === 'none', 'grid children hidden in place');
  assert.ok(fallback && fallback.children.includes(grid), 'original grid kept as no-JS fallback');
  const items = mount.children.filter((c) => c.attrs['data-orbit-item'] !== undefined);
  assert.equal(items.length, 2, 'one orbit item per gallery photo');
  assert.ok(String(mount.style.width || '').endsWith('px'), 'band width set');
});

test('effect off or target-off emits no orbit markup or script', () => {
  const disabled = exporter.generateHTML(fixture({ orbitImages: { ...orbitFx({ avatar: true, gallery: true }), enabled: false } }));
  assert.ok(!disabled.includes('data-orbit-stage') && !/data-orbit-gallery>/.test(disabled), 'disabled emits no stamps');
  const avatarOnly = exporter.generateHTML(fixture({ orbitImages: orbitFx({ avatar: true, gallery: false }) }));
  assert.ok(avatarOnly.includes('data-orbit-stage'), 'avatar still stamped');
  assert.ok(!/data-orbit-gallery>/.test(avatarOnly), 'grid not stamped when gallery target is off');
  const none = exporter.generateHTML(fixture({ orbitImages: orbitFx({ avatar: false, gallery: false }) }));
  assert.ok(!none.includes('data-orbit-stage') && !/data-orbit-gallery>/.test(none), 'both targets off emits no stamps');
  assert.ok(!/var CFG = \{/.test(none), 'no twin script when both targets are off');
});