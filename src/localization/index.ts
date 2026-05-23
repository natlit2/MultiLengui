// Localization is audio-first (kids can't read).
// This file contains only the small amount of text shown to parents/caregivers
// in the settings and progress UI.

import { LanguageCode } from '../models/Language';

type UIStrings = {
  settings: string;
  resetProgress: string;
  confirmReset: string;
  stars: string;
};

const strings: Record<LanguageCode, UIStrings> = {
  en: {
    settings:      'Settings',
    resetProgress: 'Reset progress',
    confirmReset:  'Are you sure? This will erase all progress.',
    stars:         'Stars',
  },
  de: {
    settings:      'Einstellungen',
    resetProgress: 'Fortschritt zurücksetzen',
    confirmReset:  'Sicher? Alle Fortschritte werden gelöscht.',
    stars:         'Sterne',
  },
  ru: {
    settings:      'Настройки',
    resetProgress: 'Сбросить прогресс',
    confirmReset:  'Вы уверены? Весь прогресс будет удалён.',
    stars:         'Звёзды',
  },
  he: {
    settings:      'הגדרות',
    resetProgress: 'איפוס התקדמות',
    confirmReset:  'האם אתה בטוח? כל ההתקדמות תימחק.',
    stars:         'כוכבים',
  },
};

export function t(language: LanguageCode, key: keyof UIStrings): string {
  return strings[language][key];
}
