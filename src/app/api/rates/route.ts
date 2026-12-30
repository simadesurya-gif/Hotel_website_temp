import { NextResponse } from 'next/server';
import { currencies, mergeRates, sanitizeRates, type CurrencyRates } from '@/lib/currency';

/**
 * Kurs harian untuk mengonversi harga dasar IDR.
 *
 * Sumber default: https://open.er-api.com/v6/latest/IDR (gratis, tanpa API key,
 * base IDR). Endpoint mengembalikan berapa unit mata uang asing untuk 1 IDR,
 * lalu dibalik menjadi "Rupiah per 1 unit" agar sama dengan CURRENCY_RATES.
 *
 * Bila sumber gagal atau datanya tidak wajar, respons memakai tarif statis
 * (`source: "static"`) sehingga situs tidak pernah menampilkan harga kosong.
 */
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const RATE_API_URL = process.env.EXCHANGE_RATE_API_URL || 'https://open.er-api.com/v6/latest/IDR';

function refreshSeconds(): number {
  const parsed = Number(process.env.EXCHANGE_RATE_REFRESH_SECONDS);
  return Number.isFinite(parsed) && parsed >= 300 ? Math.floor(parsed) : 21_600;
}

interface RateApiResponse {
  result?: string;
  base_code?: string;
  rates?: Record<string, unknown>;
  time_last_update_utc?: string;
}

interface RatesPayload {
  base: 'IDR';
  rates: CurrencyRates;
  source: 'live' | 'static';
  updatedAt: string | null;
}

async function fetchLiveRates(
  ttlSeconds: number,
): Promise<{ rates: Partial<CurrencyRates>; updatedAt: string | null } | null> {
  try {
    const response = await fetch(RATE_API_URL, {
      headers: { accept: 'application/json' },
      next: { revalidate: ttlSeconds, tags: ['currency-rates'] },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;

    const data = (await response.json()) as RateApiResponse;
    if (data.result && data.result !== 'success') return null;
    if (data.base_code && data.base_code !== 'IDR') return null;

    const perIDR = data.rates ?? {};
    const rupiahPerUnit: Record<string, number> = {};
    for (const code of currencies) {
      if (code === 'IDR') continue;
      const value = perIDR[code];
      if (typeof value === 'number' && Number.isFinite(value) && value > 0) {
        rupiahPerUnit[code] = 1 / value;
      }
    }

    const rates = sanitizeRates(rupiahPerUnit);
    if (Object.keys(rates).length === 0) return null;

    const parsedDate = data.time_last_update_utc ? new Date(data.time_last_update_utc) : null;
    const updatedAt =
      parsedDate && !Number.isNaN(parsedDate.getTime()) ? parsedDate.toISOString() : new Date().toISOString();
    return { rates, updatedAt };
  } catch (error) {
    console.error('[rates] Gagal mengambil kurs harian, memakai tarif indikatif.', error);
    return null;
  }
}

export async function GET() {
  const ttlSeconds = refreshSeconds();
  const live = await fetchLiveRates(ttlSeconds);

  const payload: RatesPayload = live
    ? { base: 'IDR', rates: mergeRates(live.rates), source: 'live', updatedAt: live.updatedAt }
    : { base: 'IDR', rates: mergeRates(), source: 'static', updatedAt: null };

  // Browser boleh menyimpan kurs sehari; CDN mengikuti TTL sumber (min. 5 menit).
  const cacheControl = live
    ? `public, max-age=3600, s-maxage=${ttlSeconds}, stale-while-revalidate=86400`
    : 'public, max-age=300, s-maxage=600, stale-while-revalidate=3600';

  return NextResponse.json(payload, {
    headers: {
      'Cache-Control': cacheControl,
      'X-Currency-Rates-Source': payload.source,
    },
  });
}
