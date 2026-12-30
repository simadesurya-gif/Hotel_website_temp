import Image from 'next/image';
import { getLocale, getTranslations } from 'next-intl/server';
import { ArrowRight, BedDouble, Ruler, Users } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { RoomType } from '@/content/types';
import { Price } from '@/components/ui/Price';
import { cn, pick } from '@/lib/utils';

interface RoomCardProps {
  room: RoomType;
  className?: string;
  priority?: boolean;
}

export async function RoomCard({ room, className, priority = false }: RoomCardProps) {
  const locale = await getLocale();
  const t = await getTranslations('rooms');
  const tc = await getTranslations('common');
  const cover = room.images[0];

  return (
    <article className={cn('group flex h-full flex-col', className)}>
      <Link
        href={`/rooms/${room.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-sand"
        tabIndex={-1}
        aria-hidden
      >
        <Image
          src={cover.src}
          alt={pick(cover.alt, locale)}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/45 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" aria-hidden />
        <span className="absolute top-4 left-4 bg-ivory/92 px-3 py-1.5 text-[0.6rem] font-semibold tracking-[0.18em] text-forest uppercase backdrop-blur">
          {t('upToAdults', { count: room.maxAdults })}
        </span>
      </Link>

      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-[1.7rem] leading-tight font-medium text-forest">
            <Link href={`/rooms/${room.slug}`} className="transition-colors hover:text-brass">
              {pick(room.name, locale)}
            </Link>
          </h3>
        </div>

        <p className="mt-2.5 line-clamp-2 text-[0.88rem] leading-relaxed text-muted">
          {pick(room.shortDescription, locale)}
        </p>

        <ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.75rem] text-forest/70">
          <li className="flex items-center gap-1.5">
            <Ruler className="size-3.5 text-brass" aria-hidden />
            {room.size} {t('sqm')}
          </li>
          <li className="flex items-center gap-1.5">
            <Users className="size-3.5 text-brass" aria-hidden />
            {room.maxAdults + room.maxChildren} {locale === 'id' ? 'tamu' : 'guests'}
          </li>
          <li className="flex items-center gap-1.5">
            <BedDouble className="size-3.5 text-brass" aria-hidden />
            {pick(room.beds, locale).split('+')[0].split(' atau ')[0]}
          </li>
        </ul>

        <div className="mt-auto flex items-end justify-between gap-4 border-t border-forest/10 pt-4">
          <div>
            <p className="text-[0.6rem] font-semibold tracking-[0.2em] text-muted uppercase">{tc('from')}</p>
            <p className="mt-0.5 font-display text-2xl leading-none font-medium text-forest">
              <Price amount={room.priceFrom} />
              <span className="ml-1 font-sans text-[0.68rem] font-normal tracking-wide text-muted">{tc('perNight')}</span>
            </p>
          </div>
          <Link
            href={`/rooms/${room.slug}`}
            className="link-quiet text-[0.68rem] font-semibold tracking-[0.18em] text-forest uppercase"
          >
            {t('details')}
            <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}
