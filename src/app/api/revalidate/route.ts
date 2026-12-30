import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';
import { CONTENT_TAG } from '@/lib/content';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * Webhook revalidasi dari Sanity (atau manual):
 *   POST /api/revalidate?secret=...&path=/id/rooms
 * Bila `path` dikosongkan, seluruh halaman disegarkan.
 */
export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json({ revalidated: false, message: 'SANITY_REVALIDATE_SECRET belum diatur.' }, { status: 503 });
  }

  const provided =
    request.nextUrl.searchParams.get('secret') ?? request.headers.get('x-webhook-secret') ?? '';
  if (provided !== secret) {
    return NextResponse.json({ revalidated: false, message: 'Secret tidak valid.' }, { status: 401 });
  }

  const path = request.nextUrl.searchParams.get('path');
  let body: { path?: string } = {};
  try {
    body = (await request.json()) as { path?: string };
  } catch {
    // Body boleh kosong (mis. dipanggil manual lewat query string).
  }

  // Konten situs di-cache dengan tag; kedaluwarsakan segera agar getContent mengambil data baru.
  revalidateTag(CONTENT_TAG, { expire: 0 });

  const target = path ?? body.path;
  if (target && target.startsWith('/')) {
    revalidatePath(target);
  }
  // Layout root memuat semua halaman ber-locale; segarkan seluruh pohon rute.
  revalidatePath('/', 'layout');

  return NextResponse.json({ revalidated: true, tag: CONTENT_TAG, path: target ?? '*', now: Date.now() });
}
