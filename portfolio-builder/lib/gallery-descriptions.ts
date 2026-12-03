// Whether a gallery photo's caption/description overlay should render.
// Decided solely by the per-photo "Image description" Show checkbox —
// the old section-wide "Descriptions under photos" toggle was removed.
export function showImageDescription(
  _section: { galleryShowDescriptions?: boolean },
  img: { showDescription?: boolean },
): boolean {
  return img.showDescription ?? false;
}