import { useEffect, useRef, useCallback } from 'react';
import { useScroll } from './useScroll';

const SCROLL_BOUNDARY_PX = 5;
const SECTION_COOLDOWN_MS = 680;

function isInteractiveTarget(target) {
  if (!(target instanceof Element)) return false;
  return Boolean(
    target.closest('input, textarea, select, [contenteditable="true"], [role="dialog"]')
  );
}

export function useFullPageScroll() {
  const { nextSection, prevSection, isAnimating, currentSection } = useScroll();
  const touchStartY = useRef(0);
  const touchStartX = useRef(0);
  const touchStartTime = useRef(0);
  const touchStartScrollTop = useRef(0);
  const lastScrollTime = useRef(0);

  const getCurrentSectionContainer = useCallback(() => {
    const containers = document.querySelectorAll('.section-scroll-container');
    return containers[currentSection] || null;
  }, [currentSection]);

  const canScrollInSection = useCallback(
    (direction) => {
      const container = getCurrentSectionContainer();
      if (!container) return false;

      const { scrollTop, scrollHeight, clientHeight } = container;
      const isScrollable = scrollHeight > clientHeight + SCROLL_BOUNDARY_PX;
      if (!isScrollable) return false;

      return direction === 'up'
        ? scrollTop > SCROLL_BOUNDARY_PX
        : scrollTop < scrollHeight - clientHeight - SCROLL_BOUNDARY_PX;
    },
    [getCurrentSectionContainer]
  );

  const triggerSectionChange = useCallback(
    (direction) => {
      const now = Date.now();
      if (now - lastScrollTime.current < SECTION_COOLDOWN_MS || isAnimating) {
        return false;
      }
      if (canScrollInSection(direction)) {
        return false;
      }
      lastScrollTime.current = now;
      if (direction === 'down') {
        nextSection();
      } else {
        prevSection();
      }
      return true;
    },
    [isAnimating, canScrollInSection, nextSection, prevSection]
  );

  useEffect(() => {
    const handleWheel = (e) => {
      if (isInteractiveTarget(e.target)) return;
      const direction = e.deltaY > 0 ? 'down' : 'up';
      if (canScrollInSection(direction)) return;

      e.preventDefault();
      if (Math.abs(e.deltaY) < 12) return;
      triggerSectionChange(direction);
    };

    const handleKeyDown = (e) => {
      if (isAnimating || isInteractiveTarget(e.target)) return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        if (!canScrollInSection('down')) {
          e.preventDefault();
          triggerSectionChange('down');
        }
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        if (!canScrollInSection('up')) {
          e.preventDefault();
          triggerSectionChange('up');
        }
      }
    };

    const handleTouchStart = (e) => {
      touchStartY.current = e.touches[0].clientY;
      touchStartX.current = e.touches[0].clientX;
      touchStartTime.current = Date.now();
      const container = getCurrentSectionContainer();
      touchStartScrollTop.current = container ? container.scrollTop : 0;
    };

    const handleTouchEnd = (e) => {
      if (isAnimating) return;

      const touchEndY = e.changedTouches[0].clientY;
      const touchEndX = e.changedTouches[0].clientX;
      const timeDiff = Math.max(Date.now() - touchStartTime.current, 1);

      const diffY = touchStartY.current - touchEndY;
      const diffX = Math.abs(touchStartX.current - touchEndX);
      const velocity = Math.abs(diffY) / timeDiff;

      if (Math.abs(diffY) < 35) return;
      if (diffX > Math.abs(diffY) * 0.8) return;
      if (velocity < 0.22 && Math.abs(diffY) < 85) return;

      const direction = diffY > 0 ? 'down' : 'up';
      const container = getCurrentSectionContainer();

      if (container) {
        const { scrollHeight, clientHeight, scrollTop } = container;
        const isScrollable = scrollHeight > clientHeight + SCROLL_BOUNDARY_PX;

        if (isScrollable) {
          const scrollDiff = Math.abs(scrollTop - touchStartScrollTop.current);
          const atTop = scrollTop <= SCROLL_BOUNDARY_PX;
          const atBottom = scrollTop >= scrollHeight - clientHeight - SCROLL_BOUNDARY_PX;

          if (scrollDiff > 20) {
            if (direction === 'up' && atTop && touchStartScrollTop.current <= SCROLL_BOUNDARY_PX) {
              prevSection();
            } else if (
              direction === 'down' &&
              atBottom &&
              touchStartScrollTop.current >= scrollHeight - clientHeight - SCROLL_BOUNDARY_PX
            ) {
              nextSection();
            }
            return;
          }

          if (direction === 'up' && atTop) {
            prevSection();
          } else if (direction === 'down' && atBottom) {
            nextSection();
          }
          return;
        }
      }

      if (direction === 'down') {
        nextSection();
      } else {
        prevSection();
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [
    isAnimating,
    canScrollInSection,
    getCurrentSectionContainer,
    triggerSectionChange,
    nextSection,
    prevSection,
  ]);
}

