// Supporting script for picking extra photos.
//   node scripts/fetch-selected.mjs search "bali infinity pool jungle"
//   node scripts/fetch-selected.mjs get <output-file> <photo-id> [w] [h]
import { createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import path from 'node:path';

const OUT = path.resolve(import.meta.dirname, '..', 'public', 'images');
const [mode, ...args] = process.argv.slice(2);

async function search(query, perPage = 10) {
  const url = `https://unsplash.com/napi/search/photos?query=${encodeURIComponent(query)}&per_page=${perPage}&orientation=landscape`;
  const res = await fetch(url, { headers: { Accept: 'application/json', 'User-Agent': 'AranyaUbudTemplate/1.0' } });
  if (!res.ok) throw new Error(`search ${res.status}`);
  const data = await res.json();
  return data.results ?? [];
}

if (mode === 'search') {
  const query = args.join(' ');
  const results = await search(query);
  for (const r of results) {
    console.log(`${r.id}  ${r.width}x${r.height}  by ${r.user?.name}\n    ${(r.alt_description ?? r.description ?? '').slice(0, 110)}`);
  }
} else if (mode === 'get') {
  const [file, id, w = '1600', h = '1067'] = args;
  const url = `https://unsplash.com/napi/photos/${id}`;
  const res = await fetch(url, { headers: { Accept: 'application/json', 'User-Agent': 'AranyaUbudTemplate/1.0' } });
  if (!res.ok) throw new Error(`photo ${res.status}`);
  const p = await res.json();
  const raw = `${p.urls.raw}&w=${w}&h=${h}&fit=crop&crop=entropy&q=80&fm=jpg`;
  const dl = await fetch(raw, { headers: { 'User-Agent': 'AranyaUbudTemplate/1.0' } });
  if (!dl.ok || !dl.body) throw new Error(`download ${dl.status}`);
  const dest = path.join(OUT, file);
  await pipeline(dl.body, createWriteStream(dest));
  console.log(`saved ${file} <- ${id} (${p.width}x${p.height}) by ${p.user?.name}: ${p.alt_description ?? ''}`);
  console.log(`credit: ${p.user?.name} | ${p.links?.html}`);
}
