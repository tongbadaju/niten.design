import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { useScroll } from '../../hooks/useScroll';
import { personalInfo, projects } from '../../data/portfolioData';
import { MediaFrame } from '../ui/MediaFrame';

const TICKER_ITEMS = [
  'BRAND IDENTITY',
  'LOGO DESIGN',
  'VISUAL SYSTEMS',
  'PACKAGING',
  'ART DIRECTION',
  'EDITORIAL DESIGN',
];

export function Hero() {
  const { setCurrentSection } = useScroll();
  const { shouldShow } = useScrollAnimation(0);
  const repeatedTicker = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="min-h-full flex flex-col justify-between pt-16">
      {/* Main Cover Content */}
      <div className="flex-1 flex flex-col justify-between px-5 sm:px-8 lg:px-12 pt-8 pb-8 lg:pt-10 lg:pb-8 max-w-[1440px] w-full mx-auto">
        {/* Bold Display Header */}
        <div className="py-6 lg:py-8 grid lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <div className="lg:col-span-8">
            <h1
              className={`text-ink leading-[0.86] tracking-[-0.045em] transition-press ${
                shouldShow ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{
                fontSize: 'clamp(3.6rem, 11.5vw, 9.5rem)',
                transitionDelay: '60ms',
              }}
            >
              <span className="font-display font-bold uppercase">Niten </span>
              <span className="font-serif-editorial italic font-normal text-vermilion">
                Rai
              </span>
            </h1>
          </div>

          <div
            className={`lg:col-span-4 space-y-5 lg:pb-2 transition-press ${
              shouldShow ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
            style={{ transitionDelay: '120ms' }}
          >
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {personalInfo.tagline}. Building bold brand identities, marks, and
              visual worlds with lasting clarity.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setCurrentSection(3)}
                className="min-h-[44px] px-6 bg-ink text-bone font-meta text-xs uppercase tracking-[0.14em] hover:bg-vermilion transition-fast cursor-pointer"
              >
                Explore Works →
              </button>
              <button
                type="button"
                onClick={() => setCurrentSection(4)}
                className="min-h-[44px] px-2 text-xs font-meta uppercase tracking-[0.14em] text-ink border-b-2 border-ink hover:text-vermilion hover:border-vermilion transition-fast cursor-pointer"
              >
                Book a Project
              </button>
            </div>
          </div>
        </div>

        {/* Immediate 3-Plate Visual Triptych Showcase */}
        <div
          className={`grid grid-cols-3 gap-3 sm:gap-5 lg:gap-6 pt-2 transition-press ${
            shouldShow ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '180ms' }}
        >
          {projects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setCurrentSection(3)}
              className="group block w-full text-left cursor-pointer"
              aria-label={`View ${project.title} case study`}
            >
              <MediaFrame
                src={project.thumbnail}
                alt={project.thumbnailAlt}
                aspectClass="aspect-[4/3] lg:aspect-[16/10]"
                imgClassName="group-hover:scale-[1.05]"
                loading="eager"
              />
              <div className="pt-2.5 flex items-baseline justify-between gap-2">
                <span className="font-display text-xs sm:text-sm font-semibold text-ink group-hover:text-vermilion transition-fast truncate">
                  {project.title}
                </span>
                <span className="hidden sm:inline font-meta text-[10px] uppercase tracking-[0.12em] text-ink-muted shrink-0">
                  {project.type}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Full-Bleed Graphic Marquee Ticker */}
      <div
        aria-hidden="true"
        className="marquee-wrap w-full overflow-hidden bg-ink text-bone py-3.5 border-t border-ink"
      >
        <div className="marquee-track items-center gap-10">
          {repeatedTicker.map((label, idx) => (
            <span
              key={idx}
              className="font-display text-xs sm:text-sm font-medium uppercase tracking-[0.18em] whitespace-nowrap flex items-center gap-10"
            >
              <span>{label}</span>
              <span className="text-vermilion text-base leading-none">■</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
