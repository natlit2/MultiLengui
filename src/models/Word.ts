export type WordCategory =
  | 'animals'
  | 'food'
  | 'colors'
  | 'numbers'
  | 'body'
  | 'objects'
  | 'clothing'
  | 'nature';

export interface Word {
  id: string;
  category: WordCategory;
  emoji: string;        // placeholder visual — swap for image asset when ready
  cardColor: string;    // card background hex
  translations: Record<string, string>; // text labels, parent / debug only
}
