# Aranya Ubud — Template Website Hotel

Website lengkap untuk **Aranya Ubud**, resort butik & spa bintang lima fiktif di Tegallalang, Ubud, Bali. Dibangun dengan **runtime Node.js (Next.js 16 App Router)**, TypeScript, Tailwind CSS v4, next-intl (Indonesia/English), dan Sanity Studio sebagai headless CMS.

Proyek ini siap disimpan di **repositori GitHub** dan disinkronkan otomatis (**live**) ke **shared hosting Node.js / cPanel** (Phusion Passenger) maupun ke VPS (PM2), Docker, atau Vercel. Panduan lengkapnya ada di bagian [Deploy & sinkronisasi GitHub → hosting](#deploy--sinkronisasi-github--hosting).

> **Penting:** hotel, alamat, nomor telepon, harga, penawaran, ulasan, dan foto di repositori ini adalah **konten demo fiktif**. Lihat [Konten demo & lisensi gambar](#konten-demo--lisensi-gambar) sebelum go-live.

---

## Fitur

- **Bilingual ID/EN** dengan prefix locale wajib (`/id`, `/en`), deteksi bahasa otomatis, dan `hreflang` + `x-default` di setiap halaman.
- **Multi-mata uang** — harga dasar dalam IDR, tampilan dapat diganti ke USD, EUR, SGD, AUD, atau JPY dari header dan menu mobile (kurs harian dari `/api/rates`, dengan tarif indikatif sebagai fallback).
- **Booking engine pihak ketiga** — halaman `/booking` menyematkan iframe booking engine (Cloudbeds, SiteMinder, Bookassist, dll.) dengan prefill tanggal, tamu, kamar, promo, mata uang, dan bahasa. Tanpa URL engine, halaman memakai mode *permintaan reservasi* lewat WhatsApp.
- **Sanity Studio tertanam** di `/studio` dengan satu dokumen `siteContent`; situs tetap berjalan penuh dengan konten lokal (`src/content`) bila Sanity belum dikonfigurasi atau gagal diakses.
- **Halaman lengkap**: beranda, kamar & vila (4 tipe + detail), reservasi, restoran & bar, spa & fasilitas, pengalaman, penawaran (3 paket + detail), acara & pernikahan, galeri, jurnal (4 artikel + detail), tentang, ulasan tamu, FAQ, lokasi, kontak, dan 4 halaman legal.
- **SEO**: metadata per halaman, canonical, Open Graph/Twitter, JSON-LD (`Hotel`, `WebSite`, `HotelRoom`, `Offer`, `BlogPosting`, `FAQPage`, `BreadcrumbList`), `sitemap.xml` dua bahasa (60 URL), `robots.txt`.
- **Analitik & privasi**: banner persetujuan cookie (terima / tolak); GA4, GTM, dan Meta Pixel hanya dimuat setelah tamu menyetujui cookie analitik (Consent Mode untuk Google, API consent `fbq` untuk Meta Pixel).
- **Aksesibilitas**: skip link, navigasi keyboard, ARIA pada menu/akordeon/lightbox/formulir, `prefers-reduced-motion`, kontras warna yang terjaga.
- **Keamanan**: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy` (domain GA4/GTM/Meta/Google Maps/Sanity/booking engine), tanpa header `X-Powered-By`.
- **Node.js server-ready & siap CI/CD GitHub**: `app.js` sebagai startup file Phusion Passenger (cPanel), output `standalone` (server + `node_modules` minimal mandiri), endpoint `GET /api/health`, workflow GitHub Actions untuk CI dan auto-deploy ke cPanel (FTP/FTPS atau SSH/rsync + restart Passenger otomatis), serta `Dockerfile` dan konfigurasi PM2.

**Stack:** Node.js (LTS 22 direkomendasikan, minimum 20.9) · Next.js 16.5 (App Router, Turbopack) · React 19 · TypeScript 5.9 · Tailwind CSS 4 · next-intl 4 · Sanity 7 / next-sanity 13 · lucide-react.

---

## Mulai cepat

Prasyarat: **Node.js 20.9+** (disarankan **Node.js 22 LTS**, sesuai `.nvmrc`; diuji pada Node 26) dan npm 10+.

```bash
cd aranya-ubud
npm install
cp .env.example .env.local   # di PowerShell: Copy-Item .env.example .env.local
npm run dev
```

Buka `http://localhost:3000` — otomatis diarahkan ke `/id`. Versi Inggris ada di `/en`, Studio di `/studio`.

Tanpa `.env.local` pun situs langsung berjalan: konten dari `src/content`, booking mode WhatsApp, tanpa analitik, dan formulir yang unggah kembali ke WhatsApp / penyimpanan di `localStorage`.

### Skrip

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Server pengembangan |
| `npm run build` | Build produksi Next.js (menghasilkan `.next` + `.next/standalone`) |
| `npm run start` | Menjalankan hasil build standar (`PORT=3100 npm run start` untuk porta lain) |
| `npm run build:standalone` | Build produksi + siapkan paket cPanel di `release/cpanel/` dan `release/aranya-ubud-cpanel.tar.gz` |
| `npm run package:cpanel` | Buat ulang paket `release/` dari build `.next` yang sudah ada (tanpa build ulang) |
| `npm run start:standalone` | Menjalankan `.next/standalone` lewat `app.js` (set `PORT=3100` untuk porta lain) |
| `npm run lint` | ESLint |
| `npm run typecheck` (atau `npx tsc --noEmit`) | Pemeriksaan tipe TypeScript |
| `npm run test:smoke` (`node scripts/smoke.mjs [url]`) | Smoke test terhadap server yang sedang berjalan (default `http://localhost:3100`) |
| `npm run test:standalone` | Menjalankan `release/cpanel/app.js` secara mandiri lalu menjalankan seluruh smoke test terhadapnya (ini yang dijalankan di GitHub Actions sebelum deploy) |
| `node scripts/cpanel-git-deploy.sh /path/app` | Build di server lalu salin paket standalone ke Application Root (untuk opsi cPanel Git native) |
| `node scripts/build-credits.mjs` | Regenerasi `public/images/CREDITS.md` dari `credits.json` |
| `node scripts/fetch-images.mjs` | Mengunduh ulang foto demo dari Unsplash (membutuhkan jaringan) |
| `node scripts/fetch-selected.mjs search "kata kunci"` | Mencari foto Unsplash untuk mengganti gambar |

`scripts/smoke.mjs` memeriksa 60 halaman ber-locale (status 200, `lang`, canonical, `hreflang`), JSON-LD, halaman 404, `sitemap.xml`, `robots.txt`, `/studio`, webhook revalidasi, aset utama, header keamanan + CSP, `GET /api/health` (`ok: true`, runtime `nodejs`), `deploy-version.json` (bila ada di paket release), `GET /api/rates`, dan `POST /api/contact` (validasi 400, honeypot 200, mode tanpa kredensial → 503).

---

## Variabel lingkungan

Salin `.env.example` menjadi `.env.local`. Variabel `NEXT_PUBLIC_*` dibaca saat **build** — jalankan ulang `npm run build` setelah mengubahnya.

| Variabel | Wajib | Keterangan |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Produksi | URL kanonis tanpa trailing slash, mis. `https://www.aranyaubud.com`. Dipakai untuk metadata, `hreflang`, sitemap, dan JSON-LD. |
| `NEXT_PUBLIC_BOOKING_ENGINE_URL` | Tidak | Template URL booking engine. Kosong = mode permintaan via WhatsApp. Lihat [Booking engine](#booking-engine). |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Tidak | Project ID Sanity. Kosong/`placeholder` = Sanity nonaktif, situs memakai konten lokal. |
| `NEXT_PUBLIC_SANITY_DATASET` | Tidak | Default `production`. |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Tidak | Default `2025-02-19`. |
| `SANITY_API_READ_TOKEN` | Tidak | Token read-only bila dataset **private**. Bila diisi, CDN Sanity dimatikan untuk membaca data terbaru. |
| `SANITY_REVALIDATE_SECRET` | Tidak | Secret webhook `POST /api/revalidate`. Tanpa ini endpoint mengembalikan `503`. |
| `CONTENT_REVALIDATE_SECONDS` | Tidak | Umur cache konten Sanity dalam detik (default `300`). |
| `NEXT_PUBLIC_GA_ID` | Tidak | Measurement ID GA4 (`G-XXXXXXX`). Kosong = tidak ada analitik. |
| `NEXT_PUBLIC_GTM_ID` | Tidak | Container ID GTM (`GTM-XXXXXXX`). |
| `NEXT_PUBLIC_META_PIXEL_ID` | Tidak | ID numerik Meta Pixel. |
| `RESEND_API_KEY` | Tidak | Kunci Resend untuk pengiriman email transaksional. Kosong = formulir menggunakan mode cadangan (WhatsApp / `localStorage`). |
| `MAIL_FROM` | Tidak | Alamat pengirim di Resend. Default `Aranya Ubud <onboarding@resend.dev>`. |
| `MAIL_TO` | Tidak | Penerima notifikasi, pisahkan dengan koma bila lebih dari satu. Kosong = pakai email reservasi (kontak & acara) atau email umum (newsletter) dari konten. |
| `RESEND_API_URL` | Tidak | Override endpoint Resend (opsional, untuk proxy/mock). |
| `EXCHANGE_RATE_API_URL` | Tidak | Sumber kurs harian, format `open.er-api.com` (base IDR). Default `https://open.er-api.com/v6/latest/IDR`. |
| `EXCHANGE_RATE_REFRESH_SECONDS` | Tidak | Umur cache kurs dalam detik (minimum `300`). Default `21600`. |
| `PORT` | Tidak | Port server Node.js (`app.js`, standalone, Docker). Default `3000`. |
| `BIND_HOST` | Tidak | Alamat bind server (`app.js` otomatis memakai `0.0.0.0` agar tidak terpengaruh env `HOSTNAME` bawaan Linux). |
| `NEXT_IMAGE_UNOPTIMIZED` | Tidak | Isi `1` **saat build** bila optimizer gambar `/_next/image` bermasalah dengan binary `sharp` di shared hosting. Situs akan menyajikan gambar asli. |
| `NEXT_DISABLE_STANDALONE` | Tidak | Isi `1` saat build bila ingin output Next.js klasik tanpa `.next/standalone` (default: `standalone` aktif, kecuali di Vercel). |

---

## Booking engine

Isi `NEXT_PUBLIC_BOOKING_ENGINE_URL` dengan template URL dari penyedia booking/PMS Anda. Placeholder berikut diganti otomatis saat runtime (nilainya di-URL-encode):

| Placeholder | Contoh nilai | Sumber |
| --- | --- | --- |
| `{arrival}` | `2027-07-10` | Input tanggal check-in (`YYYY-MM-DD`) |
| `{departure}` | `2027-07-13` | Input tanggal check-out (`YYYY-MM-DD`) |
| `{adults}` | `2` | Jumlah tamu dewasa (1–8) |
| `{children}` | `0` | Jumlah anak (0–6) |
| `{rooms}` | `1` | Jumlah kamar (1–4) |
| `{promo}` | `RESET15` | Kode promo (huruf besar, boleh kosong) |
| `{currency}` | `USD` | Mata uang terpilih (`IDR`/`USD`/`EUR`/`SGD`/`AUD`/`JPY`) |
| `{locale}` | `en` | Bahasa aktif (`id`/`en`) |

Contoh:

```dotenv
# Cloudbeds
NEXT_PUBLIC_BOOKING_ENGINE_URL=https://hotels.cloudbeds.com/reservation/XXXXXX?checkin={arrival}&checkout={departure}&adults={adults}&children={children}&currency={currency}

# Contoh lain — sesuaikan nama parameter dengan dokumentasi provider Anda
NEXT_PUBLIC_BOOKING_ENGINE_URL=https://booking.contoh-engine.com/aranya-ubud?arrive={arrival}&depart={departure}&adult={adults}&child={children}&room={rooms}&promo={promo}&cur={currency}&lang={locale}
```

Placeholder yang tidak dikenal dibiarkan apa adanya. Nama parameter yang dipakai tiap provider berbeda-beda, jadi cocokkan sendiri dengan dokumentasi provider.

**Mode iframe (URL terisi).** Halaman `/booking` menampilkan ringkasan tanggal/tamu, tombol "buka di tab baru", dan iframe setinggi `1000px` dengan `allow="payment"`. Pastikan provider mengizinkan halaman Anda di-embed (banyak provider membatasi domain lewat pengaturan di dasbor mereka). Origin booking engine (bila `NEXT_PUBLIC_BOOKING_ENGINE_URL` diisi) otomatis diizinkan di `frame-src`/`connect-src` oleh `Content-Security-Policy` di `next.config.ts`.

**Mode permintaan reservasi (URL kosong).** Tamu memilih kamar, tanggal, jumlah tamu, lalu mengisi nama dan email. Formulir memvalidasi input, menghitung perkiraan total (harga mulai × malam × jumlah kamar, termasuk pajak & service bila di data), dan membuka WhatsApp dengan pesan yang sudah terisi ke nomor `settings.whatsapp`. Mode ini tidak menyimpan data ke server.

> Nilai `{currency}` dan `{locale}` mengikuti pilihan tamu di browser. Provider yang mendukung multi-mata uang akan menampilkan harga final sesuai mata uang tersebut; provider yang tidak mendukung akan mengabaikan parameternya.

---

## Sanity CMS

Situs membaca seluruh konten dari satu dokumen bertipe `siteContent` dengan `_id` tetap `siteContent`. Bila Sanity belum diatur, situs memakai seed di `src/content`.

### 1. Siapkan project & dataset

1. Buat project di [sanity.io/manage](https://www.sanity.io/manage) (atau `npm create sanity@latest`) dengan dataset `production`.
2. Isi `.env.local`:

   ```dotenv
   NEXT_PUBLIC_SANITY_PROJECT_ID=abc123xy
   NEXT_PUBLIC_SANITY_DATASET=production
   SANITY_REVALIDATE_SECRET=string-acak-panjang
   ```

3. Di **sanity.io/manage → project → API → CORS origins**, tambahkan:
   - `http://localhost:3000` (dan porta lain yang Anda pakai, mis. `http://localhost:3100`)
   - domain produksi, mis. `https://www.aranyaubud.com`

   Centang **Allow credentials** agar login Studio berfungsi.

Dataset `production` sebaiknya **public** agar situs cukup membaca dengan CDN. Untuk dataset private, buat token Viewer di **API → Tokens**, isi `SANITY_API_READ_TOKEN`, dan tambahkan juga token itu ke pengaturan CORS (centang *Allow credentials*).

### 2. Isi dokumen konten

1. Jalankan situs, buka `http://localhost:3000/studio` (tanpa prefix locale), login dengan akun Sanity Anda.
2. Pilih **Konten Situs → Create new** — ID dokumen dikunci ke `siteContent` oleh struktur Studio, jadi tidak mungkin ada duplikat.
3. Isi field per grup (**Pengaturan & kontak**, **Beranda**, **Kamar & vila**, dst.) lalu **Publish**.

Dokumen kosong pun aman: semua field yang belum diisi otomatis memakai nilai seed. Aturan penggabungan (`mergeContent` di `src/lib/content.ts`):

- **Objek** digabung per field; field yang kosong/null memakai seed.
- **Array** dari Sanity hanya dipakai bila **tidak kosong**, dan bila dipakai ia **menggantikan seluruh array seed**. Untuk menambah satu kamar, isi ulang seluruh daftar kamar di dokumen Sanity.
- **Field `LL`** (daftar poin dwibahasa seperti `highlights`, `includes`, `terms`, `features`, `bulletPoints`) adalah array objek `localizedString` berbentuk `{ _key, id, en }` — setiap poin satu objek, bukan satu string.
- **`localizedString` / `localizedText`** berbentuk `{ id, en }`.
- **Gambar** (`localizedImage`) berupa objek `{ src, alt }` dengan `src` = path di `public/images/...` atau URL `https://` publik, **bukan** aset Sanity. Untuk memakai URL `cdn.sanity.io`, tambahkan `images.remotePatterns` di `next.config.ts` terlebih dahulu.
- **Isi artikel jurnal & halaman legal** berupa teks biasa; awali subjudul dengan `## ` (baris kosong memisahkan paragraf).
- **Slug** menentukan URL (`/id/rooms/<slug>`, `/id/offers/<slug>`, `/id/journal/<slug>`, `/id/legal/<slug>`). Menu dan sitemap mengikuti slug dari konten.

Perubahan di Sanity muncul paling lambat `CONTENT_REVALIDATE_SECONDS` (default 5 menit), atau segera setelah webhook berikut dipanggil.

### 3. Webhook revalidasi

Di **sanity.io/manage → project → API → Webhooks**, buat webhook:

- **URL:** `https://www.aranyaubud.com/api/revalidate?secret=<SANITY_REVALIDATE_SECRET>`
- **Dataset:** `production`
- **Trigger on:** Create, Update, Delete
- **Filter:** `_type == "siteContent"`
- **HTTP method:** `POST`

Endpoint `src/app/api/revalidate/route.ts` menerima secret lewat query `?secret=` atau header `x-webhook-secret`. Secret salah → `401`, `SANITY_REVALIDATE_SECRET` belum diatur → `503`. Bila berhasil, endpoint menginvalidasi tag `site-content` dan seluruh rute ber-locale. Parameter opsional `path` (mis. `?secret=...&path=/id/rooms`) memanggil `revalidatePath` untuk path tersebut.

Uji manual:

```bash
curl -X POST "http://localhost:3000/api/revalidate?secret=RAHASIA"
```

---

## Konten, bahasa, dan mata uang

- **Konten lokal (seed):** `src/content/*.ts` — `site.ts` (pengaturan, beranda, tentang, lokasi), `rooms.ts`, `offers.ts`, `journal.ts`, `legal.ts`, `faqs.ts`, `gallery.ts`, `dining.ts`, `facilities.ts`, `experiences.ts`, `events.ts`, `testimonials.ts`. Bentuk data didefinisikan di `src/content/types.ts` dan sama dengan skema Sanity (`src/sanity/schemaTypes/documents/siteContent.ts`).
- **Teks antarmuka:** `messages/id.json` dan `messages/en.json` (label tombol, navigasi, formulir, metadata). `messages/id.json` adalah sumber kebenaran struktur; jaga kunci yang sama di kedua file.
- **Kurs & format harga:** harga dasar IDR; kurs diambil dari `GET /api/rates` (sumber `EXCHANGE_RATE_API_URL`, default `https://open.er-api.com/v6/latest/IDR`) dengan tarif indikatif statis (`CURRENCY_RATES` di `src/lib/currency.ts`) sebagai fallback bila API gagal. Pilihan mata uang disimpan di `localStorage` (`aranya:currency`); harga dihitung di klien dari harga dasar IDR.
- **Rute & locale:** `src/i18n/routing.ts` (`id` default, `en`, `localePrefix: 'always'`), middleware di `src/proxy.ts` (nama baru `middleware.ts` di Next.js 16) yang melewati `api`, `studio`, dan aset.

### Daftar rute

| Halaman | Path (di bawah `/id` dan `/en`) |
| --- | --- |
| Beranda | `/` |
| Kamar & vila | `/rooms`, `/rooms/garden-deluxe`, `/rooms/jungle-suite`, `/rooms/pool-villa`, `/rooms/family-loft` |
| Reservasi | `/booking` (menerima `?arrival=&departure=&adults=&children=&rooms=&room=&promo=`) |
| Restoran & bar | `/dining` |
| Spa & fasilitas | `/facilities` |
| Pengalaman | `/experiences` |
| Penawaran | `/offers`, `/offers/romantic-escape`, `/offers/wellness-reset`, `/offers/long-stay-escape` |
| Acara & pernikahan | `/events` |
| Galeri | `/gallery` |
| Jurnal | `/journal`, `/journal/slow-morning-tegallalang`, `/journal/story-of-jamu`, `/journal/balinese-temple-etiquette`, `/journal/market-to-table-chef-wayan` |
| Tentang | `/about` |
| Ulasan tamu | `/reviews` |
| FAQ | `/faq` |
| Lokasi | `/location` |
| Kontak | `/contact` |
| Legal | `/legal/privacy`, `/legal/terms`, `/legal/cancellation`, `/legal/cookie` |
| Studio | `/studio` (tanpa prefix locale, `noindex`, diblokir di `robots.txt`) |
| API | `POST /api/revalidate`, `GET /api/rates`, `POST /api/contact`, `GET /api/health` |

---

## SEO & analitik

- Metadata dibangun oleh `buildMetadata` di `src/lib/seo.ts`: title, description, canonical, `hreflang` (`id`, `en`, `x-default` → versi ID), Open Graph, Twitter card.
- JSON-LD dirender server-side: `Hotel` + `WebSite` di layout, `HotelRoom` di detail kamar, `Offer` di detail penawaran, `BlogPosting` di artikel, `FAQPage` di `/faq`, `BreadcrumbList` di halaman dalam.
- **Tidak ada `aggregateRating`** di JSON-LD `Hotel` — rating agregat sengaja tidak dipalsukan. Tambahkan hanya setelah mengumpulkan ulasan asli milik hotel sendiri.
- `src/app/sitemap.ts` menghasilkan 60 URL (30 path × 2 locale) dengan `xhtml:link` alternatif; `src/app/robots.ts` mengizinkan semua halaman publik dan melarang `/studio`, `/api/`.
- **GA4:** `src/components/analytics/Analytics.tsx` memuat `gtag.js` hanya setelah tamu menetujui cookie analitik, dengan Consent Mode v2 (`consent default` semua *denied*, lalu `consent update` *granted* setelah persetujuan). Navigasi SPA mengirim page view ke `gtag` dan dataLayer. Tanpa `NEXT_PUBLIC_GA_ID`, tidak ada skrip GA.
- **Google Tag Manager:** `NEXT_PUBLIC_GTM_ID` memuat `gtm.js` dari `www.googletagmanager.com`; tag di dalam container menerima sinyal consent lewat dataLayer yang sama.
- **Meta Pixel:** `NEXT_PUBLIC_META_PIXEL_ID` memuat `fbevents.js` dari `connect.facebook.net`; pixel memakai API consent `fbq('consent', 'grant' | 'revoke')`.
- Semua skrip (GA4, GTM, Meta Pixel) hanya dimuat setelah persetujuan *granted*. Jika tamu menarik persetujuan (banner *Hanya yang diperlukan* / "Preferensi cookie" → pilihan), sinyal diubah menjadi *denied*, cookie `_ga*`/`_fbp` milik situs dihapus, dan `fbq('consent', 'revoke')` menghentikan pengiriman event Meta Pixel. Persetujuan disimpan di `localStorage` (`aranya:cookie-consent`).

---

## Pengiriman formulir (email)

Formulir kontak (`/contact`), pertanyaan acara (`/events`), dan newsletter (`footer`) dikirim klien ke `POST /api/contact` dengan payload sesuai bentuk masing-masing:

| Field | Catatan |
| --- | --- |
| `type` | `contact`, `event`, atau `newsletter` |
| `name`, `email`, `message` | Diperlukan; batas panjang membatasi (mis. `name` ≤ 120, `message` ≤ 5000) |
| `subject`, `eventType`, `eventDate`, `guests` | Opsi khusus per jenis formulir |
| `website` | Honeypot anti-bot (tidak terlihat di UI) |

- Validasi memakai zod; kegagalan → `400` dengan `{ ok: false, code: "validation" }` dan peta field (`required`, `invalidEmail`, `tooLong`).
- Field `website` yang terisi → respons sukses palsi (`200`), tanpa email terkirim.
- Batas laju: 5 permintaan per 10 menit per IP → `429` dengan header `Retry-After`. Batas laju hanya berlaku bila `RESEND_API_KEY` sudah dikonfigurasi; tanpa kredensial endpoint selalu mengembalikan `503`, sehingga pemeriksaan berulang tidak terkunci.
- Dengan `RESEND_API_KEY` diisi (plus `MAIL_FROM`; `MAIL_TO` boleh kosong untuk memakai alamat dari konten), isi dikirim sebagai email ke staf via HTTP API Resend (tanpa SDK) — kontak & acara ke alamat reservasi, newsletter ke alamat umum. Kegagalan kirim → `502 { code: "delivery_failed" }`; endpoint tanpa `RESEND_API_KEY` → `503 { code: "not_configured" }`.
- Tanpa kredensial atau saat pengiriman gagal, formulir memakai mode cadangan: kontak & acara membuka WhatsApp; newsletter menyimpan email di `localStorage` (`aranya:newsletter`).

---

## Keamanan & aksesibilitas

- Header keamanan diatur di `next.config.ts` untuk semua rute kecuali `/studio` (Studio membutuhkan framing/header sendiri): `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`. `poweredByHeader: false`.
- `Content-Security-Policy` di `next.config.ts` untuk semua rute kecuali `/studio` (`frame-ancestors 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`; hanya `upgrade-insecure-requests` di produksi). Domain yang diizinkan: GA4/GTM (`www.google-analytics.com`, `www.googletagmanager.com`), Meta Pixel (`connect.facebook.net`), Google Maps (`maps.google.com`, `www.google.com`), Sanity CDN (`cdn.sanity.io`), dan origin dari `NEXT_PUBLIC_BOOKING_ENGINE_URL` (bila diisi). Karena halaman di-prerender statis, `script-src` memerlukan `'unsafe-inline'` (CSP berbasis nonce memerlukan rendering dinamis semua halaman).
- **Formulir kontak, pertanyaan acara, dan newsletter** dikirim klien ke `POST /api/contact` (validasi zod, field honeypot, batas laju 5/10 menit per IP). Dengan `RESEND_API_KEY` diisi, isi dikirim sebagai email ke staf (Resend); tanpa kredensial (atau saat pengiriman gagal), kontak & acara membuka WhatsApp dan newsletter disimpan di `localStorage` (`aranya:newsletter`). Lihat [Pengiriman formulir (email)](#pengiriman-formulir-email).
- Aksesibilitas: `lang` sesuai locale, skip link, fokus terlihat (`focus-visible`), `aria-expanded`/`aria-controls` pada menu mobile dan akordeon FAQ, dialog lightbox galeri dengan tombol tutup dan navigasi keyboard, `aria-live` pada status formulir, serta `prefers-reduced-motion` yang menonaktifkan animasi reveal.

---

## Konten demo & lisensi gambar

- **Semua data hotel adalah fiktif** untuk keperluan template: nama, alamat (`Jl. Raya Tegallalang, Banjar Sapat`), telepon `+62 361 900 1234`, WhatsApp `6281234567890`, email `hello@`/`reservations@aranyaubud.com`, harga, paket, artikel jurnal, ulasan tamu, dan teks halaman legal. Ganti dengan data resmi hotel sebelum publikasi — jangan tayangkan halaman legal fiktif sebagai dokumen yang mengikat.
- **Ulasan tamu** di `/reviews` adalah testimoni demo; tidak ada skema rating agregat yang diklaim.
- **Foto** di `public/images/` (41 file) diunduh dari [Unsplash](https://unsplash.com) sebagai placeholder:
  - 12 foto berlisensi **Unsplash License** (bebas dipakai).
  - 29 foto adalah pratinjau **Unsplash+** (berlangganan) — file pratinjau dapat berisi watermark dan **memerlukan langganan Unsplash+ aktif atau penggantian** sebelum produksi.
  - Daftar lengkap file, fotografer, lisensi, dan tautan sumber ada di [`public/images/CREDITS.md`](public/images/CREDITS.md) (data mentah: `credits.json`).
  - Sebelum go-live, ganti dengan fotografi resmi hotel (format disarankan: hero 2400×1350, kartu 1600×1000 atau lebih, JPEG/WebP teroptimasi). Nama file yang dipakai konten ada di `src/content/*.ts` atau di `credits.json`.
- Font: Cormorant Garamond dan Plus Jakarta Sans dimuat lewat `next/font/google` (diunduh saat build, di-self-host oleh Next.js).

---

## Struktur proyek

```text
aranya-ubud/
├─ app.js                     # Startup file Node.js untuk Phusion Passenger (cPanel), PM2, dan `node app.js`
├─ ecosystem.config.cjs       # Konfigurasi PM2 (fork mode, 1 instance)
├─ Dockerfile                 # Multi-stage build Node 22 (standalone) + healthcheck
├─ docker-compose.yml         # Menjalankan aplikasi via Docker Compose
├─ .nvmrc                     # Versi Node.js LTS (22) untuk nvm & actions/setup-node
├─ .gitattributes             # Line ending LF agar skrip Linux tidak rusak oleh CRLF Windows
├─ .github/workflows/
│  ├─ ci.yml                  # CI: typecheck, lint, build, package standalone, smoke test + artifact .tar.gz
│  └─ deploy-cpanel.yml       # Auto-deploy GitHub -> shared hosting cPanel (FTP/FTPS atau SSH/rsync)
├─ deploy/
│  ├─ cpanel-git/.cpanel.yml  # Template opsional untuk cPanel Git™ Version Control
│  └─ passenger-htaccess.example # Contoh referensi .htaccess Passenger (jangan timpa .htaccess cPanel)
├─ messages/                  # Terjemahan UI (id.json, en.json)
├─ public/images/             # Foto demo + CREDITS.md + credits.json
├─ scripts/
│  ├─ lib/standalone-assets.mjs # Penyalin public/ dan .next/static/ ke output standalone
│  ├─ package-standalone.mjs  # Menyusun release/cpanel/ + arsip .tar.gz + membersihkan .env rahasia
│  ├─ run-standalone.mjs      # Menjalankan build standalone lewat app.js
│  ├─ test-standalone.mjs     # Menjalankan release/cpanel/app.js secara mandiri + smoke test
│  ├─ cpanel-git-deploy.sh    # Skrip deploy untuk opsi cPanel Git / cron git pull di server
│  └─ smoke.mjs, fetch-images.mjs, fetch-selected.mjs, build-credits.mjs
├─ src/
│  ├─ app/
│  │  ├─ (site)/[locale]/     # Semua halaman publik (layout root, Header, Footer, cookie, analytics, JSON-LD)
│  │  ├─ (studio)/studio/     # Sanity Studio tertanam (layout root terpisah)
│  │  ├─ api/revalidate/      # Webhook revalidasi konten (runtime nodejs)
│  │  ├─ api/rates/           # GET: kurs harian (fallback tarif indikatif, runtime nodejs)
│  │  ├─ api/contact/         # POST: validasi & pengiriman email formulir (Resend, runtime nodejs)
│  │  ├─ api/health/          # GET: health check untuk monitoring & verifikasi pasca-deploy
│  │  ├─ sitemap.ts, robots.ts, globals.css, icon.svg
│  ├─ components/             # booking, layout, forms, gallery, rooms, offers, faq, journal, reviews, seo, ui
│  ├─ content/                # Seed konten dwibahasa + tipe
│  ├─ i18n/                   # routing, request, navigation
│  ├─ lib/                    # content (Sanity + merge), sanity, seo, currency, consent, utils, email, rate-limit
│  ├─ sanity/schemaTypes/     # Skema dokumen siteContent + objek localized*
│  └─ proxy.ts                # Middleware locale next-intl
├─ next.config.ts, sanity.config.ts, eslint.config.mjs, postcss.config.mjs
└─ .env.example
```

Detail penting:

- **Root layout ganda.** `(site)/[locale]/layout.tsx` merender `<html>` situs; `(studio)/studio/[[...tool]]/layout.tsx` merender `<html>` terpisah untuk Studio. Karena itu `/studio` tidak memakai Header/Footer atau locale prefix.
- **Konten di-cache** dengan tag `site-content` (`src/lib/content.ts`), diambil via `getContent()` yang di-cache per request dengan `React.cache`.
- **Halaman `/booking`** memakai `force-dynamic` agar tanggal "hari ini" selalu akurat; `BookingWidget` dibungkus `Suspense` karena membaca `useSearchParams`.
- **Runtime Node.js & `app.js`.** Semua API route memakai `runtime = 'nodejs'`. `app.js` adalah entry point CommonJS yang otomatis menemukan `server.js` (baik di root paket standalone maupun di `.next/standalone/server.js`), memuat `.env*` tanpa menimpa env proses (mis. env dari cPanel UI), menormalkan `HOSTNAME` ke `0.0.0.0` (atau `BIND_HOST`), dan memastikan `.next/cache` serta aset statis tersedia. Jangan mengubah `app.js` menjadi ES module atau mengaktifkan `"type": "module"` di `package.json` karena `server.js` hasil generate Next.js standalone berformat CommonJS.
- **Komponen klien kecil** untuk interaksi: `Reveal` (animasi scroll), `CurrencyProvider` (store `useSyncExternalStore` + sinkronisasi antar-tab), `BookingBar`, `Header`/`MobileMenu`, `GalleryGrid`/`Lightbox`, `FaqAccordion`, formulir.

---

## Deploy & sinkronisasi GitHub → hosting

### Bagaimana sinkronisasi live bekerja

```text
git push origin main
   │
   ▼
GitHub Actions (.github/workflows/deploy-cpanel.yml)
   │  1. npm ci, typecheck, lint
   │  2. next build (mode standalone, di server GitHub — BUKAN di shared hosting)
   │  3. scripts/package-standalone.mjs → release/cpanel/ (server.js, app.js, node_modules minimal, public, .next)
   │  4. Jalankan release/cpanel/app.js + 60+ smoke test. GAGAL = deploy dibatalkan, situs lama tetap aman.
   │  5. Upload file yang berubah ke hosting (FTPS atau SSH/rsync)
   │  6. tmp/restart.txt ter-update → Phusion Passenger me-restart aplikasi Node.js
   │  7. Cek https://domain-anda/api/health dan /id (maks. 2 menit) → lapor sukses/gagal di GitHub Actions
   ▼
Situs live di domain produksi
```

Karena **build dilakukan di GitHub Actions**, shared hosting tidak perlu menjalankan `next build` (yang sering gagal karena limit RAM 512 MB–1 GB di shared hosting). Server hosting hanya menjalankan file JavaScript hasil build lewat Node.js.

> **Aturan penting branch:** Push ke branch **`main`** yang memicu deploy produksi. Push ke branch lain (atau Pull Request) hanya menjalankan **CI (Build & Test)** tanpa mengubah situs live.

---

### Opsi A — Shared Hosting Node.js / cPanel dengan GitHub Actions (disarankan)

Cocok untuk cPanel dengan *Setup Node.js App* / CloudLinux Node.js Selector (Phusion Passenger): Niagahoster, IDCloudHost, Dewaweb, Rumahweb, DomaiNesia, Hostinger (paket Cloud/VPS dengan Node.js selector atau cPanel), dan cPanel lainnya.

#### Langkah 1 — Simpan kode ke repositori GitHub

Folder proyek sudah diinisialisasi sebagai Git repository dan memiliki commit awal di branch `main`. Buat repositori **kosong** di GitHub (mis. melalui [github.com/new](https://github.com/new) — jangan centang "Add a README"), lalu jalankan dari folder proyek:

```bash
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git branch -M main
git push -u origin main
```

Bila `origin` sudah ada, gunakan `git remote set-url origin https://github.com/USERNAME/NAMA-REPO.git`.

File `.env` dan `.env.*` sudah masuk `.gitignore` (dengan pengecualian `.env.example`), jadi secret tidak ikut ter-push. Pastikan tetap tidak memaksa `git add -f` pada file `.env`.

#### Langkah 2 — Buat Node.js App di cPanel / panel hosting

1. Di cPanel, buka **Setup Node.js App** (atau **Node.js Selector** / **Application Manager** di beberapa provider; di hPanel Hostinger cek menu **Websites → Manage → Advanced → Node.js** bila paket Anda memakai Node.js selector Hostinger).
2. Klik **Create Application** dan isi:
   - **Node.js version:** **22.x** (minimal **20.9** sesuai `engines` di `package.json`; Next.js 16 tidak mendukung Node 18).
   - **Application mode:** `Production`.
   - **Application root:** folder aplikasi, mis. **`aranya-app`** (menjadi `/home/USERNAME/aranya-app`).
     - Disarankan **di luar `public_html`** supaya folder `node_modules`, `.next`, dan file server tidak berada di dalam folder publik web. cPanel otomatis menulis konfigurasi `PassengerAppRoot` ke `.htaccess` di document root domain.
     - Pastikan **Application URL** dipilih ke domain/subdomain yang benar (`domainanda.com`, tanpa path tambahan).
   - **Application startup file:** **`app.js`** ← wajib persis nama file ini.
3. Simpan / **Create**. cPanel akan membuat folder aplikasi dan menulis `.htaccess` untuk Phusion Passenger. Klik **Stop App** dulu bila ada (atau biarkan, deploy pertama akan mengisinya lalu memicu restart).

> **Penting soal `.htaccess`:** Jangan menghapus atau mengganti `.htaccess` buatan cPanel. Workflow deploy sudah mengecualikan `.htaccess` dan tidak pernah menghapusnya.

#### Langkah 3 — Isi GitHub Secrets & Variables

Di repositori GitHub, buka **Settings → Secrets and variables → Actions**.

**Tab `Secrets` → New repository secret** (rahasia koneksi & secret server):

| Secret | Wajib | Contoh / keterangan |
| --- | --- | --- |
| `FTP_SERVER` | Ya (mode FTP) | `ftp.domainanda.com` atau IP server cPanel (lihat di cPanel → **FTP Accounts → Configure FTP Client**) |
| `FTP_USERNAME` | Ya (mode FTP) | Username FTP, mis. `deploy@domainanda.com` atau username cPanel |
| `FTP_PASSWORD` | Ya (mode FTP) | Password akun FTP tersebut |
| `FTP_REMOTE_DIR` | Ya (mode FTP) | Path **Application Root** di server (lihat penjelasan di bawah), mis. `/home/USERNAME/aranya-app/` |
| `RESEND_API_KEY` | Opsional | Bila ingin dikirim lewat build; umumnya cukup diisi di env cPanel (lihat di bawah) |
| `SSH_HOST` | Opsional | IP/hostname SSH — bila diisi (beserta 3 SSH lainnya) dan mode FTP dipakai, workflow juga menjalankan `touch tmp/restart.txt` via SSH |
| `SSH_USER` | Opsional | Username SSH/cPanel |
| `SSH_PRIVATE_KEY` | Opsional | Private key SSH (isi lengkap termasuk baris `-----BEGIN ... KEY-----`) |
| `SSH_REMOTE_DIR` | Opsional (wajib untuk `DEPLOY_METHOD=ssh`) | Path absolut Application Root di server, mis. `/home/USERNAME/aranya-app` |

**Tab `Variables` → New repository variable** (konfigurasi non-rahasia & variabel `NEXT_PUBLIC_*`):

| Variable | Default | Keterangan |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://www.aranyaubud.com` | URL kanonis produksi, mis. `https://domainanda.com` (tanpa trailing slash) |
| `DEPLOY_METHOD` | `ftp` | `ftp` (upload FTP/FTPS, default) atau `ssh` (sinkronisasi via `rsync` + SSH) |
| `FTP_PROTOCOL` | `ftps` | `ftps` (explicit TLS, terenkripsi — disarankan) atau `ftp` bila server tidak mendukung TLS. Untuk FTPS implisit port 990 gunakan `ftps-legacy` |
| `FTP_PORT` | `21` | Port FTP server |
| `SSH_PORT` | `22` | Port SSH (untuk mode SSH / restart via SSH) |
| `NEXT_PUBLIC_BOOKING_ENGINE_URL` | kosong | Template URL booking engine (dibaca saat build) |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | kosong | Project ID Sanity (dibaca saat build — wajib di GitHub Variables bila memakai Sanity!) |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` | Dataset Sanity |
| `NEXT_PUBLIC_SANITY_API_VERSION` | `2025-02-19` | Versi API Sanity |
| `NEXT_PUBLIC_GA_ID` / `NEXT_PUBLIC_GTM_ID` / `NEXT_PUBLIC_META_PIXEL_ID` | kosong | ID analitik/pemasaran (dibaca saat build) |
| `NEXT_IMAGE_UNOPTIMIZED` | kosong | Isi `1` bila `/_next/image` bermasalah dengan `sharp` di server (lihat troubleshooting) |

**Cara menentukan `FTP_REMOTE_DIR` yang benar:**

- **Jika memakai akun FTP utama cPanel** (akses ke seluruh `/home/USERNAME`): `FTP_REMOTE_DIR` = `/home/USERNAME/aranya-app/` (atau path relatif `aranya-app/`).
- **Jika membuat akun FTP khusus** di cPanel → *FTP Accounts* dengan **Directory** diarahkan ke `aranya-app`: root login FTP sudah berada di folder aplikasi, sehingga set `FTP_REMOTE_DIR` = `./` (atau `/`). Ini cara paling aman karena akun FTP tersebut tidak bisa mengakses folder lain di luar aplikasi.
- Ingat: targetnya adalah **Application Root** (tempat `app.js` dan `server.js` akan berada), **bukan** folder `public_html` bila Application Root berbeda dari document root.

#### Langkah 4 — Uji koneksi (dry-run) lalu jalankan deploy pertama

1. Buka tab **Actions** di GitHub repositori. Bila diminta, klik tombol hijau **"I understand my workflows, go ahead and enable them"**.
2. Pilih workflow **Deploy ke Shared Hosting (cPanel Node.js)** di panel kiri → klik **Run workflow** → centang **`dry_run`** = `true` → klik **Run workflow**.
   - Mode *dry-run* hanya mensimulasikan upload (tidak menulis/menghapus file apa pun di server) tetapi sudah menjalankan build, packaging, dan smoke test penuh.
   - Periksa log langkah *Sinkronisasi file ke hosting via FTP/FTPS*: pastikan tidak ada error koneksi dan daftar path tujuannya benar (jangan sampai mengarah ke folder salah).
   - Bila muncul error TLS/FTPS, ubah Variable `FTP_PROTOCOL` menjadi `ftp`. Bila error autentikasi FTP, periksa `FTP_USERNAME`/`FTP_PASSWORD`.
3. Setelah dry-run aman, klik **Run workflow** lagi dengan **`dry_run` = `false`** (tidak dicentang).
4. Deploy pertama mengunggah sekitar 4.600 file (~110 MB, terutama `node_modules` minimal untuk runtime Node.js & gambar), jadi wajar bila memakan waktu beberapa menit tergantung kecepatan server FTP. Setelahnya deploy inkremental jauh lebih cepat karena hanya file yang berubah yang dikirim.

#### Langkah 5 — Sinkronisasi live setiap hari

```bash
# Edit kode konten/komponen...
git add -A
git commit -m "Update konten halaman kamar"
git push origin main
```

Tunggu workflow **Deploy ke Shared Hosting (cPanel Node.js)** hijau di tab Actions (dengan badge centang hijau), lalu buka domain Anda.

#### Variabel `NEXT_PUBLIC_*` vs variabel runtime server

Ini sering membingungkan — perbedaannya:

| Jenis variabel | Contoh | Diisi di mana | Kapan berlaku |
| --- | --- | --- | --- |
| **`NEXT_PUBLIC_*`** (publik, di-inline ke JS/HTML) | `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_BOOKING_ENGINE_URL`, `NEXT_PUBLIC_GA_ID`, `NEXT_IMAGE_UNOPTIMIZED` | **GitHub → Settings → Variables** (dibaca workflow saat `next build`) | Setelah workflow **build & deploy ulang** (push ke `main` atau Run workflow) |
| **Secret runtime server** (hanya dibaca proses Node.js) | `RESEND_API_KEY`, `MAIL_FROM`, `MAIL_TO`, `SANITY_API_READ_TOKEN`, `SANITY_REVALIDATE_SECRET`, `CONTENT_REVALIDATE_SECONDS`, `EXCHANGE_RATE_API_URL`, `EXCHANGE_RATE_REFRESH_SECONDS` | **cPanel → Setup Node.js App → Environment variables** (klik *Add variable*, lalu **Save / Restart App**). Bisa juga lewat file `.env` yang dibuat manual di Application Root (`app.js` membacanya otomatis dan tidak pernah menimpa env cPanel) | Segera setelah **Restart App** — tidak perlu build ulang |

- `app.js` memuat `.env` / `.env.production` / `.env.local` dari Application Root sebagai pelengkap, **tanpa menimpa** variabel yang sudah diset di panel cPanel.
- Paket yang di-upload tidak pernah berisi `.env` rahasia (`package-standalone.mjs` menghapus `.env*` dari output standalone sebelum dipaketkan).

#### File yang dijamin tidak pernah tertimpa atau terhapus di server

Baik pada mode FTP maupun mode SSH/rsync, daftar ini dikecualikan dari upload dan penghapusan:

- `.env`, `.env.*` (secret lokal di server)
- `.htaccess`, `.htaccess.*`, `.user.ini`, `php.ini` (konfigurasi Passenger & PHP cPanel)
- `.well-known/` (verifikasi SSL Let's Encrypt / AutoSSL)
- `logs/`, `log/`, `stderr.log` (log server)
- `.next/cache/` dan `node_modules/.cache/` (cache runtime Next.js di server)
- `tmp/` khusus pada mode SSH (pada mode FTP hanya `tmp/restart.txt` yang dikirim agar memicu restart Passenger)

Selain itu `dangerous-clean-slate` di action FTP **sengaja diset `false`**, sehingga file lain milik Anda di folder aplikasi tidak dihapus paksa.

#### Bagaimana restart Node.js terjadi

1. **Otomatis via `tmp/restart.txt` (default, tanpa perlu SSH):** setiap build menulis commit SHA + timestamp baru ke `release/cpanel/tmp/restart.txt`. File ini ter-upload ke folder `tmp/` di Application Root; Phusion Passenger memantau perubahan `restart.txt` dan me-restart aplikasi Node.js.
2. **Tambahan via SSH (opsional):** bila keempat secret `SSH_HOST`, `SSH_USER`, `SSH_PRIVATE_KEY`, `SSH_REMOTE_DIR` diisi pada mode FTP, workflow menjalankan `touch tmp/restart.txt` lewat SSH setelah upload.
3. **Manual (bila diperlukan):** di cPanel → **Setup Node.js App** → klik **Restart App**. Atau buat/edit file `tmp/restart.txt` di File Manager.

#### Cek versi kode yang sedang live

- `https://domainanda.com/api/health` → JSON `{ "ok": true, "runtime": "nodejs", "node": "...", "uptimeSeconds": ... }`. Nilai `uptimeSeconds` yang kecil setelah deploy menandakan proses baru saja di-restart.
- `https://domainanda.com/deploy-version.json` → JSON berisi `sha` commit GitHub yang sedang terpasang di server. Bandingkan `sha` ini dengan commit terakhir di GitHub (`git rev-parse HEAD`). Bila masih menampilkan `sha` lama padahal workflow sudah sukses, biasanya karena cache LiteSpeed/CDN (purge cache di cPanel atau tambahkan query `?v=123`).

---

### Opsi B — cPanel Git™ Version Control (build di server)

Alternatif bila Anda ingin menarik kode langsung di server lewat fitur **Git™ Version Control** bawaan cPanel:

1. Pastikan `.gitignore` tetap memasukkan `.env.production`. Di cPanel, kloning repo ke `/home/USERNAME/aranya-repo` (pisah dari Application Root `/home/USERNAME/aranya-app`).
2. Buat file `/home/USERNAME/aranya-repo/.env.production` berisi semua variabel `NEXT_PUBLIC_*` yang diperlukan (karena build terjadi di server).
3. Salin isi [`deploy/cpanel-git/.cpanel.yml`](deploy/cpanel-git/.cpanel.yml) ke `.cpanel.yml` di root repo Anda (commit & push), lalu ubah `DEPLOYPATH` menjadi path Application Root Anda.
4. Di cPanel → **Git™ Version Control → Manage → Pull or Deploy** → klik **Update from Remote**, lalu **Deploy HEAD Commit**.
   - Skrip [`scripts/cpanel-git-deploy.sh`](scripts/cpanel-git-deploy.sh) otomatis mencari Node 22/20 di `/opt/alt/nodejs*/bin` (CloudLinux), menjalankan `npm ci` + `npm run build`, lalu menyalin paket standalone ke `DEPLOYPATH` tanpa menghapus `.env`, `.htaccess`, dan cache, serta menyentuh `tmp/restart.txt`.
5. Untuk sinkronisasi *pull* otomatis berkala, buat **Cron Jobs** di cPanel tiap 5 menit:
   ```bash
   cd /home/USERNAME/aranya-repo && git pull origin main && bash scripts/cpanel-git-deploy.sh /home/USERNAME/aranya-app >> /home/USERNAME/aranya-deploy.log 2>&1
   ```

**Catatan:** metode ini menjalankan `npm ci` dan `next build` di shared hosting — bila paket hosting Anda punya batas memori ketat, proses build bisa terhenti (*killed*). Opsi A (build di GitHub Actions) tidak memiliki masalah ini.

---

### Opsi C — Upload manual paket `.tar.gz` (tanpa GitHub Actions)

1. Siapkan paket dengan salah satu cara:
   - **Di komputer lokal (Windows/Mac/Linux):** jalankan `npm run build:standalone`. Hasilnya ada di `release/aranya-ubud-cpanel.tar.gz` dan folder `release/cpanel/`.
   - **Dari GitHub:** jalankan workflow **CI (Build & Test)** di tab Actions → buka hasil run → unduh artifact `aranya-ubud-cpanel-<sha>` di bagian bawah halaman (berisi file `.tar.gz`).
2. Di cPanel → **File Manager**, masuk ke **Application Root** (mis. `/home/USERNAME/aranya-app`).
3. Upload `aranya-ubud-cpanel.tar.gz` ke folder tersebut, klik kanan → **Extract** → pastikan isinya terekstrak langsung di Application Root (`app.js`, `server.js`, `package.json`, `.next/`, `node_modules/`, `public/` langsung di situ — jangan di dalam subfolder `cpanel/` atau `release/`). Setelah itu hapus file `.tar.gz` dari server.
   - Bila ada file lama dari build sebelumnya, disarankan mengosongkan isi folder Application Root terlebih dahulu **kecuali** `.htaccess` dan `.env` (lalu upload & extract paket baru), agar file `.next` lama tidak menumpuk.
4. Buat file `.env` di Application Root bila ingin mengisi secret runtime di situ (atau gunakan Environment variables di Setup Node.js App).
5. Buka **Setup Node.js App** → pastikan startup file = `app.js` → klik **Restart App**.
6. Buka `https://domainanda.com/api/health` untuk memastikan merespons `200`.

---

### Opsi D — VPS / Cloud dengan Node.js + PM2 (di belakang Nginx)

Untuk hosting yang memberi akses penuh ke proses Node.js (VPS Ubuntu/Debian, Cloud Server):

```bash
npm ci
npm run build
npm run package:cpanel
npm install -g pm2

# Jalankan dari isi folder aplikasi (bisa memakai root repo karena app.js otomatis menemukan .next/standalone):
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup
```

- `ecosystem.config.cjs` memakai `app.js` dengan `exec_mode: 'fork'` dan `instances: 1` (disengaja karena rate-limit formulir dan cache lokal disimpan per proses).
- Isi `.env` / `.env.production` di folder aplikasi dengan secret runtime server; `app.js` membacanya otomatis saat start/restart (`pm2 restart aranya-ubud`).
- Contoh reverse proxy **Nginx** minimal:

  ```nginx
  server {
      listen 443 ssl http2;
      server_name domainanda.com www.domainanda.com;

      location / {
          proxy_pass http://127.0.0.1:3000;
          proxy_http_version 1.1;
          proxy_set_header Host $host;
          proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
          proxy_set_header X-Forwarded-Proto $scheme;
          proxy_set_header Upgrade $http_upgrade;
          proxy_set_header Connection "upgrade";
          proxy_read_timeout 60s;
      }
  }
  ```

- Jalankan di belakang reverse proxy HTTPS. Untuk webhook revalidasi dan Sanity, pastikan server memiliki akses keluar ke `*.api.sanity.io` (dan `cdn.sanity.io` bila CDN aktif).

---

### Opsi E — Docker / Railway / Render / Cloud Run

Repositori menyertakan [`Dockerfile`](Dockerfile) multi-stage (Node 22 Debian slim) berbasis output `standalone` dan berjalan sebagai user non-root (`nextjs`).

```bash
docker build -t aranya-ubud \
  --build-arg NEXT_PUBLIC_SITE_URL=https://domainanda.com \
  --build-arg NEXT_PUBLIC_SANITY_PROJECT_ID=xxxx \
  .
docker run -d --name aranya -p 3000:3000 --env-file .env aranya-ubud
```

Atau dengan Docker Compose (membaca `.env` di folder lokal untuk build args dan env runtime):

```bash
docker compose up -d --build
```

- Container mendengarkan di port `3000` (`0.0.0.0`) dan memiliki `HEALTHCHECK` ke `/api/health`.
- Ingat: variabel `NEXT_PUBLIC_*` dikirim sebagai `--build-arg` (atau `build.args` di Compose). Di Railway/Render/Cloud Run, set `NEXT_PUBLIC_*` juga di **build environment variables** (bukan hanya runtime), lalu set secret runtime (`RESEND_API_KEY`, dll.) di environment variabel layanan tersebut.

---

### Opsi F — Vercel

1. Impor repositori GitHub di Vercel, framework otomatis terdeteksi sebagai **Next.js** (build `npm run build`, install `npm ci`).
2. Tambahkan variabel lingkungan dari tabel env di atas untuk Production (dan Preview bila perlu). `NEXT_PUBLIC_SITE_URL` = domain produksi.
3. Saat berjalan di Vercel, `next.config.ts` otomatis mematikan `output: 'standalone'` agar build Vercel tetap optimal.
4. Setelah deploy pertama: perbarui CORS origin Sanity dan URL webhook `/api/revalidate` ke domain produksi.

---

### Troubleshooting shared hosting cPanel / Node.js

| Gejala | Penyebab umum | Solusi |
| --- | --- | --- |
| Halaman menampilkan **"We're sorry, but something went wrong"** (503/500 bawaan Passenger) | Aplikasi Node.js crash saat startup, salah startup file, atau versi Node terlalu lama | 1) Pastikan di cPanel Startup file = `app.js` dan Node.js ≥ **20.9** (pilih 22.x). 2) Buka log di Application Root: file `stderr.log` (jika ada) atau cPanel → **Metrics → Errors** / tombol **Show log** di halaman Setup Node.js App. 3) Pastikan `server.js`, `.next/`, dan `node_modules/` ada di Application Root. |
| Error `Cannot find module 'next'` atau `'./.next/...'` di log | File diekstrak ke subfolder salah (`.../aranya-app/cpanel/...`), atau `node_modules` dikecualikan saat upload | Pastikan isi paket ada **langsung** di Application Root. Pada mode FTP pastikan `node_modules/**` **tidak** dimasukkan ke `exclude` (sudah diatur di workflow bawaan — jangan menambahkan `node_modules` ke `exclude`). |
| Situs menampilkan file lama setelah push sukses | Passenger belum restart, atau cache LiteSpeed / CDN | Klik **Restart App** di cPanel. Cek `/api/health` (`uptimeSeconds`) dan `/deploy-version.json`. Purge cache di menu **LiteSpeed Cache** cPanel atau nonaktifkan cache HTML. |
| Error `EADDRNOTAVAIL` di log server | `HOSTNAME` terisi nama mesin Linux | `app.js` sudah memaksa `HOSTNAME` ke `0.0.0.0` (kecuali Anda mengisi `BIND_HOST`). Pastikan memakai `app.js` sebagai startup file, bukan langsung `.next/standalone/server.js`. |
| Gambar tidak muncul / error 500 di `/_next/image?url=...` | Binary `sharp` untuk glibc runner tidak cocok dengan glibc CloudLinux lama di shared hosting | Set GitHub Variable `NEXT_IMAGE_UNOPTIMIZED` = `1` lalu jalankan ulang workflow deploy (build ulang). Situs akan menyajikan file gambar asli tanpa optimizer `sharp`. |
| `RESEND_API_KEY` / `SANITY_REVALIDATE_SECRET` sudah diisi di cPanel tapi `/api/contact` tetap 503 | Env belum termuat karena aplikasi belum di-restart, atau diisi sebagai `NEXT_PUBLIC_*` | Simpan env di cPanel UI lalu klik **Restart App** (wajib — Passenger menyimpan env proses lama sampai restart). |
| Perubahan `NEXT_PUBLIC_SITE_URL` / Sanity Project ID tidak muncul | Variabel `NEXT_PUBLIC_*` dibaca **saat build di GitHub Actions**, bukan dari cPanel saat runtime | Isi di **GitHub Settings → Variables** lalu push/re-run workflow deploy. |
| FTP gagal terhubung / timeout | Port atau protokol FTP salah; hosting memblokir FTPS pasif dari luar | Coba `FTP_PROTOCOL` = `ftp` (tetap di port 21) atau cek port di cPanel → FTP Accounts. Bila hosting menyediakan SSH (seperti VPS/cloud atau paket tertentu), gunakan `DEPLOY_METHOD` = `ssh`. |
| Webhook `/api/revalidate` mengembalikan 503 | `SANITY_REVALIDATE_SECRET` belum di-set di env runtime server | Isi di cPanel Environment variables lalu Restart App. |

---

## Hasil verifikasi

Diuji pada build produksi Node.js (mode `standalone`):

- `npm run typecheck` (`npx tsc --noEmit`) — lolos tanpa error.
- `npm run lint` — lolos tanpa peringatan.
- `npm run build` — berhasil dengan `output: 'standalone'`, 65 halaman statis/dinamis terbentuk.
- `npm run package:cpanel` — berhasil menyusun `release/cpanel/` (`app.js`, `server.js`, `node_modules` minimal, `public/`, `.next/`, `tmp/restart.txt`) dan arsip `release/aranya-ubud-cpanel.tar.gz` (±38 MB terkompres).
- `npm run test:standalone` (menjalankan **`release/cpanel/app.js`** secara terisolasi di dalam folder `release/cpanel`, port 3199) — **semua pemeriksaan lolos**: 60 halaman 200 dengan `lang`, canonical, dan `hreflang`; JSON-LD valid; halaman tidak dikenal → 404; sitemap 60 `<loc>`; robots; `/studio` → 200; webhook tanpa secret → 503; header keamanan + CSP; `GET /api/health` → 200 (`runtime: "nodejs"`); `deploy-version.json` → 200; `GET /api/rates` (base IDR, sumber `live`/`static`); `POST /api/contact` (validasi 400, honeypot 200, mode tanpa kredensial → 503).
- Mode `app.js` dari root repositori (mencari `.next/standalone/server.js`) juga lolos seluruh smoke test di atas.
- **Simulasi Phusion Passenger:** `app.js` dimuat dengan preload yang mencegat `net.Server.prototype.listen` dan mengarahkannya ke socket/port milik Passenger (mengabaikan port yang diminta aplikasi) — server tetap merespons 200 pada `/id` (dengan canonical benar) dan `/api/health`.
- **Parser `.env` di `app.js`:** mendukung komentar, prefix `export`, tanda kutip tunggal/ganda, `#` di dalam kutip, komentar inline, dan **tidak menimpa** variabel yang sudah ada di `process.env` (prioritas untuk env cPanel).

**Belum dijalankan (butuh akun & server Anda):** workflow GitHub Actions yang terhubung ke FTP/SSH dan domain hosting produksi Anda yang sebenarnya. Langkah dry-run di [Opsi A Langkah 4](#opsi-a--shared-hosting-nodejs--cpanel-dengan-github-actions-direkomendasikan) dirancang untuk memverifikasi bagian ini dengan aman tanpa mengubah file di server terlebih dahulu.
- Pemeriksaan browser manual: beranda (semua section, 27 animasi reveal, tanpa gambar rusak), kamar, booking (prefill query string, ringkasan harga, ganti mata uang ke USD), restoran, penawaran, artikel jurnal, acara, galeri, kontak, halaman 404, dan menu mobile — tanpa overflow horizontal dan tanpa error konsol (selain 404 yang memang diharapkan pada halaman uji 404).

**Belum terverifikasi / membutuhkan input manusia:**

- Booking engine nyata: URL dan nama parameter dari penyedia PMS Anda (iframe belum diuji dengan engine sungguhan).
- Sanity: project ID, dataset, CORS, isi dokumen `siteContent`, dan webhook produksi. Studio sudah merespons 200 di `/studio`, tetapi dengan project ID placeholder ia tidak bisa login (galat jaringan ke `placeholder.api.sanity.io` memang diharapkan).
- GA4: `NEXT_PUBLIC_GA_ID` asli; pemuatan skrip setelah persetujuan cookie sudah diperiksa dengan ID uji (`G-TEST123456`, `GTM-TEST123`, `1234567890`) lewat build khusus, belum dengan properti GA sungguhan.
- Resend: kredensial asli dan domain pengirim terverifikasi di Resend. Pengiriman diuji dengan mock Resend (payload terkirim, escaping HTML benar, fallback penerima dari konten) dan mode kegagalan (502).
- Penggantian foto placeholder Unsplash/Unsplash+ dengan aset berlisensi hotel, serta konten dan data kontak resmi.

---

## Pekerjaan lanjutan yang disarankan

- Integrasi nyata dari booking engine (harga final dari engine) bila `NEXT_PUBLIC_BOOKING_ENGINE_URL` diisi — mode iframe sudah tersedia.
- Integrasi nyata GTM / Meta Pixel dengan IDs dan domain dari pihak ketiga, dan kredensial Resend (pengiriman email sudah berjalan lewat HTTP API Resend).
- Kurs harian dari API sudah ada (`GET /api/rates`, sumber default `https://open.er-api.com/v6/latest/IDR`) dengan tarif indikatif sebagai fallback; jika API tidak tersedia, tetap memakai tarif statis.
- `Content-Security-Policy` sudah ada; sisa pertimbangan adalah CSP berbasis nonce (memaksa rendering dinamis semua halaman) dan domain booking engine yang belum diisi di env.
- Pemantauan error (mis. Sentry) — butuh DSN.
