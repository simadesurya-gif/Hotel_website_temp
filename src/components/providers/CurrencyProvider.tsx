'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { useLocale } from 'next-intl';
import {
  CURRENCY_RATES,
  DEFAULT_CURRENCY,
  formatMoney,
  isCurrency,
  mergeRates,
  sanitizeRates,
  type CurrencyCode,
  type CurrencyRates,
} from '@/lib/currency';

const STORAGE_KEY = 'aranya:currency';

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  format: (amountIDR: number, options?: { compact?: boolean }) => string;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

// Store eksternal kecil di atas localStorage agar preferensi mata uang
// tetap sinkron antar-tab dan aman saat hidrasi (server selalu memakai IDR).
const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

function getSnapshot(): CurrencyCode {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isCurrency(stored) ? stored : DEFAULT_CURRENCY;
  } catch {
    // localStorage can be unavailable in private mode — default currency still works.
    return DEFAULT_CURRENCY;
  }
}

function getServerSnapshot(): CurrencyCode {
  return DEFAULT_CURRENCY;
}

// Kurs harian diambil sekali per pemuatan halaman, hanya bila tamu memakai
// mata uang selain IDR. Bila gagal, tarif indikatif statis tetap dipakai.
let ratesPromise: Promise<CurrencyRates | null> | null = null;

function loadRates(): Promise<CurrencyRates | null> {
  if (!ratesPromise) {
    ratesPromise = fetch('/api/rates', { headers: { accept: 'application/json' } })
      .then(async (response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = (await response.json()) as { rates?: unknown };
        const live = sanitizeRates(data.rates);
        if (Object.keys(live).length === 0) return null;
        return mergeRates(live);
      })
      .catch(() => {
        // Izinkan percobaan ulang pada pemilihan mata uang berikutnya.
        ratesPromise = null;
        return null;
      });
  }
  return ratesPromise;
}

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const locale = useLocale();
  const currency = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [rates, setRates] = useState<CurrencyRates>(CURRENCY_RATES);
  const requested = useRef(false);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (currency === 'IDR' || requested.current) return;
    requested.current = true;
    loadRates().then((live) => {
      if (live) {
        if (mounted.current) setRates(live);
      } else {
        requested.current = false;
      }
    });
  }, [currency]);

  const setCurrency = useCallback((next: CurrencyCode) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore persistence errors
    }
    document.documentElement.dataset.currency = next;
    emitChange();
  }, []);

  const format = useCallback(
    (amountIDR: number, options?: { compact?: boolean }) => formatMoney(amountIDR, currency, locale, options, rates),
    [currency, locale, rates],
  );

  const value = useMemo(() => ({ currency, setCurrency, format }), [currency, setCurrency, format]);

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error('useCurrency must be used inside <CurrencyProvider>');
  return ctx;
}
