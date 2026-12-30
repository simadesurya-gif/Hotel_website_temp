import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getContent } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { pick } from '@/lib/utils';
import { PageHero } from '@/components/layout/PageHero';
import { CtaBand } from '@/components/layout/CtaBand';
import { OfferCard } from '@/components/offers/OfferCard';
import { Reveal } from '@/components/ui/Reveal';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.offers' });
  return buildMetadata({
    locale,
    title: t('title'),
    description: t('description'),
    path: '/offers',
    image: '/images/offer-romance.jpg',
  });
}

export default async function OffersPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('offers');
  const tc = await getTranslations('common');
  const tn = await getTranslations('nav');
  const { offers } = await getContent();
  const hero = offers[0];

  return (
    <>
      <PageHero
        kicker={t('kicker')}
        title={t('title')}
        body={t('body')}
        image={hero.image}
        imageAlt={pick(hero.imageAlt, locale)}
        breadcrumb={[{ label: tc('home'), href: '/' }, { label: tn('offers') }]}
      />

      <section className="py-20 lg:py-28">
        <div className="container-x">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {offers.map((offer, index) => (
              <Reveal key={offer.slug} delay={index * 100} className="h-full">
                <OfferCard offer={offer} priority={index < 2} />
              </Reveal>
            ))}
          </div>
          <p className="mt-12 max-w-3xl border-t border-forest/10 pt-6 text-xs leading-relaxed text-muted">{t('note')}</p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
