import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight, CalendarClock, Check, ChevronDown } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { getContent } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { pick, pickList } from '@/lib/utils';
import { BookingBar } from '@/components/booking/BookingBar';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { AmenityIcon } from '@/components/ui/AmenityIcon';
import { RoomCard } from '@/components/rooms/RoomCard';
import { OfferCard } from '@/components/offers/OfferCard';
import { TestimonialCard } from '@/components/reviews/TestimonialCard';
import { JournalCard } from '@/components/journal/JournalCard';
import { CtaBand } from '@/components/layout/CtaBand';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.home' });
  return buildMetadata({
    locale,
    title: t('title'),
    description: t('description'),
    path: '/',
    absoluteTitle: true,
  });
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('home');
  const tc = await getTranslations('common');
  const content = await getContent();
  const { home, rooms, offers, testimonials, journal } = content;

  const featuredRooms = rooms.filter((room) => room.featured).slice(0, 3);
  const featuredOffers = offers.filter((offer) => offer.featured).slice(0, 3);
  const introParagraphs = pick(home.intro.body, locale).split(/\n\s*\n/).filter(Boolean);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-forest-deep text-ivory">
        <Image
          src={home.hero.image}
          alt={pick(home.hero.alt, locale)}
          fill
          priority
          sizes="100vw"
          className="animate-kenburns object-cover"
          style={{ objectPosition: 'center 55%' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/45 to-forest-deep/35" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/55 via-transparent to-transparent" aria-hidden />

        <div className="container-x relative z-10 w-full pt-40 pb-48 lg:pb-56">
          <p className="eyebrow animate-rise-in flex items-center gap-3 text-brass-light">
            <span className="inline-block h-px w-9 bg-brass-light/70" aria-hidden />
            {pick(home.hero.kicker, locale)}
          </p>
          <h1
            className="animate-rise-in mt-6 max-w-5xl font-display text-[clamp(3rem,7.6vw,6.9rem)] leading-[0.94] font-medium text-balance"
            style={{ animationDelay: '120ms' }}
          >
            {pick(home.hero.title, locale)}
          </h1>
          <p
            className="animate-rise-in mt-7 max-w-xl text-[0.98rem] leading-relaxed text-ivory/80 sm:text-[1.05rem]"
            style={{ animationDelay: '240ms' }}
          >
            {pick(home.hero.subtitle, locale)}
          </p>
          <div className="animate-rise-in mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: '360ms' }}>
            <Link href="/rooms" className="btn btn-primary">
              {t('heroCtaRooms')}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link href="/offers" className="btn btn-outline-light">
              {t('heroCtaOffers')}
            </Link>
          </div>
        </div>

        <a
          href="#discover"
          aria-label={tc('scrollDown')}
          className="absolute bottom-36 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-ivory/60 transition-colors hover:text-ivory lg:flex"
        >
          <span className="text-[0.6rem] font-semibold tracking-[0.3em] uppercase">{t('scroll')}</span>
          <ChevronDown className="size-4 animate-bounce" aria-hidden />
        </a>
      </section>

      {/* ── Booking bar ──────────────────────────────────────────────── */}
      <section className="relative z-20 -mt-28 lg:-mt-24" aria-label={t('heroCtaRooms')}>
        <div className="container-x">
          <BookingBar variant="hero" />
        </div>
      </section>

      {/* ── Intro ────────────────────────────────────────────────────── */}
      <section id="discover" className="scroll-mt-24 py-24 lg:py-32">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal className="relative pb-14 lg:pb-16">
            <div className="relative aspect-[4/5] w-[84%] overflow-hidden bg-sand">
              <Image
                src={home.intro.image.src}
                alt={pick(home.intro.image.alt, locale)}
                fill
                sizes="(min-width: 1024px) 40vw, 84vw"
                className="object-cover"
              />
            </div>
            <div className="absolute right-0 bottom-0 aspect-square w-[48%] overflow-hidden bg-sand ring-8 ring-ivory">
              <Image
                src={home.intro.accentImage.src}
                alt={pick(home.intro.accentImage.alt, locale)}
                fill
                sizes="(min-width: 1024px) 22vw, 46vw"
                className="object-cover"
              />
            </div>
            <span
              className="absolute top-8 -left-4 hidden h-28 w-px bg-brass/60 lg:block"
              aria-hidden
            />
          </Reveal>

          <Reveal delay={120}>
            <SectionHeading
              kicker={pick(home.intro.kicker, locale)}
              title={pick(home.intro.title, locale)}
              titleClassName="lg:text-[3.1rem]"
            />
            <div className="mt-6 space-y-4 text-[0.96rem] leading-[1.85] text-muted">
              {introParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {pickList(home.intro.bulletPoints, locale).map((point) => (
                <li key={point} className="flex items-start gap-3 text-[0.86rem] text-forest/85">
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brass/15 text-brass">
                    <Check className="size-3" strokeWidth={2.5} aria-hidden />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <Link
              href="/about"
              className="link-quiet mt-10 text-[0.7rem] font-semibold tracking-[0.2em] text-forest uppercase"
            >
              {tc('learnMore')}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Reveal>
        </div>

        {/* Stats */}
        <div className="container-x mt-20 lg:mt-28">
          <dl className="grid grid-cols-2 gap-y-10 border-t border-forest/12 pt-10 lg:grid-cols-4">
            {home.stats.map((stat, index) => (
              <Reveal key={stat.value} delay={index * 90} className="px-2 lg:px-8 lg:not-first:border-l lg:not-first:border-forest/10">
                <dt className="sr-only">{pick(stat.label, locale)}</dt>
                <dd>
                  <span className="block font-display text-5xl leading-none font-medium text-forest lg:text-6xl">
                    {stat.value}
                  </span>
                  <span className="mt-3 block max-w-[13rem] text-[0.8rem] leading-snug text-muted">
                    {pick(stat.label, locale)}
                  </span>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Pillars ──────────────────────────────────────────────────── */}
      <section className="bg-[#f1eadc] py-24 lg:py-32">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              kicker={pick(home.pillars.kicker, locale)}
              title={pick(home.pillars.title, locale)}
              align="center"
              titleClassName="lg:text-[3.3rem]"
            />
          </Reveal>

          <div className="mt-14 grid gap-10 md:grid-cols-3 lg:gap-8">
            {home.pillars.items.map((pillar, index) => (
              <Reveal key={pillar.href} delay={index * 110}>
                <article className="group flex h-full flex-col">
                  <Link href={pillar.href} className="relative block aspect-[4/5] overflow-hidden bg-sand" tabIndex={-1} aria-hidden>
                    <Image
                      src={pillar.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-[1300ms] ease-out group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/75 via-forest-deep/10 to-transparent" aria-hidden />
                    <span className="absolute bottom-6 left-6 inline-flex size-12 items-center justify-center rounded-full border border-ivory/35 bg-forest-deep/30 text-brass-light backdrop-blur-sm">
                      <AmenityIcon name={pillar.icon} className="size-5" />
                    </span>
                  </Link>
                  <h3 className="mt-6 font-display text-[1.9rem] leading-tight font-medium text-forest">
                    <Link href={pillar.href} className="transition-colors hover:text-brass">
                      {pick(pillar.title, locale)}
                    </Link>
                  </h3>
                  <p className="mt-3 flex-1 text-[0.9rem] leading-relaxed text-muted">{pick(pillar.text, locale)}</p>
                  <Link
                    href={pillar.href}
                    className="link-quiet mt-6 self-start text-[0.68rem] font-semibold tracking-[0.2em] text-forest uppercase"
                  >
                    {t('pillarsCta')}
                    <ArrowRight className="size-3.5" aria-hidden />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Rooms ────────────────────────────────────────────────────── */}
      <section className="py-24 lg:py-32">
        <div className="container-x">
          <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              kicker={pick(home.roomsSection.kicker, locale)}
              title={pick(home.roomsSection.title, locale)}
              body={pick(home.roomsSection.body, locale)}
              className="max-w-2xl"
              titleClassName="lg:text-[3.1rem]"
            />
            <Link href="/rooms" className="btn btn-outline-dark shrink-0 self-start lg:self-auto">
              {t('roomsCta')}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Reveal>

          <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {featuredRooms.map((room, index) => (
              <Reveal key={room.slug} delay={index * 100}>
                <RoomCard room={room} priority={index === 0} />
              </Reveal>
            ))}
          </div>
          <p className="mt-10 text-xs leading-relaxed text-muted">{tc('priceNote')}</p>
        </div>
      </section>

      {/* ── Dining teaser ────────────────────────────────────────────── */}
      <section className="bg-forest text-ivory">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[340px] overflow-hidden sm:min-h-[460px] lg:min-h-[680px]">
            <Image
              src={home.diningTeaser.image.src}
              alt={pick(home.diningTeaser.image.alt, locale)}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex items-center px-6 py-20 sm:px-12 lg:px-16 lg:py-24 xl:px-24">
            <Reveal className="max-w-xl">
              <SectionHeading
                kicker={pick(home.diningTeaser.kicker, locale)}
                title={pick(home.diningTeaser.title, locale)}
                tone="light"
                titleClassName="lg:text-[3.1rem]"
              />
              <p className="mt-6 text-[0.95rem] leading-[1.9] text-ivory/70">{pick(home.diningTeaser.body, locale)}</p>
              <p className="mt-7 flex items-center gap-2.5 text-[0.78rem] tracking-wide text-ivory/75">
                <CalendarClock className="size-4 text-brass-light" aria-hidden />
                {pick(home.diningTeaser.hours, locale)}
              </p>
              <Link href="/dining" className="btn btn-outline-light mt-9">
                {tc('learnMore')}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Offers ───────────────────────────────────────────────────── */}
      <section className="py-24 lg:py-32">
        <div className="container-x">
          <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              kicker={t('offersKicker')}
              title={t('offersTitle')}
              body={t('offersBody')}
              className="max-w-2xl"
              titleClassName="lg:text-[3.1rem]"
            />
            <Link href="/offers" className="btn btn-outline-dark shrink-0 self-start lg:self-auto">
              {t('offersCta')}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Reveal>

          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featuredOffers.map((offer, index) => (
              <Reveal key={offer.slug} delay={index * 100} className="h-full">
                <OfferCard offer={offer} priority={index === 0} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────────── */}
      <section className="bg-[#f1eadc] py-24 lg:py-32">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              kicker={t('testimonialsKicker')}
              title={t('testimonialsTitle')}
              body={t('testimonialsBody')}
              align="center"
              titleClassName="lg:text-[3.3rem]"
            />
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.slice(0, 3).map((testimonial, index) => (
              <Reveal key={testimonial.id} delay={index * 100} className="h-full">
                <TestimonialCard testimonial={testimonial} />
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/reviews" className="btn btn-outline-dark">
              {t('reviewsCta')}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Journal ──────────────────────────────────────────────────── */}
      <section className="py-24 lg:py-32">
        <div className="container-x">
          <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              kicker={pick(home.journalTeaser.kicker, locale)}
              title={pick(home.journalTeaser.title, locale)}
              titleClassName="lg:text-[3.1rem]"
            />
            <Link href="/journal" className="btn btn-outline-dark shrink-0 self-start lg:self-auto">
              {t('journalCta')}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Reveal>

          <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {journal.slice(0, 3).map((post, index) => (
              <Reveal key={post.slug} delay={index * 100}>
                <JournalCard post={post} priority={index === 0} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
