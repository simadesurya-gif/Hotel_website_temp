import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { getContent } from '@/lib/content';
import { localizedUrl } from '@/lib/seo';

type ChangeFrequency = 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';

interface EntryOptions {
  lastModified?: string | Date;
  changeFrequency?: ChangeFrequency;
  priority?: number;
}

const STATIC_PAGES: { path: string; changeFrequency: ChangeFrequency; priority: number }[] = [
  { path: '/', changeFrequency: 'weekly', priority: 1 },
  { path: '/rooms', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/booking', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/offers', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/dining', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/facilities', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/experiences', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/events', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/gallery', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/journal', changeFrequency: 'weekly', priority: 0.6 },
  { path: '/about', changeFrequency: 'yearly', priority: 0.5 },
  { path: '/reviews', changeFrequency: 'weekly', priority: 0.6 },
  { path: '/location', changeFrequency: 'yearly', priority: 0.5 },
  { path: '/faq', changeFrequency: 'monthly', priority: 0.5 },
  { path: '/contact', changeFrequency: 'yearly', priority: 0.5 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const content = await getContent();
  const now = new Date();

  const languagesFor = (path: string): Record<string, string> => {
    const languages: Record<string, string> = {};
    for (const locale of routing.locales) languages[locale] = localizedUrl(locale, path);
    languages['x-default'] = localizedUrl(routing.defaultLocale, path);
    return languages;
  };

  const entriesFor = (path: string, options: EntryOptions = {}): MetadataRoute.Sitemap =>
    routing.locales.map((locale) => ({
      url: localizedUrl(locale, path),
      lastModified: options.lastModified ?? now,
      changeFrequency: options.changeFrequency,
      priority: options.priority,
      alternates: { languages: languagesFor(path) },
    }));

  const dynamic: MetadataRoute.Sitemap = [
    ...content.rooms.map((room) => entriesFor(`/rooms/${room.slug}`, { changeFrequency: 'monthly', priority: 0.8 })),
    ...content.offers.map((offer) => entriesFor(`/offers/${offer.slug}`, { changeFrequency: 'weekly', priority: 0.7 })),
    ...content.journal.map((post) =>
      entriesFor(`/journal/${post.slug}`, { lastModified: new Date(`${post.date}T00:00:00Z`), changeFrequency: 'monthly', priority: 0.6 }),
    ),
    ...content.legal.map((page) =>
      entriesFor(`/legal/${page.slug}`, { lastModified: new Date(`${page.updated}T00:00:00Z`), changeFrequency: 'yearly', priority: 0.2 }),
    ),
  ].flat();

  const statics = STATIC_PAGES.flatMap((page) =>
    entriesFor(page.path, { changeFrequency: page.changeFrequency, priority: page.priority }),
  );

  return [...statics, ...dynamic];
}
