import { animate, hover } from 'motion';

// Scales a gallery tile up on hover and back down when the pointer leaves.
// The hovered tile is lifted above its neighbours while it is scaled, so it
// overlaps them instead of sliding underneath them.
// Used as a React ref callback: returning the stop function detaches the hover when
// the tile unmounts or re-renders.
export function attachGalleryTileHover(element: HTMLElement | null) {
  if (!element) return undefined;

  return hover(element, (el) => {
    const tile = el as HTMLElement;
    tile.style.zIndex = '10';
    animate(tile, { scale: 1.3 });

    return () => {
      const back = animate(tile, { scale: 1 });
      back.then(() => {
        tile.style.zIndex = '';
      });
    };
  });
}
