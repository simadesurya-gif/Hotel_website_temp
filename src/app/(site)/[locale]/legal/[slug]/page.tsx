import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getContent } from '@/lib/content';
import { formatDate } from '@/lib/currency';
import { buildMetadata } from '@/lib/seo';
import { pick } from '@/lib/utils';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Prose } from '@/components/ui/Prose';
import { Reveal } from '@/components/ui/Reveal';
import { routing } from '@/i18n/routing';

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const { legal } = await getContent();
  return routing.locales.flatMap((locale) => legal.map((page) => ({ locale, slug: page.slug })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const { legal } = await getContent();
  const page = legal.find((item) => item.slug === slug);
  if (!page) return {};

  const firstParagraph = pick(page.body, locale).split(/\n\s*\n/)[0]?.replace(/^#+\s*/, '') ?? '';
  const description = firstParagraph.length > 160 ? `${firstParagraph.slice(0, 157).trimEnd()}…` : firstParagraph;

  return {
    ...buildMetadata({
      locale,
      title: pick(page.title, locale),
      description,
      path: `/legal/${page.slug}`,
    }),
    robots: { index: true, follow: true },
  };
}

export default async function LegalPage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const { legal } = await getContent();
  const page = legal.find((item) => item.slug === slug);
  if (!page) notFound();

  const t = await getTranslations('footer');
  const tc = await getTranslations('common');

  return (
    <article className="pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="container-x">
        <div className="mx-auto max-w-3xl">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: tc('home'), href: '/' },
              { label: t('legal') },
              { label: pick(page.title, locale) },
            ]}
          />
          <p className="eyebrow mt-8 text-brass">{t('legal')}</p>
          <h1 className="mt-3 font-display text-[clamp(2.6rem,5vw,4rem)] leading-[1] font-medium text-forest text-balance">
            {pick(page.title, locale)}
          </h1>
          <p className="mt-4 text-[0.8rem] text-muted">
            {locale === 'id' ? 'Terakhir diperbarui' : 'Last updated'}:{' '}
            <time dateTime={page.updated}>
              {formatDate(page.updated, locale, { day: 'numeric', month: 'long', year: 'numeric' })}
            </time>
          </p>

          <Reveal className="mt-8 border-t border-forest/10 pt-4">
            <Prose body={pick(page.body, locale)} className="prose-legal" />
          </Reveal>
        </div>
      </div>
    </article>
  );
}
