import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useScroll } from '../hooks/useScroll';
import { navItems, personalInfo } from '../data/portfolioData';

// 0: Ivory, 1: Ink, 2: Ivory, 3: Dark Gallery, 4: Vermilion Poster
const DARK_SPREADS = new Set([1, 3, 4]);
const SPREAD_THEME_COLORS = ['#F7F3EB', '#10100F', '#F7F3EB', '#151513', '#C8321A'];
const SPREAD_BG_CLASSES = [
  'bg-paper/92',
  'bg-charcoal/92',
  'bg-paper/92',
  'bg-gallery-dark/92',
  'bg-vermilion/92',
];

export function Navigation() {
  const { currentSection, totalSections, setCurrentSection } = useScroll();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isDark = DARK_SPREADS.has(currentSection);
  const isVermilion = currentSection === 4;

  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta && SPREAD_THEME_COLORS[currentSection]) {
      meta.setAttribute('content', SPREAD_THEME_COLORS[currentSection]);
    }
  }, [currentSection]);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  const handleNavigate = (sectionId) => {
    setCurrentSection(sectionId);
    setIsMenuOpen(false);
  };

  const inkClass = isDark ? 'text-bone' : 'text-ink';
  const mutedClass = isDark
    ? 'text-bone/60 hover:text-bone'
    : 'text-ink/55 hover:text-ink';
  const borderClass = isVermilion
    ? 'border-vermilion-rule'
    : isDark
    ? 'border-bone-rule'
    : 'border-ink-rule';
  const activeRuleClass = isVermilion ? 'bg-bone' : 'bg-vermilion';
  const drawerBg = isVermilion
    ? 'bg-vermilion text-bone'
    : isDark
    ? 'bg-charcoal text-bone'
    : 'bg-paper text-ink';
  const progress = (currentSection + 1) / totalSections;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 transition-press border-b ${borderClass} ${SPREAD_BG_CLASSES[currentSection]} backdrop-blur-md`}
        style={{ zIndex: 'var(--z-nav)' }}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between">
          {/* Wordmark */}
          <button
            type="button"
            onClick={() => handleNavigate(0)}
            className={`font-display text-[24px] font-bold tracking-[-0.03em] cursor-pointer h-full inline-flex items-center transition-fast ${inkClass}`}
          >
            niten
            <span
              className={`font-serif-editorial italic !text-[30px] leading-none font-normal ${
                isVermilion ? 'text-bone' : 'text-vermilion'
              }`}
            >
              .
            </span>
            design
          </button>
          {/* Desktop Links — flush active hairline tab along bottom border */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center h-full gap-8 lg:gap-10"
          >
            {navItems.slice(1, 4).map((item) => {
              const isActive = currentSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative h-full inline-flex items-center text-[13px] tracking-[0.01em] cursor-pointer transition-fast ${
                    isActive ? `${inkClass} font-medium` : mutedClass
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[2px] origin-left transition-fast ${activeRuleClass} ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}

            <Link
              to="/archive"
              className={`relative h-full inline-flex items-center gap-1 text-[13px] tracking-[0.01em] transition-fast ${mutedClass}`}
            >
              <span>Archive</span>
              <span className="text-[11px] opacity-60" aria-hidden="true">↗</span>
            </Link>

            <button
              type="button"
              onClick={() => handleNavigate(4)}
              aria-current={currentSection === 4 ? 'page' : undefined}
              className={`relative h-full inline-flex items-center text-[13px] tracking-[0.01em] font-medium cursor-pointer transition-fast ${inkClass} ${
                currentSection === 4 ? '' : 'hover:opacity-70'
              }`}
            >
              <span>Contact</span>
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 bottom-0 h-[2px] origin-left transition-fast ${activeRuleClass} ${
                  currentSection === 4 ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </button>
          </nav>

          {/* Mobile Menu Icon Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            className={`md:hidden w-11 h-11 -mr-2.5 flex items-center justify-center cursor-pointer transition-fast ${inkClass}`}
          >
            <span aria-hidden="true" className="relative w-5 h-3.5 flex flex-col justify-between">
              <span
                className={`block w-full h-[1.5px] bg-current transition-fast origin-center ${
                  isMenuOpen ? 'translate-y-[6px] rotate-45' : ''
                }`}
              />
              <span
                className={`block w-full h-[1.5px] bg-current transition-fast origin-center ${
                  isMenuOpen ? '-translate-y-[6.5px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>

        {/* Hairline Scroll Progress */}
        <div
          aria-hidden="true"
          className={`absolute left-0 right-0 bottom-0 h-[1px] origin-left will-change-transform opacity-40 ${activeRuleClass}`}
          style={{
            transform: `scaleX(${progress})`,
            transition: 'transform var(--duration-section) var(--ease-sheet)',
          }}
        />
      </header>

      {/* Mobile Full-Screen Drawer (sibling of header to avoid backdrop-filter containing block) */}
      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className={`md:hidden fixed inset-x-0 top-16 bottom-0 ${drawerBg} flex flex-col justify-between px-6 py-8 overflow-y-auto reveal-in`}
          style={{ zIndex: 'var(--z-nav)' }}
        >
          <ul
            className={`divide-y ${
              isDark
                ? 'divide-white/15 border-b border-white/15'
                : 'divide-black/10 border-b border-black/10'
            }`}
          >
            {navItems.map((item) => {
              const isActive = currentSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full text-left py-4 flex items-center justify-between cursor-pointer transition-fast ${inkClass} ${
                      isActive ? 'font-semibold' : 'opacity-70'
                    }`}
                  >
                    <span className="font-display text-3xl tracking-tight">
                      {item.label}
                    </span>
                  </button>
                </li>
              );
            })}

            <li>
              <Link
                to="/archive"
                onClick={() => setIsMenuOpen(false)}
                className={`w-full py-4 flex items-center justify-between transition-fast ${inkClass} opacity-70 hover:opacity-100`}
              >
                <span className="font-display text-3xl tracking-tight">
                  Archive
                </span>
                <span className="text-lg" aria-hidden="true">↗</span>
              </Link>
            </li>
          </ul>

          <a
            href={`mailto:${personalInfo.email}`}
            className={`pt-6 text-sm ${inkClass} opacity-75 hover:opacity-100`}
          >
            {personalInfo.email}
          </a>
        </nav>
      )}
    </>
  );
}
