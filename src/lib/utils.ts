import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { Locale, Localized } from '@/content/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Mengambil teks sesuai locale dari field dwibahasa. */
export function pick(value: Localized, locale: string): string {
  return value[locale as Locale] ?? value.id;
}

/** Mengambil daftar teks dwibahasa sesuai locale. */
export function pickList(value: Localized[], locale: string): string[] {
  return value.map((item) => item[locale as Locale] ?? item.id);
}

/** Memecah teks berparagraf ("\n\n") menjadi daftar blok. */
export function paragraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/** Nomor telepon → format wa.me (hanya digit). */
export function waLink(number: string, message?: string): string {
  const digits = number.replace(/\D/g, '');
  const query = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${digits}${query}`;
}

export function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDays(iso: string, days: number): string {
  const d = new Date(`${iso}T12:00:00`);
  d.setDate(d.getDate() + days);
  return toISODate(d);
}

export function nightsBetween(arrival: string, departure: string): number {
  const a = new Date(`${arrival}T12:00:00`).getTime();
  const b = new Date(`${departure}T12:00:00`).getTime();
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;
  return Math.max(0, Math.round((b - a) / 86_400_000));
}
