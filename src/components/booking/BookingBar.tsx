'use client';

import { useId, useState, useSyncExternalStore } from 'react';
import { useTranslations } from 'next-intl';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { useRouter } from '@/i18n/navigation';
import { addDays, cn, toISODate } from '@/lib/utils';

const ADULTS = [1, 2, 3, 4, 5, 6];
const CHILDREN = [0, 1, 2, 3, 4];
const ROOMS = [1, 2, 3, 4];

// Tanggal hari ini hanya dihitung di klien (snapshot server kosong) agar
// atribut `min` tidak memicu hydration mismatch saat zona waktu berbeda.
const subscribeNoop = () => () => {};
const getServerToday = () => '';
const getClientToday = () => toISODate(new Date());

interface BookingBarProps {
  variant?: 'hero' | 'inline';
  className?: string;
}

export function BookingBar({ variant = 'inline', className }: BookingBarProps) {
  const t = useTranslations('booking');
  const router = useRouter();
  const uid = useId();

  const today = useSyncExternalStore(subscribeNoop, getClientToday, getServerToday);
  const [arrival, setArrival] = useState('');
  const [departure, setDeparture] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [error, setError] = useState<string | null>(null);

  function onArrivalChange(value: string) {
    setArrival(value);
    setError(null);
    if (value && (!departure || departure <= value)) {
      setDeparture(addDays(value, 2));
    }
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!arrival || !departure) {
      setError(t('errorMissing'));
      return;
    }
    if (departure <= arrival) {
      setError(t('errorDates'));
      return;
    }
    const params = new URLSearchParams({
      arrival,
      departure,
      adults: String(adults),
      children: String(children),
      rooms: String(rooms),
    });
    router.push(`/booking?${params.toString()}`);
  }

  const fieldWrap =
    'flex flex-col justify-center px-4 py-3 sm:px-5 lg:border-l lg:border-forest/10 first:lg:border-l-0';
  const labelClass = 'flex items-center gap-2 text-[0.62rem] font-semibold tracking-[0.2em] text-muted uppercase';
  const inputClass =
    'mt-1.5 w-full cursor-pointer border-0 bg-transparent p-0 text-[0.92rem] font-medium text-forest focus:outline-none focus-visible:outline-none [color-scheme:light]';
  const selectClass = `${inputClass} appearance-none pr-5`;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={cn(
        'relative w-full bg-ivory text-forest shadow-[0_30px_80px_-30px_rgba(18,36,27,0.55)]',
        variant === 'hero' && 'ring-1 ring-white/50',
        className,
      )}
    >
      <div className="grid grid-cols-2 lg:grid-cols-[1.15fr_1.15fr_0.8fr_0.75fr_0.7fr_auto]">
        <div className={fieldWrap}>
          <label htmlFor={`${uid}-arrival`} className={labelClass}>
            <CalendarDays className="size-3.5 text-brass" aria-hidden />
            {t('checkIn')}
          </label>
          <input
            id={`${uid}-arrival`}
            type="date"
            value={arrival}
            min={today || undefined}
            onChange={(event) => onArrivalChange(event.target.value)}
            className={inputClass}
            aria-invalid={Boolean(error)}
          />
        </div>

        <div className={fieldWrap}>
          <label htmlFor={`${uid}-departure`} className={labelClass}>
            <CalendarDays className="size-3.5 text-brass" aria-hidden />
            {t('checkOut')}
          </label>
          <input
            id={`${uid}-departure`}
            type="date"
            value={departure}
            min={arrival ? addDays(arrival, 1) : today || undefined}
            onChange={(event) => {
              setDeparture(event.target.value);
              setError(null);
            }}
            className={inputClass}
            aria-invalid={Boolean(error)}
          />
        </div>

        <div className={fieldWrap}>
          <label htmlFor={`${uid}-adults`} className={labelClass}>
            {t('adults')}
          </label>
          <select
            id={`${uid}-adults`}
            value={adults}
            onChange={(event) => setAdults(Number(event.target.value))}
            className={selectClass}
          >
            {ADULTS.map((n) => (
              <option key={n} value={n}>
                {t('adultCount', { count: n })}
              </option>
            ))}
          </select>
        </div>

        <div className={fieldWrap}>
          <label htmlFor={`${uid}-children`} className={labelClass}>
            {t('children')}
          </label>
          <select
            id={`${uid}-children`}
            value={children}
            onChange={(event) => setChildren(Number(event.target.value))}
            className={selectClass}
          >
            {CHILDREN.map((n) => (
              <option key={n} value={n}>
                {t('childCount', { count: n })}
              </option>
            ))}
          </select>
        </div>

        <div className={fieldWrap}>
          <label htmlFor={`${uid}-rooms`} className={labelClass}>
            {t('rooms')}
          </label>
          <select
            id={`${uid}-rooms`}
            value={rooms}
            onChange={(event) => setRooms(Number(event.target.value))}
            className={selectClass}
          >
            {ROOMS.map((n) => (
              <option key={n} value={n}>
                {t('roomCount', { count: n })}
              </option>
            ))}
          </select>
        </div>

        <div className="col-span-2 flex items-center p-4 lg:col-span-1 lg:p-3">
          <button type="submit" className="btn btn-primary w-full lg:w-auto">
            {t('checkAvailability')}
            <ArrowRight className="size-4" aria-hidden />
          </button>
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="border-t border-red-200 bg-red-50 px-5 py-2.5 text-xs text-red-700"
        >
          {error}
        </p>
      )}
    </form>
  );
}
