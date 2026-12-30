import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { personalInfo } from '../../data/portfolioData';
import { MediaFrame } from '../ui/MediaFrame';

const HIGHLIGHT = { value: '03+', label: 'Years in Practice' };

export function About() {
  const { shouldShow } = useScrollAnimation(1);

  return (
    <div className="min-h-full flex items-center px-5 sm:px-8 lg:px-12 pt-24 pb-16 lg:pt-24 lg:pb-16 max-w-[1440px] mx-auto">
      <div className="w-full grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Commanding Portrait */}
        <div
          className={`lg:col-span-5 transition-press ${
            shouldShow ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="relative max-w-sm lg:max-w-md">
            <MediaFrame
              src={personalInfo.avatar}
              alt={`Portrait of ${personalInfo.name}`}
              aspectClass="aspect-[4/5]"
              fallbackClass="bg-white/5 text-bone-muted"
              className="w-full"
              loading="eager"
            />
            <div className="mt-3 flex items-baseline justify-between font-meta text-[10px] uppercase tracking-[0.16em] text-bone-muted">
              <span>{personalInfo.name}</span>
              <span>{personalInfo.location}, India</span>
            </div>
          </div>
        </div>

        {/* Bold Editorial Manifesto */}
        <div
          className={`lg:col-span-7 space-y-8 transition-press ${
            shouldShow ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '80ms' }}
        >
          <p className="font-meta text-[11px] uppercase tracking-[0.2em] text-vermilion">
            Profile
          </p>

          <h2 className="text-3xl sm:text-5xl lg:text-[54px] leading-[1.06] font-display font-semibold text-bone">
            I craft identities that look sharp, feel{' '}
            <span className="font-serif-editorial italic font-normal text-vermilion">
              distinct
            </span>
            , and hold up everywhere.
          </h2>

          <div className="grid sm:grid-cols-2 gap-6 lg:gap-8 text-sm sm:text-[15px] leading-relaxed text-bone-muted max-w-2xl">
            <p className="text-bone/90">
              With over 3 years of experience in graphic design, I&apos;ve had the
              privilege of working with startups, agencies, and companies. My passion
              lies in creating visual experiences that drive real clarity and impact.
            </p>
            <p>
              Great design solves problems and tells honest stories — from the first
              pencil mark to complete typography, color, and packaging systems.
            </p>
          </div>

          {/* High-Contrast Highlight */}
          <dl className="border-t border-b border-bone-rule py-6">
            <div>
              <dd className="font-display text-4xl sm:text-5xl font-bold text-bone tabular-nums leading-none">
                {HIGHLIGHT.value}
              </dd>
              <dt className="font-meta text-[11px] uppercase tracking-[0.12em] text-bone-muted mt-2 leading-snug">
                {HIGHLIGHT.label}
              </dt>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] inline-flex items-center gap-2 px-7 bg-vermilion text-bone font-meta text-xs uppercase tracking-[0.16em] hover:bg-bone hover:text-ink transition-fast"
            >
              <span>Download Resume</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
