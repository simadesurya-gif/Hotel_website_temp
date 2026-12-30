'use client';

import { useCurrency } from '@/components/providers/CurrencyProvider';

/** Menampilkan harga dasar IDR dalam mata uang yang dipilih tamu. */
export function Price({
  amount,
  className,
  compact,
}: {
  amount: number;
  className?: string;
  compact?: boolean;
}) {
  const { format } = useCurrency();
  return (
    <span className={className} suppressHydrationWarning>
      {format(amount, { compact })}
    </span>
  );
}
