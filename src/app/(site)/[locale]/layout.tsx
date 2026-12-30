import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { routing } from '@/i18n/routing';
import { CurrencyProvider } from '@/components/providers/CurrencyProvider';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CookieConsent } from '@/components/layout/CookieConsent';
import { Analytics } from '@/components/analytics/Analytics';
import { JsonLd } from '@/components/seo/JsonLd';
import { getContent } from '@/lib/content';
import { hotelJsonLd, siteUrl, websiteJsonLd } from '@/lib/seo';
import '../../globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: t('home.title'),
      template: t('titleTemplate'),
    },
    description: t('home.description'),
    applicationName: t('siteName'),
    authors: [{ name: 'Aranya Ubud' }],
    formatDetection: { telephone: true, address: true, email: true },
    openGraph: {
      type: 'website',
      siteName: t('siteName'),
      locale: locale === 'id' ? 'id_ID' : 'en_US',
    },
    twitter: { card: 'summary_large_image' },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
  };
}

export default async function SiteLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const [t, content] = await Promise.all([getTranslations('common'), getContent()]);

  return (
    <html lang={locale} className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="flex min-h-screen flex-col overflow-x-hidden bg-ivory font-sans text-ink antialiased">
        <NextIntlClientProvider>
          <CurrencyProvider>
            <a
              href="#main-content"
              className="sr-only z-[100] bg-forest px-5 py-3 text-xs font-semibold tracking-[0.16em] text-ivory uppercase focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
            >
              {t('skipToContent')}
            </a>
            <Header />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <CookieConsent />
          </CurrencyProvider>
        </NextIntlClientProvider>
        <Analytics />
        <JsonLd data={hotelJsonLd(content, locale)} />
        <JsonLd data={websiteJsonLd(locale)} />
      </body>
    </html>
  );
}
