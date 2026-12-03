'use client';

import React, { useMemo } from 'react';
import GlassIcons, { type GlassIconsItem } from '@/components/core/GlassIcons';
import { getSocialIcon } from '@/lib/section-helpers';
import { safeHref } from '@/lib/safe-url';
import type { SocialLink } from '@/lib/types';

// Liquid-glass social icons (optional Interactive Effect). Each social link becomes a glass
// tile that refracts, disperses and frosts whatever sits behind it, with a tilted brand-color
// plate peeking out from under the glass. Uses WebGL2 when available and falls back to an
// SVG-filter glass look automatically. Hovering lifts and tilts the tile; clicking opens the
// profile in a new tab, and keyboard focus works.

// Brand plate colors per platform, matching each network's identity. Anything unknown falls
// back to the site's primary color.
const BRAND_COLORS: Record<string, string> = {
  linkedin: '#0a66c2',
  github: '#6e5494',
  twitter: '#14171a',
  instagram: '#c13584',
  facebook: '#1877f2',
  dribbble: '#ea4c89',
  behance: '#1769ff',
  website: '#0ea5e9'
};

// Light hex background -> dark theme tiles, dark -> light would look muddy; the tiles keep
// their contrast by matching the theme parameter to the section's tone. The sections that
// render social rows pass their own tone in.
export function SocialGlassIcons({ links, theme = 'dark', accent }: {
  links: SocialLink[];
  theme?: 'dark' | 'light';
  /** Fallback plate color (usually the site's primary color). */
  accent?: string;
}) {
  // Build the tile list from the link contents so the array stays referentially stable.
  const signature = links.map(link => `${link.id}\u0000${link.platform}\u0000${link.url}`).join('\u0001');
  const items = useMemo<GlassIconsItem[]>(
    () => signature.split('\u0001').map(entry => {
      const [id, platform, url] = entry.split('\u0000');
      const Icon = getSocialIcon(platform);
      return {
        id,
        icon: <Icon className="w-6 h-6" />,
        label: platform.charAt(0).toUpperCase() + platform.slice(1),
        href: safeHref(url),
        target: '_blank',
        color: BRAND_COLORS[platform] ?? accent ?? 'blue'
      };
    }),
    // Keyed by the link signature on purpose: the parent rebuilds the link array on every
    // render, and the tiles should only be rebuilt when the links themselves change.
    [signature, accent]
  );

  if (links.length === 0) return null;

  return (
    <div className="flex justify-center w-full">
      <GlassIcons
        items={items}
        size={62}
        gap={26}
        columns={items.length}
        roundness={0.65}
        refraction={0.8}
        bevel={0.6}
        dispersion={0.35}
        frost={0.25}
        shine={0.85}
        plate="tilt"
        spread={0.5}
        hover="press"
        labels="none"
        theme={theme}
      />
    </div>
  );
}