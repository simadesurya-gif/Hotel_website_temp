/**
 * Pembatas laju sederhana di memori (sliding window per kunci, mis. IP).
 * Cukup untuk satu proses Node; di lingkungan serverless pembatas ini
 * bersifat per-instance — gunakan penyimpanan bersama (Redis/Upstash) bila
 * butuh batas yang ketat lintas instance.
 */

const buckets = new Map<string, number[]>();
const MAX_TRACKED_KEYS = 5_000;

export interface RateLimitResult {
  allowed: boolean;
  /** Sisa waktu (detik) sampai satu slot permintaan tersedia lagi. */
  retryAfterSeconds: number;
}

export function rateLimit(key: string, limit: number, windowMs: number): RateLimitResult {
  const now = Date.now();
  const cutoff = now - windowMs;

  const recent = (buckets.get(key) ?? []).filter((timestamp) => timestamp > cutoff);

  if (recent.length >= limit) {
    buckets.set(key, recent);
    const oldest = recent[0] ?? now;
    return { allowed: false, retryAfterSeconds: Math.max(1, Math.ceil((oldest + windowMs - now) / 1000)) };
  }

  recent.push(now);
  buckets.set(key, recent);

  if (buckets.size > MAX_TRACKED_KEYS) {
    for (const [bucketKey, timestamps] of buckets) {
      const last = timestamps[timestamps.length - 1] ?? 0;
      if (last <= cutoff) buckets.delete(bucketKey);
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

/** Ambil IP klien dari header proxy yang umum dipakai hosting/Reverse Proxy. */
export function clientIpFromHeaders(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return headers.get('x-real-ip')?.trim() || 'unknown';
}
