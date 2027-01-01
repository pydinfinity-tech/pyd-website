import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from './Icons';

function ChevronLeftIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m15 6-6 6 6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronRightIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const DESCRIPTION_PLACEHOLDER = '[Add a short 1–2 line project description here.]';
const DRAG_THRESHOLD_PX = 6;

export default function WorksCarousel({ projects = [], onSelectProject }) {
  const trackRef = useRef(null);
  const slideRefs = useRef([]);
  const rafRef = useRef(null);
  const dragStateRef = useRef({
    active: false,
    dragging: false,
    startX: 0,
    startScrollLeft: 0
  });
  const suppressClickRef = useRef(false);

  const initialIndex = projects.length > 1 ? 1 : 0;
  const didInitRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [isDragging, setIsDragging] = useState(false);

  const totalSlides = projects.length + 1; // projects + final "More →" card

  const prefersReducedMotion = useCallback(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const updateActiveFromScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const trackRect = track.getBoundingClientRect();
    const trackCenter = trackRect.left + trackRect.width / 2;

    let closestIdx = 0;
    let minDistance = Infinity;

    for (let i = 0; i < totalSlides; i += 1) {
      const slide = slideRefs.current[i];
      if (!slide) continue;
      const rect = slide.getBoundingClientRect();
      const slideCenter = rect.left + rect.width / 2;
      const dist = Math.abs(slideCenter - trackCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = i;
      }
    }

    setActiveIndex((prev) => (prev === closestIdx ? prev : closestIdx));
  }, [totalSlides]);

  const scrollToIndex = useCallback(
    (index, instant = false) => {
      const track = trackRef.current;
      const clamped = Math.max(0, Math.min(totalSlides - 1, index));
      const slide = slideRefs.current[clamped];
      if (!track || !slide) return;

      const targetLeft = slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;
      const useInstant = instant || prefersReducedMotion();

      track.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: useInstant ? 'auto' : 'smooth'
      });

      setActiveIndex(clamped);
    },
    [totalSlides, prefersReducedMotion]
  );

  // Sync active card during scroll using requestAnimationFrame
  const handleScroll = useCallback(() => {
    if (!didInitRef.current) return;
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      updateActiveFromScroll();
    });
  }, [updateActiveFromScroll]);

  // Start centered on the 2nd card (Bon Voyage Travels & Tours) before first paint so both prev & next cards are visible
  useLayoutEffect(() => {
    if (didInitRef.current || !projects.length) return;
    const track = trackRef.current;
    const slide = slideRefs.current[initialIndex];
    if (!track || !slide) return;

    const targetLeft = slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;
    const prevBehavior = track.style.scrollBehavior;
    track.style.scrollBehavior = 'auto';
    track.scrollLeft = Math.max(0, targetLeft);
    track.style.scrollBehavior = prevBehavior;
    setActiveIndex(initialIndex);
    didInitRef.current = true;
  }, [initialIndex, projects.length]);

  useEffect(() => {
    const onResize = () => updateActiveFromScroll();
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [updateActiveFromScroll]);

  // Mouse drag scrolling on desktop
  useEffect(() => {
    const onMouseMove = (e) => {
      const state = dragStateRef.current;
      if (!state.active) return;

      const dx = e.clientX - state.startX;
      if (!state.dragging && Math.abs(dx) > DRAG_THRESHOLD_PX) {
        state.dragging = true;
        setIsDragging(true);
      }

      if (state.dragging && trackRef.current) {
        e.preventDefault();
        trackRef.current.scrollLeft = state.startScrollLeft - dx;
        updateActiveFromScroll();
      }
    };

    const onMouseUp = () => {
      const state = dragStateRef.current;
      if (!state.active) return;

      const wasDragging = state.dragging;
      state.active = false;
      state.dragging = false;
      setIsDragging(false);

      if (wasDragging) {
        suppressClickRef.current = true;
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 0);

        // Snap cleanly to nearest card after drag ends
        const track = trackRef.current;
        if (track) {
          const trackRect = track.getBoundingClientRect();
          const trackCenter = trackRect.left + trackRect.width / 2;
          let closestIdx = 0;
          let minDistance = Infinity;
          for (let i = 0; i < totalSlides; i += 1) {
            const slide = slideRefs.current[i];
            if (!slide) continue;
            const rect = slide.getBoundingClientRect();
            const dist = Math.abs(rect.left + rect.width / 2 - trackCenter);
            if (dist < minDistance) {
              minDistance = dist;
              closestIdx = i;
            }
          }
          scrollToIndex(closestIdx);
        }
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [scrollToIndex, totalSlides, updateActiveFromScroll]);

  const handleMouseDown = (e) => {
    if (e.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;

    dragStateRef.current = {
      active: true,
      dragging: false,
      startX: e.clientX,
      startScrollLeft: track.scrollLeft
    };
    suppressClickRef.current = false;
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (activeIndex > 0) scrollToIndex(activeIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (activeIndex < totalSlides - 1) scrollToIndex(activeIndex + 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      scrollToIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      scrollToIndex(totalSlides - 1);
    }
  };

  const handleProjectCardClick = (e, idx, project) => {
    if (suppressClickRef.current) {
      e.preventDefault();
      suppressClickRef.current = false;
      return;
    }
    if (idx !== activeIndex) {
      e.preventDefault();
      scrollToIndex(idx);
      return;
    }
    onSelectProject?.(project);
  };

  const handleMoreCardClick = (e, idx) => {
    if (suppressClickRef.current) {
      e.preventDefault();
      suppressClickRef.current = false;
      return;
    }
    if (idx !== activeIndex) {
      e.preventDefault();
      scrollToIndex(idx);
    }
  };

  if (!projects.length) return null;

  const isAtStart = activeIndex === 0;
  const isAtEnd = activeIndex === totalSlides - 1;
  const activeProject = projects[activeIndex];
  const liveLabel = activeProject
    ? `${activeIndex + 1} of ${totalSlides}: ${activeProject.name}`
    : `${totalSlides} of ${totalSlides}: More — See all our works`;

  return (
    <div
      className="works-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Our Works"
      onKeyDown={handleKeyDown}
    >
      <div className="works-carousel__nav-overlay">
        <button
          type="button"
          className="works-carousel__arrow works-carousel__arrow--prev"
          aria-label="Previous work"
          disabled={isAtStart}
          onClick={() => scrollToIndex(activeIndex - 1)}
        >
          <ChevronLeftIcon size={22} />
        </button>

        <button
          type="button"
          className="works-carousel__arrow works-carousel__arrow--next"
          aria-label="Next work"
          disabled={isAtEnd}
          onClick={() => scrollToIndex(activeIndex + 1)}
        >
          <ChevronRightIcon size={22} />
        </button>
      </div>

      <div
        ref={trackRef}
        className={`works-carousel__track${isDragging ? ' is-dragging' : ''}`}
        tabIndex={0}
        aria-label="Featured works slides. Use left and right arrow keys to browse."
        onScroll={handleScroll}
        onMouseDown={handleMouseDown}
      >
        {projects.map((project, idx) => {
          const isActive = idx === activeIndex;
          const description = (project.summary || '').trim() || DESCRIPTION_PLACEHOLDER;
          const isPlaceholder = !(project.summary || '').trim();

          const cardContent = (
            <>
              <div className="works-card__media">
                <img
                  src={project.image_url}
                  alt={`${project.name} — ${project.category}`}
                  loading="lazy"
                  decoding="async"
                  width="800"
                  height="600"
                  draggable={false}
                />
              </div>
              <div className="works-card__body">
                <div className="works-card__cat">{project.category}</div>
                <h3 className="works-card__title">{project.name}</h3>
                <p className={`works-card__desc${isPlaceholder ? ' works-card__desc--placeholder' : ''}`}>
                  {description}
                </p>
              </div>
            </>
          );

          return (
            <div
              key={project.id || project.name}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              className={`works-carousel__slide${isActive ? ' is-active' : ''}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${totalSlides}: ${project.name}`}
            >
              {project.detail_url ? (
                <Link
                  to={project.detail_url}
                  className={`works-card works-card--link${isActive ? ' is-active' : ''}`}
                  data-rgb-slot={`portfolio-${idx + 1}`}
                  aria-current={isActive ? 'true' : undefined}
                  aria-label={isActive ? `View case study for ${project.name}` : `Center ${project.name}`}
                  draggable={false}
                  onClick={(e) => {
                    if (suppressClickRef.current) {
                      e.preventDefault();
                      suppressClickRef.current = false;
                      return;
                    }
                    if (idx !== activeIndex) {
                      e.preventDefault();
                      scrollToIndex(idx);
                    }
                  }}
                >
                  {cardContent}
                </Link>
              ) : (
                <button
                  type="button"
                  className={`works-card${isActive ? ' is-active' : ''}`}
                  data-rgb-slot={`portfolio-${idx + 1}`}
                  aria-current={isActive ? 'true' : undefined}
                  aria-label={isActive ? `View details for ${project.name}` : `Center ${project.name}`}
                  onClick={(e) => handleProjectCardClick(e, idx, project)}
                >
                  {cardContent}
                </button>
              )}
            </div>
          );
        })}

        {/* Final "More →" card */}
        {(() => {
          const moreIdx = projects.length;
          const isActive = activeIndex === moreIdx;
          return (
            <div
              ref={(el) => {
                slideRefs.current[moreIdx] = el;
              }}
              className={`works-carousel__slide${isActive ? ' is-active' : ''}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${totalSlides} of ${totalSlides}: More — See all our works`}
            >
              <Link
                to="/portfolio"
                className={`works-card works-card--more${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'true' : undefined}
                draggable={false}
                onClick={(e) => handleMoreCardClick(e, moreIdx)}
              >
                <div className="works-card__media works-card__more-surface">
                  <span className="works-card__more-label">
                    <span>More</span>
                    <ArrowRightIcon size={34} />
                  </span>
                  <span className="works-card__more-sub">See all our works</span>
                </div>
              </Link>
            </div>
          );
        })()}
      </div>

      <div className="works-carousel__dots" role="tablist" aria-label="Choose a work to view">
        {Array.from({ length: totalSlides }).map((_, idx) => {
          const item = projects[idx];
          const label = item ? `Show ${item.name}` : 'Show More works card';
          return (
            <button
              key={item ? item.id || item.name : 'more-card'}
              type="button"
              role="tab"
              aria-selected={activeIndex === idx}
              aria-label={label}
              className={`works-carousel__dot${activeIndex === idx ? ' is-active' : ''}`}
              onClick={() => scrollToIndex(idx)}
            />
          );
        })}
      </div>

      <span className="works-carousel__sr-only" aria-live="polite">
        {liveLabel}
      </span>
    </div>
  );
}
