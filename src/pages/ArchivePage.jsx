import { useState, useEffect, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { otherWorks, personalInfo } from '../data/portfolioData';
import { MediaFrame } from '../components/ui/MediaFrame';

export function ArchivePage() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const allGalleryImages = useMemo(
    () => [...otherWorks.horizontal, ...otherWorks.vertical],
    []
  );

  const navigateLightbox = useCallback(
    (direction) => {
      setLightboxIndex((prev) => {
        if (prev === null) return null;
        return (prev + direction + allGalleryImages.length) % allGalleryImages.length;
      });
    },
    [allGalleryImages.length]
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', '#151513');
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        navigateLightbox(1);
      } else if (e.key === 'ArrowLeft') {
        navigateLightbox(-1);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, navigateLightbox]);

  const activeLightboxImage =
    lightboxIndex !== null ? allGalleryImages[lightboxIndex] : null;

  return (
    <div className="min-h-screen bg-gallery-dark text-bone">
      <div aria-hidden="true" className="paper-grain" />

      {/* Minimal Header */}
      <header className="sticky top-0 z-40 bg-gallery-dark/90 backdrop-blur-[2px] border-b border-bone-rule">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="min-h-[44px] inline-flex items-center gap-2 font-meta text-xs uppercase tracking-[0.14em] text-bone hover:text-vermilion transition-fast"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Home</span>
          </Link>

          <Link
            to="/"
            className="font-display text-base font-bold tracking-tight text-bone"
          >
            {personalInfo.wordmark}
          </Link>
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 pb-24">
        {/* Heading */}
        <div className="pb-10 border-b border-bone-rule flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold uppercase tracking-[-0.04em] text-bone leading-[0.95]">
              Visual{' '}
              <span className="font-serif-editorial italic font-normal lowercase text-vermilion">
                archive
              </span>
            </h1>
            <p className="text-sm sm:text-base text-bone-muted mt-4 max-w-xl">
              Selected explorations, posters, layouts, and visual studies crafted by{' '}
              {personalInfo.name}.
            </p>
          </div>
          <p className="font-meta text-[11px] uppercase tracking-[0.16em] text-bone-muted shrink-0">
            {allGalleryImages.length} Plates — Click to inspect
          </p>
        </div>

        {/* Horizontal Plates */}
        <div className="pt-10 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
          {otherWorks.horizontal.map((image, idx) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Inspect ${image.alt}`}
              className="group relative block w-full text-left cursor-pointer"
            >
              <MediaFrame
                src={image.src}
                alt={image.alt}
                aspectClass="aspect-[1480/1080]"
                fallbackClass="bg-white/5 text-bone-muted"
                imgClassName="group-hover:scale-[1.03]"
                loading={idx < 2 ? 'eager' : 'lazy'}
              />
            </button>
          ))}
        </div>

        {/* Vertical Plates */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {otherWorks.vertical.map((image, idx) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setLightboxIndex(otherWorks.horizontal.length + idx)}
              aria-label={`Inspect ${image.alt}`}
              className="group relative block w-full text-left cursor-pointer"
            >
              <MediaFrame
                src={image.src}
                alt={image.alt}
                aspectClass="aspect-[4/5]"
                fallbackClass="bg-white/5 text-bone-muted"
                imgClassName="group-hover:scale-[1.04]"
              />
            </button>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-8 border-t border-bone-rule flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-meta text-[11px] uppercase tracking-[0.14em] text-bone-muted">
        <p>
          © {new Date().getFullYear()} {personalInfo.name} — {personalInfo.location}, IN
        </p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="hover:text-bone transition-fast cursor-pointer"
        >
          Back to top ↑
        </button>
      </footer>

      {/* Darkroom Lightbox */}
      {activeLightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxImage.alt}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 bg-charcoal text-bone flex flex-col justify-between p-5 sm:p-8"
          style={{ zIndex: 'var(--z-modal)' }}
        >
          <div className="flex items-center justify-between gap-4 border-b border-bone-rule pb-4">
            <span className="font-meta text-[11px] uppercase tracking-[0.14em] text-bone-muted">
              Plate {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
              {String(allGalleryImages.length).padStart(2, '0')} —{' '}
              {activeLightboxImage.alt}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="min-w-[44px] min-h-[44px] flex items-center justify-end font-meta text-[11px] uppercase tracking-[0.16em] text-bone hover:text-vermilion transition-fast cursor-pointer"
            >
              Close [Esc]
            </button>
          </div>

          <div
            className="flex-1 flex items-center justify-center my-6 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              key={activeLightboxImage.id}
              src={activeLightboxImage.src}
              alt={activeLightboxImage.alt}
              className="max-w-full max-h-[70vh] object-contain reveal-in"
            />
          </div>

          <div
            className="space-y-4 border-t border-bone-rule pt-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => navigateLightbox(-1)}
                aria-label="Previous plate"
                className="min-h-[44px] font-meta text-xs uppercase tracking-[0.16em] text-bone hover:text-vermilion transition-fast cursor-pointer"
              >
                ← Prev
              </button>

              <div className="hidden lg:flex items-center gap-2 overflow-x-auto">
                {allGalleryImages.map((img, idx) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`View plate ${idx + 1}`}
                    aria-current={idx === lightboxIndex ? 'true' : undefined}
                    className={`flex-shrink-0 w-12 h-9 overflow-hidden transition-fast cursor-pointer ${
                      idx === lightboxIndex
                        ? 'opacity-100 ring-2 ring-vermilion'
                        : 'opacity-35 hover:opacity-80'
                    }`}
                  >
                    <img src={img.src} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => navigateLightbox(1)}
                aria-label="Next plate"
                className="min-h-[44px] font-meta text-xs uppercase tracking-[0.16em] text-bone hover:text-vermilion transition-fast cursor-pointer"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
