'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Maximize2 } from 'lucide-react';
import { Lightbox, type LightboxImage } from '@/components/gallery/Lightbox';
import { cn } from '@/lib/utils';

interface RoomGalleryProps {
  images: LightboxImage[];
  labels: { close: string; prev: string; next: string; viewGallery: string };
}

export function RoomGallery({ images, labels }: RoomGalleryProps) {
  const [index, setIndex] = useState<number | null>(null);
  const shown = images.slice(0, 3);

  return (
    <>
      <div className="grid gap-3 md:h-[520px] md:grid-cols-3 md:grid-rows-2 lg:h-[600px]">
        {shown.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`${img.alt} — ${labels.viewGallery}`}
            className={cn(
              'group relative cursor-zoom-in overflow-hidden bg-sand',
              i === 0 ? 'aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto' : 'aspect-[4/3] md:aspect-auto',
            )}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              priority={i === 0}
              sizes={i === 0 ? '(min-width: 768px) 66vw, 100vw' : '(min-width: 768px) 33vw, 100vw'}
              className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
            />
            {i === 0 && (
              <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 bg-ivory/92 px-4 py-2.5 text-[0.66rem] font-semibold tracking-[0.16em] text-forest uppercase backdrop-blur transition-colors group-hover:bg-ivory">
                <Maximize2 className="size-3.5" aria-hidden />
                {labels.viewGallery} · {images.length}
              </span>
            )}
          </button>
        ))}
      </div>

      <Lightbox
        images={images}
        index={index}
        setIndex={setIndex}
        labels={{ close: labels.close, prev: labels.prev, next: labels.next }}
      />
    </>
  );
}
