import Image from 'next/image';
import { getLocale, getTranslations } from 'next-intl/server';
import { ArrowRight, CalendarClock } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { Offer } from '@/content/types';
import { Price } from '@/components/ui/Price';
import { formatDate } from '@/lib/currency';
import { cn, pick } from '@/lib/utils';

export async function OfferCard({ offer, className, priority }: { offer: Offer; className?: string; priority?: boolean }) {
  const locale = await getLocale();
  const t = await getTranslations('offers');

  return (
    <article className={cn('group flex h-full flex-col bg-[#fffdf9] ring-1 ring-forest/8', className)}>
      <Link href={`/offers/${offer.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-sand" tabIndex={-1} aria-hidden>
        <Image
          src={offer.image}
          alt={pick(offer.imageAlt, locale)}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
        />
        <span className="absolute top-4 left-4 bg-forest px-3 py-1.5 text-[0.6rem] font-semibold tracking-[0.18em] text-ivory uppercase">
          {pick(offer.badge, locale)}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6 lg:p-7">
        <p className="flex items-center gap-2 text-[0.68rem] font-medium tracking-[0.1em] text-muted uppercase">
          <CalendarClock className="size-3.5 text-brass" aria-hidden />
          {t('validUntil')} {formatDate(offer.validUntil, locale, { day: 'numeric', month: 'short', year: 'numeric' })}
        </p>
        <h3 className="mt-3 font-display text-[1.85rem] leading-[1.08] font-medium text-forest">
          <Link href={`/offers/${offer.slug}`} className="transition-colors hover:text-brass">
            {pick(offer.title, locale)}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-[0.88rem] leading-relaxed text-muted">{pick(offer.summary, locale)}</p>

        <div className="mt-auto flex items-end justify-between gap-4 pt-7">
          <div>
            <p className="text-[0.6rem] font-semibold tracking-[0.2em] text-muted uppercase">{t('from')}</p>
            <p className="mt-0.5 font-display text-[1.65rem] leading-none font-medium text-forest">
              <Price amount={offer.priceFrom} />
            </p>
            <p className="mt-1 text-[0.7rem] text-muted">{pick(offer.priceNote, locale)}</p>
          </div>
          <Link
            href={`/offers/${offer.slug}`}
            aria-label={`${pick(offer.title, locale)} — ${t('book')}`}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-forest/20 text-forest transition-all duration-300 group-hover:border-brass group-hover:bg-brass group-hover:text-white"
          >
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}
