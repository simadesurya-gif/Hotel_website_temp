import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { MessageCircle } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { getContent } from '@/lib/content';
import { buildMetadata, faqJsonLd } from '@/lib/seo';
import { pick, waLink } from '@/lib/utils';
import { PageHero } from '@/components/layout/PageHero';
import { CtaBand } from '@/components/layout/CtaBand';
import { FaqAccordion, type FaqEntry } from '@/components/faq/FaqAccordion';
import { Reveal } from '@/components/ui/Reveal';
import { JsonLd } from '@/components/seo/JsonLd';

interface PageProps {
  params: Promise<{ locale: string }>;
}

const FAQ_CATEGORIES = ['booking', 'stay', 'dining', 'transport', 'policy'] as const;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.faq' });
  return buildMetadata({
    locale,
    title: t('title'),
    description: t('description'),
    path: '/faq',
    image: '/images/hero-2.jpg',
  });
}

export default async function FaqPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('faq');
  const tc = await getTranslations('common');
  const tn = await getTranslations('nav');
  const { faqs, settings } = await getContent();

  const items: FaqEntry[] = faqs.map((faq) => ({
    id: faq.id,
    category: faq.category,
    question: pick(faq.question, locale),
    answer: pick(faq.answer, locale),
  }));

  const categories = FAQ_CATEGORIES.map((value) => ({ value, label: t(`cat.${value}`) }));

  return (
    <>
      <PageHero
        kicker={t('kicker')}
        title={t('title')}
        body={t('body')}
        image="/images/hero-2.jpg"
        imageAlt={
          locale === 'id'
            ? 'Pemandangan udara Aranya Ubud di antara sawah Tegallalang'
            : 'Aerial view of Aranya Ubud among the Tegallalang rice terraces'
        }
        position="center 60%"
        breadcrumb={[{ label: tc('home'), href: '/' }, { label: tn('faq') }]}
      />

      <section className="py-16 lg:py-24">
        <div className="container-x max-w-4xl">
          <FaqAccordion items={items} categories={categories} allLabel={t('cat.all')} />
        </div>
      </section>

      <section className="pb-20 lg:pb-24">
        <div className="container-x">
          <Reveal className="flex flex-col items-start justify-between gap-6 bg-[#f1eadc] p-8 sm:flex-row sm:items-center lg:p-12">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl leading-tight font-medium text-forest lg:text-4xl">{t('stillTitle')}</h2>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-muted">{t('stillBody')}</p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Link href="/contact" className="btn btn-dark">
                {t('contactCta')}
              </Link>
              <a
                href={waLink(settings.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-dark"
                aria-label="WhatsApp"
              >
                <MessageCircle className="size-4" aria-hidden />
                WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
      <JsonLd data={faqJsonLd(faqs, locale)} />
    </>
  );
}
