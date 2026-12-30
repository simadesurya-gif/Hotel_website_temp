import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

// Next.js 16 renamed `middleware.ts` to `proxy.ts`. next-intl handles locale
// detection, the `/` → `/id` redirect and locale-prefixed routing here.
export default createMiddleware(routing);

export const config = {
  // Skip API routes, Sanity Studio, Next internals and any request with a file extension.
  matcher: ['/((?!api|studio|_next|_vercel|.*\\..*).*)'],
};
