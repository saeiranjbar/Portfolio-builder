// NOTE: intentionally the loose module, not 'node:assert/strict' — the vm
// realm gives loaded objects a different Object.prototype, which trips
// deepStrictEqual on otherwise identical values.
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'path';
import vm from 'node:vm';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = fileURLToPath(new URL('../', import.meta.url));

// lib/motion.ts is type-only on the project, so it transpiles cleanly
// and needs no module stubs.
function loadMotion() {
  const filename = path.join(root, 'lib/motion.ts');
  const module = { exports: {} };
  const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  }).outputText;
  vm.runInNewContext(compiled, { module, exports: module.exports, console }, { filename });
  return module.exports;
}

const motion = loadMotion();

test('the global default is a subtle fade-up at normal speed', () => {
  assert.deepEqual(motion.resolveSectionMotion(undefined, undefined), { type: 'fade-up', speed: 'normal' });
});

test('a portfolio kill switch disables every section', () => {
  assert.equal(motion.resolveSectionMotion({ enabled: false }, { type: 'scale' }), null);
});

test('a section can opt out or pick its own animation and speed', () => {
  assert.equal(motion.resolveSectionMotion(undefined, { type: 'none' }), null);
  assert.deepEqual(motion.resolveSectionMotion(undefined, { type: 'blur-in', speed: 'slow' }), { type: 'blur-in', speed: 'slow' });
});

test('the portfolio default applies to sections without an override', () => {
  assert.deepEqual(motion.resolveSectionMotion({ defaultAnimation: 'fade', speed: 'fast' }, undefined), { type: 'fade', speed: 'fast' });
  // A section override still beats the portfolio default.
  assert.deepEqual(motion.resolveSectionMotion({ defaultAnimation: 'fade' }, { type: 'scale' }), { type: 'scale', speed: 'normal' });
});

test('junk values fall back to the defaults instead of breaking rendering', () => {
  assert.deepEqual(motion.resolveSectionMotion({ defaultAnimation: 'spin' }, { speed: 'yesterday' }), { type: 'fade-up', speed: 'normal' });
});

test('export classes carry animation and speed', () => {
  assert.equal(motion.motionClass({ type: 'fade-up', speed: 'normal' }), 'pb-anim pb-fade-up pb-speed-normal');
});

test('export CSS covers keyframes, scroll-driven timeline, fallback and reduced motion', () => {
  const css = motion.motionCSS();
  for (const name of ['pb-anim-fade', 'pb-anim-fade-up', 'pb-anim-scale', 'pb-anim-slide-left', 'pb-anim-slide-right', 'pb-anim-blur-in']) {
    assert.ok(css.includes(`@keyframes ${name}`), `missing keyframes ${name}`);
  }
  assert.ok(css.includes('@supports (animation-timeline: view())'), 'missing scroll-driven block');
  assert.ok(css.includes('animation-range:var(--pb-range'), 'missing reveal range wiring');
  assert.ok(css.includes('.pb-js .pb-fade-up{'), 'missing IntersectionObserver fallback states');
  assert.ok(css.includes('@media (prefers-reduced-motion: reduce)'), 'missing reduced-motion guard');
});

test('export scripts: flag in head, observer at the foot, both self-guarded', () => {
  const scripts = motion.motionScripts();
  assert.ok(scripts.head.includes("CSS.supports('animation-timeline','view()')"), 'head must skip modern browsers');
  assert.ok(scripts.head.includes('prefers-reduced-motion'), 'head must respect reduced motion');
  assert.ok(scripts.head.includes("document.documentElement.className+=' pb-js'"), 'head must raise the fallback flag');
  assert.ok(scripts.foot.includes('IntersectionObserver'), 'foot must observe reveals');
  assert.ok(scripts.foot.includes("classList.contains('pb-js')"), 'foot must do nothing in modern browsers');
  assert.ok(!scripts.head.includes('<body') && !scripts.foot.includes('</html>'), 'scripts stay fragment-safe');
});

test('button press defaults on and honors explicit false plus the global kill switch', () => {
  assert.equal(motion.buttonPressEnabled(undefined), true);
  assert.equal(motion.buttonPressEnabled({}), true);
  assert.equal(motion.buttonPressEnabled({ buttonPress: true }), true);
  assert.equal(motion.buttonPressEnabled({ buttonPress: false }), false);
  assert.equal(motion.buttonPressEnabled({ enabled: false }), false);
  assert.equal(motion.buttonPressEnabled({ enabled: false, buttonPress: true }), false, 'global motion kill switch wins');
});

test('button press CSS: springy release curve, press scale, reduced-motion guards', () => {
  const css = motion.buttonPressCSS();
  assert.ok(css.includes('.pb-press button'), 'must target buttons inside the pb-press scope');
  assert.ok(css.includes('a[class*="inline-flex"]'), 'must target CTA-style links');
  assert.ok(css.includes('scale(.8)'), 'press must shrink like the source snippet');
  assert.ok(css.includes('cubic-bezier(.34,1.56,.64,1)'), 'release must use the springy overshoot curve');
  assert.ok(css.includes('transition-duration:.12s'), 'press-in must be fast like a stiff spring');
  assert.ok(css.includes('@media (prefers-reduced-motion: no-preference)'), 'effect must be opt-out via reduced motion');
  assert.ok(css.includes('transform:none!important'), 'reduced motion must neutralize the transform');
});