'use client';

import React from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, LayoutGroup, motion, type Transition } from 'motion/react';
import { OptimizedImage } from './OptimizedImage';
import { GalleryTileCaption, GalleryTileCaptionHover } from './GalleryTileCaption';

// Expanding card gallery (optional Interactive Effect). Each photo is a card in a grid. Clicking one
// grows it into a large centred card over a dark overlay (shared-layout animation), and clicking the
// overlay or the card (or pressing Escape) shrinks it back into its place.

export interface ExpandCardItem { id: string; url: string; caption?: string; description?: string; showDescription?: boolean }

const CARD_TRANSITION: Transition = { type: 'spring', visualDuration: 0.3, bounce: 0.2 };
const OPEN_TRANSITION: Transition = { type: 'spring', visualDuration: 0.4, bounce: 0.3 };

export function GalleryExpandCards({ items, columns, showDescriptions }: { items: ExpandCardItem[]; columns: number; showDescriptions?: boolean | ((item: ExpandCardItem) => boolean) }) {
  const [openId, setOpenId] = React.useState<string | null>(null);
  const openItem = items.find((item) => item.id === openId);
  // Per-photo override possible: showDescriptions may be a plain flag or a per-item predicate.
  const showFor = (item: ExpandCardItem) => typeof showDescriptions === 'function' ? showDescriptions(item) : !!showDescriptions;

  React.useEffect(() => {
    if (!openId) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpenId(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openId]);

  if (items.length === 0) return null;

  return (
    <LayoutGroup>
      <div
        className="grid w-full gap-4"
        style={{ gridTemplateColumns: `repeat(${Math.max(1, columns)}, minmax(0, 1fr))` }}
      >
        {items.map((item) => (
          <motion.button
            key={item.id}
            type="button"
            layoutId={`gallery-expand-${item.id}`}
            transition={CARD_TRANSITION}
            aria-label={item.caption || 'Open photo'}
            onClick={() => setOpenId(item.id)}
            // The card's place is kept while its enlarged copy is on screen.
            animate={{ opacity: openId === item.id ? 0 : 1 }}
            className="group relative aspect-square cursor-pointer overflow-hidden rounded-xl bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <OptimizedImage src={item.url} alt={item.caption || ''} className="block h-full w-full object-cover" />
            <GalleryTileCaptionHover img={item} showDescription={showFor(item)} />
          </motion.button>
        ))}
      </div>

      {/* Portalled to <body>: the preview's tiles are transformed, which would trap a fixed overlay. */}
      {typeof document !== 'undefined' && createPortal(
      <AnimatePresence>
        {openItem && (
          <React.Fragment key="expand-open">
            <motion.div
              key="expand-overlay"
              className="fixed inset-0 z-[1000] bg-black/80"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpenId(null)}
            />
            <div className="pointer-events-none fixed inset-0 z-[1001] flex items-center justify-center p-6">
              <motion.div
                layoutId={`gallery-expand-${openItem.id}`}
                transition={OPEN_TRANSITION}
                className="pointer-events-auto relative w-full max-w-[700px] cursor-pointer overflow-hidden rounded-[20px] bg-white shadow-2xl"
                onClick={() => setOpenId(null)}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <OptimizedImage src={openItem.url} alt={openItem.caption || ''} className="block h-full w-full object-cover" />
                </div>
                {showFor(openItem) ? (
                  <GalleryTileCaption img={openItem} className="px-6 py-4 text-left" />
                ) : openItem.caption && (
                  <p className="px-6 py-4 text-base text-gray-900">{openItem.caption}</p>
                )}
              </motion.div>
            </div>
          </React.Fragment>
        )}
      </AnimatePresence>,
      document.body
      )}
    </LayoutGroup>
  );
}
