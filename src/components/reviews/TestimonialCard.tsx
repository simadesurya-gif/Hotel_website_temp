import { getLocale, getTranslations } from 'next-intl/server';
import { Quote, Star } from 'lucide-react';
import type { Testimonial } from '@/content/types';
import { pick } from '@/lib/utils';

export async function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const locale = await getLocale();
  const t = await getTranslations('reviews');

  return (
    <figure className="flex h-full flex-col bg-[#fffdf9] p-7 ring-1 ring-forest/8 lg:p-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1" aria-label={`${testimonial.rating} / 5`}>
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              className={index < testimonial.rating ? 'size-3.5 fill-brass text-brass' : 'size-3.5 text-forest/20'}
              aria-hidden
            />
          ))}
        </div>
        <Quote className="size-7 text-brass/35" aria-hidden />
      </div>

      <blockquote className="mt-5 flex-1">
        <p className="font-display text-[1.3rem] leading-[1.45] text-forest/90">“{pick(testimonial.quote, locale)}”</p>
      </blockquote>

      <figcaption className="mt-6 flex items-center justify-between gap-4 border-t border-forest/10 pt-5">
        <div>
          <p className="text-sm font-semibold text-forest">{testimonial.name}</p>
          <p className="mt-0.5 text-xs text-muted">
            {pick(testimonial.origin, locale)} · {testimonial.source}
          </p>
        </div>
        <span className="hidden text-[0.6rem] font-semibold tracking-[0.16em] text-moss uppercase sm:inline">
          {t('verified')}
        </span>
      </figcaption>
    </figure>
  );
}
