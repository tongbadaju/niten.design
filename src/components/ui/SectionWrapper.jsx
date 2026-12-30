import { useScroll } from '../../hooks/useScroll';

export function SectionWrapper({ children, index, id, surfaceClass = 'bg-paper text-ink' }) {
  const { currentSection } = useScroll();
  const offset = index - currentSection;
  const isActive = currentSection === index;

  return (
    <section
      id={id}
      aria-hidden={!isActive}
      className={`absolute inset-0 w-full h-full will-change-transform ${surfaceClass}`}
      style={{
        transform: `translateY(${offset * 100}%)`,
        transition: 'transform var(--duration-section) var(--ease-sheet)',
        zIndex: isActive ? 'var(--z-section-active)' : 'var(--z-section-inactive)',
        pointerEvents: isActive ? 'auto' : 'none',
        visibility: Math.abs(offset) > 1 ? 'hidden' : 'visible',
      }}
    >
      <div
        className="section-scroll-container w-full h-full overflow-y-auto overflow-x-hidden overscroll-contain"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {children}
      </div>
    </section>
  );
}
