import { animate } from 'motion';

// Text scramble reveal: random symbols settle, left to right, into the real text.
// Built on motion's animate() so it needs no extra package.

const SCRAMBLE_CHARS = '!<>-_\\/[]{}=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

// Text shown at a given progress (0 to 1): letters before the cursor are final, the rest are random symbols.
// Spaces are kept so the word shapes stay readable while scrambling.
export function scrambleFrame(text: string, progress: number): string {
  const revealed = Math.floor(progress * text.length);
  let out = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    out += i < revealed || ch === ' ' ? ch : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
  }
  return out;
}

// Scrambles an element's text into place over `duration` seconds. Returns a stop function
// that restores the final text. With reduced motion on, the text is simply left as it is.
export function scrambleText(el: HTMLElement, { duration = 1 }: { duration?: number } = {}): () => void {
  const finalText = el.textContent ?? '';
  if (typeof window === 'undefined' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    return () => {};
  }
  const controls = animate(0, 1, {
    duration,
    ease: 'linear',
    onUpdate: (progress) => { el.textContent = scrambleFrame(finalText, progress); },
    onComplete: () => { el.textContent = finalText; },
  });
  return () => {
    controls.stop();
    el.textContent = finalText;
  };
}
