import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getContent } from '@/lib/content';
import { buildMetadata, breadcrumbJsonLd } from '@/lib/seo';
import { pick } from '@/lib/utils';
import { PageHero } from '@/components/layout/PageHero';
import { CtaBand } from '@/components/layout/CtaBand';
import { RoomCard } from '@/components/rooms/RoomCard';
import { Reveal } from '@/components/ui/Reveal';
import { JsonLd } from '@/components/seo/JsonLd';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.rooms' });
  return buildMetadata({
    locale,
    title: t('title'),
    description: t('description'),
    path: '/rooms',
    image: '/images/room-jungle-suite-1.jpg',
  });
}

export default async function RoomsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('rooms');
  const tc = await getTranslations('common');
  const { rooms } = await getContent();
  const hero = rooms[0].images[0];

  const crumbs = [
    { name: tc('home'), path: '/' },
    { name: t('breadcrumb'), path: '/rooms' },
  ];

  return (
    <>
      <PageHero
        kicker={t('kicker')}
        title={t('title')}
        body={t('body')}
        image={hero.src}
        imageAlt={pick(hero.alt, locale)}
        breadcrumb={[
          { label: tc('home'), href: '/' },
          { label: t('breadcrumb') },
        ]}
      />

      <section className="py-20 lg:py-28">
        <div className="container-x">
          <div className="grid gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-x-14 lg:gap-y-20">
            {rooms.map((room, index) => (
              <Reveal key={room.slug} delay={(index % 2) * 100}>
                <RoomCard room={room} priority={index < 2} />
              </Reveal>
            ))}
          </div>
          <p className="mt-14 max-w-3xl border-t border-forest/10 pt-6 text-xs leading-relaxed text-muted">
            {t('note')} {tc('priceNote')}
          </p>
        </div>
      </section>

      <CtaBand />
      <JsonLd data={breadcrumbJsonLd(crumbs, locale)} />
    </>
  );
}
