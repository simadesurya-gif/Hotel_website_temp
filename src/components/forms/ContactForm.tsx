'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowRight, Check, LoaderCircle, MessageCircle, RotateCcw } from 'lucide-react';
import { submitForm } from '@/lib/forms-client';
import { waLink } from '@/lib/utils';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldName = 'name' | 'email' | 'subject' | 'message';
type ErrorKey = 'required' | 'invalidEmail' | 'tooLong';
type FormErrorKey = 'sendFailed' | 'rateLimited' | 'tooLong';

const EMPTY_VALUES = { name: '', email: '', subject: '', message: '' };

function toErrorKey(value: string | undefined): ErrorKey | undefined {
  return value === 'required' || value === 'invalidEmail' || value === 'tooLong' ? value : undefined;
}

interface ContactFormProps {
  whatsapp: string;
}

export function ContactForm({ whatsapp }: ContactFormProps) {
  const t = useTranslations('forms');
  const tc = useTranslations('contact');
  const locale = useLocale();
  const [values, setValues] = useState(EMPTY_VALUES);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Partial<Record<FieldName, ErrorKey>>>({});
  const [formError, setFormError] = useState<FormErrorKey | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [readyHref, setReadyHref] = useState<string | null>(null);

  function update(field: FieldName, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const nextErrors: Partial<Record<FieldName, ErrorKey>> = {};
    if (!values.name.trim()) nextErrors.name = 'required';
    if (!EMAIL_RE.test(values.email.trim())) nextErrors.email = 'invalidEmail';
    if (!values.message.trim()) nextErrors.message = 'required';
    setErrors(nextErrors);
    setFormError(null);
    if (Object.keys(nextErrors).length > 0) return;

    const name = values.name.trim();
    const email = values.email.trim();
    const subject = values.subject.trim();
    const message = values.message.trim();

    setSubmitting(true);
    const outcome = await submitForm({ type: 'contact', name, email, subject, message, locale, website: honeypot });
    setSubmitting(false);

    if (outcome.status === 'delivered') {
      setSent(true);
      return;
    }

    if (outcome.status === 'invalid') {
      const mapped: Partial<Record<FieldName, ErrorKey>> = {};
      for (const field of ['name', 'email', 'subject', 'message'] as const) {
        const key = toErrorKey(outcome.fields[field]);
        if (key) mapped[field] = key;
      }
      setErrors(mapped);
      if (Object.keys(mapped).length === 0) setFormError('sendFailed');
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
      t('waContactIntro'),
      '',
      `${t('name')}: ${name}`,
      `${t('email')}: ${email}`,
      subject ? `${t('waSubject')}: ${subject}` : null,
      '',
      message,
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
          <label htmlFor="contact-name" className="field-label">
            {t('name')} *
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update('name', event.target.value)}
            placeholder={t('namePlaceholder')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className="field-input"
          />
          {errors.name && (
            <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-red-700">
              {t(errors.name)}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="contact-email" className="field-label">
            {t('email')} *
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => update('email', event.target.value)}
            placeholder={t('emailPlaceholder')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className="field-input"
          />
          {errors.email && (
            <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-red-700">
              {t(errors.email)}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="field-label">
          {tc('subject')} <span className="font-normal tracking-normal normal-case">({t('optional')})</span>
        </label>
        <input
          id="contact-subject"
          type="text"
          value={values.subject}
          onChange={(event) => update('subject', event.target.value)}
          placeholder={tc('subjectPlaceholder')}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
          className="field-input"
        />
        {errors.subject && (
          <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs text-red-700">
            {t(errors.subject)}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="field-label">
          {t('message')} *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={values.message}
          onChange={(event) => update('message', event.target.value)}
          placeholder={tc('messagePlaceholder')}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className="field-input resize-y"
        />
        {errors.message && (
          <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-red-700">
            {t(errors.message)}
          </p>
        )}
      </div>

      {/* Honeypot anti-bot: tidak terlihat dan tidak dapat difokuskan. */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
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
