// Downloads curated Unsplash photos into public/images and writes CREDITS.md.
// Usage: node scripts/fetch-images.mjs
import { mkdir, writeFile } from 'node:fs/promises';
import { createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'public', 'images');

/**
 * Each entry: output file -> search query, orientation hint, pick index (after filtering),
 * width, height. `pick` chooses among the top results of the search.
 */
const TARGETS = [
  // Hero & atmosphere
  { file: 'hero.jpg', q: 'ubud bali resort infinity pool jungle', w: 2400, h: 1350, pick: 0 },
  { file: 'hero-2.jpg', q: 'bali resort pool jungle view', w: 2000, h: 1250, pick: 0 },
  { file: 'hero-3.jpg', q: 'ubud bali villa terrace jungle', w: 2000, h: 1250, pick: 0 },
  { file: 'about.jpg', q: 'bali resort architecture jungle', w: 1400, h: 1700, pick: 0 },
  { file: 'pool.jpg', q: 'infinity pool resort jungle', w: 1600, h: 1000, pick: 1 },

  // Rooms
  { file: 'room-jungle-suite-1.jpg', q: 'luxury hotel bedroom canopy bed', w: 1600, h: 1067, pick: 0 },
  { file: 'room-jungle-suite-2.jpg', q: 'hotel room balcony jungle view', w: 1600, h: 1067, pick: 0 },
  { file: 'room-jungle-suite-3.jpg', q: 'luxury hotel bathroom bathtub', w: 1600, h: 1067, pick: 0 },
  { file: 'room-pool-villa-1.jpg', q: 'private pool villa bali bedroom', w: 1600, h: 1067, pick: 0 },
  { file: 'room-pool-villa-2.jpg', q: 'villa private pool tropical', w: 1600, h: 1067, pick: 0 },
  { file: 'room-pool-villa-3.jpg', q: 'outdoor shower bathroom tropical villa', w: 1600, h: 1067, pick: 0 },
  { file: 'room-garden-deluxe-1.jpg', q: 'hotel room garden view balcony', w: 1600, h: 1067, pick: 0 },
  { file: 'room-garden-deluxe-2.jpg', q: 'boutique hotel bedroom warm interior', w: 1600, h: 1067, pick: 0 },
  { file: 'room-garden-deluxe-3.jpg', q: 'hotel room bathrobes amenities', w: 1600, h: 1067, pick: 0 },
  { file: 'room-family-loft-1.jpg', q: 'family suite hotel room interior', w: 1600, h: 1067, pick: 0 },
  { file: 'room-family-loft-2.jpg', q: 'hotel living room sofa tropical', w: 1600, h: 1067, pick: 0 },
  { file: 'room-family-loft-3.jpg', q: 'hotel kids room bunk bed', w: 1600, h: 1067, pick: 0 },

  // Dining
  { file: 'dining.jpg', q: 'fine dining restaurant table candlelight', w: 1600, h: 1067, pick: 0 },
  { file: 'dining-breakfast.jpg', q: 'floating breakfast bali pool', w: 1600, h: 1067, pick: 0 },
  { file: 'dining-bar.jpg', q: 'tropical cocktail bar', w: 1600, h: 1067, pick: 0 },

  // Wellness & facilities
  { file: 'spa.jpg', q: 'spa massage flowers bali', w: 1600, h: 1067, pick: 0 },
  { file: 'spa-bath.jpg', q: 'flower bath outdoor bathtub', w: 1600, h: 1067, pick: 0 },
  { file: 'yoga.jpg', q: 'yoga pavilion bali jungle', w: 1600, h: 1067, pick: 0 },
  { file: 'experiences-cooking.jpg', q: 'bali cooking class traditional', w: 1600, h: 1067, pick: 0 },
  { file: 'experiences-rice.jpg', q: 'tegallalang rice terrace ubud', w: 1600, h: 1067, pick: 0 },
  { file: 'experiences-temple.jpg', q: 'ubud bali temple', w: 1600, h: 1067, pick: 0 },
  { file: 'experiences-waterfall.jpg', q: 'bali waterfall jungle', w: 1600, h: 1067, pick: 0 },

  // Offers / events
  { file: 'offer-romance.jpg', q: 'romantic dinner pool sunset', w: 1600, h: 1067, pick: 0 },
  { file: 'offer-wellness.jpg', q: 'wellness retreat spa relax', w: 1600, h: 1067, pick: 0 },
  { file: 'offer-escape.jpg', q: 'bali vacation pool relax', w: 1600, h: 1067, pick: 0 },
  { file: 'events-wedding.jpg', q: 'garden wedding setup tropical bali', w: 1600, h: 1067, pick: 0 },
  { file: 'events-meeting.jpg', q: 'elegant meeting room hotel', w: 1600, h: 1067, pick: 0 },

  // Journal
  { file: 'journal-1.jpg', q: 'ubud bali rice field morning', w: 1400, h: 1000, pick: 0 },
  { file: 'journal-2.jpg', q: 'bali coffee plantation', w: 1400, h: 1000, pick: 0 },
  { file: 'journal-3.jpg', q: 'bali temple ceremony', w: 1400, h: 1000, pick: 0 },
  { file: 'journal-4.jpg', q: 'ubud market bali', w: 1400, h: 1000, pick: 0 },

  // Gallery extras
  { file: 'gallery-1.jpg', q: 'bali resort detail tropical plants', w: 1400, h: 1000, pick: 0 },
  { file: 'gallery-2.jpg', q: 'bali sunrise palm trees', w: 1400, h: 1000, pick: 0 },
  { file: 'gallery-3.jpg', q: 'tropical resort dinner table', w: 1400, h: 1000, pick: 0 },
];

