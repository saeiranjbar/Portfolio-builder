// Electric Border export parity: the emitted HTML stamps framed photos, inlines a
// valid standalone WebGL2 twin, and the twin wires every photo without a real GPU.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'path';
import vm from 'node:vm';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = fileURLToPath(new URL('../', import.meta.url));

// lib/export.ts pulls in sibling modules (including the halftone engine under
// components/); transpile the whole chain as CommonJS and wire a tiny require.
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

const portfolio = {
  name: 'Smoke',
  metadata: { title: 'Smoke', description: 'Electric Border fixture' },
  settings: { darkMode: { enabled: false } },
  theme: { id: 'default', name: 'Default', colors: { primary: '#333333', secondary: '#666666', accent: '#0ea5e9', background: '#ffffff', text: '#111111', textSecondary: '#555555' }, typography: { headingFont: 'Inter', bodyFont: 'Inter', baseSize: 16 }, borderRadius: 12, spacing: 24 },
  sections: [
    { type: 'hero', name: 'Jane', title: 'Dev', subtitle: 'Hi', bio: 'Bio', avatar: 'https://cdn.test/me.png', avatarSwapImage: null },
    { type: 'about', content: 'About', galleryImages: [{ id: 'g1', url: 'https://cdn.test/g1.png', caption: 'One', swapImage: null }, { id: 'g2', url: 'https://cdn.test/g2.png', caption: 'Two', swapImage: null }] },
  ],
  effects: { electricBorder: { enabled: true, targets: { avatar: true, gallery: true }, theme: 'auto' } },
};

const html = exporter.generateHTML(portfolio);
const marks = html.match(/data-electric-border/g) || [];
const scriptMatch = html.match(/<script>\n\(function\(\)\{\r?\nif\(!window\.WebGL2RenderingContext\)[\s\S]*?<\/script>/);
const electricScript = scriptMatch ? scriptMatch[0].replace(/^<script>\n/, '').replace(/\n<\/script>$/, '') : '';

test('framed photos are stamped and the twin script is inlined with config', () => {
  assert.ok(marks.length >= 3, 'framed photos carry data-electric-border: ' + marks.length);
  assert.ok(scriptMatch, 'electric border script emitted');
  assert.ok(!electricScript.includes('__EB_CONFIG__'), 'config placeholder replaced');
  const cfg = JSON.parse(/var C=(\{.*\});/.exec(electricScript)[1]);
  assert.equal(cfg.color, '#7df9ff');
  assert.equal(cfg.light, true, 'white page background resolves the auto theme to light');
});

// Minimal fake WebGL2: every call no-ops, compiles/links "succeed", 0 uniforms.
function fakeGl(canvas) {
  const target = { canvas };
  return new Proxy(target, {
    get(t, k) {
      if (k === 'canvas') return canvas;
      if (k === 'isContextLost') return () => false;
      if (k === 'getShaderParameter') return () => true;
      if (k === 'getProgramParameter') return (p, what) => (what === 35716 ? 0 : true); // ACTIVE_UNIFORMS -> 0, others truthy
      if (k === 'createShader' || k === 'createProgram' || k === 'createVertexArray' || k === 'getUniformLocation') return () => ({});
      if (k === 'getActiveUniform') return () => null;
      if (typeof k === 'string') return t[k] !== undefined ? t[k] : () => 0;
      return undefined;
    },
    set(t, k, v) { t[k] = v; return true; },
  });
}
function el(tag, style) {
  return {
    tagName: tag, children: [], parentNode: null,
    style: {}, attrs: {},
    offsetWidth: 150, offsetHeight: 150, width: 0, height: 0, complete: false,
    getAttribute(k) { return this.attrs[k] !== undefined ? this.attrs[k] : (k === 'style' ? style : null); },
    setAttribute(k, v) { this.attrs[k] = v; },
    getBoundingClientRect() { return { left: 10, top: 20, width: 150, height: 150, right: 160, bottom: 170 }; },
    appendChild(child) { child.parentNode = this; this.children.push(child); return child; },
    insertBefore(child, ref) { child.parentNode = this; this.children.unshift(child); return child; },
    addEventListener() {},
    getContext(kind) { return kind === 'webgl2' ? fakeGl(this) : null; },
  };
}
class RO { observe() {} disconnect() {} }
class IO { observe() {} disconnect() {} }
function buildWorld() {
  const state = { windowListeners: 0, docListeners: [], rafCalls: [] };
  const avatar = el('img', 'width: 150px; height: 150px; border-radius: 50%; margin-bottom: 24px;');
  const gallery = el('img', 'display:block;width:100%;height:auto;');
  const parent1 = el('div'), parent2 = el('div');
  parent1.appendChild(avatar); parent2.appendChild(gallery);
  const imgs = [avatar, gallery];
  const win = {
    WebGL2RenderingContext: function () {},
    matchMedia: () => ({ matches: false }),
    devicePixelRatio: 2,
    addEventListener() { state.windowListeners++; },
    getComputedStyle(node) {
      return {
        display: /display:block/.test(String(node.getAttribute('style'))) ? 'block' : 'inline',
        marginTop: '0px', marginRight: '0px', marginBottom: '24px', marginLeft: '0px',
        borderTopLeftRadius: '50%', borderTopRightRadius: '50%', borderBottomLeftRadius: '50%', borderBottomRightRadius: '50%',
      };
    },
  };
  const fakeDocument = {
    visibilityState: 'visible',
    querySelectorAll(sel) { return sel === 'img[data-electric-border]' ? imgs : []; },
    createElement: (tag) => el(tag),
    addEventListener(type) { state.docListeners.push(type); },
    documentElement: { addEventListener() {} },
  };
  const context = vm.createContext({
    window: win, document: fakeDocument, console,
    ResizeObserver: RO, IntersectionObserver: IO,
    performance: { now: () => 1 },
    requestAnimationFrame: (fn) => { state.rafCalls.push(fn); return 1; },
    cancelAnimationFrame: () => {},
    Float32Array, Math, JSON, Number, String, Object, Array, RegExp, parseInt, parseFloat, isFinite, isNaN, Boolean, Error,
  });
  return { state, win, fakeDocument, context, imgs, parent1, parent2 };
}

test('the twin wraps each stamped photo and starts its frame loop', () => {
  const world = buildWorld();
  vm.runInContext(electricScript, world.context);
  for (const [name, img, parent] of [['avatar', world.imgs[0], world.parent1], ['gallery', world.imgs[1], world.parent2]]) {
    const wrap = parent.children.find((c) => c !== img);
    assert.ok(wrap && wrap.style.position === 'relative', name + ': wrapper inserted before the photo');
    assert.ok(wrap.children.includes(img), name + ': photo moved into wrapper');
    const canvas = wrap.children.find((c) => c.tagName === 'canvas');
    assert.ok(canvas, name + ': canvas appended');
    assert.equal(canvas.style.pointerEvents, 'none', name + ': canvas ignores pointer input');
  }
  assert.ok(world.state.windowListeners >= 2, 'global pointer listeners registered');
  assert.ok(world.state.docListeners.includes('visibilitychange'), 'visibility listener registered');
  assert.equal(world.state.rafCalls.length, 2, 'one frame queued per framed photo');
});

test('without WebGL2 the twin bails before touching any photo', () => {
  let sawQuery = false;
  const world = buildWorld();
  delete world.win.WebGL2RenderingContext;
  world.fakeDocument.querySelectorAll = () => { sawQuery = true; return []; };
  vm.runInContext(electricScript, world.context);
  assert.ok(!sawQuery, 'no WebGL2RenderingContext means no DOM surgery at all');
});