'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Cookie } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { getStoredConsent, OPEN_SETTINGS_EVENT, storeConsent, type ConsentValue } from '@/lib/consent';

export function CookieConsent() {
  const t = useTranslations('cookies');
  const [rendered, setRendered] = useState(false);
  const [visible, setVisible] = useState(false);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const onOpen = () => {
      setRendered(true);
      setVisible(true);
      window.requestAnimationFrame(() => setEntered(true));
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, onOpen);

    let timer: number | undefined;
    if (!getStoredConsent()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRendered(true);
      setVisible(true);
      timer = window.setTimeout(() => setEntered(true), 700);
    }

    return () => {
      window.removeEventListener(OPEN_SETTINGS_EVENT, onOpen);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  function choose(value: ConsentValue) {
    storeConsent(value);
    setEntered(false);
    window.setTimeout(() => {
      setVisible(false);
      setRendered(false);
    }, 350);
  }

  if (!rendered) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={t('title')}
      className={`fixed inset-x-4 bottom-4 z-[80] mx-auto max-w-md border border-ivory/10 bg-forest-deep p-6 text-ivory shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] transition-all duration-300 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:mx-0 ${
        entered && visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <div className="flex items-start gap-4">
        <span className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-brass-light/40 text-brass-light">
          <Cookie className="size-5" strokeWidth={1.5} aria-hidden />
        </span>
        <div>
          <h2 className="font-display text-2xl leading-tight font-medium">{t('title')}</h2>
          <p className="mt-2 text-[0.82rem] leading-relaxed text-ivory/70">{t('text')}</p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        <button type="button" onClick={() => choose('granted')} className="btn btn-primary flex-1 !py-3 text-[0.65rem]">
          {t('acceptAll')}
        </button>
        <button
          type="button"
          onClick={() => choose('denied')}
          className="btn btn-outline-light flex-1 !py-3 text-[0.65rem]"
        >
          {t('essentialOnly')}
        </button>
      </div>

      <div className="mt-4 flex items-center justify-between text-[0.72rem]">
        <Link href="/legal/cookie" className="text-ivory/60 underline underline-offset-4 hover:text-ivory">
          {t('policy')}
        </Link>
        <button
          type="button"
          onClick={() => choose('denied')}
          className="cursor-pointer text-ivory/50 transition-colors hover:text-ivory"
        >
          {t('close')}
        </button>
      </div>
    </div>
  );
}
