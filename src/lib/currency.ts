export const currencies = ['IDR', 'USD', 'EUR', 'SGD', 'AUD', 'JPY'] as const;

export type CurrencyCode = (typeof currencies)[number];

/** Berapa Rupiah untuk 1 unit mata uang. */
export type CurrencyRates = Record<CurrencyCode, number>;

/**
 * Tarif indikatif (fallback). Dipakai saat kurs harian dari /api/rates belum
 * tersedia atau gagal diambil. Nilai live berasal dari /api/rates.
 */
export const CURRENCY_RATES: CurrencyRates = {
  IDR: 1,
  USD: 16_200,
  EUR: 17_600,
  SGD: 12_000,
  AUD: 10_600,
  JPY: 105,
};

export const CURRENCY_LABELS: Record<CurrencyCode, string> = {
  IDR: 'Indonesian Rupiah',
  USD: 'US Dollar',
  EUR: 'Euro',
  SGD: 'Singapore Dollar',
  AUD: 'Australian Dollar',
  JPY: 'Japanese Yen',
};

export const DEFAULT_CURRENCY: CurrencyCode = 'IDR';

/** Batas wajar penyimpangan kurs live terhadap tarif indikatif. */
const RATE_MIN_FACTOR = 0.4;
const RATE_MAX_FACTOR = 2.5;

export function isCurrency(value: unknown): value is CurrencyCode {
  return typeof value === 'string' && (currencies as readonly string[]).includes(value);
}

/**
 * Memvalidasi peta kurs (Rupiah per 1 unit mata uang). Mata uang yang nilainya
 * tidak valid atau tidak wajar dibuang agar pemanggil memakai tarif statis.
 */
export function sanitizeRates(input: unknown): Partial<CurrencyRates> {
  if (typeof input !== 'object' || input === null) return {};
  const source = input as Record<string, unknown>;
  const result: Partial<CurrencyRates> = {};

  for (const code of currencies) {
    if (code === 'IDR') continue;
    const raw = source[code];
    const value = typeof raw === 'string' ? Number(raw) : raw;
    if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) continue;
    const fallback = CURRENCY_RATES[code];
    if (value < fallback * RATE_MIN_FACTOR || value > fallback * RATE_MAX_FACTOR) continue;
    result[code] = value;
  }

  return result;
}

/** Menggabungkan kurs live (bila ada) di atas tarif statis. IDR selalu 1. */
export function mergeRates(live?: Partial<CurrencyRates> | null): CurrencyRates {
  return { ...CURRENCY_RATES, ...(live ?? {}), IDR: 1 };
}

/** Mengubah harga dasar (IDR) ke mata uang terpilih. */
export function convertFromIDR(
  amountIDR: number,
  currency: CurrencyCode,
  rates: CurrencyRates = CURRENCY_RATES,
): number {
  const rate = rates[currency] > 0 ? rates[currency] : CURRENCY_RATES[currency];
  return amountIDR / rate;
}

export function formatMoney(
  amountIDR: number,
  currency: CurrencyCode,
  locale: string,
  options: { compact?: boolean } = {},
  rates: CurrencyRates = CURRENCY_RATES,
): string {
  const value = convertFromIDR(amountIDR, currency, rates);
  const intlLocale = locale === 'id' ? 'id-ID' : 'en-US';
  return new Intl.NumberFormat(intlLocale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
    notation: options.compact ? 'compact' : 'standard',
  }).format(value);
}

export function formatDate(iso: string, locale: string, options: Intl.DateTimeFormatOptions = {}): string {
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(locale === 'id' ? 'id-ID' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...options,
  }).format(date);
}
