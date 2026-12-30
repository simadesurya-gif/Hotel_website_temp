import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight, CalendarClock, Check, Ticket } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { getContent } from '@/lib/content';
import { formatDate } from '@/lib/currency';
import { breadcrumbJsonLd, buildMetadata, offerJsonLd } from '@/lib/seo';
import { pick, pickList } from '@/lib/utils';
import { PageHero } from '@/components/layout/PageHero';
import { CtaBand } from '@/components/layout/CtaBand';
import { OfferCard } from '@/components/offers/OfferCard';
import { Price } from '@/components/ui/Price';
import { Reveal } from '@/components/ui/Reveal';
import { JsonLd } from '@/components/seo/JsonLd';
import { routing } from '@/i18n/routing';

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const { offers } = await getContent();
  return routing.locales.flatMap((locale) => offers.map((offer) => ({ locale, slug: offer.slug })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const { offers } = await getContent();
  const offer = offers.find((item) => item.slug === slug);
  if (!offer) return {};
  return buildMetadata({
    locale,
    title: pick(offer.title, locale),
    description: pick(offer.summary, locale),
    path: `/offers/${offer.slug}`,
    image: offer.image,
  });
}

export default async function OfferDetailPage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const { offers } = await getContent();
  const offer = offers.find((item) => item.slug === slug);
  if (!offer) notFound();

  const t = await getTranslations('offers');
  const tc = await getTranslations('common');
  const tn = await getTranslations('nav');
  const paragraphs = pick(offer.description, locale).split(/\n\s*\n/).filter(Boolean);
  const otherOffers = offers.filter((item) => item.slug !== offer.slug);

  const crumbs = [
    { name: tc('home'), path: '/' },
    { name: tn('offers'), path: '/offers' },
    { name: pick(offer.title, locale), path: `/offers/${offer.slug}` },
  ];

  return (
    <>
      <PageHero
        kicker={pick(offer.badge, locale)}
        title={pick(offer.title, locale)}
        body={pick(offer.summary, locale)}
        image={offer.image}
        imageAlt={pick(offer.imageAlt, locale)}
        breadcrumb={[
          { label: tc('home'), href: '/' },
          { label: tn('offers'), href: '/offers' },
          { label: pick(offer.title, locale) },
        ]}
      />

      <section className="py-16 lg:py-24">
        <div className="container-x grid items-start gap-14 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-20">
          <div>
            <div className="space-y-5 text-[0.98rem] leading-[1.9] text-muted">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-12 border-t border-forest/10 pt-10">
              <h2 className="font-display text-3xl leading-none font-medium text-forest">{t('includes')}</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {pickList(offer.includes, locale).map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.9rem] leading-relaxed text-forest/85">
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brass/15 text-brass">
                      <Check className="size-3" strokeWidth={2.5} aria-hidden />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-12 border-t border-forest/10 pt-10">
              <h2 className="font-display text-3xl leading-none font-medium text-forest">{t('terms')}</h2>
              <ul className="mt-5 space-y-3">
                {pickList(offer.terms, locale).map((term) => (
                  <li key={term} className="flex items-start gap-3 text-[0.85rem] leading-relaxed text-muted">
                    <span className="mt-2 inline-block size-1 shrink-0 rounded-full bg-muted" aria-hidden />
                    {term}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="bg-forest p-7 text-ivory lg:sticky lg:top-28 lg:p-8">
            <p className="eyebrow text-brass-light">{t('from')}</p>
            <p className="mt-3 font-display text-[2.5rem] leading-none font-medium">
              <Price amount={offer.priceFrom} />
            </p>
            <p className="mt-2 text-[0.78rem] text-ivory/60">{pick(offer.priceNote, locale)}</p>

            <dl className="mt-7 space-y-4 border-t border-ivory/12 pt-6 text-sm">
              <div className="flex items-start justify-between gap-4">
                <dt className="flex items-center gap-2 text-ivory/55">
                  <CalendarClock className="size-4 text-brass-light" aria-hidden />
                  {t('validUntil')}
                </dt>
                <dd className="text-right font-medium">
                  {formatDate(offer.validUntil, locale, { day: 'numeric', month: 'long', year: 'numeric' })}
                </dd>
              </div>
            </dl>

            {offer.promoCode && (
              <div className="mt-6 border border-dashed border-brass-light/50 bg-forest-deep/40 px-5 py-4 text-center">
                <p className="flex items-center justify-center gap-2 text-[0.6rem] font-semibold tracking-[0.2em] text-ivory/55 uppercase">
                  <Ticket className="size-3.5 text-brass-light" aria-hidden />
                  {t('promo')}
                </p>
                <p className="mt-1.5 text-xl font-semibold tracking-[0.22em] text-brass-light">{offer.promoCode}</p>
              </div>
            )}

            <Link href={`/booking?promo=${offer.promoCode}`} className="btn btn-primary mt-7 w-full">
              {t('book')}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <p className="mt-4 text-[0.72rem] leading-relaxed text-ivory/55">{t('note')}</p>
          </aside>
        </div>
      </section>

      {otherOffers.length > 0 && (
        <section className="bg-[#f1eadc] py-20 lg:py-28">
          <div className="container-x">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="font-display text-4xl leading-none font-medium text-forest lg:text-5xl">{t('otherOffers')}</h2>
              <Link href="/offers" className="link-quiet self-start text-[0.68rem] font-semibold tracking-[0.2em] text-forest uppercase sm:self-auto">
                {tc('viewAll')}
                <ArrowRight className="size-3.5" aria-hidden />
              </Link>
            </div>
            <div className="mt-12 grid gap-7 md:grid-cols-2">
              {otherOffers.map((item, index) => (
                <Reveal key={item.slug} delay={index * 100} className="h-full">
                  <OfferCard offer={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />

      <JsonLd data={offerJsonLd(offer, locale)} />
      <JsonLd data={breadcrumbJsonLd(crumbs, locale)} />
    </>
  );
}
