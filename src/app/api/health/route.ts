import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * Health check ringan untuk monitoring uptime, load balancer, dan verifikasi
 * pasca-deploy di GitHub Actions. Tidak membocorkan secret atau path server.
 */
export function GET() {
  return NextResponse.json(
    {
      ok: true,
      runtime: 'nodejs',
      node: process.versions.node,
      pid: process.pid,
      uptimeSeconds: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
    },
    {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate',
      },
    },
  );
}
