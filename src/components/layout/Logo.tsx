import { cn } from '@/lib/utils';

export function Logo({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  return (
    <span className={cn('flex flex-col items-start leading-none', className)}>
      <span
        className={cn(
          'font-display text-[1.65rem] font-semibold tracking-[0.28em] uppercase transition-colors',
          tone === 'light' ? 'text-ivory' : 'text-forest',
        )}
      >
        Aranya
      </span>
      <span
        className={cn(
          'mt-1 pl-0.5 text-[0.56rem] font-semibold tracking-[0.42em] uppercase',
          tone === 'light' ? 'text-ivory/70' : 'text-muted',
        )}
      >
        Ubud · Bali
      </span>
    </span>
  );
}
