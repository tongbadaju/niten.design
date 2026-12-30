import { useState, useRef, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { projects, otherWorks } from '../../data/portfolioData';
import { MediaFrame } from '../ui/MediaFrame';

export function Portfolio() {
  const { shouldShow } = useScrollAnimation(3);
  const [viewMode, setViewMode] = useState('grid');
  const [hoveredIndexId, setHoveredIndexId] = useState(projects[0]?.id || null);
  const [expandedProject, setExpandedProject] = useState(null);
  const detailsRef = useRef(null);

  const archiveCount = otherWorks.horizontal.length + otherWorks.vertical.length;

  useEffect(() => {
    if (expandedProject && detailsRef.current) {
      const timer = setTimeout(() => {
        detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [expandedProject]);

  const handleProjectToggle = (projectId) => {
    setExpandedProject((prev) => (prev === projectId ? null : projectId));
  };

  const selectedIndex = useMemo(
    () => projects.findIndex((p) => p.id === expandedProject),
    [expandedProject]
  );
  const selectedProject = selectedIndex !== -1 ? projects[selectedIndex] : null;
  const prevProject =
    selectedIndex !== -1
      ? projects[(selectedIndex - 1 + projects.length) % projects.length]
      : null;
  const nextProject =
    selectedIndex !== -1 ? projects[(selectedIndex + 1) % projects.length] : null;

  const hoveredIndexProject =
    projects.find((p) => p.id === hoveredIndexId) || projects[0];

  return (
    <div className="min-h-full px-5 sm:px-8 lg:px-12 pt-24 pb-20 lg:pt-28 lg:pb-24 max-w-[1440px] mx-auto flex flex-col justify-between">
      <div>
        {/* Bold Header */}
        <div
          className={`pb-8 lg:pb-10 border-b border-bone-rule flex flex-col sm:flex-row sm:items-end justify-between gap-6 transition-press ${
            shouldShow ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          <div>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold uppercase tracking-[-0.04em] text-bone leading-[0.95]">
              Selected{' '}
              <span className="font-serif-editorial italic font-normal lowercase text-vermilion">
                works
              </span>
            </h2>
            <p className="font-meta text-[11px] uppercase tracking-[0.16em] text-bone-muted mt-3">
              03 Brand Case Studies
            </p>
          </div>

          <div
            role="group"
            aria-label="Portfolio view mode"
            className="flex items-center gap-6 font-meta text-[11px] uppercase tracking-[0.16em]"
          >
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`min-h-[44px] py-2 border-b-2 transition-fast cursor-pointer ${
                viewMode === 'grid'
                  ? 'border-vermilion text-bone font-medium'
                  : 'border-transparent text-bone-muted hover:text-bone'
              }`}
            >
              Plates
            </button>
            <button
              type="button"
              onClick={() => setViewMode('index')}
              aria-pressed={viewMode === 'index'}
              className={`min-h-[44px] py-2 border-b-2 transition-fast cursor-pointer ${
                viewMode === 'index'
                  ? 'border-vermilion text-bone font-medium'
                  : 'border-transparent text-bone-muted hover:text-bone'
              }`}
            >
              Index
            </button>
          </div>
        </div>

        {/* Mode A: Bold Dark-Gallery Plates Grid */}
        {viewMode === 'grid' ? (
          <div className="pt-10 lg:pt-12 grid md:grid-cols-3 gap-6 lg:gap-8">
            {projects.map((project, index) => {
              const isSelected = expandedProject === project.id;
              return (
                <article
                  key={project.id}
                  className={`group flex flex-col transition-press ${
                    shouldShow ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: `${Math.min(index * 70, 210)}ms` }}
                >
                  <button
                    type="button"
                    onClick={() => handleProjectToggle(project.id)}
                    aria-expanded={isSelected}
                    aria-controls={isSelected ? `project-detail-${project.id}` : undefined}
                    className="text-left w-full flex flex-col cursor-pointer"
                  >
                    <div className="relative">
                      <MediaFrame
                        src={project.thumbnail}
                        alt={project.thumbnailAlt}
                        aspectClass="aspect-[4/5]"
                        fallbackClass="bg-white/5 text-bone-muted"
                        imgClassName="group-hover:scale-[1.04]"
                      />
                      <span
                        aria-hidden="true"
                        className={`block absolute bottom-0 left-0 right-0 h-[4px] bg-vermilion transition-fast ${
                          isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                        }`}
                      />
                    </div>

                    <div className="pt-4 pb-3 border-b border-bone-rule flex items-baseline justify-between gap-3">
                      <div className="flex items-baseline gap-3 min-w-0">
                        <span className="font-meta text-xs text-vermilion shrink-0">
                          {project.index}
                        </span>
                        <h3 className="font-display text-2xl font-semibold text-bone group-hover:text-vermilion transition-fast truncate">
                          {project.title}
                        </h3>
                      </div>
                      <span className="font-meta text-xs text-bone-muted shrink-0">
                        {project.year}
                      </span>
                    </div>

                    <div className="pt-3 space-y-2">
                      <p className="font-meta text-[10px] uppercase tracking-[0.16em] text-bone-muted">
                        {project.type}
                      </p>
                      <p className="text-sm text-bone/75 leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                      <span className="inline-flex items-center gap-1.5 pt-1 font-meta text-[11px] uppercase tracking-[0.14em] text-vermilion group-hover:text-bone transition-fast">
                        <span>{isSelected ? 'Close Study ↑' : 'Open Case Study →'}</span>
                      </span>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        ) : (
          /* Mode B: High-Contrast Swiss Typographic Index Table */
          <div className="pt-6 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start reveal-in">
            <ul className="lg:col-span-8 divide-y divide-white/15 border-b border-bone-rule">
              {projects.map((project) => {
                const isSelected = expandedProject === project.id;
                return (
                  <li key={project.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setHoveredIndexId(project.id)}
                      onFocus={() => setHoveredIndexId(project.id)}
                      onClick={() => handleProjectToggle(project.id)}
                      aria-expanded={isSelected}
                      className="group w-full py-7 sm:py-9 grid grid-cols-12 gap-4 items-baseline text-left cursor-pointer transition-fast"
                    >
                      <span className="col-span-2 sm:col-span-1 font-meta text-xs text-vermilion">
                        {project.index}
                      </span>
                      <span className="col-span-7 sm:col-span-6 font-display text-3xl sm:text-5xl font-semibold text-bone group-hover:text-vermilion transition-fast">
                        {project.title}
                      </span>
                      <span className="hidden sm:block sm:col-span-3 font-meta text-[11px] uppercase tracking-[0.14em] text-bone-muted">
                        {project.type}
                      </span>
                      <span className="col-span-3 sm:col-span-2 font-meta text-xs text-bone-muted text-right group-hover:text-bone transition-fast">
                        {project.year} →
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="hidden lg:block lg:col-span-4 pt-6">
              <MediaFrame
                src={hoveredIndexProject.thumbnail}
                alt={hoveredIndexProject.thumbnailAlt}
                aspectClass="aspect-[4/5]"
                fallbackClass="bg-white/5 text-bone-muted"
                className="w-full max-w-[320px] ml-auto"
              />
              <p className="mt-3 max-w-[320px] ml-auto text-xs text-bone-muted leading-relaxed">
                {hoveredIndexProject.description}
              </p>
            </div>
          </div>
        )}

        {/* Expanded Case Study Spread */}
        {selectedProject && (
          <div
            ref={detailsRef}
            id={`project-detail-${selectedProject.id}`}
            className="mt-14 pt-12 pb-10 bg-paper text-ink -mx-5 px-5 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12 reveal-in"
          >
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-7">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className="w-full h-auto block"
                />
              </div>

              <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-7">
                <div className="flex items-start justify-between gap-4 pb-6 border-b border-ink-rule">
                  <div>
                    <p className="font-meta text-[11px] uppercase tracking-[0.16em] text-vermilion">
                      {selectedProject.index} / {selectedProject.type} · {selectedProject.year}
                    </p>
                    <h3 className="font-display text-3xl sm:text-4xl font-bold text-ink mt-1.5">
                      {selectedProject.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedProject(null)}
                    aria-label="Close case study"
                    className="min-w-[44px] min-h-[44px] -mt-2 -mr-2 flex items-center justify-end font-meta text-[11px] uppercase tracking-[0.14em] text-ink-muted hover:text-ink transition-fast cursor-pointer"
                  >
                    Close
                  </button>
                </div>

                <p className="text-sm sm:text-base text-ink leading-relaxed">
                  {selectedProject.description}
                </p>

                <div>
                  <h4 className="font-meta text-[10px] uppercase tracking-[0.18em] text-ink-muted mb-2">
                    Overview
                  </h4>
                  {selectedProject.overview.map((text, idx) => (
                    <p key={idx} className="text-sm text-ink-muted leading-relaxed">
                      {text}
                    </p>
                  ))}
                </div>

                <div>
                  <h4 className="font-meta text-[10px] uppercase tracking-[0.18em] text-ink-muted mb-2">
                    Contribution
                  </h4>
                  {selectedProject.contribution.map((text, idx) => (
                    <p key={idx} className="text-sm text-ink-muted leading-relaxed">
                      {text}
                    </p>
                  ))}
                </div>

                <div className="pt-5 border-t border-ink-rule">
                  <h4 className="font-meta text-[10px] uppercase tracking-[0.18em] text-ink-muted mb-2.5">
                    Deliverables
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.deliverables.map((item) => (
                      <span
                        key={item}
                        className="font-meta text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 border border-ink/25 text-ink"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-6 border-t border-ink-rule flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setExpandedProject(prevProject.id)}
                className="min-h-[44px] text-left group cursor-pointer"
              >
                <span className="block font-meta text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  ← Previous Study
                </span>
                <span className="font-display text-lg font-semibold text-ink group-hover:text-vermilion transition-fast">
                  {prevProject.index} — {prevProject.title}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setExpandedProject(nextProject.id)}
                className="min-h-[44px] text-right group cursor-pointer ml-auto"
              >
                <span className="block font-meta text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  Next Study →
                </span>
                <span className="font-display text-lg font-semibold text-ink group-hover:text-vermilion transition-fast">
                  {nextProject.index} — {nextProject.title}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Link to Dedicated /archive Route */}
      <div className="mt-14 pt-8 border-t border-bone-rule flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="font-serif-editorial italic text-xl sm:text-2xl text-bone">
          Looking for more explorations &amp; posters?
        </p>
        <Link
          to="/archive"
          className="min-h-[46px] px-7 inline-flex items-center gap-2 bg-vermilion text-bone font-meta text-xs uppercase tracking-[0.16em] hover:bg-bone hover:text-ink transition-fast self-start sm:self-auto"
        >
          <span>Open Visual Archive ({archiveCount})</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
