'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowRight, Check, LoaderCircle, MessageCircle, RotateCcw } from 'lucide-react';
import { submitForm } from '@/lib/forms-client';
import { waLink } from '@/lib/utils';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EVENT_TYPES = ['wedding', 'meeting', 'celebration', 'other'] as const;

const EMPTY_VALUES = {
  name: '',
  email: '',
  eventType: 'wedding',
  eventDate: '',
  guests: '',
  message: '',
};

type FieldName = keyof typeof EMPTY_VALUES;
type ErrorKey = 'required' | 'invalidEmail' | 'tooLong';
type FormErrorKey = 'sendFailed' | 'rateLimited' | 'tooLong';

function toErrorKey(value: string | undefined): ErrorKey | undefined {
  return value === 'required' || value === 'invalidEmail' || value === 'tooLong' ? value : undefined;
}

export function EventInquiryForm({ whatsapp }: { whatsapp: string }) {
  const t = useTranslations('forms');
  const te = useTranslations('events');
  const locale = useLocale();
  const [values, setValues] = useState(EMPTY_VALUES);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Partial<Record<'name' | 'email', ErrorKey>>>({});
  const [formError, setFormError] = useState<FormErrorKey | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [readyHref, setReadyHref] = useState<string | null>(null);

  function update(field: FieldName, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field === 'name' || field === 'email') {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const nextErrors: Partial<Record<'name' | 'email', ErrorKey>> = {};
    if (!values.name.trim()) nextErrors.name = 'required';
    if (!EMAIL_RE.test(values.email.trim())) nextErrors.email = 'invalidEmail';
    setErrors(nextErrors);
    setFormError(null);
    if (Object.keys(nextErrors).length > 0) return;

    const name = values.name.trim();
    const email = values.email.trim();
    const eventDate = values.eventDate.trim();
    const guests = values.guests.replace(/\D/g, '');
    const message = values.message.trim();

    setSubmitting(true);
    const outcome = await submitForm({
      type: 'event',
      name,
      email,
      eventType: values.eventType,
      eventDate,
      guests,
      message,
      locale,
      website: honeypot,
    });
    setSubmitting(false);

    if (outcome.status === 'delivered') {
      setSent(true);
      return;
    }

    if (outcome.status === 'invalid') {
      const mapped: Partial<Record<'name' | 'email', ErrorKey>> = {};
      for (const field of ['name', 'email'] as const) {
        const key = toErrorKey(outcome.fields[field]);
        if (key) mapped[field] = key;
      }
      setErrors(mapped);
      const otherError = Object.entries(outcome.fields).find(([field]) => field !== 'name' && field !== 'email');
      if (otherError) setFormError(otherError[1] === 'tooLong' ? 'tooLong' : 'sendFailed');
      else if (Object.keys(mapped).length === 0) setFormError('sendFailed');
      return;
    }

    if (outcome.status === 'rate_limited') {
      setFormError('rateLimited');
      return;
    }

    if (outcome.status === 'failed') {
      setFormError('sendFailed');
      return;
    }

    // Email belum dikonfigurasi atau layanan email gagal: siapkan pesan WhatsApp.
    const lines = [
      t('waEventIntro'),
      '',
      `${t('name')}: ${name}`,
      `${t('email')}: ${email}`,
      `${t('waEventType')}: ${t(`types.${values.eventType}` as 'types.wedding')}`,
      eventDate ? `${t('waEventDate')}: ${eventDate}` : null,
      guests ? `${t('waGuests')}: ${guests}` : null,
      message ? '' : null,
      message || null,
    ].filter((line): line is string => line !== null);
    setReadyHref(waLink(whatsapp, lines.join('\n')));
  }

  if (sent) {
    return (
      <div className="border border-brass/30 bg-cream/50 p-8 text-center" role="status">
        <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-forest text-ivory">
          <Check className="size-5" strokeWidth={2} aria-hidden />
        </span>
        <h3 className="mt-5 font-display text-3xl font-medium text-forest">{t('sentTitle')}</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">{t('sentBody')}</p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setValues(EMPTY_VALUES);
          }}
          className="btn btn-outline-dark mt-6"
        >
          <RotateCcw className="size-4" aria-hidden />
          {t('sendAnother')}
        </button>
      </div>
    );
  }

  if (readyHref) {
    return (
      <div className="border border-brass/30 bg-cream/50 p-8 text-center" role="status">
        <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-forest text-ivory">
          <MessageCircle className="size-5" strokeWidth={1.5} aria-hidden />
        </span>
        <h3 className="mt-5 font-display text-3xl font-medium text-forest">{t('readyTitle')}</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">{t('readyBody')}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a href={readyHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            {t('openWhatsapp')}
            <ArrowRight className="size-4" aria-hidden />
          </a>
          <button type="button" onClick={() => setReadyHref(null)} className="btn btn-outline-dark">
            <RotateCcw className="size-4" aria-hidden />
            {t('edit')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="event-name" className="field-label">
            {t('name')} *
          </label>
          <input
            id="event-name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update('name', event.target.value)}
            placeholder={t('namePlaceholder')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'event-name-error' : undefined}
            className="field-input"
          />
          {errors.name && (
            <p id="event-name-error" role="alert" className="mt-1.5 text-xs text-red-700">
              {t(errors.name)}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="event-email" className="field-label">
            {t('email')} *
          </label>
          <input
            id="event-email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => update('email', event.target.value)}
            placeholder={t('emailPlaceholder')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'event-email-error' : undefined}
            className="field-input"
          />
          {errors.email && (
            <p id="event-email-error" role="alert" className="mt-1.5 text-xs text-red-700">
              {t(errors.email)}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="event-type" className="field-label">
            {t('eventType')}
          </label>
          <select
            id="event-type"
            value={values.eventType}
            onChange={(event) => update('eventType', event.target.value)}
            className="field-input"
          >
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {t(`types.${type}` as 'types.wedding')}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="event-date" className="field-label">
            {t('eventDate')} <span className="font-normal tracking-normal normal-case">({t('optional')})</span>
          </label>
          <input
            id="event-date"
            type="date"
            value={values.eventDate}
            onChange={(event) => update('eventDate', event.target.value)}
            className="field-input"
          />
        </div>
        <div>
          <label htmlFor="event-guests" className="field-label">
            {t('guests')} <span className="font-normal tracking-normal normal-case">({t('optional')})</span>
          </label>
          <input
            id="event-guests"
            type="number"
            min={10}
            inputMode="numeric"
            value={values.guests}
            onChange={(event) => update('guests', event.target.value)}
            placeholder="50"
            className="field-input"
          />
        </div>
      </div>

      <div>
        <label htmlFor="event-message" className="field-label">
          {t('message')} <span className="font-normal tracking-normal normal-case">({t('optional')})</span>
        </label>
        <textarea
          id="event-message"
          rows={4}
          value={values.message}
          onChange={(event) => update('message', event.target.value)}
          placeholder={te('inquiryBody')}
          className="field-input resize-y"
        />
      </div>

      {/* Honeypot anti-bot: tidak terlihat dan tidak dapat difokuskan. */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="event-website">Website</label>
        <input
          id="event-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col items-start gap-2">
          <button
            type="submit"
            disabled={submitting}
            aria-busy={submitting}
            className="btn btn-primary disabled:cursor-wait disabled:opacity-70"
          >
            {submitting ? (
              <>
                <LoaderCircle className="size-4 animate-spin" aria-hidden />
                {t('sending')}
              </>
            ) : (
              <>
                {t('send')}
                <ArrowRight className="size-4" aria-hidden />
              </>
            )}
          </button>
          {formError && (
            <p role="alert" className="max-w-xs text-xs font-medium text-red-700">
              {t(formError)}
            </p>
          )}
        </div>
        <p className="max-w-xs text-xs leading-relaxed text-muted">{t('note')}</p>
      </div>
    </form>
  );
}
