import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CalendarClock, Clock, MessageCircle, Shirt } from 'lucide-react';
import { getContent } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { pick, pickList, waLink } from '@/lib/utils';
import { PageHero } from '@/components/layout/PageHero';
import { CtaBand } from '@/components/layout/CtaBand';
import { Reveal } from '@/components/ui/Reveal';
import { Price } from '@/components/ui/Price';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.dining' });
  return buildMetadata({
    locale,
    title: t('title'),
    description: t('description'),
    path: '/dining',
    image: '/images/dining.jpg',
  });
}

export default async function DiningPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('dining');
  const tc = await getTranslations('common');
  const tn = await getTranslations('nav');
  const { dining, settings } = await getContent();
  const hero = dining[0];

  return (
    <>
      <PageHero
        kicker={t('kicker')}
        title={t('title')}
        body={t('body')}
        image={hero.image}
        imageAlt={pick(hero.imageAlt, locale)}
        breadcrumb={[
          { label: tc('home'), href: '/' },
          { label: tn('dining') },
        ]}
      />

      {dining.map((venue, index) => {
        const paragraphs = pick(venue.description, locale).split(/\n\s*\n/).filter(Boolean);
        const imageFirst = index % 2 === 0;
        const reserveHref = waLink(settings.whatsapp, `${t('waGreeting')} ${pick(venue.name, locale)}.`);

        return (
          <section key={venue.slug} className={index % 2 === 1 ? 'bg-[#f1eadc]' : 'bg-ivory'}>
            <div className="container-x py-20 lg:py-28">
              <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                <Reveal className={imageFirst ? '' : 'lg:order-2'}>
                  <div className="relative aspect-[4/3] overflow-hidden bg-sand lg:aspect-[5/6]">
                    <Image
                      src={venue.image}
                      alt={pick(venue.imageAlt, locale)}
                      fill
                      sizes="(min-width: 1024px) 46vw, 100vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/35 via-transparent to-transparent" aria-hidden />
                  </div>
                </Reveal>

                <Reveal delay={100} className={imageFirst ? '' : 'lg:order-1'}>
                  <p className="eyebrow flex items-center gap-3 text-brass">
                    <span className="inline-block h-px w-8 bg-brass/70" aria-hidden />
                    {pick(venue.type, locale)}
                  </p>
                  <h2 className="mt-4 font-display text-[clamp(2.4rem,4.6vw,3.8rem)] leading-[1.02] font-medium text-forest text-balance">
                    {pick(venue.name, locale)}
                  </h2>

                  <div className="mt-5 space-y-4 text-[0.95rem] leading-[1.85] text-muted">
                    {paragraphs.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-[0.82rem] text-forest/80">
                    <span className="flex items-start gap-2.5">
                      <Clock className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden />
                      <span>
                        <span className="block text-[0.6rem] font-semibold tracking-[0.18em] text-muted uppercase">{t('hours')}</span>
                        {pick(venue.hours, locale)}
                      </span>
                    </span>
                    <span className="flex items-start gap-2.5">
                      <Shirt className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden />
                      <span>
                        <span className="block text-[0.6rem] font-semibold tracking-[0.18em] text-muted uppercase">{t('dressCode')}</span>
                        {pick(venue.dressCode, locale)}
                      </span>
                    </span>
                  </div>

                  {venue.highlights.length > 0 && (
                    <div className="mt-8">
                      <h3 className="eyebrow text-muted">{t('highlights')}</h3>
                      <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                        {pickList(venue.highlights, locale).map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2.5 text-[0.86rem] leading-snug text-forest/85">
                            <span className="mt-1.5 inline-block size-1.5 shrink-0 rotate-45 bg-brass" aria-hidden />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {venue.menu.length > 0 && (
                    <div className="mt-9 bg-white/70 p-6 ring-1 ring-forest/8 lg:p-7">
                      <h3 className="flex items-center gap-2 font-display text-2xl leading-none font-medium text-forest">
                        <CalendarClock className="size-4 text-brass" aria-hidden />
                        {t('menuTitle')}
                      </h3>
                      <ul className="mt-5 divide-y divide-forest/8">
                        {venue.menu.map((item) => (
                          <li key={pick(item.name, locale)} className="py-4 first:pt-0 last:pb-0">
                            <div className="flex items-baseline justify-between gap-4">
                              <span className="font-medium text-forest">{pick(item.name, locale)}</span>
                              <span className="shrink-0 font-display text-lg font-medium text-brass">
                                <Price amount={item.price} />
                              </span>
                            </div>
                            <p className="mt-1 text-[0.82rem] leading-relaxed text-muted">{pick(item.description, locale)}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <a
                    href={reserveHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-dark mt-8"
                  >
                    <MessageCircle className="size-4" aria-hidden />
                    {t('reserve')}
                  </a>
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}

      <section className="bg-ivory pb-16">
        <div className="container-x">
          <p className="border-t border-forest/10 pt-6 text-xs leading-relaxed text-muted">{t('note')}</p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
