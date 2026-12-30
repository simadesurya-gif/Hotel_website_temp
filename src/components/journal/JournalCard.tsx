import Image from 'next/image';
import { getLocale, getTranslations } from 'next-intl/server';
import { ArrowRight, Clock } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { JournalPost } from '@/content/types';
import { formatDate } from '@/lib/currency';
import { cn, pick } from '@/lib/utils';

export async function JournalCard({ post, className, priority }: { post: JournalPost; className?: string; priority?: boolean }) {
  const locale = await getLocale();
  const t = await getTranslations('journal');

  return (
    <article className={cn('group flex h-full flex-col', className)}>
      <Link href={`/journal/${post.slug}`} className="relative block aspect-[16/11] overflow-hidden bg-sand" tabIndex={-1} aria-hidden>
        <Image
          src={post.cover}
          alt={pick(post.coverAlt, locale)}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
        />
      </Link>

      <div className="flex flex-1 flex-col pt-5">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.66rem] font-semibold tracking-[0.16em] text-brass uppercase">
          <span>{pick(post.category, locale)}</span>
          <span className="h-1 w-1 rounded-full bg-brass/50" aria-hidden />
          <span className="text-muted">{formatDate(post.date, locale, { day: 'numeric', month: 'short', year: 'numeric' })}</span>
        </p>
        <h3 className="mt-3 font-display text-[1.65rem] leading-[1.12] font-medium text-forest">
          <Link href={`/journal/${post.slug}`} className="transition-colors hover:text-brass">
            {pick(post.title, locale)}
          </Link>
        </h3>
        <p className="mt-2.5 line-clamp-2 text-[0.88rem] leading-relaxed text-muted">{pick(post.excerpt, locale)}</p>
        <div className="mt-auto flex items-center justify-between gap-4 pt-5">
          <span className="flex items-center gap-1.5 text-[0.72rem] text-muted">
            <Clock className="size-3.5 text-brass" aria-hidden />
            {t('minRead', { count: post.readingTime })}
          </span>
          <Link
            href={`/journal/${post.slug}`}
            className="link-quiet text-[0.66rem] font-semibold tracking-[0.18em] text-forest uppercase"
          >
            {t('readMore')}
            <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}
