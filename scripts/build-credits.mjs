// Regenerates public/images/CREDITS.md from public/images/credits.json.
// Usage: node scripts/build-credits.mjs
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'public', 'images');
const credits = JSON.parse(await readFile(path.join(OUT, 'credits.json'), 'utf8'));

const lines = [
  '# Image credits',
  '',
  'All photos were downloaded from [Unsplash](https://unsplash.com) and are used as **demo placeholders only**.',
  'Replace them with the hotel\'s own licensed photography before launch.',
  '',
  '- **Unsplash License** — free to use under the [Unsplash License](https://unsplash.com/license).',
  '- **Unsplash+** — preview file of a premium photo. The preview carries a watermark and requires an active',
  '  [Unsplash+](https://unsplash.com/plus) subscription (or replacement) before production use.',
  '',
  '| File | Photographer | License | Source |',
  '| --- | --- | --- | --- |',
];

for (const item of credits) {
  const license = item.license === 'unsplash+' ? 'Unsplash+' : 'Unsplash License';
  lines.push(`| \`${item.file}\` | ${item.photographer} | ${license} | [Unsplash](${item.link}) |`);
}

await writeFile(path.join(OUT, 'CREDITS.md'), lines.join('\n') + '\n', 'utf8');
console.log(`CREDITS.md written (${credits.length} entries)`);
