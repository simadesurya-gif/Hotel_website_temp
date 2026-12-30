import { getLocale, getTranslations } from 'next-intl/server';
import { Mail, MapPin, MessageCircle, Phone, Star } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { FacebookIcon, InstagramIcon } from '@/components/ui/SocialIcons';
import { getContent } from '@/lib/content';
import { pick, waLink } from '@/lib/utils';
import { Logo } from './Logo';
import { NewsletterForm } from './NewsletterForm';
import { CookiePreferencesLink } from './CookiePreferencesLink';

const EXPLORE_LINKS = [
  { href: '/rooms', key: 'rooms' },
  { href: '/offers', key: 'offers' },
  { href: '/experiences', key: 'experiences' },
  { href: '/dining', key: 'dining' },
  { href: '/events', key: 'events' },
  { href: '/gallery', key: 'gallery' },
] as const;

const INFO_LINKS = [
  { href: '/about', key: 'about' },
  { href: '/journal', key: 'journal' },
  { href: '/reviews', key: 'reviews' },
  { href: '/faq', key: 'faq' },
  { href: '/location', key: 'location' },
  { href: '/contact', key: 'contact' },
] as const;

export async function Footer() {
  const locale = await getLocale();
  const t = await getTranslations('footer');
  const tn = await getTranslations('nav');
  const { settings, legal } = await getContent();
  const year = new Date().getFullYear();
  const fullAddress = `${settings.address.line1}, ${settings.address.line2}, ${settings.address.city}, ${settings.address.region} ${settings.address.postalCode}`;

  return (
    <footer className="bg-forest-deep text-ivory">
      <div className="container-x pt-16 pb-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand + contact */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Aranya Ubud — Home" className="inline-block">
              <Logo tone="light" />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/65">{t('tagline')}</p>

            <ul className="mt-7 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brass-light" aria-hidden />
                <span className="text-ivory/75">{fullAddress}</span>
              </li>
              <li>
                <a href={`tel:${settings.phone.replace(/\s+/g, '')}`} className="flex items-center gap-3 text-ivory/75 transition-colors hover:text-ivory">
                  <Phone className="size-4 shrink-0 text-brass-light" aria-hidden />
                  {settings.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${settings.email}`} className="flex items-center gap-3 text-ivory/75 transition-colors hover:text-ivory">
                  <Mail className="size-4 shrink-0 text-brass-light" aria-hidden />
                  {settings.email}
                </a>
              </li>
            </ul>

            <div className="mt-7 flex items-center gap-3">
              <a
                href={settings.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex size-10 items-center justify-center rounded-full border border-ivory/20 text-ivory/75 transition-colors hover:border-brass-light hover:text-brass-light"
              >
                <InstagramIcon className="size-4" />
              </a>
              <a
                href={settings.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex size-10 items-center justify-center rounded-full border border-ivory/20 text-ivory/75 transition-colors hover:border-brass-light hover:text-brass-light"
              >
                <FacebookIcon className="size-4" />
              </a>
              <a
                href={settings.socials.tripadvisor}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Tripadvisor"
                className="inline-flex size-10 items-center justify-center rounded-full border border-ivory/20 text-ivory/75 transition-colors hover:border-brass-light hover:text-brass-light"
              >
                <Star className="size-4" aria-hidden />
              </a>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-4">
            <div>
              <h2 className="eyebrow text-brass-light">{t('explore')}</h2>
              <ul className="mt-5 space-y-3">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-ivory/70 transition-colors hover:text-ivory">
                      {tn(link.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="eyebrow text-brass-light">{t('information')}</h2>
              <ul className="mt-5 space-y-3">
                {INFO_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-ivory/70 transition-colors hover:text-ivory">
                      {tn(link.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <h2 className="eyebrow text-brass-light">{t('newsletterTitle')}</h2>
            <p className="mt-5 text-sm leading-relaxed text-ivory/65">{t('newsletterText')}</p>
            <div className="mt-5">
              <NewsletterForm />
            </div>
            <a
              href={waLink(settings.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm text-ivory/75 transition-colors hover:text-ivory"
            >
              <MessageCircle className="size-4 text-brass-light" aria-hidden />
              {tn('contactUs')} · WhatsApp
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-5 border-t border-ivory/10 pt-7 text-[0.75rem] text-ivory/50 lg:flex-row lg:items-center lg:justify-between">
          <p>
            {t('rights', { year })} · {settings.legalName}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legal.map((page) => (
              <Link key={page.slug} href={`/legal/${page.slug}`} className="transition-colors hover:text-ivory">
                {pick(page.title, locale)}
              </Link>
            ))}
            <CookiePreferencesLink className="cursor-pointer transition-colors hover:text-ivory" />
            <span className="text-ivory/35">{t('photoCredit')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
