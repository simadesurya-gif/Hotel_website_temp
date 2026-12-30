'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { ArrowUpRight, X } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Logo } from './Logo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { CurrencySwitcher } from './CurrencySwitcher';
import { cn } from '@/lib/utils';

const MENU_LINKS = [
  { href: '/rooms', key: 'rooms' },
  { href: '/dining', key: 'dining' },
  { href: '/facilities', key: 'wellness' },
  { href: '/experiences', key: 'experiences' },
  { href: '/offers', key: 'offers' },
  { href: '/events', key: 'events' },
  { href: '/gallery', key: 'gallery' },
  { href: '/journal', key: 'journal' },
  { href: '/about', key: 'about' },
  { href: '/reviews', key: 'reviews' },
  { href: '/location', key: 'location' },
  { href: '/faq', key: 'faq' },
  { href: '/contact', key: 'contact' },
] as const;

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const t = useTranslations('nav');

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label={t('menu')}
      className={cn(
        'fixed inset-0 z-[70] flex flex-col bg-forest-deep text-ivory transition-all duration-500 xl:hidden',
        open ? 'pointer-events-auto visible opacity-100' : 'pointer-events-none invisible opacity-0',
      )}
    >
      <div className="container-x flex items-center justify-between py-5">
        <Link href="/" onClick={onClose} aria-label="Aranya Ubud — Home">
          <Logo tone="light" />
        </Link>
        <button
          type="button"
          onClick={onClose}
          aria-label={t('closeMenu')}
          className="cursor-pointer p-2 text-ivory/80 transition-colors hover:text-ivory"
        >
          <X className="size-6" strokeWidth={1.5} aria-hidden />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <nav aria-label="Mobile" className="container-x pb-8">
          <ul className="divide-y divide-ivory/10 border-y border-ivory/10">
            {MENU_LINKS.map((link, index) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="group flex items-center justify-between py-4"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="w-6 text-[0.62rem] font-semibold tracking-[0.2em] text-brass-light/70">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-[1.7rem] leading-none font-medium transition-transform duration-300 group-hover:translate-x-1">
                      {t(link.key)}
                    </span>
                  </span>
                  <ArrowUpRight className="size-4 text-ivory/40 transition-colors group-hover:text-brass-light" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-5">
              <LanguageSwitcher tone="light" />
              <span className="h-3 w-px bg-ivory/20" aria-hidden />
              <CurrencySwitcher tone="light" />
            </div>
            <Link href="/booking" onClick={onClose} className="btn btn-primary">
              {t('bookNow')}
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}
