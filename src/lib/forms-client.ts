/**
 * Klien kecil untuk POST /api/contact. Hasilnya diterjemahkan menjadi
 * keputusan UI di tiap formulir:
 * - delivered  → pesan terkirim lewat email
 * - invalid    → validasi server gagal (peta field → kunci terjemahan)
 * - rate_limited → terlalu banyak percobaan
 * - failed     → kesalahan tak terduga di server
 * - fallback   → email belum dikonfigurasi / layanan email gagal / jaringan
 *                putus; formulir memakai perilaku cadangan (WhatsApp / lokal)
 */
export type SubmitOutcome =
  | { status: 'delivered' }
  | { status: 'invalid'; fields: Record<string, string> }
  | { status: 'rate_limited' }
  | { status: 'failed' }
  | { status: 'fallback' };

export async function submitForm(payload: Record<string, unknown>): Promise<SubmitOutcome> {
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (response.ok) return { status: 'delivered' };

    if (response.status === 400) {
      const data = (await response.json().catch(() => null)) as { fields?: Record<string, string> } | null;
      if (data?.fields) return { status: 'invalid', fields: data.fields };
      return { status: 'failed' };
    }

    if (response.status === 429) return { status: 'rate_limited' };
    if (response.status === 503 || response.status === 502) return { status: 'fallback' };
    return { status: 'failed' };
  } catch {
    return { status: 'fallback' };
  }
}
