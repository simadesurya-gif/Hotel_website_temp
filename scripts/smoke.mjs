// Smoke test produksi: node scripts/smoke.mjs [baseUrl]
const BASE = process.argv[2] || 'http://localhost:3100';

const rooms = ['garden-deluxe', 'jungle-suite', 'pool-villa', 'family-loft'];
const offers = ['romantic-escape', 'wellness-reset', 'long-stay-escape'];
const journal = ['slow-morning-tegallalang', 'story-of-jamu', 'balinese-temple-etiquette', 'market-to-table-chef-wayan'];
const legal = ['privacy', 'terms', 'cancellation', 'cookie'];
const statics = ['', '/rooms', '/booking', '/dining', '/facilities', '/experiences', '/offers', '/events', '/gallery', '/journal', '/about', '/reviews', '/faq', '/location', '/contact'];

const urls = [];
for (const locale of ['id', 'en']) {
  for (const s of statics) urls.push(`/${locale}${s}`);
  for (const slug of rooms) urls.push(`/${locale}/rooms/${slug}`);
  for (const slug of offers) urls.push(`/${locale}/offers/${slug}`);
  for (const slug of journal) urls.push(`/${locale}/journal/${slug}`);
}
for (const slug of legal) urls.push(`/id/legal/${slug}`, `/en/legal/${slug}`);

let fails = 0;
const ok = (cond, msg) => {
  if (!cond) {
    fails++;
    console.log('FAIL', msg);
  }
};

const results = await Promise.all(
  urls.map(async (u) => {
    const res = await fetch(BASE + u, { redirect: 'manual' });
    const html = await res.text();
    return { u, status: res.status, html, headers: res.headers };
  }),
);
for (const { u, status, html } of results) {
  if (status !== 200) {
    fails++;
    console.log('FAIL', u, status);
    continue;
  }
  ok(/<html[^>]+lang="(id|en)"/.test(html), `${u}: html lang`);
  ok(html.includes('rel="canonical"'), `${u}: canonical`);
  ok(/hreflang="id"/i.test(html) && /hreflang="en"/i.test(html) && /hreflang="x-default"/i.test(html), `${u}: hreflang`);
  ok(!html.includes('## ') && !/\*\*[A-Za-z]/.test(html), `${u}: raw markdown markers`);
  ok(!html.includes('Â') && !html.includes('â€'), `${u}: mojibake`);
}
console.log(`checked ${results.length} pages`);

// Redirect root
const root = await fetch(BASE + '/', { redirect: 'manual' });
console.log('GET / →', root.status, root.headers.get('location'));
ok(root.status === 307 || root.status === 302 || root.status === 308, 'root redirect');

// Home page specifics
const home = results.find((r) => r.u === '/id');
ok(home.html.includes('"@type":"Hotel"'), 'home: Hotel JSON-LD');
ok(home.html.includes('"@type":"WebSite"'), 'home: WebSite JSON-LD');
ok(!home.html.includes('aggregateRating'), 'home: no aggregateRating');
ok(home.html.includes('og:title'), 'home: og:title');
ok(home.html.includes('x-default'), 'home: x-default');

const en = results.find((r) => r.u === '/en');
ok(en.html.includes('"@type":"Hotel"') && en.html.includes('Aranya Ubud'), 'en home');

// Detail JSON-LD
const room = results.find((r) => r.u === '/id/rooms/jungle-suite');
ok(room.html.includes('"@type":"HotelRoom"') || room.html.includes('"@type":"Suite"') || room.html.includes('"@type":"Accommodation"') || room.html.includes('HotelRoom'), 'room JSON-LD');
ok(room.html.includes('"@type":"BreadcrumbList"'), 'room: breadcrumb JSON-LD');
const offer = results.find((r) => r.u === '/en/offers/romantic-escape');
ok(offer.html.includes('"@type":"Offer"'), 'offer JSON-LD');
const post = results.find((r) => r.u === '/en/journal/' + journal[0]);
ok(post.html.includes('"@type":"BlogPosting"') || post.html.includes('"@type":"Article"'), 'article JSON-LD');
const faq = results.find((r) => r.u === '/id/faq');
ok(faq.html.includes('"@type":"FAQPage"'), 'faq JSON-LD');

