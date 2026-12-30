import { useState } from 'react';

export function MediaFrame({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  fallbackClass = 'bg-paper-alt text-ink-muted',
  loading = 'lazy',
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden ${aspectClass} ${className}`}>
      {hasError ? (
        <div
          className={`absolute inset-0 flex items-center justify-center p-6 text-center ${fallbackClass}`}
        >
          <span className="font-meta text-[11px] uppercase tracking-[0.14em]">
            {alt || 'Plate unavailable'}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover transition-press ${imgClassName}`}
        />
      )}
    </div>
  );
}
