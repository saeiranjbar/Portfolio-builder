'use client';

import PaperCrumple from '@/components/core/PaperCrumple';

// Paper crumple portrait (optional Interactive Effect). The About section's photo is printed on
// a sheet of paper: press and hold the photo to crumple it into a wad, drag it around while
// held, then let go and it springs back flat. Escape resets it, and Space/Enter plus the arrow
// keys do the same as mouse for keyboard users. If WebGL or the image itself fails to load the
// component keeps showing the plain photo, so no capability fallback is needed here.

export function PortfolioPaperCrumple({ imageUrl, width, height }: {
  imageUrl: string;
  width: number;
  height: number;
}) {
  // The sheet keeps the section's image aspect ratio but never wider than a comfortable
  // paper print; the stage adds vertical room so the wad can be dragged around.
  const sheetWidth = Math.min(Math.max(1, width), 440);
  const sheetHeight = Math.max(80, Math.round((sheetWidth * Math.max(1, height)) / Math.max(1, width)));
  return (
    <div className="portfolio-paper-crumple w-full" style={{ maxWidth: sheetWidth + 48, margin: '0 auto' }}>
      <PaperCrumple
        src={imageUrl}
        alt="About portrait"
        width={sheetWidth}
        height={sheetHeight}
        sceneHeight={sheetHeight + 150}
        imageFit="cover"
        releaseBehavior="restore"
        crumpleAmount={0.9}
        foldCount={7}
        foldSharpness={0.65}
        wrinkleDepth={0.7}
        paperTexture={0.1}
        lightIntensity={1.8}
        shadow
        shadowOpacity={0.14}
        draggable
        returnToOrigin
        seed={11}
      />
    </div>
  );
}