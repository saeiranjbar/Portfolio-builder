'use client';

import React from 'react';
import Lanyard from '@/components/core/Lanyard';

// Lanyard portrait (optional Interactive Effect): the About section's portrait photo is printed
// on an ID badge that hangs from a strap. It sways on a gentle breeze, and visitors can drag,
// stretch and throw the badge, or click it to flip it over. The photo prints on the front and
// (unless another is given) the back of the card.

export interface PortfolioLanyardProps {
  imageUrl: string;
  backImageUrl?: string;
  /** Section image width (section.imageWidth) — informs the container sizing. */
  width?: number;
  /** Section image height (section.imageHeight) — the container grows around it for strap + swing room. */
  height?: number;
  /** Strap (band) colour — usually the theme's primary colour. */
  strapColor?: string;
  className?: string;
}

export function PortfolioLanyard({ imageUrl, backImageUrl, width = 896, height = 300, strapColor, className }: PortfolioLanyardProps) {
  // Room for the band, the ring and the swing arc around the requested card height.
  const containerHeight = Math.min(820, Math.max(380, Math.round(height * 1.9) + 120));
  const cardSize = Math.min(0.72, Math.max(0.42, (height + 40) / containerHeight));

  return (
    <div
      className={className}
      style={{ position: 'relative', width: '100%', maxWidth: `${width}px`, margin: '0 auto', height: `${containerHeight}px` }}
      title="Drag the badge — click it to flip."
    >
      <Lanyard
        frontImage={imageUrl}
        backImage={backImageUrl}
        imageFit="cover"
        orientation="portrait"
        finish="glossy"
        cornerRadius={0.28}
        size={cardSize}
        anchor="center"
        strapLength={0.32}
        strapColor={strapColor || '#111111'}
        strapWidth={0.65}
        metal="silver"
        interactive
        intro
      />
    </div>
  );
}

export default PortfolioLanyard;