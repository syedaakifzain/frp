import { ArrowUpRight } from 'lucide-react';
import { isValidSocialHref, type SocialProfile } from '../data/socialProfiles';
import { PlatformIcon } from './SocialIcons';

export type CardSlot = 'far-prev' | 'prev' | 'active' | 'next' | 'far-next';

interface SocialProfileCardProps {
  profile: SocialProfile;
  slot: CardSlot;
  activeIndex: number;
  totalCount: number;
  isInteractive: boolean;
  onCardClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function SocialProfileCard({
  profile,
  slot,
  activeIndex,
  totalCount,
  isInteractive,
  onCardClick,
}: SocialProfileCardProps) {
  const isActive = slot === 'active';
  const validHref = isValidSocialHref(profile.href);
  const isExternal = validHref && !profile.href.startsWith('mailto:');
  const progressPercent =
    totalCount > 1 ? Math.round((activeIndex / (totalCount - 1)) * 100) : 25;

  const slotClass = `social-card-wrap--${slot}`;
  const accentClass = `social-card--${profile.accent}`;

  return (
    <div
      className={`social-card-wrap ${slotClass}`}
      aria-hidden={!isInteractive || undefined}
    >
      <a
        href={validHref ? profile.href : undefined}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        tabIndex={isInteractive ? undefined : -1}
        aria-label={profile.ariaLabel}
        aria-current={isActive ? 'true' : undefined}
        draggable={false}
        onClick={onCardClick}
        className={`social-card ${accentClass} ${isActive ? 'is-active' : 'is-side'}`}
      >
        {/* Decorative luminous streaks & curved light ribbon */}
        <span className="social-card__streaks" aria-hidden="true" />
        <span className="social-card__ribbon" aria-hidden="true" />
        <span className="social-card__rim" aria-hidden="true" />

        {/* Active layout (smoothly crossfades via CSS opacity) */}
        <div
          className="social-card__content social-card__content--active"
          aria-hidden={!isActive || undefined}
        >
          <div className="social-card__top">
            <span className="social-card__eyebrow">{profile.eyebrow}</span>
            <span className="social-card__rule" aria-hidden="true" />
          </div>

          <div className="social-card__headline-group">
            <h3 className="social-card__title">
              <span className="social-card__title-main">{profile.title}</span>
              {profile.titleAccent && (
                <span className="social-card__title-accent">
                  {profile.titleAccent}
                </span>
              )}
            </h3>
          </div>

          <div className="social-card__bottom">
            <div className="social-card__track" aria-hidden="true">
              <span className="social-card__track-line" />
              <span
                className="social-card__track-orb"
                style={{ left: `${Math.min(Math.max(progressPercent, 14), 86)}%` }}
              />
            </div>

            <div className="social-card__footer-row">
              <p className="social-card__description">{profile.description}</p>
              <span className="social-card__cta">
                <span>{profile.ctaLabel}</span>
                <ArrowUpRight className="social-card__cta-icon" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>

        {/* Side layout (smoothly crossfades via CSS opacity) */}
        <div
          className="social-card__content social-card__content--side"
          aria-hidden={isActive || undefined}
        >
          <div className="social-card__side-badge">
            <PlatformIcon
              platform={profile.platform}
              className="social-card__side-icon"
            />
            <span className="social-card__side-label">{profile.label}</span>
            <span className="social-card__side-rule" aria-hidden="true" />
          </div>

          <span className="social-card__side-action" aria-hidden="true">
            <ArrowUpRight className="social-card__cta-icon" />
          </span>
        </div>
      </a>
    </div>
  );
}
