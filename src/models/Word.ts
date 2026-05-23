import { LanguageCode } from './Language';

export type WordCategory =
  | 'animals'
  | 'food'
  | 'colors'
  | 'numbers'
  | 'body'
  | 'family'
  | 'home'
  | 'nature';

export interface Word {
  id: string;
  category: WordCategory;
  imageAsset: string;          // relative path in assets/images/objects/
  audioAssets: Record<LanguageCode, string>;  // relative paths in assets/audio/<lang>/
  translations: Record<LanguageCode, string>; // text, for debug only (kids can't read)
}