const used = new Set();
const credits = [];
const failures = [];

async function search(query) {
  const url = `https://unsplash.com/napi/search/photos?query=${encodeURIComponent(query)}&per_page=12&orientation=landscape`;
  const res = await fetch(url, { headers: { Accept: 'application/json', 'User-Agent': 'AranyaUbudTemplate/1.0' } });
  if (!res.ok) throw new Error(`search ${res.status}`);
  const data = await res.json();
  return data.results ?? [];
}

async function download(url, dest) {
  const res = await fetch(url, { headers: { 'User-Agent': 'AranyaUbudTemplate/1.0' } });
  if (!res.ok) throw new Error(`download ${res.status}`);
  if (!res.body) throw new Error('empty body');
  await pipeline(res.body, createWriteStream(dest));
}

await mkdir(OUT, { recursive: true });

for (const t of TARGETS) {
  try {
    const results = await search(t.q);
    const candidates = results.filter((r) => !used.has(r.id) && r.width >= 1200);
    const choice = candidates[t.pick ?? 0];
    if (!choice) {
      failures.push(`${t.file}: no candidate for "${t.q}"`);
      continue;
    }
    used.add(choice.id);
    const raw = `${choice.urls.raw}&w=${t.w}&h=${t.h}&fit=crop&crop=entropy&q=80&fm=jpg`;
    await download(raw, path.join(OUT, t.file));
    credits.push({
      file: t.file,
      photographer: choice.user?.name ?? 'Unsplash contributor',
      username: choice.user?.username ?? '',
      link: choice.links?.html ?? '',
      description: choice.alt_description ?? choice.description ?? t.q,
    });
    console.log(`ok  ${t.file.padEnd(28)} <- ${choice.id} (${choice.width}x${choice.height}) ${String(choice.alt_description ?? '').slice(0, 70)}`);
  } catch (err) {
    failures.push(`${t.file}: ${err.message}`);
    console.error(`ERR ${t.file}: ${err.message}`);
  }
}

const md = [
  '# Image credits',
  '',
  'All photos are downloaded from [Unsplash](https://unsplash.com) and used under the [Unsplash License](https://unsplash.com/license).',
  'Replace them with the hotel\'s own photography before launch.',
  '',
  '| File | Photographer | Source |',
  '| --- | --- | --- |',
  ...credits.map((c) => `| \`${c.file}\` | ${c.photographer} | [Unsplash](${c.link}) |`),
  '',
].join('\n');
await writeFile(path.join(ROOT, 'public', 'images', 'CREDITS.md'), md, 'utf8');
await writeFile(path.join(ROOT, 'public', 'images', 'credits.json'), JSON.stringify(credits, null, 2), 'utf8');

console.log(`\nDownloaded ${credits.length}/${TARGETS.length}. Failures: ${failures.length}`);
if (failures.length) console.log(failures.join('\n'));
