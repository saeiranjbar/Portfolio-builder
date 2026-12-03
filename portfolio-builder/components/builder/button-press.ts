import { animate, press } from 'motion';

// Button-like targets: real buttons, form submits, .btn links, and the
// inline-flex CTA anchors the renderer emits for CTAs and resumes.
const BUTTON_PRESS_SELECTOR =
  'button, input[type=submit], .btn, a[class*="inline-flex"], a[style*="inline-flex"]';

// Springs every button inside `root` down while pressed and back up on release.
// motion's press() only attaches to elements that exist when it is called, so a
// MutationObserver attaches it to buttons that render later (child updates, new
// sections). Returns a cleanup that removes all listeners. Skipped when disabled
// or when the visitor prefers reduced motion.
export function attachButtonPress(root: HTMLElement | null, enabled: boolean): () => void {
  if (!root || !enabled) return () => {};
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return () => {};

  const attached = new WeakSet<Element>();
  const cancels: VoidFunction[] = [];

  const scan = () => {
    const fresh = Array.from(root.querySelectorAll<HTMLElement>(BUTTON_PRESS_SELECTOR))
      .filter((el) => !attached.has(el));
    if (fresh.length === 0) return;
    fresh.forEach((el) => attached.add(el));
    cancels.push(
      press(fresh, (element) => {
        animate(element, { scale: 0.8 }, { type: 'spring', stiffness: 1000 });

        return () => animate(element, { scale: 1 }, { type: 'spring', stiffness: 500 });
      })
    );
  };

  scan();
  const observer = new MutationObserver(scan);
  observer.observe(root, { childList: true, subtree: true });

  return () => {
    observer.disconnect();
    cancels.forEach((cancel) => cancel());
  };
}