// Booking page with query
for (const q of ['/id/booking?arrival=2026-07-10&departure=2026-07-13&adults=2&children=1&rooms=1&room=jungle-suite&promo=RESET15', '/en/booking']) {
  const res = await fetch(BASE + q);
  const html = await res.text();
  ok(res.status === 200, `booking ${q}: ${res.status}`);
  ok(html.includes('Jungle Suite') || q === '/en/booking', 'booking prefill room name');
}

// 404s
for (const u of ['/id/tidak-ada', '/en/does-not-exist', '/id/rooms/unknown', '/en/offers/unknown', '/id/journal/unknown', '/id/legal/unknown']) {
  const res = await fetch(BASE + u, { redirect: 'manual' });
  ok(res.status === 404, `404 ${u}: got ${res.status}`);
  const html = await res.text();
  ok(html.includes('404') || html.toLowerCase().includes('tidak ditemukan') || html.toLowerCase().includes('not found'), `404 body ${u}`);
}
// nested unknown
const nested = await fetch(BASE + '/id/a/b/c', { redirect: 'manual' });
ok(nested.status === 404, `nested 404: ${nested.status}`);

// sitemap & robots
const sitemap = await fetch(BASE + '/sitemap.xml');
const sitemapXml = await sitemap.text();
ok(sitemap.status === 200 && sitemapXml.includes('<urlset') && sitemapXml.includes('/id/rooms/jungle-suite') && sitemapXml.includes('xhtml:link'), 'sitemap');
console.log('sitemap URLs:', (sitemapXml.match(/<loc>/g) || []).length);
const robots = await fetch(BASE + '/robots.txt');
const robotsTxt = await robots.text();
ok(robots.status === 200 && robotsTxt.includes('Sitemap:') && robotsTxt.includes('Disallow: /studio'), 'robots');
console.log(robotsTxt.split('\n').slice(0, 12).join(' | '));

// studio
const studio = await fetch(BASE + '/studio', { redirect: 'manual' });
console.log('GET /studio →', studio.status);
ok(studio.status === 200, 'studio 200');

// revalidate without secret
const rev = await fetch(BASE + '/api/revalidate', { method: 'POST' });
console.log('POST /api/revalidate (no secret) →', rev.status);
ok(rev.status === 503 || rev.status === 401, 'revalidate guarded');

// static asset
const img = await fetch(BASE + '/images/hero.jpg');
ok(img.status === 200 && img.headers.get('content-type')?.includes('image'), 'hero image');
const favicon = await fetch(BASE + '/icon.svg');
ok(favicon.status === 200, 'favicon');

// ── Security headers & CSP ───────────────────────────────────────────────────
{
  const csp = home.headers.get('content-security-policy') || '';
  ok(csp.includes("default-src 'self'"), 'CSP default-src');
  ok(csp.includes("frame-ancestors 'self'"), 'CSP frame-ancestors');
  ok(csp.includes("object-src 'none'"), 'CSP object-src none');
  ok(csp.includes('https://www.googletagmanager.com') && csp.includes('https://connect.facebook.net'), 'CSP analytics origins');
  ok(home.headers.get('x-content-type-options') === 'nosniff', 'X-Content-Type-Options');
  ok(home.headers.get('x-frame-options') === 'SAMEORIGIN', 'X-Frame-Options');
  ok(home.headers.get('referrer-policy') === 'strict-origin-when-cross-origin', 'Referrer-Policy');
  ok(!home.headers.get('x-powered-by'), 'no X-Powered-By');
  console.log('CSP:', csp.slice(0, 120) + '…');
}

