import type { Locale } from '../types';
import { legalAr } from './ar';
import { legalEn } from './en';
import { legalHe } from './he';
import { legalRu } from './ru';
import type { LegalDocument } from './types';

const legalDocs: Partial<Record<Locale, LegalDocument>> = {
  en: legalEn,
  he: legalHe,
  ar: legalAr,
  ru: legalRu,
};

export function getLegalDocument(locale: Locale): LegalDocument {
  return legalDocs[locale] ?? legalEn;
}

export type { LegalDocument, LegalSection } from './types';
