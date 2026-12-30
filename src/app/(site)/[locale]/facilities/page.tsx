import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight, Clock } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { getContent } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { pick, pickList } from '@/lib/utils';
import { PageHero } from '@/components/layout/PageHero';
import { CtaBand } from '@/components/layout/CtaBand';
import { Reveal } from '@/components/ui/Reveal';
import { AmenityIcon } from '@/components/ui/AmenityIcon';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.facilities' });
  return buildMetadata({
    locale,
    title: t('title'),
    description: t('description'),
    path: '/facilities',
    image: '/images/pool.jpg',
  });
}

export default async function FacilitiesPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('facilities');
  const tc = await getTranslations('common');
  const tn = await getTranslations('nav');
  const { facilities } = await getContent();
  const hero = facilities[0];

  return (
    <>
      <PageHero
        kicker={t('kicker')}
        title={t('title')}
        body={t('body')}
        image={hero.image}
        imageAlt={pick(hero.imageAlt, locale)}
        breadcrumb={[{ label: tc('home'), href: '/' }, { label: tn('wellness') }]}
      />

      <section className="py-20 lg:py-28">
        <div className="container-x">
          <div className="grid gap-8 md:grid-cols-2 lg:gap-10">
            {facilities.map((facility, index) => (
              <Reveal key={facility.slug} delay={(index % 2) * 100} className="h-full">
                <article className="group flex h-full flex-col bg-[#fffdf9] ring-1 ring-forest/8">
                  <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                    <Image
                      src={facility.image}
                      alt={pick(facility.imageAlt, locale)}
                      fill
                      sizes="(min-width: 768px) 46vw, 100vw"
                      className="object-cover transition-transform duration-[1300ms] ease-out group-hover:scale-[1.05]"
                    />
                    <span className="absolute top-5 left-5 bg-ivory/92 px-3 py-1.5 text-[0.6rem] font-semibold tracking-[0.18em] text-forest uppercase backdrop-blur">
                      {t(`cat.${facility.category}`)}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-7 lg:p-9">
                    <div className="flex items-start gap-4">
                      <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-brass/30 bg-cream/60 text-brass">
                        <AmenityIcon name={facility.icon} className="size-5" />
                      </span>
                      <div>
                        <h2 className="font-display text-[2rem] leading-none font-medium text-forest">
                          {pick(facility.name, locale)}
                        </h2>
                        <p className="mt-2 flex items-center gap-1.5 text-[0.78rem] text-muted">
                          <Clock className="size-3.5 text-brass" aria-hidden />
                          {pick(facility.hours, locale)}
                        </p>
                      </div>
                    </div>

                    <p className="mt-5 text-[0.92rem] leading-[1.85] text-muted">{pick(facility.description, locale)}</p>

                    {facility.features.length > 0 && (
                      <div className="mt-6 border-t border-forest/8 pt-5">
                        <h3 className="eyebrow text-muted">{t('features')}</h3>
                        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                          {pickList(facility.features, locale).map((feature) => (
                            <li key={feature} className="flex items-start gap-2.5 text-[0.84rem] leading-snug text-forest/85">
                              <span className="mt-1.5 inline-block size-1.5 shrink-0 rotate-45 bg-brass" aria-hidden />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <Link
                      href="/contact"
                      className="link-quiet mt-auto self-start pt-7 text-[0.68rem] font-semibold tracking-[0.18em] text-forest uppercase"
                    >
                      {t('cta')}
                      <ArrowRight className="size-3.5" aria-hidden />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
