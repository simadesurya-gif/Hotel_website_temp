export type Locale = 'id' | 'en';

/** Semua teks yang tampil ke tamu disimpan dalam dua bahasa. */
export type Localized = Record<Locale, string>;

export interface LocalizedImage {
  src: string;
  alt: Localized;
}

export interface Amenity {
  /** Kunci ikon, dipetakan ke lucide-react di components/ui/AmenityIcon.tsx */
  icon: string;
  label: Localized;
}

export interface SiteSettings {
  name: string;
  legalName: string;
  tagline: Localized;
  description: Localized;
  starRating: number;
  address: {
    line1: string;
    line2: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
  };
  coordinates: { lat: number; lng: number };
  phone: string;
  whatsapp: string;
  email: string;
  reservationsEmail: string;
  checkIn: string;
  checkOut: string;
  socials: {
    instagram: string;
    facebook: string;
    tripadvisor: string;
  };
  mapEmbedUrl: string;
}

export interface HeroContent {
  kicker: Localized;
  title: Localized;
  subtitle: Localized;
  image: string;
  alt: Localized;
}

export interface StatItem {
  value: string;
  label: Localized;
}

export interface Pillar {
  icon: string;
  title: Localized;
  text: Localized;
  image: string;
  href: string;
}

export interface HomeContent {
  hero: HeroContent;
  intro: {
    kicker: Localized;
    title: Localized;
    body: Localized;
    image: LocalizedImage;
    accentImage: LocalizedImage;
    bulletPoints: Localized[];
  };
  stats: StatItem[];
  pillars: {
    kicker: Localized;
    title: Localized;
    items: Pillar[];
  };
  roomsSection: {
    kicker: Localized;
    title: Localized;
    body: Localized;
  };
  diningTeaser: {
    kicker: Localized;
    title: Localized;
    body: Localized;
    image: LocalizedImage;
    hours: Localized;
  };
  journalTeaser: {
    kicker: Localized;
    title: Localized;
  };
  cta: {
    kicker: Localized;
    title: Localized;
    body: Localized;
    image: string;
  };
}

export interface RoomType {
  slug: string;
  name: Localized;
  shortDescription: Localized;
  description: Localized;
  size: number;
  maxAdults: number;
  maxChildren: number;
  beds: Localized;
  view: Localized;
  /** Harga per malam dalam IDR (mata uang dasar). */
  priceFrom: number;
  images: LocalizedImage[];
  amenities: Amenity[];
  highlights: Localized[];
  featured: boolean;
}

export type FacilityCategory = 'wellness' | 'leisure' | 'services';

export interface Facility {
  slug: string;
  name: Localized;
  category: FacilityCategory;
  icon: string;
  description: Localized;
  hours: Localized;
  image: string;
  imageAlt: Localized;
  features: Localized[];
}

export interface MenuItem {
  name: Localized;
  description: Localized;
  price: number;
}

export interface DiningVenue {
  slug: string;
  name: Localized;
  type: Localized;
  description: Localized;
  hours: Localized;
  dressCode: Localized;
  image: string;
  imageAlt: Localized;
  highlights: Localized[];
  menu: MenuItem[];
}

export interface Experience {
  slug: string;
  name: Localized;
  summary: Localized;
  description: Localized;
  duration: Localized;
  price: Localized;
  image: string;
  imageAlt: Localized;
  highlights: Localized[];
}

export interface Offer {
  slug: string;
  title: Localized;
  summary: Localized;
  description: Localized;
  badge: Localized;
  image: string;
  imageAlt: Localized;
  priceFrom: number;
  priceNote: Localized;
  validUntil: string;
  promoCode: string;
  includes: Localized[];
  terms: Localized[];
  featured: boolean;
}

export interface EventSpace {
  slug: string;
  name: Localized;
  description: Localized;
  image: string;
  imageAlt: Localized;
  capacities: { layout: Localized; count: number }[];
  features: Localized[];
}

export interface EventPackage {
  slug: string;
  name: Localized;
  description: Localized;
  priceFrom: number;
  priceNote: Localized;
  includes: Localized[];
}

export interface EventsContent {
  intro: Localized;
  spaces: EventSpace[];
  packages: EventPackage[];
}

export interface Testimonial {
  id: string;
  name: string;
  origin: Localized;
  rating: number;
  quote: Localized;
  source: string;
  date: string;
}

export interface FaqItem {
  id: string;
  category: 'booking' | 'stay' | 'dining' | 'transport' | 'policy';
  question: Localized;
  answer: Localized;
}

export interface JournalPost {
  slug: string;
  title: Localized;
  excerpt: Localized;
  category: Localized;
  date: string;
  readingTime: number;
  author: string;
  cover: string;
  coverAlt: Localized;
  /** Paragraf dipisahkan baris kosong; baris diawali "## " menjadi subjudul. */
  body: Localized;
}

export type GalleryCategory = 'resort' | 'rooms' | 'dining' | 'wellness' | 'surroundings';

export interface GalleryImage {
  src: string;
  alt: Localized;
  category: GalleryCategory;
}

export interface LegalPage {
  slug: 'privacy' | 'terms' | 'cancellation' | 'cookie';
  title: Localized;
  updated: string;
  body: Localized;
}

export interface PageIntro {
  kicker: Localized;
  title: Localized;
  body: Localized;
}

export interface AboutContent {
  intro: PageIntro;
  story: {
    title: Localized;
    body: Localized;
  };
  values: { icon: string; title: Localized; text: Localized }[];
  image: LocalizedImage;
  imageSecondary: LocalizedImage;
}

export interface LocationContent {
  intro: PageIntro;
  distanceNotes: { label: Localized; value: Localized }[];
  nearby: { name: Localized; category: Localized; distance: string; travel: Localized }[];
  transport: { icon: string; title: Localized; text: Localized }[];
}

export interface SiteContent {
  settings: SiteSettings;
  home: HomeContent;
  rooms: RoomType[];
  facilities: Facility[];
  dining: DiningVenue[];
  experiences: Experience[];
  offers: Offer[];
  events: EventsContent;
  testimonials: Testimonial[];
  faqs: FaqItem[];
  journal: JournalPost[];
  gallery: GalleryImage[];
  legal: LegalPage[];
  about: AboutContent;
  location: LocationContent;
}
