import { cn } from '@/lib/utils';

/** Ikon merek inline (lucide-react tidak lagi menyediakan ikon merek). */

function Svg({ children, className, label }: { children: React.ReactNode; className?: string; label: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
      className={cn('size-4', className)}
    >
      {children}
    </svg>
  );
}

export function InstagramIcon({ className, label }: { className?: string; label?: string }) {
  return (
    <Svg className={className} label={label ?? ''}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function FacebookIcon({ className, label }: { className?: string; label?: string }) {
  return (
    <Svg className={className} label={label ?? ''}>
      <path d="M14.5 21v-7.5h2.6l.5-3.1h-3.1V8.4c0-.9.3-1.6 1.7-1.6h1.6V4.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.3H8.8v3.1h2.6V21" />
    </Svg>
  );
}
