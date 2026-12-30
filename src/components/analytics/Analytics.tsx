'use client';

import { useEffect, useMemo, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { CONSENT_EVENT, clearTrackingCookies, getStoredConsent } from '@/lib/consent';

/**
 * Analitik & pemasaran dengan gerbang persetujuan cookie.
 *
 * Tidak ada skrip pihak ketiga yang dimuat sebelum tamu menekan "Terima semua".
 * Setelah disetujui:
 * - GA4 (`NEXT_PUBLIC_GA_ID`) dimuat lewat gtag.js dengan Consent Mode v2.
 * - GTM (`NEXT_PUBLIC_GTM_ID`) dimuat lewat gtm.js; container dapat memuat tag
 *   lain dan menerima sinyal consent dari dataLayer yang sama.
 * - Meta Pixel (`NEXT_PUBLIC_META_PIXEL_ID`) dimuat lewat fbevents.js.
 * Navigasi sisi klien mengirim page view baru ke tiap layanan yang aktif.
 * Bila tamu menarik persetujuan, sinyal consent diubah menjadi "denied"
 * (Consent Mode untuk Google, `fbq('consent', 'revoke')` untuk Meta Pixel)
 * dan cookie pelacakan pihak pertama milik situs ini dihapus.
 */

interface ConsentParams {
  analytics_storage: 'granted' | 'denied';
  ad_storage: 'granted' | 'denied';
  ad_user_data: 'granted' | 'denied';
  ad_personalization: 'granted' | 'denied';
}

const DENIED: ConsentParams = {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
};

const GRANTED: ConsentParams = {
  analytics_storage: 'granted',
  ad_storage: 'granted',
  ad_user_data: 'granted',
  ad_personalization: 'granted',
};

interface Fbq {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  loaded: boolean;
  version: string;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

interface AnalyticsConfig {
  gaId?: string;
  gtmId?: string;
  pixelId?: string;
}

function loadScript(id: string, src: string) {
  if (document.getElementById(id)) return;
  const script = document.createElement('script');
  script.id = id;
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

function getGtag() {
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = (...args: unknown[]) => {
      window.dataLayer?.push(args);
    };
  }
  return window.gtag;
}

function initMetaPixel(pixelId: string) {
  if (!window.fbq) {
    const fbq = ((...args: unknown[]) => {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    }) as Fbq;
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = '2.0';
    window.fbq = fbq;
    window._fbq = fbq;
    loadScript('meta-pixel', 'https://connect.facebook.net/en_US/fbevents.js');
  }
  window.fbq('init', pixelId);
  window.fbq('track', 'PageView');
}

/** Memuat skrip yang diizinkan. Hanya dipanggil setelah persetujuan diberikan. */
function bootAnalytics({ gaId, gtmId, pixelId }: AnalyticsConfig) {
  const gtag = getGtag();
  gtag('consent', 'default', DENIED);
  gtag('consent', 'update', GRANTED);
  gtag('js', new Date());

  if (gtmId) {
    loadScript('gtm', `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`);
  }
  if (gaId) {
    gtag('config', gaId, { anonymize_ip: true });
    loadScript('ga4', `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`);
  }
  if (pixelId) initMetaPixel(pixelId);
}

/** Page view untuk navigasi sisi klien (halaman berikutnya setelah muat awal). */
function trackPageView({ gaId, gtmId, pixelId }: AnalyticsConfig) {
  const pagePath = window.location.pathname;
  const pageLocation = window.location.href;
  const pageTitle = document.title;

  if (gaId) {
    window.gtag?.('event', 'page_view', { page_path: pagePath, page_location: pageLocation, page_title: pageTitle });
  }
  if (gtmId) {
    window.dataLayer?.push({
      event: 'aranya:page_view',
      page_path: pagePath,
      page_location: pageLocation,
      page_title: pageTitle,
    });
  }
  if (pixelId) window.fbq?.('track', 'PageView');
}

export function Analytics() {
  const pathname = usePathname();
  const gaId = process.env.NEXT_PUBLIC_GA_ID || undefined;
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID || undefined;
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID || undefined;
  const config = useMemo<AnalyticsConfig>(() => ({ gaId, gtmId, pixelId }), [gaId, gtmId, pixelId]);

  const loaded = useRef(false);
  const active = useRef(false);
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    if (!config.gaId && !config.gtmId && !config.pixelId) return;

    const enable = () => {
      active.current = true;
      if (loaded.current) {
        // Persetujuan diberikan ulang setelah sempat ditolak.
        window.gtag?.('consent', 'update', GRANTED);
        window.fbq?.('consent', 'grant');
        trackPageView(config);
        return;
      }
      loaded.current = true;
      bootAnalytics(config);
    };

    if (getStoredConsent() === 'granted') enable();

    const onConsent = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (detail === 'granted') {
        enable();
        return;
      }
      if (detail === 'denied' && loaded.current) {
        active.current = false;
        window.gtag?.('consent', 'update', DENIED);
        // Meta Pixel tidak membaca sinyal Consent Mode Google; API consent
        // miliknya sendiri menghentikan pengiriman event (termasuk deteksi
        // perubahan history otomatis) sampai persetujuan diberikan lagi.
        window.fbq?.('consent', 'revoke');
        clearTrackingCookies();
      }
    };

    window.addEventListener(CONSENT_EVENT, onConsent);
    return () => window.removeEventListener(CONSENT_EVENT, onConsent);
  }, [config]);

  useEffect(() => {
    // Lewati render pertama: muat awal sudah dihitung oleh config/init di atas.
    if (previousPath.current === null) {
      previousPath.current = pathname;
      return;
    }
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;

    if (!active.current) return;
    trackPageView(config);
  }, [pathname, config]);

  return null;
}
