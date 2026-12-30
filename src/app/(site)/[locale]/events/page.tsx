import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight, Check, Mail, MessageCircle, Phone, Users } from 'lucide-react';
import { getContent } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { pick, pickList, waLink } from '@/lib/utils';
import { PageHero } from '@/components/layout/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { Price } from '@/components/ui/Price';
import { EventInquiryForm } from '@/components/forms/EventInquiryForm';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.events' });
  return buildMetadata({
    locale,
    title: t('title'),
    description: t('description'),
    path: '/events',
    image: '/images/events-wedding.jpg',
  });
}

export default async function EventsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('events');
  const tc = await getTranslations('common');
  const tn = await getTranslations('nav');
  const { events, settings } = await getContent();
  const hero = events.spaces[0];

  return (
    <>
      <PageHero
        kicker={t('kicker')}
        title={t('title')}
        body={t('body')}
        image={hero.image}
        imageAlt={pick(hero.imageAlt, locale)}
        breadcrumb={[{ label: tc('home'), href: '/' }, { label: tn('events') }]}
      />

      {/* â”€â”€ Event spaces â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading title={t('spacesTitle')} titleClassName="lg:text-[3.1rem]" />
          </Reveal>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {events.spaces.map((space, index) => (
              <Reveal key={space.slug} delay={(index % 2) * 100} className="h-full">
                <article className="group flex h-full flex-col bg-[#fffdf9] ring-1 ring-forest/8">
                  <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                    <Image
                      src={space.image}
                      alt={pick(space.imageAlt, locale)}
                      fill
                      sizes="(min-width: 768px) 46vw, 100vw"
                      className="object-cover transition-transform duration-[1300ms] ease-out group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7 lg:p-8">
                    <h3 className="font-display text-[2rem] leading-none font-medium text-forest">{pick(space.name, locale)}</h3>
                    <p className="mt-4 text-[0.92rem] leading-[1.85] text-muted">{pick(space.description, locale)}</p>

                    <div className="mt-6 border-t border-forest/8 pt-5">
                      <h4 className="eyebrow flex items-center gap-2 text-muted">
                        <Users className="size-3.5 text-brass" aria-hidden />
                        {t('capacities')}
                      </h4>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {space.capacities.map((capacity) => (
                          <li
                            key={pick(capacity.layout, locale)}
                            className="inline-flex items-baseline gap-1.5 border border-forest/12 bg-cream/50 px-3 py-1.5 text-[0.78rem] text-forest/80"
                          >
                            <span className="font-semibold text-forest">{capacity.count}</span>
                            {pick(capacity.layout, locale)}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {space.features.length > 0 && (
                      <div className="mt-6 border-t border-forest/8 pt-5">
                        <h4 className="eyebrow text-muted">{t('features')}</h4>
                        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                          {pickList(space.features, locale).map((feature) => (
                            <li key={feature} className="flex items-start gap-2 text-[0.82rem] leading-snug text-forest/80">
                              <Check className="mt-0.5 size-3.5 shrink-0 text-brass" strokeWidth={2.5} aria-hidden />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ Packages â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="bg-forest py-20 text-ivory lg:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading title={t('packagesTitle')} tone="light" titleClassName="lg:text-[3.1rem]" />
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {events.packages.map((pkg, index) => (
              <Reveal key={pkg.slug} delay={index * 100} className="h-full">
                <article className="flex h-full flex-col border border-ivory/12 bg-forest-deep/40 p-7 lg:p-8">
                  <h3 className="font-display text-[2rem] leading-[1.05] font-medium text-ivory">{pick(pkg.name, locale)}</h3>
                  <p className="mt-4 text-[0.9rem] leading-[1.8] text-ivory/65">{pick(pkg.description, locale)}</p>

                  <div className="mt-6 border-t border-ivory/10 pt-5">
                    <h4 className="eyebrow text-brass-light">{t('packageFrom')}</h4>
                    <p className="mt-2 font-display text-[2rem] leading-none font-medium">
                      <Price amount={pkg.priceFrom} />
                    </p>
                    <p className="mt-1.5 text-[0.75rem] text-ivory/50">{pick(pkg.priceNote, locale)}</p>
                  </div>

                  {pkg.includes.length > 0 && (
                    <ul className="mt-6 space-y-2.5 border-t border-ivory/10 pt-5">
                      {pickList(pkg.includes, locale).map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-[0.84rem] leading-snug text-ivory/75">
                          <Check className="mt-0.5 size-3.5 shrink-0 text-brass-light" strokeWidth={2.5} aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}

                  <a href="#inquiry" className="btn btn-outline-light mt-8 self-start">
                    {t('inquiryTitle')}
                    <ArrowRight className="size-4" aria-hidden />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ Inquiry â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section id="inquiry" className="scroll-mt-24 bg-[#f1eadc] py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <Reveal>
            <SectionHeading title={t('inquiryTitle')} body={t('inquiryBody')} titleClassName="lg:text-[3rem]" />

            <div className="mt-9 space-y-4 border-t border-forest/12 pt-7 text-[0.9rem]">
              <a
                href={waLink(settings.whatsapp, t('waGreeting'))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-forest/85 transition-colors hover:text-brass"
              >
                <MessageCircle className="size-4 text-brass" aria-hidden />
                WhatsApp · {settings.phone}
              </a>
              <a
                href={`mailto:${settings.reservationsEmail}`}
                className="flex items-center gap-3 text-forest/85 transition-colors hover:text-brass"
              >
                <Mail className="size-4 text-brass" aria-hidden />
                {settings.reservationsEmail}
              </a>
              <a
                href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 text-forest/85 transition-colors hover:text-brass"
              >
                <Phone className="size-4 text-brass" aria-hidden />
                {settings.phone}
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="bg-white/80 p-7 ring-1 ring-forest/8 lg:p-9">
              <EventInquiryForm whatsapp={settings.whatsapp} />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
