// Verify ripple exports preserve the original image colors.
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


test('ripple exports preserve image colors even for older saved settings', () => {
  const portfolio = {
    name: 'Ripple', metadata: { title: 'Ripple', description: '' },
    theme: { id: 'default', name: 'Default', colors: { primary: '#333333', secondary: '#666666', accent: '#0ea5e9', background: '#ffffff', text: '#111111', textSecondary: '#555555' }, typography: { headingFont: 'Inter', bodyFont: 'Inter', baseSize: 16 }, borderRadius: 12, spacing: 24 },
    sections: [{ type: 'hero', name: 'Jane', title: 'Dev', subtitle: '', bio: '', backgroundType: 'image', backgroundValue: 'https://example.com/photo.jpg' }],
    effects: { rippleDistortion: { enabled: true, strength: 20, swirl: 1, rings: 4, grayscale: true, tint: '#ff0000', tintAmount: 100, trigger: 'hover', quality: 'low' } },
  };
  const html = exporter.generateHTML(portfolio);
  assert.match(html, /id="pb-ripple-canvas"/);
  assert.match(html, /tintAmount:0,grayscale:0/);
});
