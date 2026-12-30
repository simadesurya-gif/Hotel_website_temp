'use client';

import { useTranslations } from 'next-intl';
import { currencies, CURRENCY_LABELS, type CurrencyCode } from '@/lib/currency';
import { useCurrency } from '@/components/providers/CurrencyProvider';
import { cn } from '@/lib/utils';

export function CurrencySwitcher({ className, tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  const t = useTranslations('switcher');
  const { currency, setCurrency } = useCurrency();

  return (
    <label className={cn('inline-flex items-center gap-1', className)}>
      <span className="sr-only">{t('currency')}</span>
      <select
        value={currency}
        onChange={(event) => setCurrency(event.target.value as CurrencyCode)}
        aria-label={t('currency')}
        className={cn(
          'cursor-pointer appearance-none rounded-none border-0 bg-transparent py-1 pr-4 text-[0.68rem] font-semibold tracking-[0.18em] uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass',
          tone === 'light' ? 'text-ivory/85 hover:text-ivory' : 'text-forest/80 hover:text-forest',
        )}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='currentColor' stroke-width='1.4'/%3E%3C/svg%3E\")",
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 2px center',
        }}
      >
        {currencies.map((code) => (
          <option key={code} value={code} title={CURRENCY_LABELS[code]} className="text-ink">
            {code}
          </option>
        ))}
      </select>
    </label>
  );
}
