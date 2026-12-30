import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  body?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  kicker,
  title,
  body,
  align = 'left',
  tone = 'dark',
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <div className={cn(align === 'center' && 'mx-auto max-w-3xl text-center', className)}>
      {kicker && (
        <p className={cn('eyebrow flex items-center gap-3', align === 'center' && 'justify-center', tone === 'light' ? 'text-brass-light' : 'text-brass')}>
          <span className={cn('inline-block h-px w-8', tone === 'light' ? 'bg-brass-light/70' : 'bg-brass/70')} aria-hidden />
          {kicker}
        </p>
      )}
      <h2
        className={cn(
          'mt-4 font-display text-4xl leading-[1.05] font-medium text-balance sm:text-5xl lg:text-[3.4rem]',
          tone === 'light' ? 'text-ivory' : 'text-forest',
          titleClassName,
        )}
      >
        {title}
      </h2>
      {body && (
        <p className={cn('mt-5 max-w-2xl text-[0.95rem] leading-relaxed', align === 'center' && 'mx-auto', tone === 'light' ? 'text-ivory/70' : 'text-muted')}>
          {body}
        </p>
      )}
    </div>
  );
}
