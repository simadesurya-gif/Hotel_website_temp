import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Clock, Mail, MapPin, MessageCircle, Phone, Star } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { FacebookIcon, InstagramIcon } from '@/components/ui/SocialIcons';
import { getContent } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { waLink } from '@/lib/utils';
import { PageHero } from '@/components/layout/PageHero';
import { ContactForm } from '@/components/forms/ContactForm';
import { Reveal } from '@/components/ui/Reveal';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.contact' });
  return buildMetadata({
    locale,
    title: t('title'),
    description: t('description'),
    path: '/contact',
    image: '/images/hero-3.jpg',
  });
}

export default async function ContactPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('contact');
  const tc = await getTranslations('common');
  const tn = await getTranslations('nav');
  const { settings } = await getContent();
  const { address } = settings;

  const socials = [
    { href: settings.socials.instagram, label: 'Instagram', Icon: InstagramIcon },
    { href: settings.socials.facebook, label: 'Facebook', Icon: FacebookIcon },
    { href: settings.socials.tripadvisor, label: 'Tripadvisor', Icon: Star },
  ];

  return (
    <>
      <PageHero
        kicker={t('kicker')}
        title={t('title')}
        body={t('body')}
        image="/images/hero-3.jpg"
        imageAlt={
          locale === 'id'
            ? 'Pepohonan tropis di lembah dekat Aranya Ubud'
            : 'Tropical foliage in the valley near Aranya Ubud'
        }
        position="center 65%"
        breadcrumb={[{ label: tc('home'), href: '/' }, { label: tn('contact') }]}
      />

      <section className="py-16 lg:py-24">
        <div className="container-x grid items-start gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          {/* Contact details */}
          <Reveal>
            <h2 className="font-display text-3xl leading-none font-medium text-forest lg:text-4xl">{t('reservations')}</h2>
            <ul className="mt-6 space-y-4 border-t border-forest/10 pt-6 text-[0.92rem]">
              <li>
                <a
                  href={waLink(settings.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-forest/85 transition-colors hover:text-brass"
                >
                  <MessageCircle className="size-4 shrink-0 text-brass" aria-hidden />
                  WhatsApp · {settings.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${settings.reservationsEmail}`}
                  className="flex items-center gap-3 text-forest/85 transition-colors hover:text-brass"
                >
                  <Mail className="size-4 shrink-0 text-brass" aria-hidden />
                  {settings.reservationsEmail}
                </a>
              </li>
            </ul>

            <h2 className="mt-10 font-display text-3xl leading-none font-medium text-forest lg:text-4xl">{t('reception')}</h2>
            <ul className="mt-6 space-y-4 border-t border-forest/10 pt-6 text-[0.92rem]">
              <li>
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 text-forest/85 transition-colors hover:text-brass"
                >
                  <Phone className="size-4 shrink-0 text-brass" aria-hidden />
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-center gap-3 text-forest/85">
                <Clock className="size-4 shrink-0 text-brass" aria-hidden />
                {t('receptionValue')}
              </li>
              <li>
                <a href={`mailto:${settings.email}`} className="flex items-center gap-3 text-forest/85 transition-colors hover:text-brass">
                  <Mail className="size-4 shrink-0 text-brass" aria-hidden />
                  {settings.email}
                </a>
              </li>
            </ul>

            <h2 className="mt-10 font-display text-3xl leading-none font-medium text-forest lg:text-4xl">{t('addressTitle')}</h2>
            <address className="mt-6 flex items-start gap-3 border-t border-forest/10 pt-6 text-[0.92rem] leading-relaxed text-forest/85 not-italic">
              <MapPin className="mt-1 size-4 shrink-0 text-brass" aria-hidden />
              <span>
                {settings.name}
                <br />
                {address.line1}
                <br />
                {address.line2}, {address.city}
                <br />
                {address.region} {address.postalCode}, {address.country}
              </span>
            </address>
            <Link href="/location" className="link-quiet mt-5 text-[0.68rem] font-semibold tracking-[0.18em] text-forest uppercase">
              {tn('location')}
            </Link>

            <h2 className="mt-10 font-display text-3xl leading-none font-medium text-forest lg:text-4xl">{t('followTitle')}</h2>
            <div className="mt-5 flex items-center gap-3 border-t border-forest/10 pt-6">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-forest/20 text-forest transition-colors hover:border-brass hover:bg-brass hover:text-white"
                >
                  <Icon className="size-4" aria-hidden />
                </a>
              ))}
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={120}>
            <div className="bg-[#fffdf9] p-7 ring-1 ring-forest/8 lg:p-10">
              <h2 className="font-display text-[2.2rem] leading-none font-medium text-forest">{t('formTitle')}</h2>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">{t('formBody')}</p>
              <div className="mt-8">
                <ContactForm whatsapp={settings.whatsapp} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
