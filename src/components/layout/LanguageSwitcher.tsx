'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { cn } from '@/lib/utils';

export function LanguageSwitcher({ className, tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  function switchTo(nextLocale: string) {
    if (nextLocale === locale) return;
    const search = typeof window !== 'undefined' ? window.location.search : '';
    router.replace(`${pathname}${search}`, { locale: nextLocale });
  }

  return (
    <div
      role="group"
      aria-label="Language"
      className={cn('inline-flex items-center gap-1 text-[0.68rem] font-semibold tracking-[0.18em] uppercase', className)}
    >
      {routing.locales.map((l, index) => (
        <span key={l} className="inline-flex items-center gap-1">
          {index > 0 && <span className={tone === 'light' ? 'text-ivory/35' : 'text-forest/30'}>/</span>}
          <button
            type="button"
            onClick={() => switchTo(l)}
            aria-current={l === locale ? 'true' : undefined}
            className={cn(
              'cursor-pointer py-1 uppercase transition-colors',
              l === locale
                ? tone === 'light'
                  ? 'text-ivory'
                  : 'text-forest'
                : tone === 'light'
                  ? 'text-ivory/60 hover:text-ivory'
                  : 'text-forest/50 hover:text-forest',
            )}
          >
            {l}
          </button>
        </span>
      ))}
    </div>
  );
}
