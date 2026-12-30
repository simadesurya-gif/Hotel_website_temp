import { defineField, defineType } from 'sanity';

/** Teks pendek dwibahasa (judul, label, nama). */
export const localizedString = defineType({
  name: 'localizedString',
  title: 'Teks dwibahasa',
  type: 'object',
  options: { collapsible: true, collapsed: false },
  fields: [
    defineField({ name: 'id', title: 'Bahasa Indonesia', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'en', title: 'English', type: 'string' }),
  ],
  preview: {
    select: { title: 'id', subtitle: 'en' },
  },
});

/** Teks panjang dwibahasa (paragraf; pisahkan paragraf dengan baris kosong). */
export const localizedText = defineType({
  name: 'localizedText',
  title: 'Paragraf dwibahasa',
  type: 'object',
  options: { collapsible: true, collapsed: false },
  fields: [
    defineField({ name: 'id', title: 'Bahasa Indonesia', type: 'text', rows: 4 }),
    defineField({ name: 'en', title: 'English', type: 'text', rows: 4 }),
  ],
  preview: {
    select: { title: 'id' },
  },
});

/**
 * Gambar + alt dwibahasa. `src` berisi path lokal (`/images/...`) atau URL
 * gambar publik (mis. CDN Sanity / CDN lain yang diizinkan di next.config.ts).
 */
export const localizedImage = defineType({
  name: 'localizedImage',
  title: 'Gambar dwibahasa',
  type: 'object',
  fields: [
    defineField({
      name: 'src',
      title: 'Path / URL gambar',
      type: 'string',
      description: 'Contoh: /images/hero.jpg atau URL https milik CDN gambar Anda.',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'alt', title: 'Teks alternatif', type: 'localizedString' }),
  ],
  preview: {
    select: { title: 'src', subtitle: 'alt.id' },
  },
});
