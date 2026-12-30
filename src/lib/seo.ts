import type { Metadata } from 'next';
import { routing } from '@/i18n/routing';
import type { FaqItem, JournalPost, Offer, RoomType, SiteContent } from '@/content/types';
import { pick } from './utils';

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.aranyaubud.com').replace(/\/+$/, '');

/** URL absolut dengan prefix locale. `path` diawali "/" (mis. "/rooms" atau "/"). */
export function localizedUrl(locale: string, path: string): string {
  const clean = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  return `${siteUrl}/${locale}${clean}`;
}

interface MetadataInput {
  locale: string;
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  /** true = judul dipakai apa adanya (untuk halaman beranda). */
  absoluteTitle?: boolean;
  publishedTime?: string;
}

export function buildMetadata({
  locale,
  title,
  description,
  path,
  image = '/images/hero.jpg',
  type = 'website',
  absoluteTitle = false,
  publishedTime,
}: MetadataInput): Metadata {
  const url = localizedUrl(locale, path);
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = localizedUrl(l, path);
  languages['x-default'] = localizedUrl(routing.defaultLocale, path);

  const imageUrl = image.startsWith('http') ? image : `${siteUrl}${image}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Aranya Ubud',
      locale: locale === 'id' ? 'id_ID' : 'en_US',
      type,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  };
}

/* ───────────────────────────── JSON-LD ───────────────────────────── */

export function hotelJsonLd(content: SiteContent, locale: string) {
  const { settings, facilities } = content;
  return {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    '@id': `${siteUrl}/#hotel`,
    name: settings.name,
    description: pick(settings.description, locale),
    url: localizedUrl(locale, '/'),
    telephone: settings.phone,
    email: settings.email,
    image: [`${siteUrl}/images/hero.jpg`, `${siteUrl}/images/hero-2.jpg`, `${siteUrl}/images/pool.jpg`],
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${settings.address.line1}, ${settings.address.line2}`,
      addressLocality: settings.address.city,
      addressRegion: settings.address.region,
      postalCode: settings.address.postalCode,
      addressCountry: 'ID',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: settings.coordinates.lat,
      longitude: settings.coordinates.lng,
    },
    starRating: { '@type': 'Rating', ratingValue: settings.starRating, bestRating: 5 },
    priceRange: 'IDR 3,200,000 – IDR 8,900,000',
    checkinTime: settings.checkIn,
    checkoutTime: settings.checkOut,
    petsAllowed: false,
    sameAs: [settings.socials.instagram, settings.socials.facebook, settings.socials.tripadvisor],
    amenityFeature: facilities.map((f) => ({
      '@type': 'LocationFeatureSpecification',
      name: pick(f.name, locale),
      value: true,
    })),
  };
}

export function websiteJsonLd(locale: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: 'Aranya Ubud',
    url: localizedUrl(locale, '/'),
    inLanguage: routing.locales,
    publisher: { '@id': `${siteUrl}/#hotel` },
  };
}

export function roomJsonLd(room: RoomType, locale: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HotelRoom',
    name: pick(room.name, locale),
    description: pick(room.description, locale),
    url: localizedUrl(locale, `/rooms/${room.slug}`),
    image: room.images.map((img) => `${siteUrl}${img.src}`),
    occupancy: {
      '@type': 'QuantitativeValue',
      maxValue: room.maxAdults + room.maxChildren,
      unitText: 'guests',
    },
    bed: { '@type': 'BedDetails', typeOfBed: pick(room.beds, locale) },
    floorSize: { '@type': 'QuantitativeValue', value: room.size, unitCode: 'MTK' },
    amenityFeature: room.amenities.map((a) => ({
      '@type': 'LocationFeatureSpecification',
      name: pick(a.label, locale),
      value: true,
    })),
    offers: {
      '@type': 'Offer',
      price: room.priceFrom,
      priceCurrency: 'IDR',
      availability: 'https://schema.org/InStock',
      url: localizedUrl(locale, `/booking?room=${room.slug}`),
    },
  };
}

export function offerJsonLd(offer: Offer, locale: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Offer',
    name: pick(offer.title, locale),
    description: pick(offer.summary, locale),
    url: localizedUrl(locale, `/offers/${offer.slug}`),
    image: `${siteUrl}${offer.image}`,
    price: offer.priceFrom,
    priceCurrency: 'IDR',
    priceValidUntil: offer.validUntil,
    availability: 'https://schema.org/InStock',
    seller: { '@type': 'Hotel', name: 'Aranya Ubud' },
  };
}

export function faqJsonLd(faqs: FaqItem[], locale: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: pick(f.question, locale),
      acceptedAnswer: { '@type': 'Answer', text: pick(f.answer, locale) },
    })),
  };
}

export function articleJsonLd(post: JournalPost, locale: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: pick(post.title, locale),
    description: pick(post.excerpt, locale),
    image: `${siteUrl}${post.cover}`,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: locale,
    author: { '@type': 'Person', name: post.author },
    publisher: { '@type': 'Organization', name: 'Aranya Ubud', url: siteUrl },
    mainEntityOfPage: localizedUrl(locale, `/journal/${post.slug}`),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[], locale: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: localizedUrl(locale, item.path),
    })),
  };
}
