'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ChevronDown, Menu as MenuIcon } from 'lucide-react';
import { Logo } from './Logo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { CurrencySwitcher } from './CurrencySwitcher';
import { MobileMenu } from './MobileMenu';
import { cn } from '@/lib/utils';

const PRIMARY_LINKS = [
  { href: '/rooms', key: 'rooms' },
  { href: '/dining', key: 'dining' },
  { href: '/facilities', key: 'wellness' },
  { href: '/experiences', key: 'experiences' },
  { href: '/offers', key: 'offers' },
  { href: '/gallery', key: 'gallery' },
] as const;

const DISCOVER_LINKS = [
  { href: '/events', key: 'events' },
  { href: '/journal', key: 'journal' },
  { href: '/about', key: 'about' },
  { href: '/reviews', key: 'reviews' },
  { href: '/location', key: 'location' },
  { href: '/faq', key: 'faq' },
  { href: '/contact', key: 'contact' },
] as const;

export function Header() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [discoverOpen, setDiscoverOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const discoverRef = useRef<HTMLDivElement>(null);

  // Tutup menu saat rute berubah (pola "adjust state on prop change" dari React).
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setDiscoverOpen(false);
    setMenuOpen(false);
  }

  const isHome = pathname === '/';
  const transparent = isHome && !scrolled && !menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!discoverOpen) return;
    const onClick = (event: MouseEvent) => {
      if (discoverRef.current && !discoverRef.current.contains(event.target as Node)) {
        setDiscoverOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDiscoverOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [discoverOpen]);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          transparent
            ? 'bg-gradient-to-b from-forest-deep/75 via-forest-deep/25 to-transparent py-5 text-ivory'
            : 'bg-ivory/95 py-3 text-forest shadow-[0_1px_0_rgba(29,53,41,0.09)] backdrop-blur-md',
        )}
      >
        <div className="container-x flex items-center justify-between gap-6">
          <Link href="/" aria-label="Aranya Ubud — Home" className="shrink-0">
            <Logo tone={transparent ? 'light' : 'dark'} />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-6 xl:flex">
            {PRIMARY_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'link-quiet text-[0.7rem] font-semibold tracking-[0.16em] uppercase transition-colors',
                  pathname.startsWith(link.href)
                    ? transparent
                      ? 'text-ivory'
                      : 'text-forest'
                    : transparent
                      ? 'text-ivory/80 hover:text-ivory'
                      : 'text-forest/70 hover:text-forest',
                )}
              >
                {t(link.key)}
              </Link>
            ))}

            <div
              ref={discoverRef}
              className="relative"
              onMouseEnter={() => setDiscoverOpen(true)}
              onMouseLeave={() => setDiscoverOpen(false)}
            >
              <button
                type="button"
                aria-expanded={discoverOpen}
                aria-haspopup="true"
                onClick={() => setDiscoverOpen((open) => !open)}
                className={cn(
                  'flex cursor-pointer items-center gap-1 text-[0.7rem] font-semibold tracking-[0.16em] uppercase transition-colors',
                  transparent ? 'text-ivory/80 hover:text-ivory' : 'text-forest/70 hover:text-forest',
                )}
              >
                {t('information')}
                <ChevronDown className={cn('size-3.5 transition-transform', discoverOpen && 'rotate-180')} aria-hidden />
              </button>
              {discoverOpen && (
                <div className="absolute top-full right-0 pt-5">
                  <ul className="min-w-60 border border-forest/10 bg-ivory p-2 text-forest shadow-[0_24px_60px_-20px_rgba(18,36,27,0.35)]">
                    {DISCOVER_LINKS.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="flex items-center justify-between px-4 py-2.5 text-[0.82rem] text-forest/80 transition-colors hover:bg-cream hover:text-forest"
                        >
                          {t(link.key)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-4 lg:flex">
              <LanguageSwitcher tone={transparent ? 'light' : 'dark'} />
              <span className={cn('h-3 w-px', transparent ? 'bg-ivory/25' : 'bg-forest/20')} aria-hidden />
              <CurrencySwitcher tone={transparent ? 'light' : 'dark'} />
            </div>

            <Link
              href="/booking"
              className={cn(
                'btn hidden !px-5 !py-3 text-[0.68rem] sm:inline-flex',
                transparent ? 'btn-primary' : 'btn-dark',
              )}
            >
              {t('bookNow')}
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t('openMenu')}
              className={cn(
                'inline-flex cursor-pointer items-center justify-center p-2 xl:hidden',
                transparent ? 'text-ivory' : 'text-forest',
              )}
            >
              <MenuIcon className="size-6" strokeWidth={1.5} aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
