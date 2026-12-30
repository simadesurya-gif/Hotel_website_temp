import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const isDev = process.env.NODE_ENV !== 'production';

/** Origin (protokol + host + port) dari sebuah URL, atau null bila tidak valid/kosong. */
function toOrigin(value: string | undefined): string | null {
  if (!value) return null;
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
}

// Origin booking engine (bila diisi) ikut diizinkan untuk iframe & koneksi.
const bookingEngineOrigin = toOrigin(process.env.NEXT_PUBLIC_BOOKING_ENGINE_URL);

/**
 * Content-Security-Policy untuk halaman publik.
 *
 * Catatan: `'unsafe-inline'` pada script-src diperlukan karena halaman
 * di-prerender statis dan Next.js menyisipkan skrip hidrasi inline. CSP
 * berbasis nonce akan memaksa semua halaman dirender dinamis; lihat README.
 * Semua origin pihak ketiga yang dipakai situs (GA4, GTM, Meta Pixel, Google
 * Maps, Sanity CDN, booking engine) didaftarkan secara eksplisit.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://www.googletagmanager.com https://www.google-analytics.com https://connect.facebook.net`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.google-analytics.com https://www.googletagmanager.com https://www.facebook.com https://*.facebook.com https://maps.gstatic.com https://maps.googleapis.com https://cdn.sanity.io",
  "font-src 'self' data:",
  [
    "connect-src 'self'",
    'https://*.google-analytics.com',
    'https://*.analytics.google.com',
    'https://*.googletagmanager.com',
    'https://www.facebook.com',
    'https://*.facebook.com',
    'https://graph.facebook.com',
    'https://maps.googleapis.com',
    ...(bookingEngineOrigin ? [bookingEngineOrigin] : []),
  ].join(' '),
  [
    "frame-src 'self'",
    'https://www.googletagmanager.com',
    'https://maps.google.com',
    'https://www.google.com',
    'https://www.facebook.com',
    ...(bookingEngineOrigin ? [bookingEngineOrigin] : []),
  ].join(' '),
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "manifest-src 'self'",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ');

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
];

// Standalone menghasilkan server Node.js mandiri di .next/standalone/server.js
// lengkap dengan node_modules minimal — cocok untuk shared hosting cPanel
// (Phusion Passenger), PM2, dan Docker tanpa `npm install` penuh di server.
// Di Vercel biarkan default agar build cache Vercel tetap optimal.
const standaloneEnabled = process.env.NEXT_DISABLE_STANDALONE !== '1' && !process.env.VERCEL;

// Fallback untuk shared hosting yang membatasi binary sharp / optimizer gambar.
const imageUnoptimized =
  process.env.NEXT_IMAGE_UNOPTIMIZED === '1' || process.env.NEXT_IMAGE_UNOPTIMIZED === 'true';

const nextConfig: NextConfig = {
  output: standaloneEnabled ? 'standalone' : undefined,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    unoptimized: imageUnoptimized,
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io', pathname: '/images/**' }],
  },
  async headers() {
    return [
      {
        // Studio Sanity di /studio dikecualikan: Studio membutuhkan framing & header sendiri.
        source: '/((?!studio).*)',
        headers: securityHeaders,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
