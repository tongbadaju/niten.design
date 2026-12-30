import { useScroll } from '../hooks/useScroll';
import { navItems } from '../data/portfolioData';

const DARK_SPREADS = new Set([1, 3, 4]);

export function ScrollIndicator() {
  const { currentSection, totalSections, setCurrentSection } = useScroll();
  const isDark = DARK_SPREADS.has(currentSection);

  return (
    <nav
      aria-label="Spread index"
      className="fixed right-2 lg:right-5 top-1/2 -translate-y-1/2 hidden sm:flex flex-col items-center gap-1.5"
      style={{ zIndex: 'var(--z-indicator)' }}
    >
      {Array.from({ length: totalSections }).map((_, index) => {
        const isActive = currentSection === index;
        const label = navItems[index]?.label || `Spread ${index + 1}`;
        return (
          <button
            key={index}
            type="button"
            onClick={() => setCurrentSection(index)}
            aria-label={`Go to ${label}`}
            aria-current={isActive ? 'true' : undefined}
            title={label}
            className="w-6 h-6 flex items-center justify-center group cursor-pointer"
          >
            <span
              className={`block transition-fast ${
                isActive
                  ? isDark
                    ? 'w-5 h-[2px] bg-bone'
                    : 'w-5 h-[2px] bg-ink'
                  : isDark
                  ? 'w-2 h-[1px] bg-bone/35 group-hover:bg-bone/85'
                  : 'w-2 h-[1px] bg-ink/30 group-hover:bg-ink/80'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
