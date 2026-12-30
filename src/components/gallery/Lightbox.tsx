'use client';

import { useCallback, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface LightboxImage {
  src: string;
  alt: string;
}

interface LightboxProps {
  images: LightboxImage[];
  index: number | null;
  setIndex: (index: number | null) => void;
  labels: { close: string; prev: string; next: string };
}

export function Lightbox({ images, index, setIndex, labels }: LightboxProps) {
  const go = useCallback(
    (delta: number) => {
      if (index === null) return;
      setIndex((index + delta + images.length) % images.length);
    },
    [index, images.length, setIndex],
  );

  useEffect(() => {
    if (index === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIndex(null);
      if (event.key === 'ArrowLeft') go(-1);
      if (event.key === 'ArrowRight') go(1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [index, go, setIndex]);

  if (index === null) return null;
  const current = images[index];
  if (!current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.alt}
      className="animate-fade-in fixed inset-0 z-[100] flex flex-col bg-forest-deep/96 backdrop-blur-sm"
    >
      <div className="flex items-center justify-between px-5 py-4 text-ivory sm:px-8">
        <span className="text-[0.72rem] font-semibold tracking-[0.2em] text-ivory/70">
          {index + 1} / {images.length}
        </span>
        <button
          type="button"
          onClick={() => setIndex(null)}
          aria-label={labels.close}
          className="inline-flex cursor-pointer items-center justify-center rounded-full border border-ivory/25 p-2.5 text-ivory transition-colors hover:border-brass-light hover:text-brass-light"
        >
          <X className="size-5" strokeWidth={1.5} aria-hidden />
        </button>
      </div>

      <div className="relative flex-1" onClick={() => setIndex(null)}>
        <div className="pointer-events-none absolute inset-4 sm:inset-8 lg:inset-x-24">
          <Image
            key={current.src}
            src={current.src}
            alt={current.alt}
            fill
            sizes="100vw"
            className="animate-fade-in object-contain"
          />
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label={labels.prev}
          className="inline-flex cursor-pointer items-center justify-center rounded-full border border-ivory/25 p-3 text-ivory transition-colors hover:border-brass-light hover:text-brass-light"
        >
          <ChevronLeft className="size-5" aria-hidden />
        </button>
        <p className="max-w-xl text-center text-[0.8rem] leading-snug text-ivory/70">{current.alt}</p>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label={labels.next}
          className="inline-flex cursor-pointer items-center justify-center rounded-full border border-ivory/25 p-3 text-ivory transition-colors hover:border-brass-light hover:text-brass-light"
        >
          <ChevronRight className="size-5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
