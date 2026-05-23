export type LanguageCode = 'en' | 'de' | 'ru' | 'he';

export interface Language {
  code: LanguageCode;
  nativeName: string;
  flag: string;          // emoji flag
  rtl: boolean;          // Hebrew is right-to-left
  audioDir: string;      // path prefix for audio assets
}

export const LANGUAGES: Language[] = [
  { code: 'en', nativeName: 'English',  flag: '🇬🇧', rtl: false, audioDir: 'assets/audio/en' },
  { code: 'de', nativeName: 'Deutsch',  flag: '🇩🇪', rtl: false, audioDir: 'assets/audio/de' },
  { code: 'ru', nativeName: 'Русский',  flag: '🇷🇺', rtl: false, audioDir: 'assets/audio/ru' },
  { code: 'he', nativeName: 'עברית',    flag: '🇮🇱', rtl: true,  audioDir: 'assets/audio/he' },
];
