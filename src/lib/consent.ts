export type ConsentValue = 'granted' | 'denied';

const STORAGE_KEY = 'aranya:cookie-consent';

export const CONSENT_EVENT = 'aranya:cookie-consent';
export const OPEN_SETTINGS_EVENT = 'aranya:cookie-settings';

export function getStoredConsent(): ConsentValue | null {
  if (typeof window === 'undefined') return null;
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
}

export function storeConsent(value: ConsentValue): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Storage may be blocked; consent still applies for the current page view.
  }
  document.documentElement.dataset.consent = value;
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
}

export function openConsentSettings(): void {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}

/** Cookie pihak pertama yang ditulis oleh GA4, Google Ads/GTM, dan Meta Pixel. */
const TRACKING_COOKIES = new Set(['_ga', '_gid', '_gat', '_gcl_au', '_fbp', '_fbc']);
const TRACKING_COOKIE_PREFIX = '_ga_';

/** Domain kandidat untuk menghapus cookie: host saat ini dan domain induknya. */
function cookieDomains(): string[] {
  const host = window.location.hostname;
  if (!host || host === 'localhost' || /^[\d.]+$/.test(host) || !host.includes('.')) return [''];
  const parts = host.split('.');
  const domains = [''];
  for (let index = 0; index < parts.length - 1; index += 1) {
    domains.push(`.${parts.slice(index).join('.')}`);
  }
  return domains;
}

/**
 * Menghapus cookie analitik/pemasaran milik situs ini saat tamu menarik
 * persetujuan. Cookie pihak ketiga (mis. dari iframe booking engine) tidak
 * dapat dihapus dari sini.
 */
export function clearTrackingCookies(): void {
  if (typeof document === 'undefined' || !document.cookie) return;
  const names = document.cookie
    .split(';')
    .map((entry) => entry.split('=')[0]?.trim() ?? '')
    .filter((name) => name !== '' && (TRACKING_COOKIES.has(name) || name.startsWith(TRACKING_COOKIE_PREFIX)));
  if (names.length === 0) return;

  const expired = 'expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
  for (const name of names) {
    for (const domain of cookieDomains()) {
      document.cookie = `${name}=; ${expired}${domain ? `; domain=${domain}` : ''}`;
    }
  }
}
