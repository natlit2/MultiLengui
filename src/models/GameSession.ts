import { LanguageCode } from './Language';
import type { WordCategory } from './Word';

export type GameMode = 'listen_and_tap' | 'find_the_object';

export interface GameSession {
  id: string;
  language: LanguageCode;
  mode: GameMode;
  category: WordCategory;
  score: number;
  totalRounds: number;
  completedRounds: number;
  startedAt: Date;
}

export interface PlayerProgress {
  language: LanguageCode;
  wordsHeard: string[];   // word IDs the child has been exposed to
  stars: number;
  lastPlayedAt: Date | null;
}
