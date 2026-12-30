import { about, home, location, settings } from './site';
import { rooms } from './rooms';
import { facilities } from './facilities';
import { dining } from './dining';
import { experiences } from './experiences';
import { offers } from './offers';
import { events } from './events';
import { testimonials } from './testimonials';
import { faqs } from './faqs';
import { journal } from './journal';
import { gallery } from './gallery';
import { legal } from './legal';
import type { SiteContent } from './types';

/** Konten bawaan (seed) — dipakai saat Sanity belum dikonfigurasi. */
export const seedContent: SiteContent = {
  settings,
  home,
  rooms,
  facilities,
  dining,
  experiences,
  offers,
  events,
  testimonials,
  faqs,
  journal,
  gallery,
  legal,
  about,
  location,
};

export * from './types';
export { settings, home, about, location, rooms, facilities, dining, experiences, offers, events, testimonials, faqs, journal, gallery, legal };
