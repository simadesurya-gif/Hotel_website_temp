import type { Localized } from './types';

/** Helper untuk menulis konten dwibahasa: l('Teks Indonesia', 'English text'). */
export const l = (id: string, en: string): Localized => ({ id, en });
