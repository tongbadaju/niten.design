import { useState, useEffect } from 'react';
import { useScroll } from './useScroll';

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useScrollAnimation(sectionIndex) {
  const { currentSection } = useScroll();
  const isActive = currentSection === sectionIndex;
  const [hasShown, setHasShown] = useState(
    () => sectionIndex === 0 || prefersReducedMotion()
  );

  useEffect(() => {
    if (isActive && !hasShown) {
      if (prefersReducedMotion()) {
        setHasShown(true);
        return undefined;
      }
      const frame = requestAnimationFrame(() => {
        setHasShown(true);
      });
      return () => cancelAnimationFrame(frame);
    }
    return undefined;
  }, [isActive, hasShown]);

  return {
    isActive,
    shouldShow: hasShown || isActive,
  };
}
