import { ChevronRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items, tone = 'light' }: { items: Crumb[]; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark';
  return (
    <nav aria-label="Breadcrumb">
      <ol
        className={cn(
          'flex flex-wrap items-center gap-2 text-[0.7rem] font-medium tracking-[0.14em] uppercase',
          dark ? 'text-forest/55' : 'text-ivory/60',
        )}
      >
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {index > 0 && <ChevronRight className={cn('size-3', dark ? 'text-forest/30' : 'text-ivory/35')} aria-hidden />}
              {item.href && !last ? (
                <Link href={item.href} className={cn('transition-colors', dark ? 'hover:text-forest' : 'hover:text-ivory')}>
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={last ? 'page' : undefined}
                  className={last ? (dark ? 'text-forest' : 'text-ivory/90') : undefined}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
