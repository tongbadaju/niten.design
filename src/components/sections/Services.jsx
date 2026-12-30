import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { useScroll } from '../../hooks/useScroll';
import { services } from '../../data/portfolioData';
import { MediaFrame } from '../ui/MediaFrame';

export function Services() {
  const { setCurrentSection } = useScroll();
  const { shouldShow } = useScrollAnimation(2);

  return (
    <div className="min-h-full px-5 sm:px-8 lg:px-12 pt-24 pb-20 lg:pt-28 lg:pb-24 max-w-[1440px] mx-auto">
      {/* Bold Header */}
      <div
        className={`pb-8 lg:pb-10 border-b-2 border-ink flex flex-col lg:flex-row lg:items-end justify-between gap-4 transition-press ${
          shouldShow ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
        }`}
      >
        <h2 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold uppercase tracking-[-0.04em] text-ink leading-[0.95]">
          What I{' '}
          <span className="font-serif-editorial italic font-normal lowercase text-vermilion">
            build
          </span>
        </h2>
        <p className="text-sm sm:text-base text-ink-muted max-w-sm lg:text-right">
          Focused design disciplines engineered for memorable, scalable brands.
        </p>
      </div>

      {/* Tactile Invert-on-Hover Swiss Rows */}
      <div className="divide-y-2 divide-ink border-b-2 border-ink">
        {services.map((service, idx) => (
          <article
            key={service.id}
            className={`group py-10 lg:py-12 px-0 lg:px-6 lg:-mx-6 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center transition-press lg:hover:bg-ink lg:hover:text-bone ${
              shouldShow ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: `${Math.min(idx * 70, 210)}ms` }}
          >
            {/* Giant Numeral + Title */}
            <div className="lg:col-span-4 flex items-start gap-5">
              <span className="font-display text-4xl sm:text-5xl font-bold text-vermilion tabular-nums leading-none shrink-0">
                {service.index}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-ink lg:group-hover:text-bone transition-fast leading-tight">
                {service.title}
              </h3>
            </div>

            {/* Description & Capabilities */}
            <div className="lg:col-span-4 space-y-4">
              <p className="text-sm sm:text-[15px] text-ink lg:group-hover:text-bone/90 leading-relaxed transition-fast">
                {service.description}
              </p>
              <p className="text-sm text-ink-muted lg:group-hover:text-bone/70 leading-relaxed transition-fast">
                {service.additionalText}
              </p>

              {service.quote && (
                <blockquote className="pt-1 font-serif-editorial italic text-base text-vermilion lg:group-hover:text-bone leading-snug transition-fast">
                  “{service.quote}”
                </blockquote>
              )}

              {service.capabilities && (
                <div className="pt-2 flex flex-wrap gap-2">
                  {service.capabilities.map((cap) => (
                    <span
                      key={cap}
                      className="font-meta text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 border border-ink/25 text-ink lg:group-hover:border-bone/30 lg:group-hover:text-bone transition-fast"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Large Commanding Specimen Image */}
            <div className="lg:col-span-4">
              {service.image ? (
                <MediaFrame
                  src={service.image}
                  alt={service.imageAlt}
                  aspectClass={
                    service.aspectRatio === 'portrait'
                      ? 'aspect-[4/3]'
                      : 'aspect-[4/3]'
                  }
                  imgClassName="group-hover:scale-[1.04]"
                />
              ) : (
                <div className="bg-ink text-bone lg:group-hover:bg-vermilion p-7 lg:p-8 transition-fast">
                  <p className="font-meta text-[11px] uppercase tracking-[0.18em] text-bone/70 mb-3">
                    Deliverables
                  </p>
                  <p className="font-display text-xl sm:text-2xl font-medium leading-snug">
                    Social creatives, posters, marketing collateral &amp; digital
                    campaigns.
                  </p>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="pt-10 lg:pt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="font-display text-2xl sm:text-3xl font-semibold text-ink">
          Ready to build your brand?
        </p>
        <button
          type="button"
          onClick={() => setCurrentSection(4)}
          className="min-h-[46px] px-7 bg-vermilion text-bone font-meta text-xs uppercase tracking-[0.16em] hover:bg-ink transition-fast cursor-pointer self-start sm:self-auto"
        >
          Start a Project →
        </button>
      </div>
    </div>
  );
}
