import { cache } from 'react';
import { seedContent } from '@/content';
import type { SiteContent } from '@/content/types';
import { sanityClient } from './sanity';

/** Tag cache Next.js untuk revalidasi via /api/revalidate. */
export const CONTENT_TAG = 'site-content';

/**
 * Dokumen tunggal `siteContent` di Sanity memiliki struktur yang sama dengan
 * `SiteContent`. Query `...` mengambil seluruh field; sisa field yang kosong
 * diisi otomatis dari seed lokal melalui `mergeContent`.
 */
export const SITE_CONTENT_QUERY = `*[_type == "siteContent"][0]`;

const REVALIDATE_SECONDS = Number(process.env.CONTENT_REVALIDATE_SECONDS || 300);

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function cleanArray(items: unknown[]): unknown[] {
  return items.map((item) => {
    if (Array.isArray(item)) return cleanArray(item);
    if (isPlainObject(item)) {
      const next: Record<string, unknown> = {};
      for (const [key, value] of Object.entries(item)) {
        // Buang metadata internal Sanity agar bentuk data tetap sama dengan seed.
        if (key === '_key' || key === '_type') continue;
        next[key] = value;
      }
      return next;
    }
    return item;
  });
}

/**
 * Menggabungkan konten Sanity di atas seed lokal:
 * - objek digabung per field; field yang tidak ada / null memakai seed
 * - array memakai versi Sanity bila tidak kosong, selain itu memakai seed
 * - tipe primitif harus cocok (angka dalam bentuk string dikonversi)
 */
export function mergeContent(base: unknown, override: unknown): unknown {
  if (override === null || override === undefined) return base;

  if (Array.isArray(base)) {
    if (Array.isArray(override) && override.length > 0) {
      return cleanArray(override);
    }
    return base;
  }

  if (isPlainObject(base)) {
    if (!isPlainObject(override)) return base;
    const result: Record<string, unknown> = { ...base };
    for (const key of Object.keys(base)) {
      result[key] = mergeContent(base[key], override[key]);
    }
    return result;
  }

  if (typeof override === typeof base) return override;
  if (typeof base === 'number' && typeof override === 'string' && override.trim() !== '' && !Number.isNaN(Number(override))) {
    return Number(override);
  }
  return base;
}

/**
 * Mengambil konten situs. Bila Sanity dikonfigurasi, konten diambil dari
 * dokumen `siteContent` (dengan cache & revalidasi); bila gagal atau belum
 * dikonfigurasi, situs memakai seed lokal di `src/content`.
 */
export const getContent = cache(async (): Promise<SiteContent> => {
  if (!sanityClient) return seedContent;

  try {
    const remote = await sanityClient.fetch<Record<string, unknown> | null>(
      SITE_CONTENT_QUERY,
      {},
      { next: { revalidate: REVALIDATE_SECONDS, tags: [CONTENT_TAG] } },
    );
    if (!remote) return seedContent;
    return mergeContent(seedContent, remote) as SiteContent;
  } catch (error) {
    console.error('[content] Gagal mengambil konten dari Sanity, memakai konten lokal.', error);
    return seedContent;
  }
});
