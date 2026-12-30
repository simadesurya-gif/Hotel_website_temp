import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowLeft, CalendarDays, Clock, PenLine } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { getContent } from '@/lib/content';
import { formatDate } from '@/lib/currency';
import { articleJsonLd, breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { pick } from '@/lib/utils';
import { PageHero } from '@/components/layout/PageHero';
import { CtaBand } from '@/components/layout/CtaBand';
import { JournalCard } from '@/components/journal/JournalCard';
import { Prose } from '@/components/ui/Prose';
import { Reveal } from '@/components/ui/Reveal';
import { JsonLd } from '@/components/seo/JsonLd';
import { routing } from '@/i18n/routing';

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const { journal } = await getContent();
  return routing.locales.flatMap((locale) => journal.map((post) => ({ locale, slug: post.slug })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const { journal } = await getContent();
  const post = journal.find((item) => item.slug === slug);
  if (!post) return {};
  return buildMetadata({
    locale,
    title: pick(post.title, locale),
    description: pick(post.excerpt, locale),
    path: `/journal/${post.slug}`,
    image: post.cover,
    type: 'article',
    publishedTime: post.date,
  });
}

export default async function JournalPostPage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const { journal } = await getContent();
  const post = journal.find((item) => item.slug === slug);
  if (!post) notFound();

  const t = await getTranslations('journal');
  const tc = await getTranslations('common');
  const tn = await getTranslations('nav');
  const related = journal.filter((item) => item.slug !== post.slug).slice(0, 3);

  const crumbs = [
    { name: tc('home'), path: '/' },
    { name: tn('journal'), path: '/journal' },
    { name: pick(post.title, locale), path: `/journal/${post.slug}` },
  ];

  return (
    <>
      <PageHero
        kicker={pick(post.category, locale)}
        title={pick(post.title, locale)}
        image={post.cover}
        imageAlt={pick(post.coverAlt, locale)}
        breadcrumb={[
          { label: tc('home'), href: '/' },
          { label: tn('journal'), href: '/journal' },
          { label: pick(post.title, locale) },
        ]}
      />

      <article className="py-16 lg:py-24">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-forest/10 pb-6 text-[0.78rem] text-muted">
              <span className="flex items-center gap-1.5">
                <PenLine className="size-3.5 text-brass" aria-hidden />
                {t('by')} <span className="font-medium text-forest">{post.author}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CalendarDays className="size-3.5 text-brass" aria-hidden />
                <time dateTime={post.date}>{formatDate(post.date, locale, { day: 'numeric', month: 'long', year: 'numeric' })}</time>
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="size-3.5 text-brass" aria-hidden />
                {t('minRead', { count: post.readingTime })}
              </span>
            </div>

            <div className="mt-10">
              <p className="font-display text-[1.45rem] leading-[1.5] text-forest/80 italic">{pick(post.excerpt, locale)}</p>
            </div>

            <Prose body={pick(post.body, locale)} className="prose-article mt-10" />

            <div className="mt-14 border-t border-forest/10 pt-8">
              <Link href="/journal" className="link-quiet text-[0.68rem] font-semibold tracking-[0.2em] text-forest uppercase">
                <ArrowLeft className="size-3.5" aria-hidden />
                {t('back')}
              </Link>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-[#f1eadc] py-20 lg:py-24">
          <div className="container-x">
            <h2 className="font-display text-4xl leading-none font-medium text-forest lg:text-5xl">{t('moreTitle')}</h2>
            <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <Reveal key={item.slug} delay={index * 100}>
                  <JournalCard post={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />

      <JsonLd data={articleJsonLd(post, locale)} />
      <JsonLd data={breadcrumbJsonLd(crumbs, locale)} />
    </>
  );
}
