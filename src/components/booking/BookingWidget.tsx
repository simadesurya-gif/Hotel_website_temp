'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useCurrency } from '@/components/providers/CurrencyProvider';
import { formatDate } from '@/lib/currency';
import { addDays, cn, nightsBetween, waLink } from '@/lib/utils';

export interface BookingRoomOption {
  slug: string;
  name: string;
  priceFrom: number;
  image: string;
  size: number;
}

interface BookingWidgetProps {
  /** Template URL booking engine (lihat .env.example). null = mode permintaan via WhatsApp. */
  engineUrl: string | null;
  rooms: BookingRoomOption[];
  whatsapp: string;
  /** Tanggal hari ini menurut server (YYYY-MM-DD) untuk menghindari hydration mismatch. */
  today: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ISO_RE = /^\d{4}-\d{2}-\d{2}$/;

const ADULTS = [1, 2, 3, 4, 5, 6, 7, 8];
const CHILDREN = [0, 1, 2, 3, 4, 5, 6];
const ROOMS = [1, 2, 3, 4];

function clampInt(value: string | null, fallback: number, min: number, max: number): number {
  const parsed = Number.parseInt(value ?? '', 10);
  if (Number.isNaN(parsed)) return fallback;
  return Math.min(max, Math.max(min, parsed));
}

function buildEngineUrl(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? encodeURIComponent(values[key]) : match,
  );
}

