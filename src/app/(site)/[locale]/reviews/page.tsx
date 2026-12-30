import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight, Star } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { getContent } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { CtaBand } from '@/components/layout/CtaBand';
import { TestimonialCard } from '@/components/reviews/TestimonialCard';
import { Reveal } from '@/components/ui/Reveal';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.reviews' });
  return buildMetadata({
    locale,
    title: t('title'),
    description: t('description'),
    path: '/reviews',
    image: '/images/room-jungle-suite-1.jpg',
  });
}

export default async function ReviewsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('reviews');
  const tc = await getTranslations('common');
  const tn = await getTranslations('nav');
  const { testimonials } = await getContent();

  return (
    <>
      <PageHero
        kicker={t('kicker')}
        title={t('title')}
        body={t('body')}
        image="/images/room-jungle-suite-1.jpg"
        imageAlt={
          locale === 'id'
            ? 'Suite hutan Aranya Ubud dengan pemandangan pepohonan tropis'
            : 'A jungle suite at Aranya Ubud overlooking tropical trees'
        }
        breadcrumb={[{ label: tc('home'), href: '/' }, { label: tn('reviews') }]}
      />

      {/* ── Rating summary ───────────────────────────────────────────── */}
      <section className="pt-16 pb-4 lg:pt-24">
        <div className="container-x">
          <Reveal className="mx-auto flex max-w-4xl flex-col items-center gap-8 bg-[#f1eadc] px-6 py-10 text-center sm:flex-row sm:justify-between sm:text-left lg:px-12">
            <div className="flex items-center gap-6">
              <p className="font-display text-[4.6rem] leading-none font-medium text-forest">4.9</p>
              <div>
                <div className="flex items-center gap-1" aria-hidden>
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="size-4 fill-brass text-brass" />
                  ))}
                </div>
                <p className="mt-2 text-sm font-medium text-forest">
                  {t('ratingLabel')} · {t('ratingOutOf')}
                </p>
                <p className="mt-0.5 text-xs text-muted">{t('reviewsCount')}</p>
              </div>
            </div>
            <ul className="flex flex-wrap items-center justify-center gap-2">
              {['Google', 'Tripadvisor', 'Booking.com'].map((source) => (
                <li
                  key={source}
                  className="border border-forest/15 bg-white/60 px-4 py-2 text-[0.68rem] font-semibold tracking-[0.14em] text-forest/80 uppercase"
                >
                  {source}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ── Reviews grid ─────────────────────────────────────────────── */}
      <section className="py-16 lg:py-20">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal key={testimonial.id} delay={(index % 3) * 90} className="h-full">
                <TestimonialCard testimonial={testimonial} />
              </Reveal>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-center gap-4 border-t border-forest/10 pt-10 text-center">
            <p className="max-w-xl text-sm leading-relaxed text-muted">{t('body')}</p>
            <Link href="/contact" className="btn btn-outline-dark">
              {t('cta')}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
