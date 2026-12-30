import Image from 'next/image';
import { getLocale, getTranslations } from 'next-intl/server';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { getContent } from '@/lib/content';
import { pick } from '@/lib/utils';

export async function CtaBand() {
  const locale = await getLocale();
  const t = await getTranslations('home');
  const { home } = await getContent();
  const { cta } = home;

  return (
    <section className="relative isolate overflow-hidden bg-forest-deep py-24 text-center text-ivory lg:py-32">
      <Image src={cta.image} alt="" fill sizes="100vw" className="object-cover object-center" />
      <div className="absolute inset-0 bg-forest-deep/72" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/40 via-transparent to-forest-deep/60" aria-hidden />

      <div className="container-x relative z-10">
        <p className="eyebrow text-brass-light">{pick(cta.kicker, locale)}</p>
        <h2 className="mx-auto mt-5 max-w-4xl font-display text-[clamp(2.5rem,5.6vw,4.6rem)] leading-[1.02] font-medium text-balance">
          {pick(cta.title, locale)}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-ivory/75">{pick(cta.body, locale)}</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link href="/booking" className="btn btn-primary">
            {t('ctaBook')}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link href="/offers" className="btn btn-outline-light">
            {t('ctaOffers')}
          </Link>
        </div>
      </div>
    </section>
  );
}
