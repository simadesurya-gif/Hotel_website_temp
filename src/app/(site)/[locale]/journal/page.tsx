import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight, Clock } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { getContent } from '@/lib/content';
import { formatDate } from '@/lib/currency';
import { buildMetadata } from '@/lib/seo';
import { pick } from '@/lib/utils';
import { PageHero } from '@/components/layout/PageHero';
import { CtaBand } from '@/components/layout/CtaBand';
import { JournalCard } from '@/components/journal/JournalCard';
import { Reveal } from '@/components/ui/Reveal';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.journal' });
  return buildMetadata({
    locale,
    title: t('title'),
    description: t('description'),
    path: '/journal',
    image: '/images/journal-1.jpg',
  });
}

export default async function JournalPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('journal');
  const tc = await getTranslations('common');
  const tn = await getTranslations('nav');
  const { journal } = await getContent();

  const [featured, ...rest] = journal;

  return (
    <>
      <PageHero
        kicker={t('kicker')}
        title={t('title')}
        body={t('body')}
        image={featured.cover}
        imageAlt={pick(featured.coverAlt, locale)}
        breadcrumb={[{ label: tc('home'), href: '/' }, { label: tn('journal') }]}
      />

      {featured && (
        <section className="py-16 lg:py-24">
          <div className="container-x">
            <Reveal>
              <article className="group grid items-center gap-8 bg-[#fffdf9] p-6 ring-1 ring-forest/8 lg:grid-cols-[1.25fr_1fr] lg:gap-0 lg:p-0">
                <Link href={`/journal/${featured.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-sand lg:aspect-[4/3]" tabIndex={-1} aria-hidden>
                  <Image
                    src={featured.cover}
                    alt={pick(featured.coverAlt, locale)}
                    fill
                    priority
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover transition-transform duration-[1300ms] ease-out group-hover:scale-[1.05]"
                  />
                </Link>
                <div className="lg:p-12 xl:p-16">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.66rem] font-semibold tracking-[0.16em] text-brass uppercase">
                    <span>{pick(featured.category, locale)}</span>
                    <span className="h-1 w-1 rounded-full bg-brass/50" aria-hidden />
                    <span className="text-muted">
                      {formatDate(featured.date, locale, { day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                  </p>
                  <h2 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.3rem)] leading-[1.04] font-medium text-forest text-balance">
                    <Link href={`/journal/${featured.slug}`} className="transition-colors hover:text-brass">
                      {pick(featured.title, locale)}
                    </Link>
                  </h2>
                  <p className="mt-5 text-[0.94rem] leading-[1.85] text-muted">{pick(featured.excerpt, locale)}</p>
                  <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link
                      href={`/journal/${featured.slug}`}
                      className="link-quiet text-[0.68rem] font-semibold tracking-[0.2em] text-forest uppercase"
                    >
                      {t('readMore')}
                      <ArrowRight className="size-3.5" aria-hidden />
                    </Link>
                    <span className="flex items-center gap-1.5 text-[0.75rem] text-muted">
                      <Clock className="size-3.5 text-brass" aria-hidden />
                      {t('minRead', { count: featured.readingTime })}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </section>
      )}

      {rest.length > 0 && (
        <section className="pb-20 lg:pb-28">
          <div className="container-x">
            <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((post, index) => (
                <Reveal key={post.slug} delay={index * 100}>
                  <JournalCard post={post} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
