import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getContent } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { pick } from '@/lib/utils';
import { PageHero } from '@/components/layout/PageHero';
import { GalleryGrid, type GalleryEntry } from '@/components/gallery/GalleryGrid';
import { CtaBand } from '@/components/layout/CtaBand';

interface PageProps {
  params: Promise<{ locale: string }>;
}

const CATEGORIES = ['resort', 'rooms', 'dining', 'wellness', 'surroundings'] as const;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.gallery' });
  return buildMetadata({
    locale,
    title: t('title'),
    description: t('description'),
    path: '/gallery',
    image: '/images/about.jpg',
  });
}

export default async function GalleryPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('gallery');
  const tc = await getTranslations('common');
  const tn = await getTranslations('nav');
  const { gallery } = await getContent();

  const images: GalleryEntry[] = gallery.map((image) => ({
    src: image.src,
    alt: pick(image.alt, locale),
    category: image.category,
  }));

  const categories = CATEGORIES.map((value) => ({ value, label: t(`cat.${value}`) }));

  return (
    <>
      <PageHero
        kicker={t('kicker')}
        title={t('title')}
        body={t('body')}
        image="/images/about.jpg"
        imageAlt={
          locale === 'id'
            ? 'Pemandangan udara resort Aranya Ubud di antara pepohonan tropis'
            : 'Aerial view of Aranya Ubud among tropical trees'
        }
        breadcrumb={[{ label: tc('home'), href: '/' }, { label: tn('gallery') }]}
      />

      <section className="py-16 lg:py-24">
        <div className="container-x">
          <GalleryGrid
            images={images}
            categories={categories}
            labels={{ all: t('cat.all'), close: tc('close'), prev: tc('previous'), next: tc('next') }}
          />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
