'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';
import { submitForm } from '@/lib/forms-client';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type NewsletterStatus = 'idle' | 'error' | 'sending' | 'done' | 'failed' | 'rateLimited';

export function NewsletterForm() {
  const t = useTranslations('footer');
  const locale = useLocale();
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<NewsletterStatus>('idle');

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;

    const value = email.trim();
    if (!EMAIL_RE.test(value)) {
      setStatus('error');
      return;
    }

    setStatus('sending');
    const outcome = await submitForm({ type: 'newsletter', email: value, locale, website: honeypot });

    if (outcome.status === 'delivered') {
      setStatus('done');
      setEmail('');
      return;
    }
    if (outcome.status === 'invalid') {
      setStatus('error');
      return;
    }
    if (outcome.status === 'rate_limited') {
      setStatus('rateLimited');
      return;
    }
    if (outcome.status === 'failed') {
      setStatus('failed');
      return;
    }

    // Email belum dikonfigurasi atau jaringan putus: simpan di perangkat seperti semula.
    try {
      window.localStorage.setItem('aranya:newsletter', value);
    } catch {
      // ignore storage errors in private browsing
    }
    setStatus('done');
    setEmail('');
  }

  const isError = status === 'error' || status === 'failed' || status === 'rateLimited';
  const message =
    status === 'error'
      ? t('invalidEmail')
      : status === 'sending'
        ? t('sending')
        : status === 'done'
          ? t('subscribed')
          : status === 'failed'
            ? t('failed')
            : status === 'rateLimited'
              ? t('rateLimited')
              : '';

  return (
    <form onSubmit={onSubmit} noValidate>
      <label htmlFor="newsletter-email" className="sr-only">
        {t('emailPlaceholder')}
      </label>
      <div className="flex items-center border-b border-ivory/30 focus-within:border-brass-light">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status !== 'idle') setStatus('idle');
          }}
          placeholder={t('emailPlaceholder')}
          aria-invalid={isError}
          aria-describedby="newsletter-status"
          className="min-w-0 flex-1 bg-transparent py-3 text-sm text-ivory placeholder:text-ivory/40 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex cursor-pointer items-center gap-2 py-3 pl-4 text-[0.68rem] font-semibold tracking-[0.18em] text-brass-light uppercase transition-colors hover:text-ivory disabled:cursor-wait disabled:opacity-60"
        >
          {status === 'sending' ? t('sending') : t('subscribe')}
          <ArrowRight className="size-4" aria-hidden />
        </button>
      </div>
      {/* Honeypot anti-bot: tidak terlihat dan tidak dapat difokuskan. */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="newsletter-website">Website</label>
        <input
          id="newsletter-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>
      <p
        id="newsletter-status"
        role={isError ? 'alert' : 'status'}
        className={`mt-2 min-h-5 text-xs ${isError ? 'text-red-300' : 'text-brass-light'}`}
      >
        {message}
      </p>
    </form>
  );
}
