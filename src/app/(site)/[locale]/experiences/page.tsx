import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Check, Clock, MessageCircle, Tag } from 'lucide-react';
import { getContent } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { pick, pickList, waLink } from '@/lib/utils';
import { PageHero } from '@/components/layout/PageHero';
import { CtaBand } from '@/components/layout/CtaBand';
import { Reveal } from '@/components/ui/Reveal';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.experiences' });
  return buildMetadata({
    locale,
    title: t('title'),
    description: t('description'),
    path: '/experiences',
    image: '/images/experiences-rice.jpg',
  });
}

export default async function ExperiencesPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('experiences');
  const tc = await getTranslations('common');
  const tn = await getTranslations('nav');
  const { experiences, settings } = await getContent();
  const hero = experiences[0];

  return (
    <>
      <PageHero
        kicker={t('kicker')}
        title={t('title')}
        body={t('body')}
        image={hero.image}
        imageAlt={pick(hero.imageAlt, locale)}
        breadcrumb={[{ label: tc('home'), href: '/' }, { label: tn('experiences') }]}
      />

      <div className="divide-y divide-forest/8">
        {experiences.map((experience, index) => {
          const imageFirst = index % 2 === 0;
          const paragraphs = pick(experience.description, locale).split(/\n\s*\n/).filter(Boolean);
          const enquireHref = waLink(settings.whatsapp, `${t('waGreeting')} "${pick(experience.name, locale)}".`);

          return (
            <section key={experience.slug} className="py-16 lg:py-24">
              <div className="container-x">
                <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                  <Reveal className={`lg:col-span-6 ${imageFirst ? '' : 'lg:order-2'}`}>
                    <div className="relative aspect-[5/4] overflow-hidden bg-sand">
                      <Image
                        src={experience.image}
                        alt={pick(experience.imageAlt, locale)}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover"
                      />
                      <span className="absolute bottom-5 left-5 bg-forest-deep/80 px-4 py-2 font-display text-2xl leading-none font-medium text-ivory backdrop-blur-sm">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </Reveal>

                  <Reveal delay={100} className={`lg:col-span-6 ${imageFirst ? '' : 'lg:order-1'}`}>
                    <div className="flex flex-wrap gap-x-7 gap-y-3 text-[0.82rem] text-forest/80">
                      <span className="flex items-center gap-2">
                        <Clock className="size-4 text-brass" aria-hidden />
                        <span className="text-[0.6rem] font-semibold tracking-[0.18em] text-muted uppercase">{t('duration')}</span>
                        {pick(experience.duration, locale)}
                      </span>
                      <span className="flex items-center gap-2">
                        <Tag className="size-4 text-brass" aria-hidden />
                        <span className="text-[0.6rem] font-semibold tracking-[0.18em] text-muted uppercase">{t('price')}</span>
                        {pick(experience.price, locale)}
                      </span>
                    </div>

                    <h2 className="mt-4 font-display text-[clamp(2.1rem,3.8vw,3.1rem)] leading-[1.05] font-medium text-forest text-balance">
                      {pick(experience.name, locale)}
                    </h2>

                    <p className="mt-4 font-display text-[1.3rem] leading-snug text-forest/75 italic">
                      {pick(experience.summary, locale)}
                    </p>

                    <div className="mt-5 space-y-4 text-[0.94rem] leading-[1.85] text-muted">
                      {paragraphs.map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                      ))}
                    </div>

                    {experience.highlights.length > 0 && (
                      <div className="mt-7">
                        <h3 className="eyebrow text-muted">{t('highlights')}</h3>
                        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                          {pickList(experience.highlights, locale).map((highlight) => (
                            <li key={highlight} className="flex items-start gap-2.5 text-[0.85rem] leading-snug text-forest/85">
                              <Check className="mt-0.5 size-3.5 shrink-0 text-brass" strokeWidth={2.5} aria-hidden />
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <a href={enquireHref} target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-8">
                      <MessageCircle className="size-4" aria-hidden />
                      {t('enquire')}
                    </a>
                  </Reveal>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="bg-ivory pb-14">
        <div className="container-x">
          <p className="border-t border-forest/10 pt-6 text-xs leading-relaxed text-muted">{t('note')}</p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
