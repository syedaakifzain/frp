import {
  useCallback,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from 'react';
import { SOCIAL_PROFILES } from '../data/socialProfiles';
import { AmbientGlow } from './AmbientGlow';
import { CarouselControls } from './CarouselControls';
import { SocialProfileCard, type CardSlot } from './SocialProfileCard';
import './SocialProfilesSection.css';

function wrapIndex(index: number, length: number): number {
  return ((index % length) + length) % length;
}

function getCircularOffset(index: number, activeIndex: number, length: number): number {
  let offset = index - activeIndex;
  const half = Math.floor(length / 2);
  if (offset > half) offset -= length;
  if (offset < -half) offset += length;
  return offset;
}

function getSlotFromOffset(offset: number): CardSlot {
  if (offset === 0) return 'active';
  if (offset === -1) return 'prev';
  if (offset === 1) return 'next';
  if (offset < -1) return 'far-prev';
  return 'far-next';
}

export function SocialProfilesSection() {
  const initialIndex = Math.max(
    0,
    SOCIAL_PROFILES.findIndex((p) => p.featured),
  );
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const pointerStart = useRef<{ x: number; y: number; pointerId: number } | null>(null);
  const didDragRef = useRef(false);

  const count = SOCIAL_PROFILES.length;

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => wrapIndex(prev - 1, count));
  }, [count]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => wrapIndex(prev + 1, count));
  }, [count]);

  const handleSelect = useCallback(
    (index: number) => {
      setActiveIndex(wrapIndex(index, count));
    },
    [count],
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    pointerStart.current = {
      x: event.clientX,
      y: event.clientY,
      pointerId: event.pointerId,
    };
    didDragRef.current = false;
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const start = pointerStart.current;
    if (!start || start.pointerId !== event.pointerId) return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;

    if (!isDragging) {
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        setIsDragging(true);
        didDragRef.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
      } else if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)) {
        pointerStart.current = null;
        return;
      } else {
        return;
      }
    }

    const maxDrag = 320;
    const clamped = Math.max(-maxDrag, Math.min(maxDrag, dx));
    setDragX(clamped);
  };

  const finishDrag = (event: PointerEvent<HTMLDivElement>) => {
    const start = pointerStart.current;
    if (!start || start.pointerId !== event.pointerId) return;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (isDragging) {
      const threshold = 56;
      if (dragX <= -threshold) {
        handleNext();
      } else if (dragX >= threshold) {
        handlePrev();
      }
    }

    pointerStart.current = null;
    setIsDragging(false);
    setDragX(0);
  };

  const handleCardClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (didDragRef.current) {
      event.preventDefault();
      didDragRef.current = false;
    }
  };

  const activeProfile = SOCIAL_PROFILES[activeIndex];

  const stageStyle = {
    '--drag-x': `${dragX}px`,
  } as CSSProperties;

  return (
    <section
      className="social-showcase"
      aria-labelledby="social-profiles-title"
      onKeyDown={handleKeyDown}
    >
      <h2 id="social-profiles-title" className="sr-only">
        Social Profiles
      </h2>

      <AmbientGlow />
      <img
        src="/bg-orb.jpg"
        alt=""
        aria-hidden="true"
        className="social-bg-orb"
      />

      <div
        className={`social-stage ${isDragging ? 'is-dragging' : ''}`}
        role="region"
        aria-roledescription="carousel"
        aria-label="Social profile links"
        style={stageStyle}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
      >
        <div className="social-stage__track">
          {SOCIAL_PROFILES.map((profile, index) => {
            const offset = getCircularOffset(index, activeIndex, count);
            const slot = getSlotFromOffset(offset);
            const isInteractive =
              slot === 'prev' || slot === 'active' || slot === 'next';

            return (
              <SocialProfileCard
                key={profile.id}
                profile={profile}
                slot={slot}
                activeIndex={activeIndex}
                totalCount={count}
                isInteractive={isInteractive}
                onCardClick={handleCardClick}
              />
            );
          })}
        </div>
      </div>

      <CarouselControls
        profiles={SOCIAL_PROFILES}
        activeIndex={activeIndex}
        onSelect={handleSelect}
      />

      <p className="sr-only" aria-live="polite">
        Showing {activeProfile.label} ({activeIndex + 1} of {count})
      </p>
    </section>
  );
}
