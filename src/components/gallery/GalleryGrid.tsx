'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { Maximize2 } from 'lucide-react';
import { Lightbox } from './Lightbox';
import { cn } from '@/lib/utils';

export interface GalleryEntry {
  src: string;
  alt: string;
  category: string;
}

interface GalleryGridProps {
  images: GalleryEntry[];
  categories: { value: string; label: string }[];
  labels: { all: string; close: string; prev: string; next: string };
}

export function GalleryGrid({ images, categories, labels }: GalleryGridProps) {
  const [active, setActive] = useState('all');
  const [index, setIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (active === 'all' ? images : images.filter((img) => img.category === active)),
    [active, images],
  );

  const filterButtons = [{ value: 'all', label: labels.all }, ...categories];

  return (
    <div>
      <div className="no-scrollbar -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Gallery filters">
        {filterButtons.map((cat) => (
          <button
            key={cat.value}
            type="button"
            onClick={() => {
              setActive(cat.value);
              setIndex(null);
            }}
            aria-pressed={active === cat.value}
            className={cn(
              'shrink-0 cursor-pointer border px-4 py-2 text-[0.68rem] font-semibold tracking-[0.16em] uppercase transition-colors',
              active === cat.value
                ? 'border-forest bg-forest text-ivory'
                : 'border-forest/15 text-forest/70 hover:border-forest/40 hover:text-forest',
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {filtered.map((img, i) => (
          <button
            key={`${img.src}-${i}`}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={img.alt}
            className="group relative mb-5 block w-full cursor-zoom-in overflow-hidden bg-sand break-inside-avoid"
          >
            <div
              className={cn(
                'relative w-full',
                i % 5 === 0 ? 'aspect-[4/5]' : i % 3 === 0 ? 'aspect-[3/4]' : 'aspect-[4/3]',
              )}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
                className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.06]"
              />
            </div>
            <div
              className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-forest-deep/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              aria-hidden
            />
            <span className="absolute top-4 right-4 inline-flex size-9 translate-y-1 items-center justify-center rounded-full bg-ivory/90 text-forest opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <Maximize2 className="size-4" aria-hidden />
            </span>
            <span className="absolute right-4 bottom-4 left-4 line-clamp-2 translate-y-2 text-left text-[0.78rem] leading-snug text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              {img.alt}
            </span>
          </button>
        ))}
      </div>

      <Lightbox
        images={filtered}
        index={index}
        setIndex={setIndex}
        labels={{ close: labels.close, prev: labels.prev, next: labels.next }}
      />
    </div>
  );
}
