import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { getContent } from '@/lib/content';
import { buildMetadata, breadcrumbJsonLd, roomJsonLd } from '@/lib/seo';
import { pick, pickList } from '@/lib/utils';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { RoomGallery } from '@/components/rooms/RoomGallery';
import { RoomCard } from '@/components/rooms/RoomCard';
import { Price } from '@/components/ui/Price';
import { AmenityIcon } from '@/components/ui/AmenityIcon';
import { Reveal } from '@/components/ui/Reveal';
import { CtaBand } from '@/components/layout/CtaBand';
import { JsonLd } from '@/components/seo/JsonLd';
import { routing } from '@/i18n/routing';

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const { rooms } = await getContent();
  return routing.locales.flatMap((locale) => rooms.map((room) => ({ locale, slug: room.slug })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const { rooms } = await getContent();
  const room = rooms.find((item) => item.slug === slug);
  if (!room) return {};
  return buildMetadata({
    locale,
    title: pick(room.name, locale),
    description: pick(room.shortDescription, locale),
    path: `/rooms/${room.slug}`,
    image: room.images[0].src,
  });
}

export default async function RoomDetailPage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const { rooms } = await getContent();
  const room = rooms.find((item) => item.slug === slug);
  if (!room) notFound();

  const t = await getTranslations('rooms');
  const tb = await getTranslations('booking');
  const tc = await getTranslations('common');
  const description = pick(room.description, locale).split(/\n\s*\n/).filter(Boolean);
  const otherRooms = rooms.filter((item) => item.slug !== room.slug).slice(0, 3);

  const crumbs = [
    { name: tc('home'), path: '/' },
    { name: t('breadcrumb'), path: '/rooms' },
    { name: pick(room.name, locale), path: `/rooms/${room.slug}` },
  ];

  return (
    <>
      <section className="bg-ivory pt-28 pb-8 lg:pt-36">
        <div className="container-x">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: tc('home'), href: '/' },
              { label: t('breadcrumb'), href: '/rooms' },
              { label: pick(room.name, locale) },
            ]}
          />
          <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h1 className="font-display text-[clamp(2.6rem,5.6vw,4.6rem)] leading-[0.98] font-medium text-forest text-balance">
                {pick(room.name, locale)}
              </h1>
              <p className="mt-4 max-w-2xl text-[0.96rem] leading-relaxed text-muted">
                {pick(room.shortDescription, locale)}
              </p>
            </div>
            <div className="flex shrink-0 items-end gap-6">
              <div>
                <p className="text-[0.6rem] font-semibold tracking-[0.2em] text-muted uppercase">{tc('from')}</p>
                <p className="mt-1 font-display text-3xl leading-none font-medium text-forest">
                  <Price amount={room.priceFrom} />
                  <span className="ml-1.5 font-sans text-[0.68rem] font-normal tracking-wide text-muted">{tc('perNight')}</span>
                </p>
              </div>
              <Link href={`/booking?room=${room.slug}`} className="btn btn-primary hidden sm:inline-flex">
                {t('bookThisRoom')}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 lg:pb-24" aria-label={t('gallery')}>
        <div className="container-x">
          <RoomGallery
            images={room.images.map((image) => ({ src: image.src, alt: pick(image.alt, locale) }))}
            labels={{ close: tc('close'), prev: tc('previous'), next: tc('next'), viewGallery: t('gallery') }}
          />
        </div>
      </section>

      <section className="pb-24 lg:pb-32">
        <div className="container-x grid items-start gap-14 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-20">
          <div>
            <div className="space-y-5 text-[0.98rem] leading-[1.9] text-muted">
              {description.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {room.highlights.length > 0 && (
              <div className="mt-12 border-t border-forest/10 pt-10">
                <h2 className="font-display text-3xl leading-none font-medium text-forest">{t('highlights')}</h2>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {pickList(room.highlights, locale).map((highlight) => (
                    <li key={highlight} className="flex items-start gap-3 text-[0.9rem] leading-relaxed text-forest/85">
                      <span className="mt-1.5 inline-block size-1.5 shrink-0 rotate-45 bg-brass" aria-hidden />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-12 border-t border-forest/10 pt-10">
              <h2 className="font-display text-3xl leading-none font-medium text-forest">{t('allAmenities')}</h2>
              <ul className="mt-7 grid gap-x-8 gap-y-5 sm:grid-cols-2 xl:grid-cols-3">
                {room.amenities.map((amenity) => (
                  <li key={pick(amenity.label, locale)} className="flex items-center gap-3 text-[0.88rem] text-forest/85">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-cream text-forest">
                      <AmenityIcon name={amenity.icon} className="size-[1.05rem]" />
                    </span>
                    {pick(amenity.label, locale)}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sticky booking card */}
          <aside className="bg-forest p-7 text-ivory lg:sticky lg:top-28 lg:p-8">
            <p className="eyebrow text-brass-light">{tc('from')}</p>
            <p className="mt-3 font-display text-[2.6rem] leading-none font-medium">
              <Price amount={room.priceFrom} />
              <span className="ml-2 font-sans text-[0.72rem] font-normal tracking-wide text-ivory/55">{tc('perNight')}</span>
            </p>

            <dl className="mt-7 space-y-4 border-t border-ivory/12 pt-6 text-sm">
              <div className="flex items-start justify-between gap-4">
                <dt className="text-ivory/55">{t('size')}</dt>
                <dd className="text-right font-medium">
                  {room.size} {t('sqm')}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-ivory/55">{t('capacity')}</dt>
                <dd className="text-right font-medium">
                  {t('upToAdults', { count: room.maxAdults })}
                  <br />
                  <span className="font-normal text-ivory/65">{t('upToChildren', { count: room.maxChildren })}</span>
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-ivory/55">{t('beds')}</dt>
                <dd className="text-right font-medium">{pick(room.beds, locale)}</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-ivory/55">{t('view')}</dt>
                <dd className="text-right font-medium">{pick(room.view, locale)}</dd>
              </div>
            </dl>

            <Link href={`/booking?room=${room.slug}`} className="btn btn-primary mt-8 w-full">
              {t('bookThisRoom')}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <p className="mt-4 text-[0.72rem] leading-relaxed text-ivory/55">{tb('requestNote')}</p>
          </aside>
        </div>
      </section>

      {otherRooms.length > 0 && (
        <section className="bg-[#f1eadc] py-20 lg:py-28">
          <div className="container-x">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="font-display text-4xl leading-none font-medium text-forest lg:text-5xl">{t('otherRooms')}</h2>
              <Link href="/rooms" className="link-quiet self-start text-[0.68rem] font-semibold tracking-[0.2em] text-forest uppercase sm:self-auto">
                {tc('viewAll')}
                <ArrowRight className="size-3.5" aria-hidden />
              </Link>
            </div>
            <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {otherRooms.map((item, index) => (
                <Reveal key={item.slug} delay={index * 100}>
                  <RoomCard room={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />

      <JsonLd data={roomJsonLd(room, locale)} />
      <JsonLd data={breadcrumbJsonLd(crumbs, locale)} />
    </>
  );
}
