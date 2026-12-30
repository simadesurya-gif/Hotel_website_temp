import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';

export default async function NotFound() {
  const t = await getTranslations('notFound');
  const tc = await getTranslations('common');

  return (
    <section className="relative isolate flex min-h-[86vh] items-center overflow-hidden bg-forest-deep pt-28 pb-16 text-ivory">
      <Image src="/images/pool.jpg" alt="" fill sizes="100vw" className="object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/80 via-forest-deep/70 to-forest-deep/90" aria-hidden />

      <div className="container-x relative z-10 text-center">
        <p className="font-display text-[clamp(6rem,18vw,12rem)] leading-none font-medium text-brass-light/90">{t('kicker')}</p>
        <h1 className="mx-auto mt-4 max-w-3xl font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.02] font-medium text-balance">
          {t('title')}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-[0.95rem] leading-relaxed text-ivory/70">{t('body')}</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="btn btn-primary">
            {t('home')}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link href="/rooms" className="btn btn-outline-light">
            {t('rooms')}
          </Link>
        </div>
        <p className="mt-8 text-[0.7rem] tracking-[0.2em] text-ivory/45 uppercase">{tc('home')} · Aranya Ubud</p>
      </div>
    </section>
  );
}
