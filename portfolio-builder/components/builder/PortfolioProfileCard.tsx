'use client';

import ProfileCard from '@/components/core/ProfileCard';

// Profile card (optional Interactive Effect): the About section's portrait becomes a holographic
// trading-style card — it tilts toward the cursor with parallax, a moving glare and a holo foil
// that lights up as you hover. The footer shows the availability status and the section's CTA as
// a contact button.

export interface PortfolioProfileCardProps {
  imageUrl: string;
  /** Name printed over the portrait (the section title). */
  name?: string;
  /** Role line under the name (the section tagline). */
  subtitle?: string;
  /** Status text in the footer (the section's availability status). */
  status?: string;
  /** Status dot colour — usually the theme's primary colour. */
  statusColor?: string;
  /** Contact button label (the section's CTA text). Hidden together with the footer when empty. */
  contactText?: string;
  onContactClick?: () => void;
  cardTheme?: 'dark' | 'light';
  /** Card width in px (from section.imageWidth), clamped to a sensible card range. */
  maxWidth?: number;
}

export function PortfolioProfileCard({
  imageUrl,
  name,
  subtitle,
  status,
  statusColor,
  contactText,
  onContactClick,
  cardTheme = 'dark',
  maxWidth = 340
}: PortfolioProfileCardProps) {
  const showFooter = !!(contactText || status);
  const width = Math.round(Math.min(Math.max(maxWidth, 260), 420));

  return (
    <div
      className="[&_.profile-card]:w-full"
      style={{ width: `${width}px`, maxWidth: '100%', margin: '0 auto' }}
    >
      <ProfileCard
        avatarUrl={imageUrl}
        name={name || ''}
        title={subtitle || ''}
        handle=""
        status={status || ''}
        statusColor={statusColor}
        contactText={contactText || ''}
        showUserInfo={showFooter}
        onContactClick={onContactClick}
        theme={cardTheme}
        holo={0.8}
        glare={0.5}
        tiltStrength={12}
        parallax={8}
        radius={16}
        enableTilt
        intro
      />
    </div>
  );
}

export default PortfolioProfileCard;