// ── Health check (monitoring & verifikasi deploy) ─────────────────────────────
{
  const res = await fetch(BASE + '/api/health');
  const data = await res.json().catch(() => null);
  ok(res.status === 200 && data?.ok === true && data?.runtime === 'nodejs', `health endpoint: ${res.status}`);
  ok(typeof data?.node === 'string' && data.node.length > 0, 'health node version');
  ok((res.headers.get('cache-control') || '').includes('no-store'), 'health cache-control no-store');
  console.log('GET /api/health →', res.status, 'node', data?.node);

  // Opsional: tersedia pada paket release hasil scripts/package-standalone.mjs.
  const versionRes = await fetch(BASE + '/deploy-version.json');
  if (versionRes.status === 200) {
    const versionData = await versionRes.json().catch(() => null);
    ok(typeof versionData?.sha === 'string' && versionData.sha.length > 0, 'deploy-version.json sha');
    console.log('deploy-version.json →', versionData?.shortSha ?? versionData?.sha);
  } else {
    console.log('deploy-version.json → tidak ada (mode next start biasa), dilewati');
  }
}

// ── Kurs harian ──────────────────────────────────────────────────────────────
{
  const res = await fetch(BASE + '/api/rates');
  const data = await res.json().catch(() => null);
  ok(res.status === 200, `rates status ${res.status}`);
  ok(data?.base === 'IDR' && data?.rates?.IDR === 1, 'rates base IDR');
  ok(data?.source === 'live' || data?.source === 'static', 'rates source');
  for (const code of ['USD', 'EUR', 'SGD', 'AUD', 'JPY']) {
    ok(typeof data?.rates?.[code] === 'number' && data.rates[code] > 0, `rates ${code}`);
  }
  ok(typeof res.headers.get('cache-control') === 'string' && res.headers.get('cache-control').includes('max-age'), 'rates cache-control');
  console.log('GET /api/rates →', res.status, data?.source, data?.updatedAt ?? '-');
}

// ── Formulir (POST /api/contact) ─────────────────────────────────────────────
{
  const postJson = (body) =>
    fetch(BASE + '/api/contact', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });

  const bad = await postJson({ type: 'contact', name: '', email: 'bukan-email', message: '' });
  const badBody = await bad.json().catch(() => null);
  ok(bad.status === 400 && badBody?.code === 'validation', `contact invalid → ${bad.status}`);
  ok(badBody?.fields?.email === 'invalidEmail' && badBody?.fields?.name === 'required', 'contact field errors');

  const badNewsletter = await postJson({ type: 'newsletter', email: 'nope' });
  const badNewsletterBody = await badNewsletter.json().catch(() => null);
  ok(badNewsletter.status === 400 && badNewsletterBody?.code === 'validation', `newsletter invalid → ${badNewsletter.status}`);
  ok(badNewsletterBody?.fields?.email === 'invalidEmail', 'newsletter invalidEmail field');

  const badJson = await fetch(BASE + '/api/contact', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: '{bukan json',
  });
  ok(badJson.status === 400, `contact invalid json → ${badJson.status}`);

  // Method tidak didukung: hanya POST yang diizinkan.
  const getRes = await fetch(BASE + '/api/contact');
  ok(getRes.status === 405, `GET /api/contact → ${getRes.status}`);

  const honeypot = await postJson({
    type: 'contact',
    name: 'Bot',
    email: 'bot@example.com',
    message: 'spam',
    website: 'https://spam.example',
  });
  ok(honeypot.status === 200, `contact honeypot → ${honeypot.status}`);

  if (process.env.SMOKE_SKIP_EMAIL === '1') {
    console.log('POST /api/contact (valid) skipped (SMOKE_SKIP_EMAIL=1)');
  } else {
    const valid = await postJson({
      type: 'contact',
      name: 'Smoke Test',
      email: 'smoke@example.com',
      subject: 'Tes smoke',
      message: 'Pesan uji dari scripts/smoke.mjs.',
      locale: 'id',
    });
    const validBody = await valid.json().catch(() => null);
    ok(valid.status === 200 || valid.status === 503, `contact valid → ${valid.status}`);
    if (valid.status === 503) ok(validBody?.code === 'not_configured', 'contact 503 code');
    if (valid.status === 200) ok(validBody?.delivered === true, 'contact delivered');
    console.log('POST /api/contact (valid) →', valid.status, validBody?.code ?? 'delivered');
  }
}

console.log(fails === 0 ? 'ALL CHECKS PASSED' : `${fails} CHECKS FAILED`);
process.exit(fails === 0 ? 0 : 1);
