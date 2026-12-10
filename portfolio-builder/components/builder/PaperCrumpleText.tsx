'use client';
import React from 'react';
import { useReducedMotion } from 'motion/react';
import PaperCrumple from '@/components/core/PaperCrumple';

const escapeXml = (value: string) => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[char]!));

export function PaperCrumpleText({ text, fallback }: { text: string; fallback: React.ReactNode }) {
  const reducedMotion = useReducedMotion();
  const [failed, setFailed] = React.useState(false);
  React.useEffect(() => setFailed(false), [text]);
  const src = React.useMemo(() => {
    const lines: string[] = [];
    for (const word of text.split(/\s+/)) {
      if (!word) continue;
      const last = lines.length - 1;
      if (last >= 0 && (lines[last] + ' ' + word).length <= 24) lines[last] += ' ' + word;
      else lines.push(word);
    }
    if (lines.length > 8 || lines.some(line => line.length > 24)) return null;
    const shown = lines;
    const fontSize = Math.min(34, Math.max(16, 150 / Math.max(1, shown.length)));
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="440" height="200"><rect width="440" height="200" fill="#f4f0e8"/><text x="220" y="' + (100 - (shown.length - 1) * fontSize * 0.6) + '" text-anchor="middle" dominant-baseline="middle" fill="#24211f" font-family="sans-serif" font-weight="600" font-size="' + fontSize + '">' + shown.map((line, i) => '<tspan x="220" dy="' + (i ? '1.2em' : '0') + '">' + escapeXml(line) + '</tspan>').join('') + '</text></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }, [text]);
  if (!text.trim() || !src || reducedMotion || failed) return <>{fallback}</>;
  return <div style={{ width: '100%', maxWidth: 440 }}><PaperCrumple src={src} alt={text} width={440} height={200} sceneHeight={200} imageFit="contain" draggable={false} detail={32} onError={() => setFailed(true)} /></div>;
}
