import type { Metadata } from 'next';
import { Suspense } from 'react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Check } from 'lucide-react';
import { getContent } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { pick, toISODate } from '@/lib/utils';
import { PageHero } from '@/components/layout/PageHero';
import { BookingWidget, type BookingRoomOption } from '@/components/booking/BookingWidget';

interface PageProps {
  params: Promise<{ locale: string }>;
}

// Halaman booking dirender dinamis agar tanggal "hari ini" selalu akurat.
export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.booking' });
  return buildMetadata({
    locale,
    title: t('title'),
    description: t('description'),
    path: '/booking',
    image: '/images/hero-2.jpg',
  });
}

function WidgetSkeleton() {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]" aria-hidden>
      <div className="space-y-4">
        <div className="h-10 w-56 animate-pulse bg-cream" />
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="h-11 animate-pulse bg-cream" />
          <div className="h-11 animate-pulse bg-cream" />
        </div>
        <div className="h-28 animate-pulse bg-cream" />
        <div className="h-28 animate-pulse bg-cream" />
      </div>
      <div className="h-96 animate-pulse bg-forest/10" />
    </div>
  );
}

export default async function BookingPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('booking');
  const tc = await getTranslations('common');
  const { rooms, settings } = await getContent();

  const roomOptions: BookingRoomOption[] = rooms.map((room) => ({
    slug: room.slug,
    name: pick(room.name, locale),
    priceFrom: room.priceFrom,
    image: room.images[0].src,
    size: room.size,
  }));

  const engineUrl = process.env.NEXT_PUBLIC_BOOKING_ENGINE_URL?.trim() || null;
  const today = toISODate(new Date());

  return (
    <>
      <PageHero
        kicker={t('pageKicker')}
        title={t('pageTitle')}
        body={t('pageBody')}
        image="/images/hero-2.jpg"
        imageAlt={
          locale === 'id'
            ? 'Pemandangan udara Aranya Ubud di antara sawah Tegallalang'
            : 'Aerial view of Aranya Ubud among the Tegallalang rice terraces'
        }
        position="center 60%"
        breadcrumb={[
          { label: tc('home'), href: '/' },
          { label: tc('bookNow') },
        ]}
      />

      <section className="py-16 lg:py-24">
        <div className="container-x">
          <Suspense fallback={<WidgetSkeleton />}>
            <BookingWidget engineUrl={engineUrl} rooms={roomOptions} whatsapp={settings.whatsapp} today={today} />
          </Suspense>
        </div>
      </section>

      <section className="border-t border-forest/10 bg-[#f1eadc] py-16 lg:py-20">
        <div className="container-x">
          <h2 className="text-center font-display text-3xl leading-none font-medium text-forest lg:text-4xl">
            {t('whyDirectTitle')}
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[t('whyDirect1'), t('whyDirect2'), t('whyDirect3'), t('whyDirect4')].map((line) => (
              <li key={line} className="flex items-start gap-3 border-t border-forest/15 pt-5 text-[0.88rem] leading-relaxed text-forest/80">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brass text-white">
                  <Check className="size-3" strokeWidth={2.5} aria-hidden />
                </span>
                {line}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
