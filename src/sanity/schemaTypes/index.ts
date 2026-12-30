import { localizedImage, localizedString, localizedText } from './objects/localized';
import { siteContent } from './documents/siteContent';

export const schemaTypes = [
  // Objek dwibahasa yang dipakai ulang
  localizedString,
  localizedText,
  localizedImage,
  // Dokumen konten tunggal
  siteContent,
];
