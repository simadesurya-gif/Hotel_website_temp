import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { getContent } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { pick } from '@/lib/utils';
import { PageHero } from '@/components/layout/PageHero';
import { CtaBand } from '@/components/layout/CtaBand';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AmenityIcon } from '@/components/ui/AmenityIcon';
import { Reveal } from '@/components/ui/Reveal';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.about' });
  return buildMetadata({
    locale,
    title: t('title'),
    description: t('description'),
    path: '/about',
    image: '/images/about.jpg',
  });
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('about');
  const tc = await getTranslations('common');
  const tn = await getTranslations('nav');
  const { about } = await getContent();

  const storyParagraphs = pick(about.story.body, locale).split(/\n\s*\n/).filter(Boolean);

  return (
    <>
      <PageHero
        kicker={pick(about.intro.kicker, locale)}
        title={pick(about.intro.title, locale)}
        body={pick(about.intro.body, locale)}
        image={about.image.src}
        imageAlt={pick(about.image.alt, locale)}
        breadcrumb={[{ label: tc('home'), href: '/' }, { label: tn('about') }]}
      />

      {/* ── Story ────────────────────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-brass">
              <span className="inline-block h-px w-8 bg-brass/70" aria-hidden />
              {t('storyKicker')}
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.3rem,4.2vw,3.4rem)] leading-[1.04] font-medium text-forest text-balance">
              {pick(about.story.title, locale)}
            </h2>
            <div className="mt-6 space-y-4 text-[0.96rem] leading-[1.9] text-muted">
              {storyParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120} className="relative">
            <div className="relative aspect-[4/5] overflow-hidden bg-sand">
              <Image
                src={about.imageSecondary.src}
                alt={pick(about.imageSecondary.alt, locale)}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 hidden bg-brass px-7 py-6 text-ivory shadow-[0_24px_60px_-24px_rgba(18,36,27,0.5)] sm:block lg:-left-8">
              <p className="font-display text-4xl leading-none font-medium">2019</p>
              <p className="mt-1.5 text-[0.62rem] font-semibold tracking-[0.2em] text-ivory/80 uppercase">
                {locale === 'id' ? 'Sejak tahun' : 'Established'}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Values ───────────────────────────────────────────────────── */}
      <section className="bg-[#f1eadc] py-20 lg:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading title={t('valuesTitle')} align="center" titleClassName="lg:text-[3.2rem]" />
          </Reveal>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((value, index) => (
              <Reveal key={pick(value.title, locale)} delay={index * 90} className="h-full">
                <article className="flex h-full flex-col border-t border-forest/20 pt-7">
                  <span className="inline-flex size-12 items-center justify-center rounded-full border border-brass/35 text-brass">
                    <AmenityIcon name={value.icon} className="size-5" />
                  </span>
                  <h3 className="mt-5 font-display text-[1.75rem] leading-tight font-medium text-forest">
                    {pick(value.title, locale)}
                  </h3>
                  <p className="mt-3 text-[0.88rem] leading-relaxed text-muted">{pick(value.text, locale)}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Location prompt ──────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-forest py-20 text-ivory lg:py-24">
        <div className="container-x flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-2 text-brass-light">
              <MapPin className="size-4" aria-hidden />
              Tegallalang, Ubud
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4vw,3.2rem)] leading-[1.05] font-medium text-balance">
              {t('cta')}
            </h2>
          </div>
          <Link href="/location" className="btn btn-primary shrink-0">
            {t('ctaButton')}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
