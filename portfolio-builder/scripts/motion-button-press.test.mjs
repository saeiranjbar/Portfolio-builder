// Tests for lib/motion.ts — button press opt-in and CSS.
// Run: node --test scripts/motion-button-press.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const motionPath = join(here, '..', 'lib', 'motion.ts');

// motion.ts is TypeScript with only type-only imports, so strip the import
// line and the few type annotations and evaluate the remaining plain JS
// in-process (same trick used by the other lib tests). CRLF-safe.
const src = readFileSync(motionPath, 'utf8')
  .replace(/^import[^;]+;\s*$/m, '')
  .replace(/:\s*MotionSettings\s*\|\s*undefined/g, '')
  .replace(/\):\s*boolean/g, ')')
  .replace(/\):\s*string/g, ')');
const mod = await import('data:text/javascript,' + encodeURIComponent(src));
const { buttonPressEnabled, buttonPressCSS } = mod;

test('button press is opt-in: off unless motion.buttonPress === true', () => {
  assert.equal(buttonPressEnabled(undefined), false);
  assert.equal(buttonPressEnabled({}), false);
  assert.equal(buttonPressEnabled({ buttonPress: false }), false);
  assert.equal(buttonPressEnabled({ buttonPress: true }), true);
});

test('global motion kill switch disables button press', () => {
  assert.equal(buttonPressEnabled({ enabled: false, buttonPress: true }), false);
});

test('button press CSS covers all button-like targets', () => {
  const css = buttonPressCSS();
  assert.ok(css.includes('.pb-press button'), 'targets real buttons');
  assert.ok(css.includes('.pb-press .btn'), 'targets .btn links');
  assert.ok(css.includes('a[class*="inline-flex"]'), 'targets CTA anchors');
  assert.ok(css.includes('scale(.8)'), 'press scales down');
  assert.ok(css.includes('cubic-bezier(.34,1.56,.64,1)'), 'overshoot easing = bounce-back');
});

test('button press CSS respects reduced motion', () => {
  const css = buttonPressCSS();
  assert.ok(css.includes('@media (prefers-reduced-motion: no-preference)'), 'opt-in only without reduce');
  assert.ok(css.includes('@media (prefers-reduced-motion: reduce)'), 'reduce block present');
  assert.ok(css.includes('transform:none!important'), 'reduce neutralizes the press');
});