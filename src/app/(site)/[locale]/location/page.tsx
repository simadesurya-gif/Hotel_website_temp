import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowUpRight, Mail, MapPin, Navigation, Phone } from 'lucide-react';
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
  const t = await getTranslations({ locale, namespace: 'meta.location' });
  return buildMetadata({
    locale,
    title: t('title'),
    description: t('description'),
    path: '/location',
    image: '/images/experiences-rice.jpg',
  });
}

export default async function LocationPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('location');
  const tc = await getTranslations('common');
  const tn = await getTranslations('nav');
  const { settings, location } = await getContent();

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${settings.coordinates.lat},${settings.coordinates.lng}`;
  const { address } = settings;

  return (
    <>
      <PageHero
        kicker={pick(location.intro.kicker, locale)}
        title={pick(location.intro.title, locale)}
        body={pick(location.intro.body, locale)}
        image="/images/experiences-rice.jpg"
        imageAlt={
          locale === 'id'
            ? 'Sawah bertingkat Tegallalang di dekat Aranya Ubud'
            : 'The Tegallalang rice terraces near Aranya Ubud'
        }
        breadcrumb={[{ label: tc('home'), href: '/' }, { label: tn('location') }]}
      />

      {/* ── Map & address ────────────────────────────────────────────── */}
      <section className="py-16 lg:py-24">
        <div className="container-x grid items-start gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <Reveal className="relative overflow-hidden bg-sand ring-1 ring-forest/10">
            <iframe
              src={settings.mapEmbedUrl}
              title={t('mapTitle')}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-[380px] w-full border-0 sm:h-[460px] lg:h-[560px]"
            />
          </Reveal>

          <Reveal delay={100}>
            <h2 className="eyebrow flex items-center gap-2 text-brass">
              <MapPin className="size-4" aria-hidden />
              {t('addressTitle')}
            </h2>
            <address className="mt-4 text-[1.05rem] leading-relaxed text-forest not-italic">
              {settings.name}
              <br />
              {address.line1}
              <br />
              {address.line2}, {address.city}
              <br />
              {address.region} {address.postalCode}, {address.country}
            </address>

            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 text-[0.9rem]">
              <a
                href={`https://www.google.com/maps?q=${settings.coordinates.lat},${settings.coordinates.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-forest/80 transition-colors hover:text-brass"
              >
                <MapPin className="size-4 text-brass" aria-hidden />
                {settings.coordinates.lat.toFixed(4)}, {settings.coordinates.lng.toFixed(4)}
              </a>
              <a
                href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 text-forest/80 transition-colors hover:text-brass"
              >
                <Phone className="size-4 text-brass" aria-hidden />
                {settings.phone}
              </a>
              <a
                href={`mailto:${settings.email}`}
                className="flex items-center gap-2 text-forest/80 transition-colors hover:text-brass"
              >
                <Mail className="size-4 text-brass" aria-hidden />
                {settings.email}
              </a>
            </div>

            <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8">
              <Navigation className="size-4" aria-hidden />
              {t('directions')}
              <ArrowUpRight className="size-4" aria-hidden />
            </a>

            <div className="mt-10 border-t border-forest/10 pt-8">
              <h3 className="font-display text-3xl leading-none font-medium text-forest">{t('distancesTitle')}</h3>
              <dl className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {location.distanceNotes.map((note) => (
                  <div key={pick(note.label, locale)}>
                    <dt className="text-[0.78rem] leading-snug text-muted">{pick(note.label, locale)}</dt>
                    <dd className="mt-1.5 font-display text-[1.55rem] leading-none font-medium text-forest">
                      {pick(note.value, locale)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Nearby ───────────────────────────────────────────────────── */}
      <section className="bg-[#f1eadc] py-20 lg:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              title={t('nearbyTitle')}
              body={t('nearbyBody')}
              className="max-w-2xl"
              titleClassName="lg:text-[3.1rem]"
            />
          </Reveal>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {location.nearby.map((place, index) => (
              <li key={place.distance + index}>
                <Reveal delay={(index % 4) * 80} className="h-full">
                  <article className="flex h-full flex-col bg-white/70 p-6 ring-1 ring-forest/8">
                    <p className="eyebrow text-brass">{pick(place.category, locale)}</p>
                    <h3 className="mt-3 font-display text-[1.45rem] leading-tight font-medium text-forest">
                      {pick(place.name, locale)}
                    </h3>
                    <dl className="mt-5 space-y-2 border-t border-forest/10 pt-4 text-[0.8rem]">
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-muted">{t('distance')}</dt>
                        <dd className="font-medium text-forest">{place.distance}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-muted">{t('travelTime')}</dt>
                        <dd className="text-right font-medium text-forest">{pick(place.travel, locale)}</dd>
                      </div>
                    </dl>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Transport ────────────────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading title={t('transportTitle')} titleClassName="lg:text-[3.1rem]" />
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {location.transport.map((option, index) => (
              <Reveal key={pick(option.title, locale)} delay={index * 100} className="h-full">
                <article className="flex h-full flex-col border-t border-forest/15 pt-7">
                  <span className="inline-flex size-12 items-center justify-center rounded-full border border-brass/35 text-brass">
                    <AmenityIcon name={option.icon} className="size-5" />
                  </span>
                  <h3 className="mt-5 font-display text-[1.8rem] leading-tight font-medium text-forest">
                    {pick(option.title, locale)}
                  </h3>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">{pick(option.text, locale)}</p>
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
