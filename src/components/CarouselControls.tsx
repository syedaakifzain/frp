import type { SocialProfile } from '../data/socialProfiles';

interface CarouselControlsProps {
  profiles: SocialProfile[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export function CarouselControls({
  profiles,
  activeIndex,
  onSelect,
}: CarouselControlsProps) {
  if (profiles.length <= 1) return null;

  return (
    <div className="social-controls" aria-label="Social profiles carousel controls">
      <div className="social-controls__dots" role="tablist" aria-label="Choose a profile">
        {profiles.map((profile, index) => {
          const isSelected = index === activeIndex;
          return (
            <button
              key={profile.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-label={`Focus ${profile.label}`}
              className={`social-controls__dot ${isSelected ? 'is-selected' : ''}`}
              onClick={() => onSelect(index)}
            />
          );
        })}
      </div>
    </div>
  );
}
