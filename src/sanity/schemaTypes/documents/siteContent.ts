import { defineArrayMember, defineField, defineType } from 'sanity';

/* ── Helper pembentuk field ─────────────────────────────────────────────── */

type Field = ReturnType<typeof defineField>;
type Member = ReturnType<typeof defineArrayMember>;

function label(name: string): string {
  const spaced = name.replace(/([A-Z])/g, ' $1').replace(/[_-]/g, ' ');
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

const S = (name: string, title?: string, extra: Record<string, unknown> = {}): Field =>
  defineField({ name, title: title ?? label(name), type: 'string', ...extra } as never);

const T = (name: string, title?: string): Field =>
  defineField({ name, title: title ?? label(name), type: 'text', rows: 3 });

const N = (name: string, title?: string): Field =>
  defineField({ name, title: title ?? label(name), type: 'number' });

const B = (name: string, title?: string): Field =>
  defineField({ name, title: title ?? label(name), type: 'boolean', initialValue: true });

const DateF = (name: string, title?: string): Field =>
  defineField({ name, title: title ?? label(name), type: 'date' });

const L = (name: string, title?: string): Field =>
  defineField({ name, title: title ?? label(name), type: 'localizedString' } as never);

const LT = (name: string, title?: string): Field =>
  defineField({ name, title: title ?? label(name), type: 'localizedText' } as never);

/** Daftar poin dwibahasa — setiap poin adalah objek { id, en }. */
const LL = (name: string, title?: string): Field =>
  defineField({
    name,
    title: title ?? label(name),
    type: 'array',
    of: [{ type: 'localizedString' }],
  } as never);

const IMG = (name: string, title?: string): Field =>
  defineField({ name, title: title ?? label(name), type: 'localizedImage' } as never);

const OPTIONS = (list: string[]) => ({ list: list.map((value) => ({ title: label(value), value })) });

const obj = (name: string, fields: Field[], title?: string) => ({
  type: 'object',
  name,
  title: title ?? label(name),
  fields,
});

const arr = (name: string, of: Member[], title?: string): Field =>
  defineField({ name, title: title ?? label(name), type: 'array', of } as never);

const pageIntro = () => obj('intro', [L('kicker'), L('title'), LT('body')]);

/* ── Dokumen tunggal ────────────────────────────────────────────────────── */

export const siteContent = defineType({
  name: 'siteContent',
  title: 'Konten Situs',
  type: 'document',
  groups: [
    { name: 'settings', title: 'Pengaturan & kontak', default: true },
    { name: 'home', title: 'Beranda' },
    { name: 'rooms', title: 'Kamar & vila' },
    { name: 'facilities', title: 'Spa & fasilitas' },
    { name: 'dining', title: 'Restoran & bar' },
    { name: 'experiences', title: 'Pengalaman' },
    { name: 'offers', title: 'Penawaran' },
    { name: 'events', title: 'Acara & pernikahan' },
    { name: 'reviews', title: 'Ulasan & FAQ' },
    { name: 'journal', title: 'Jurnal' },
    { name: 'gallery', title: 'Galeri' },
    { name: 'pages', title: 'Tentang, lokasi & legal' },
  ],
  fields: [
    /* ── Settings ─────────────────────────────────────────────────────── */
    defineField({
      name: 'settings',
      title: 'Pengaturan situs',
      type: 'object',
      group: 'settings',
      options: { collapsible: true, collapsed: false },
      fields: [
        S('name', 'Nama hotel'),
        S('legalName', 'Nama badan hukum'),
        L('tagline', 'Tagline'),
        LT('description', 'Deskripsi singkat (SEO)'),
        N('starRating', 'Rating bintang'),
        obj('address', [S('line1'), S('line2'), S('city'), S('region'), S('postalCode'), S('country')], 'Alamat'),
        obj('coordinates', [N('lat', 'Latitude'), N('lng', 'Longitude')], 'Koordinat'),
        S('phone', 'Telepon'),
        S('whatsapp', 'Nomor WhatsApp (62…)'),
        S('email', 'Email umum'),
        S('reservationsEmail', 'Email reservasi'),
        S('checkIn', 'Jam check-in'),
        S('checkOut', 'Jam check-out'),
        obj('socials', [S('instagram'), S('facebook'), S('tripadvisor')], 'Media sosial'),
        T('mapEmbedUrl', 'URL embed peta Google Maps'),
      ],
    }),

    /* ── Home ─────────────────────────────────────────────────────────── */
    defineField({
      name: 'home',
      title: 'Beranda',
      type: 'object',
      group: 'home',
      fields: [
        obj('hero', [L('kicker'), L('title'), LT('subtitle'), S('image', 'Gambar hero'), L('alt')], 'Hero'),
        obj('intro', [L('kicker'), L('title'), LT('body'), IMG('image'), IMG('accentImage'), LL('bulletPoints')], 'Intro'),
        arr(
          'stats',
          [defineArrayMember({ ...obj('stat', [S('value'), L('label')]) })],
          'Statistik',
        ),
        obj(
          'pillars',
          [
            L('kicker'),
            L('title'),
            arr('items', [
              defineArrayMember({
                ...obj('pillar', [
                  S('icon', 'Ikon (wifi, flower, utensils, compass, …)'),
                  L('title'),
                  LT('text'),
                  S('image', 'Gambar'),
                  S('href', 'Tautan (mis. /facilities)'),
                ]),
              }),
            ]),
          ],
          'Pilar pengalaman',
        ),
        obj('roomsSection', [L('kicker'), L('title'), LT('body')], 'Bagian kamar'),
        obj('diningTeaser', [L('kicker'), L('title'), LT('body'), IMG('image'), L('hours')], 'Sorotan restoran'),
        obj('journalTeaser', [L('kicker'), L('title')], 'Sorotan jurnal'),
        obj('cta', [L('kicker'), L('title'), LT('body'), S('image', 'Gambar latar CTA')], 'Ajakan memesan'),
      ],
    }),

    /* ── Rooms ────────────────────────────────────────────────────────── */
    defineField({
      name: 'rooms',
      title: 'Kamar & vila',
      type: 'array',
      group: 'rooms',
      of: [
        defineArrayMember({
          ...obj('room', [
            S('slug', 'Slug (mis. garden-deluxe)', { validation: (rule: { required: () => unknown }) => rule.required() }),
            L('name'),
            LT('shortDescription'),
            LT('description'),
            N('size', 'Luas (m²)'),
            N('maxAdults'),
            N('maxChildren'),
            L('beds'),
            L('view'),
            N('priceFrom', 'Harga mulai (IDR / malam)'),
            arr('images', [defineArrayMember({ type: 'localizedImage' })]),
            arr('amenities', [defineArrayMember({ ...obj('amenity', [S('icon'), L('label')]) })]),
            LL('highlights'),
            B('featured', 'Tampil di beranda'),
          ]),
          preview: { select: { title: 'name.id', subtitle: 'priceFrom' } },
        }),
      ],
    } as never),

    /* ── Facilities ───────────────────────────────────────────────────── */
    defineField({
      name: 'facilities',
      title: 'Fasilitas',
      type: 'array',
      group: 'facilities',
      of: [
        defineArrayMember({
          ...obj('facility', [
            S('slug'),
            L('name'),
            S('category', 'Kategori', { options: OPTIONS(['wellness', 'leisure', 'services']) }),
            S('icon', 'Ikon'),
            LT('description'),
            L('hours'),
            S('image', 'Gambar'),
            L('imageAlt'),
            LL('features'),
          ]),
          preview: { select: { title: 'name.id', subtitle: 'category' } },
        }),
      ],
    }),

    /* ── Dining ───────────────────────────────────────────────────────── */
    defineField({
      name: 'dining',
      title: 'Restoran & bar',
      type: 'array',
      group: 'dining',
      of: [
        defineArrayMember({
          ...obj('diningVenue', [
            S('slug'),
            L('name'),
            L('type'),
            LT('description'),
            L('hours'),
            L('dressCode'),
            S('image', 'Gambar'),
            L('imageAlt'),
            LL('highlights'),
            arr('menu', [
              defineArrayMember({ ...obj('menuItem', [L('name'), LT('description'), N('price', 'Harga (IDR)')]) }),
            ]),
          ]),
          preview: { select: { title: 'name.id', subtitle: 'type.id' } },
        }),
      ],
    }),

    /* ── Experiences ──────────────────────────────────────────────────── */
    defineField({
      name: 'experiences',
      title: 'Pengalaman',
      type: 'array',
      group: 'experiences',
      of: [
        defineArrayMember({
          ...obj('experience', [
            S('slug'),
            L('name'),
            LT('summary'),
            LT('description'),
            L('duration'),
            L('price'),
            S('image', 'Gambar'),
            L('imageAlt'),
            LL('highlights'),
          ]),
          preview: { select: { title: 'name.id', subtitle: 'duration.id' } },
        }),
      ],
    }),

    /* ── Offers ───────────────────────────────────────────────────────── */
    defineField({
      name: 'offers',
      title: 'Penawaran & paket',
      type: 'array',
      group: 'offers',
      of: [
        defineArrayMember({
          ...obj('offer', [
            S('slug'),
            L('title'),
            LT('summary'),
            LT('description'),
            L('badge'),
            S('image', 'Gambar'),
            L('imageAlt'),
            N('priceFrom', 'Harga mulai (IDR)'),
            L('priceNote'),
            DateF('validUntil', 'Berlaku hingga'),
            S('promoCode', 'Kode promo'),
            LL('includes'),
            LL('terms'),
            B('featured', 'Tampil di beranda'),
          ]),
          preview: { select: { title: 'title.id', subtitle: 'promoCode' } },
        }),
      ],
    }),

    /* ── Events ───────────────────────────────────────────────────────── */
    defineField({
      name: 'events',
      title: 'Acara & pernikahan',
      type: 'object',
      group: 'events',
      fields: [
        LT('intro'),
        arr('spaces', [
          defineArrayMember({
            ...obj('eventSpace', [
              S('slug'),
              L('name'),
              LT('description'),
              S('image', 'Gambar'),
              L('imageAlt'),
              arr('capacities', [defineArrayMember({ ...obj('capacity', [L('layout'), N('count')]) })]),
              LL('features'),
            ]),
            preview: { select: { title: 'name.id' } },
          }),
        ]),
        arr('packages', [
          defineArrayMember({
            ...obj('eventPackage', [
              S('slug'),
              L('name'),
              LT('description'),
              N('priceFrom', 'Harga mulai (IDR)'),
              L('priceNote'),
              LL('includes'),
            ]),
            preview: { select: { title: 'name.id', subtitle: 'priceFrom' } },
          }),
        ]),
      ],
    }),

    /* ── Testimonials & FAQs ──────────────────────────────────────────── */
    defineField({
      name: 'testimonials',
      title: 'Ulasan tamu',
      type: 'array',
      group: 'reviews',
      of: [
        defineArrayMember({
          ...obj('testimonial', [
            S('id', 'ID unik'),
            S('name', 'Nama tamu'),
            L('origin', 'Asal'),
            N('rating', 'Rating (1–5)'),
            LT('quote'),
            S('source', 'Sumber (Google, Tripadvisor, …)'),
            DateF('date', 'Tanggal'),
          ]),
          preview: { select: { title: 'name', subtitle: 'source' } },
        }),
      ],
    }),
    defineField({
      name: 'faqs',
      title: 'Pertanyaan umum',
      type: 'array',
      group: 'reviews',
      of: [
        defineArrayMember({
          ...obj('faq', [
            S('id', 'ID unik'),
            S('category', 'Kategori', { options: OPTIONS(['booking', 'stay', 'dining', 'transport', 'policy']) }),
            L('question'),
            LT('answer'),
          ]),
          preview: { select: { title: 'question.id', subtitle: 'category' } },
        }),
      ],
    }),

    /* ── Journal ──────────────────────────────────────────────────────── */
    defineField({
      name: 'journal',
      title: 'Artikel jurnal',
      type: 'array',
      group: 'journal',
      of: [
        defineArrayMember({
          ...obj('journalPost', [
            S('slug'),
            L('title'),
            LT('excerpt'),
            L('category'),
            DateF('date', 'Tanggal terbit'),
            N('readingTime', 'Waktu baca (menit)'),
            S('author', 'Penulis'),
            S('cover', 'Gambar sampul'),
            L('coverAlt'),
            LT('body', 'Isi artikel (awali subjudul dengan "## ")'),
          ]),
          preview: { select: { title: 'title.id', subtitle: 'date' } },
        }),
      ],
    }),

    /* ── Gallery ──────────────────────────────────────────────────────── */
    defineField({
      name: 'gallery',
      title: 'Galeri',
      type: 'array',
      group: 'gallery',
      of: [
        defineArrayMember({
          ...obj('galleryImage', [
            S('src', 'Path / URL gambar'),
            L('alt'),
            S('category', 'Kategori', { options: OPTIONS(['resort', 'rooms', 'dining', 'wellness', 'surroundings']) }),
          ]),
          preview: { select: { title: 'alt.id', subtitle: 'category' } },
        }),
      ],
    }),

    /* ── About, location, legal ───────────────────────────────────────── */
    defineField({
      name: 'about',
      title: 'Tentang kami',
      type: 'object',
      group: 'pages',
      fields: [
        pageIntro(),
        obj('story', [L('title'), LT('body')], 'Cerita'),
        arr('values', [defineArrayMember({ ...obj('value', [S('icon'), L('title'), LT('text')]) })]),
        IMG('image', 'Gambar utama'),
        IMG('imageSecondary', 'Gambar sekunder'),
      ],
    }),
    defineField({
      name: 'location',
      title: 'Lokasi',
      type: 'object',
      group: 'pages',
      fields: [
        pageIntro(),
        arr('distanceNotes', [defineArrayMember({ ...obj('distanceNote', [L('label'), L('value')]) })]),
        arr('nearby', [
          defineArrayMember({ ...obj('nearbyPlace', [L('name'), L('category'), S('distance', 'Jarak (mis. 2,5 km)'), L('travel')]) }),
        ]),
        arr('transport', [defineArrayMember({ ...obj('transportOption', [S('icon'), L('title'), LT('text')]) })]),
      ],
    }),
    defineField({
      name: 'legal',
      title: 'Halaman legal',
      type: 'array',
      group: 'pages',
      of: [
        defineArrayMember({
          ...obj('legalPage', [
            S('slug', 'Slug', { options: OPTIONS(['privacy', 'terms', 'cancellation', 'cookie']) }),
            L('title'),
            DateF('updated', 'Terakhir diperbarui'),
            LT('body', 'Isi (awali subjudul dengan "## ")'),
          ]),
          preview: { select: { title: 'title.id', subtitle: 'updated' } },
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Konten Situs Aranya Ubud' }),
  },
});