export function BookingWidget({ engineUrl, rooms, whatsapp, today }: BookingWidgetProps) {
  const t = useTranslations('booking');
  const locale = useLocale();
  const { currency, format } = useCurrency();
  const searchParams = useSearchParams();

  const defaultArrival = addDays(today, 14);
  const paramArrival = searchParams.get('arrival') ?? '';
  const paramDeparture = searchParams.get('departure') ?? '';

  const initialArrival = ISO_RE.test(paramArrival) && paramArrival >= today ? paramArrival : defaultArrival;
  const initialDeparture =
    ISO_RE.test(paramDeparture) && paramDeparture > initialArrival
      ? paramDeparture
      : addDays(initialArrival, 2);

  const [arrival, setArrival] = useState(initialArrival);
  const [departure, setDeparture] = useState(initialDeparture);
  const [adults, setAdults] = useState(clampInt(searchParams.get('adults'), 2, 1, 8));
  const [children, setChildren] = useState(clampInt(searchParams.get('children'), 0, 0, 6));
  const [roomCount, setRoomCount] = useState(clampInt(searchParams.get('rooms'), 1, 1, 4));
  const [promo, setPromo] = useState((searchParams.get('promo') ?? '').toUpperCase());

  const requestedRoom = searchParams.get('room');
  const [roomSlug, setRoomSlug] = useState(
    requestedRoom && rooms.some((room) => room.slug === requestedRoom) ? requestedRoom : '',
  );

  const [details, setDetails] = useState({ name: '', email: '', phone: '', requests: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [readyHref, setReadyHref] = useState<string | null>(null);

  const nights = nightsBetween(arrival, departure);
  const selectedRoom = useMemo(() => rooms.find((room) => room.slug === roomSlug), [rooms, roomSlug]);
  const total = selectedRoom && nights > 0 ? selectedRoom.priceFrom * nights * roomCount : 0;

  const engineValues = useMemo(
    () => ({
      arrival,
      departure,
      adults: String(adults),
      children: String(children),
      rooms: String(roomCount),
      promo,
      currency,
      locale,
    }),
    [arrival, departure, adults, children, roomCount, promo, currency, locale],
  );

  function updateDetail(field: keyof typeof details, value: string) {
    setDetails((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  }

  function onArrivalChange(value: string) {
    setArrival(value);
    setErrors((prev) => ({ ...prev, dates: '' }));
    if (value && (!departure || departure <= value)) setDeparture(addDays(value, 2));
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!arrival || !departure || departure <= arrival) nextErrors.dates = t('errorDates');
    if (!selectedRoom) nextErrors.room = t('selectRoomFirst');
    if (!details.name.trim()) nextErrors.name = t('required');
    if (!EMAIL_RE.test(details.email.trim())) nextErrors.email = t('invalidEmail');
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !selectedRoom) return;

    const lines = [
      t('waGreeting'),
      '',
      `${t('waName')}: ${details.name.trim()}`,
      `${t('waEmail')}: ${details.email.trim()}`,
      details.phone.trim() ? `${t('waPhone')}: ${details.phone.trim()}` : null,
      `${t('waRoom')}: ${selectedRoom.name} × ${t('roomCount', { count: roomCount })}`,
      `${t('waDates')}: ${arrival} → ${departure}`,
      `${t('waGuests')}: ${t('adultCount', { count: adults })}, ${t('childCount', { count: children })}`,
      `${t('waNights')}: ${t('nightCount', { count: nights })}`,
      `${t('waEstimate')}: ${format(total)}`,
      promo.trim() ? `${t('waPromo')}: ${promo.trim()}` : null,
      details.requests.trim() ? `${t('waRequests')}: ${details.requests.trim()}` : null,
    ].filter((line): line is string => line !== null);

    const href = waLink(whatsapp, lines.join('\n'));
    setReadyHref(href);
    window.open(href, '_blank', 'noopener,noreferrer');
  }

  /* ── Mode 1: booking engine resmi (iframe) ─────────────────────────── */
  if (engineUrl) {
    const src = buildEngineUrl(engineUrl, engineValues);
    return (
      <div>
        <div className="mb-6 flex flex-col gap-4 border border-forest/10 bg-white/60 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-forest">
            <span className="flex items-center gap-2 font-medium">
              <CalendarDays className="size-4 text-brass" aria-hidden />
              {formatDate(arrival, locale, { day: 'numeric', month: 'short', year: 'numeric' })} —{' '}
              {formatDate(departure, locale, { day: 'numeric', month: 'short', year: 'numeric' })}
            </span>
            <span className="text-muted">
              {t('adultCount', { count: adults })} · {t('childCount', { count: children })} ·{' '}
              {t('nightCount', { count: nights })}
            </span>
          </div>
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="link-quiet text-[0.68rem] font-semibold tracking-[0.16em] text-forest uppercase"
          >
            {t('openNewTab')}
            <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
        </div>

        <div className="overflow-hidden border border-forest/10 bg-white shadow-[0_20px_60px_-30px_rgba(18,36,27,0.35)]">
          <iframe
            src={src}
            title={t('iframeTitle')}
            loading="eager"
            allow="payment"
            className="h-[1000px] w-full border-0 bg-white"
          />
        </div>

        <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-moss" aria-hidden />
          {t('secureNote')}
        </p>
      </div>
    );
  }

  /* ── Mode 2: formulir permintaan reservasi via WhatsApp ────────────── */
  if (readyHref) {
    return (
      <div className="mx-auto max-w-2xl border border-brass/30 bg-white/70 p-8 text-center sm:p-12" role="status">
        <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-forest text-ivory">
          <MessageCircle className="size-6" strokeWidth={1.5} aria-hidden />
        </span>
        <h2 className="mt-6 font-display text-4xl font-medium text-forest">{t('readyTitle')}</h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">{t('readyBody')}</p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a href={readyHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            {t('openWhatsapp')}
            <ArrowRight className="size-4" aria-hidden />
          </a>
          <button type="button" onClick={() => setReadyHref(null)} className="btn btn-outline-dark">
            <RotateCcw className="size-4" aria-hidden />
            {t('editRequest')}
          </button>
        </div>
      </div>
    );
  }

  const stepBadge = (n: number) => (
    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-brass/50 font-display text-lg leading-none text-brass">
      {n}
    </span>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12">
      <div className="space-y-10">
        {/* Step 1 — dates & guests */}
        <section>
          <h2 className="flex items-center gap-3 font-display text-[1.9rem] leading-none font-medium text-forest">
            {stepBadge(1)}
            {t('stepDates')}
          </h2>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="bw-arrival" className="field-label">
                {t('checkIn')}
              </label>
              <input
                id="bw-arrival"
                type="date"
                value={arrival}
                min={today}
                onChange={(event) => onArrivalChange(event.target.value)}
                className="field-input"
              />
            </div>
            <div>
              <label htmlFor="bw-departure" className="field-label">
                {t('checkOut')}
              </label>
              <input
                id="bw-departure"
                type="date"
                value={departure}
                min={arrival ? addDays(arrival, 1) : today}
                onChange={(event) => {
                  setDeparture(event.target.value);
                  setErrors((prev) => ({ ...prev, dates: '' }));
                }}
                className="field-input"
              />
            </div>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-4">
            <div>
              <label htmlFor="bw-adults" className="field-label">
                {t('adults')}
              </label>
              <select
                id="bw-adults"
                value={adults}
                onChange={(event) => setAdults(Number(event.target.value))}
                className="field-input"
              >
                {ADULTS.map((n) => (
                  <option key={n} value={n}>
                    {t('adultCount', { count: n })}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="bw-children" className="field-label">
                {t('children')}
              </label>
              <select
                id="bw-children"
                value={children}
                onChange={(event) => setChildren(Number(event.target.value))}
                className="field-input"
              >
                {CHILDREN.map((n) => (
                  <option key={n} value={n}>
                    {t('childCount', { count: n })}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="bw-rooms" className="field-label">
                {t('rooms')}
              </label>
              <select
                id="bw-rooms"
                value={roomCount}
                onChange={(event) => setRoomCount(Number(event.target.value))}
                className="field-input"
              >
                {ROOMS.map((n) => (
                  <option key={n} value={n}>
                    {t('roomCount', { count: n })}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="bw-promo" className="field-label">
                {t('promoCode')}
              </label>
              <input
                id="bw-promo"
                type="text"
                value={promo}
                onChange={(event) => setPromo(event.target.value.toUpperCase())}
                placeholder={t('promoPlaceholder')}
                autoComplete="off"
                className="field-input uppercase placeholder:normal-case"
              />
            </div>
          </div>

          {errors.dates && (
            <p role="alert" className="mt-3 text-xs text-red-700">
              {errors.dates}
            </p>
          )}
        </section>

        {/* Step 2 — room */}
        <section>
          <h2 className="flex items-center gap-3 font-display text-[1.9rem] leading-none font-medium text-forest">
            {stepBadge(2)}
            {t('stepRoom')}
          </h2>
          <p className="mt-3 text-sm text-muted">{t('chooseRoom')}</p>

          <fieldset className="mt-6">
            <legend className="sr-only">{t('chooseRoom')}</legend>
            <div className="space-y-3">
              {rooms.map((room) => {
                const selected = room.slug === roomSlug;
                return (
                  <button
                    key={room.slug}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setRoomSlug(room.slug);
                      setErrors((prev) => ({ ...prev, room: '' }));
                    }}
                    className={cn(
                      'flex w-full cursor-pointer items-center gap-4 border p-3 text-left transition-all duration-300 sm:gap-5 sm:p-4',
                      selected
                        ? 'border-brass bg-white shadow-[0_16px_40px_-24px_rgba(185,133,75,0.6)]'
                        : 'border-forest/10 bg-white/50 hover:border-forest/30 hover:bg-white/80',
                    )}
                  >
                    <span className="relative h-20 w-24 shrink-0 overflow-hidden bg-sand sm:h-24 sm:w-32">
                      <Image src={room.image} alt="" fill sizes="128px" className="object-cover" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-[1.35rem] leading-tight font-medium text-forest">
                        {room.name}
                      </span>
                      <span className="mt-1 block text-xs text-muted">
                        {room.size} m² · {t('adultCount', { count: 2 })}
                      </span>
                      <span className="mt-2 block text-sm text-forest">
                        <span className="font-semibold">{format(room.priceFrom)}</span>{' '}
                        <span className="text-xs text-muted">{t('waNights') && '/'} {t('nightCount', { count: 1 })}</span>
                      </span>
                    </span>
                    <span
                      className={cn(
                        'inline-flex size-6 shrink-0 items-center justify-center rounded-full border transition-colors',
                        selected ? 'border-brass bg-brass text-white' : 'border-forest/25 text-transparent',
                      )}
                      aria-hidden
                    >
                      <Check className="size-3.5" strokeWidth={2.5} />
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>
          {errors.room && (
            <p role="alert" className="mt-3 text-xs text-red-700">
              {errors.room}
            </p>
          )}
        </section>

        {/* Step 3 — details */}
        <section>
          <h2 className="flex items-center gap-3 font-display text-[1.9rem] leading-none font-medium text-forest">
            {stepBadge(3)}
            {t('stepDetails')}
          </h2>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="bw-name" className="field-label">
                {t('name')} *
              </label>
              <input
                id="bw-name"
                type="text"
                autoComplete="name"
                value={details.name}
                onChange={(event) => updateDetail('name', event.target.value)}
                placeholder={t('namePlaceholder')}
                aria-invalid={Boolean(errors.name)}
                className="field-input"
              />
              {errors.name && (
                <p role="alert" className="mt-1.5 text-xs text-red-700">
                  {errors.name}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="bw-email" className="field-label">
                {t('email')} *
              </label>
              <input
                id="bw-email"
                type="email"
                autoComplete="email"
                value={details.email}
                onChange={(event) => updateDetail('email', event.target.value)}
                placeholder={t('emailPlaceholder')}
                aria-invalid={Boolean(errors.email)}
                className="field-input"
              />
              {errors.email && (
                <p role="alert" className="mt-1.5 text-xs text-red-700">
                  {errors.email}
                </p>
              )}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="bw-phone" className="field-label">
                {t('phone')}
              </label>
              <input
                id="bw-phone"
                type="tel"
                autoComplete="tel"
                value={details.phone}
                onChange={(event) => updateDetail('phone', event.target.value)}
                placeholder={t('phonePlaceholder')}
                className="field-input"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="bw-requests" className="field-label">
                {t('requests')}
              </label>
              <textarea
                id="bw-requests"
                rows={4}
                value={details.requests}
                onChange={(event) => updateDetail('requests', event.target.value)}
                placeholder={t('requestsPlaceholder')}
                className="field-input resize-y"
              />
            </div>
          </div>
        </section>
      </div>

      {/* Summary */}
      <aside className="bg-forest p-7 text-ivory lg:sticky lg:top-28">
        <p className="eyebrow flex items-center gap-2 text-brass-light">
          <Sparkles className="size-3.5" aria-hidden />
          {t('summary')}
        </p>

        <dl className="mt-6 space-y-4 text-sm">
          <div className="flex items-start justify-between gap-4 border-b border-ivory/10 pb-4">
            <dt className="text-ivory/55">{t('datesLabel')}</dt>
            <dd className="text-right font-medium">
              {formatDate(arrival, locale, { day: 'numeric', month: 'short' })} —{' '}
              {formatDate(departure, locale, { day: 'numeric', month: 'short', year: 'numeric' })}
            </dd>
          </div>
          <div className="flex items-start justify-between gap-4 border-b border-ivory/10 pb-4">
            <dt className="text-ivory/55">{t('nightsLabel')}</dt>
            <dd className="font-medium">{t('nightCount', { count: nights })}</dd>
          </div>
          <div className="flex items-start justify-between gap-4 border-b border-ivory/10 pb-4">
            <dt className="text-ivory/55">{t('guestsLabel')}</dt>
            <dd className="text-right font-medium">
              {t('adultCount', { count: adults })}, {t('childCount', { count: children })}
              <br />
              <span className="font-normal text-ivory/60">{t('roomCount', { count: roomCount })}</span>
            </dd>
          </div>
          <div className="flex items-start justify-between gap-4">
            <dt className="text-ivory/55">{t('roomLabel')}</dt>
            <dd className="text-right font-medium">{selectedRoom ? selectedRoom.name : '—'}</dd>
          </div>
        </dl>

        <div className="mt-6 border-t border-ivory/15 pt-5">
          <p className="text-[0.62rem] font-semibold tracking-[0.2em] text-ivory/55 uppercase">{t('subtotal')}</p>
          <p className="mt-1.5 font-display text-[2.1rem] leading-none font-medium text-ivory">
            {selectedRoom ? format(total) : '—'}
          </p>
          <p className="mt-2.5 text-[0.72rem] leading-relaxed text-ivory/50">{t('totalNote')}</p>
        </div>

        <button type="submit" className="btn btn-primary mt-7 w-full">
          {t('requestButton')}
          <ArrowRight className="size-4" aria-hidden />
        </button>
        <p className="mt-3 text-[0.72rem] leading-relaxed text-ivory/55">{t('requestNote')}</p>

        <ul className="mt-7 space-y-2.5 border-t border-ivory/10 pt-6 text-[0.78rem] leading-snug text-ivory/70">
          {[t('whyDirect1'), t('whyDirect2'), t('whyDirect3'), t('whyDirect4')].map((line) => (
            <li key={line} className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-3.5 shrink-0 text-brass-light" aria-hidden />
              {line}
            </li>
          ))}
        </ul>
      </aside>
    </form>
  );
}
