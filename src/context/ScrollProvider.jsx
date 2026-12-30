import { useState, useCallback, useRef, useEffect } from 'react';
import { ScrollContext } from './ScrollContext';

const TOTAL_SECTIONS = 5;
const TRANSITION_LOCK_MS = 680;

export function ScrollProvider({ children }) {
  const [currentSection, setCurrentSection] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const goToSection = useCallback(
    (index) => {
      if (isAnimating || index < 0 || index >= TOTAL_SECTIONS) {
        return;
      }

      setIsAnimating(true);
      setCurrentSection(index);

      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setIsAnimating(false);
      }, TRANSITION_LOCK_MS);
    },
    [isAnimating]
  );

  const nextSection = useCallback(() => {
    goToSection(currentSection + 1);
  }, [currentSection, goToSection]);

  const prevSection = useCallback(() => {
    goToSection(currentSection - 1);
  }, [currentSection, goToSection]);

  const value = {
    currentSection,
    setCurrentSection: goToSection,
    isAnimating,
    totalSections: TOTAL_SECTIONS,
    nextSection,
    prevSection,
  };

  return (
    <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>
  );
}
